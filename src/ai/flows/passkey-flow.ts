
'use server';
/**
 * @fileOverview A Genkit flow for handling WebAuthn (passkey) registration and verification.
 * This file orchestrates the server-side logic required for passkey authentication,
 * interacting with Firestore to store and retrieve authenticator data.
 *
 * - registerPasskey: A flow to generate registration options or verify a registration response.
 * - verifyPasskey: A flow to generate authentication options or verify an authentication response.
 */
import { ai } from '@/ai/genkit';
import { z } from 'zod';
import {
  generateRegistrationOptions,
  verifyRegistrationResponse,
  generateAuthenticationOptions,
  verifyAuthenticationResponse,
  type GenerateRegistrationOptionsOpts,
  type GenerateAuthenticationOptionsOpts,
  type VerifiedRegistrationResponse,
  type VerifiedAuthenticationResponse,
  type RegistrationResponseJSON,
  type AuthenticationResponseJSON,
} from '@simplewebauthn/server';
import { db } from '@/lib/firebase';
import { collection, query, where, getDocs, addDoc, doc, updateDoc, setDoc, getDoc, serverTimestamp, deleteDoc } from 'firebase/firestore';
import { getAuth } from 'firebase-admin/auth';
import { initializeApp, getApps, App, credential } from 'firebase-admin/app';
import base64url from 'base64url';

// In a real app, use a unique identifier for the relying party (your website).
const rpName = 'VerdeCap';
// This should be your domain in production.
const rpID = process.env.NODE_ENV === 'development' ? 'localhost' : (process.env.NEXT_PUBLIC_RP_ID || 'your-production-domain.com');
// This should be your website's origin.
const origin = process.env.NODE_ENV === 'development' ? `http://${rpID}:9002` : (process.env.NEXT_PUBLIC_ORIGIN || `https://${rpID}`);


// Helper to initialize Firebase Admin SDK, ensuring it's only done once.
function getFirebaseAdminApp(): App {
  if (getApps().length > 0) {
    return getApps()[0];
  }
  
  if (!process.env.FIREBASE_SERVICE_ACCOUNT_BASE64) {
      throw new Error('FIREBASE_SERVICE_ACCOUNT_BASE64 environment variable is not set.');
  }

  const serviceAccount = JSON.parse(
    Buffer.from(process.env.FIREBASE_SERVICE_ACCOUNT_BASE64, 'base64').toString('utf-8')
  );

  return initializeApp({
    credential: credential.cert(serviceAccount)
  });
}

// ---- REGISTRATION FLOW ----

const RegisterPasskeyInputSchema = z.object({
  uid: z.string(),
  email: z.string(),
  registrationResponse: z.any().optional().describe("The JSON response from the browser's WebAuthn API during registration."),
});
export type RegisterPasskeyInput = z.infer<typeof RegisterPasskeyInputSchema>;

const RegisterPasskeyOutputSchema = z.object({
  options: z.any().optional().describe("Options to be passed to the browser's navigator.credentials.create()"),
  verified: z.boolean().optional().describe("A boolean indicating if the registration verification was successful."),
});
export type RegisterPasskeyOutput = z.infer<typeof RegisterPasskeyOutputSchema>;


export const registerPasskey = ai.defineFlow(
  {
    name: 'registerPasskeyFlow',
    inputSchema: RegisterPasskeyInputSchema,
    outputSchema: RegisterPasskeyOutputSchema,
  },
  async (input) => {
    getFirebaseAdminApp();
    const userAuthenticatorsCollection = collection(db, 'users', input.uid, 'authenticators');

    // --- Step 2 of Registration: Verifying the browser's response ---
    if (input.registrationResponse) {
        const registration = input.registrationResponse as RegistrationResponseJSON;
        const userDocRef = doc(db, 'users', input.uid);
        const userDoc = await getDoc(userDocRef);

        if (!userDoc.exists() || !userDoc.data()?.currentChallenge) {
            throw new Error('Challenge not found for user.');
        }
        const expectedChallenge = userDoc.data()?.currentChallenge;

        let verification: VerifiedRegistrationResponse;
        try {
            verification = await verifyRegistrationResponse({
                response: registration,
                expectedChallenge,
                expectedOrigin: origin,
                expectedRPID: rpID,
                requireUserVerification: true,
            });
        } catch (error: any) {
            console.error("Verification failed:", error);
            throw new Error(`Verification failed: ${error.message}`);
        }

        const { verified, registrationInfo } = verification;
        if (verified && registrationInfo) {
            const { credentialPublicKey, credentialID, counter } = registrationInfo;
            
            // Store the new authenticator in Firestore, associated with the user.
            await addDoc(userAuthenticatorsCollection, {
                credentialID: base64url.encode(credentialID),
                credentialPublicKey: Buffer.from(credentialPublicKey).toString('base64'),
                counter,
                transports: registration.response.transports,
            });

             // Important: Clear the challenge after it's been used.
            await updateDoc(userDocRef, { currentChallenge: null });

            return { verified: true };
        }
        return { verified: false };
    } 
    // --- Step 1 of Registration: Generating options for the browser ---
    else {
        const querySnapshot = await getDocs(userAuthenticatorsCollection);
        const existingAuthenticators = querySnapshot.docs.map(doc => {
            const data = doc.data();
            return {
                id: base64url.toBuffer(data.credentialID),
                type: 'public-key',
                transports: data.transports,
            };
        });
        
        const opts: GenerateRegistrationOptionsOpts = {
            rpName,
            rpID,
            userID: input.uid,
            userName: input.email,
            timeout: 60000,
            attestationType: 'none',
            excludeCredentials: existingAuthenticators,
            authenticatorSelection: {
                residentKey: 'required',
                userVerification: 'required',
            },
        };

        const options = await generateRegistrationOptions(opts);
        
        const userDocRef = doc(db, 'users', input.uid);
        await setDoc(userDocRef, { currentChallenge: options.challenge }, { merge: true });

        return { options };
    }
  }
);


// ---- VERIFICATION (LOGIN) FLOW ----

const VerifyPasskeyInputSchema = z.object({
  authenticationResponse: z.any().optional().describe("The JSON response from the browser's WebAuthn API during authentication"),
});
export type VerifyPasskeyInput = z.infer<typeof VerifyPasskeyInputSchema>;

const VerifyPasskeyOutputSchema = z.object({
  options: z.any().optional().describe("Options to be passed to the browser's navigator.credentials.get()"),
  verified: z.boolean().optional().describe("A boolean indicating if the authentication verification was successful."),
  customToken: z.string().optional().describe("A Firebase custom token for the verified user to sign in."),
});
export type VerifyPasskeyOutput = z.infer<typeof VerifyPasskeyOutputSchema>;


export const verifyPasskey = ai.defineFlow(
    {
        name: 'verifyPasskeyFlow',
        inputSchema: VerifyPasskeyInputSchema,
        outputSchema: VerifyPasskeyOutputSchema
    },
    async (input) => {
        const adminApp = getFirebaseAdminApp();
        
        // --- Step 2 of Login: Verifying the browser's response ---
        if (input.authenticationResponse) {
            const response = input.authenticationResponse as AuthenticationResponseJSON;
            const userHandle = response.response.userHandle;
            
            if (!userHandle) throw new Error("User handle not found in response.");

            const uid = userHandle; // In our client hook, we are encoding this as a raw string
            const challengesCollection = collection(db, 'passkeyChallenges');
            const challengeQuery = query(challengesCollection, where('uid', '==', uid));
            const challengeSnapshot = await getDocs(challengeQuery);
            
            if (challengeSnapshot.empty) {
                throw new Error("Challenge not found for this user. Please try again.");
            }
            const challengeDoc = challengeSnapshot.docs[0];
            const expectedChallenge = challengeDoc.data().challenge;
            
            // Find the authenticator that the user is trying to log in with.
            const authenticatorsCollection = collection(db, 'users', uid, 'authenticators');
            const q = query(authenticatorsCollection, where('credentialID', '==', response.id));
            const querySnapshot = await getDocs(q);

            if (querySnapshot.empty) {
                throw new Error(`Could not find authenticator with ID ${response.id}`);
            }
            
            const authenticatorDoc = querySnapshot.docs[0];
            const authenticator = authenticatorDoc.data();

            let verification: VerifiedAuthenticationResponse;
            try {
                verification = await verifyAuthenticationResponse({
                    response,
                    expectedChallenge,
                    expectedOrigin: origin,
                    expectedRPID: rpID,
                    authenticator: {
                        credentialID: base64url.toBuffer(authenticator.credentialID),
                        credentialPublicKey: Buffer.from(authenticator.credentialPublicKey, 'base64'),
                        counter: authenticator.counter,
                        transports: authenticator.transports,
                    },
                    requireUserVerification: true,
                });
            } catch (error: any) {
                console.error("Authentication verification failed:", error);
                throw new Error(error.message);
            }

            const { verified, authenticationInfo } = verification;

            if (verified) {
                await updateDoc(authenticatorDoc.ref, { counter: authenticationInfo.newCounter });
                await deleteDoc(challengeDoc.ref); // Delete the used challenge

                const customToken = await getAuth(adminApp).createCustomToken(uid);
                return { verified: true, customToken };
            }

            return { verified: false };
        } 
        // --- Step 1 of Login: Generating options for the browser ---
        else {
            const opts: GenerateAuthenticationOptionsOpts = {
                timeout: 60000,
                userVerification: 'required',
                rpID,
            };
            const options = await generateAuthenticationOptions(opts);
            
            // This is a temporary solution. In a production app, you would want a more robust
            // way to associate this challenge with the user attempt, maybe via a temporary session ID.
            // For now, we will store a challenge for each registered user.
            const usersCollection = collection(db, 'users');
            const allUsersSnapshot = await getDocs(usersCollection);
            const challengesCollection = collection(db, 'passkeyChallenges');
            
            for (const userDoc of allUsersSnapshot.docs) {
                 await addDoc(challengesCollection, {
                    challenge: options.challenge,
                    uid: userDoc.id,
                    createdAt: serverTimestamp() // Add a timestamp for TTL policy
                });
            }
           
            return { options };
        }
    }
);

    
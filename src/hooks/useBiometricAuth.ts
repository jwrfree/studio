
'use client';

import { useState } from 'react';
import { useAuth } from '@/context/auth-context';
import { useToast } from '@/hooks/use-toast';
import {
  registerPasskey,
  verifyPasskey,
} from '@/ai/flows/passkey-flow';
import type {
    RegistrationResponseJSON,
    AuthenticationResponseJSON,
} from '@simplewebauthn/server/script/deps';
import base64url from 'base64url';


export function useBiometricAuth() {
  const { currentUser, signInWithCustomToken } = useAuth();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const registerBiometrics = async () => {
    if (!currentUser) {
      toast({
        title: 'Harus Login',
        description: 'Anda harus masuk untuk mendaftarkan biometrik.',
        variant: 'destructive',
      });
      return;
    }
    setLoading(true);

    try {
      // 1. Get registration options from the server
      const { options } = await registerPasskey({
        uid: currentUser.uid,
        email: currentUser.email!,
      });
       if (!options) throw new Error('Gagal mendapatkan opsi pendaftaran dari server.');

      // 2. Convert challenge and user.id from base64url string to ArrayBuffer
      options.challenge = base64url.toBuffer(options.challenge);
      options.user.id = base64url.toBuffer(options.user.id);
      
      if (options.excludeCredentials) {
        options.excludeCredentials = options.excludeCredentials.map((cred: any) => ({
          ...cred,
          id: base64url.toBuffer(cred.id),
        }));
      }

      // 3. Create credential with the browser
      const cred = await navigator.credentials.create({ publicKey: options });
       if (!cred) throw new Error('Gagal membuat kredensial di perangkat.');
       
      // 4. Encode the credential response to JSON-serializable format
      const attestationResponse = cred.response as AuthenticatorAttestationResponse;

      const registrationResponseJSON: RegistrationResponseJSON = {
        id: cred.id,
        rawId: base64url.encode(cred.rawId),
        response: {
          clientDataJSON: base64url.encode(attestationResponse.clientDataJSON),
          attestationObject: base64url.encode(attestationResponse.attestationObject),
        },
        type: cred.type,
        clientExtensionResults: cred.getClientExtensionResults(),
      };

      // 5. Send the encoded response to the server for verification
      const { verified } = await registerPasskey({
          uid: currentUser.uid,
          email: currentUser.email!,
          registrationResponse: registrationResponseJSON
      });

      if (verified) {
        toast({
          title: 'Biometrik Berhasil Didaftarkan',
          description: 'Anda sekarang dapat menggunakan biometrik untuk login.',
        });
      } else {
        throw new Error('Verifikasi di server gagal.');
      }
    } catch (err: any) {
      console.error(err);
      toast({
        title: 'Pendaftaran Biometrik Gagal',
        description: err.message || 'Silakan coba lagi.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const signInWithBiometrics = async () => {
    setLoading(true);
    try {
      // 1. Get authentication options from the server
      const { options } = await verifyPasskey({});
      if (!options) throw new Error('Gagal mendapatkan opsi login dari server.');
      
      // 2. Convert challenge to ArrayBuffer
      options.challenge = base64url.toBuffer(options.challenge);

      // 3. Get assertion from the browser
      const cred = await navigator.credentials.get({ publicKey: options });
      if (!cred) throw new Error('Gagal mendapatkan kredensial dari perangkat.');

      // 4. Encode the response for the server
      const authenticationResponse = cred.response as AuthenticatorAssertionResponse;
      const userHandle = authenticationResponse.userHandle;
      
      const authenticationResponseJSON: AuthenticationResponseJSON = {
        id: cred.id,
        rawId: base64url.encode(cred.rawId),
        response: {
          clientDataJSON: base64url.encode(authenticationResponse.clientDataJSON),
          authenticatorData: base64url.encode(authenticationResponse.authenticatorData),
          signature: base64url.encode(authenticationResponse.signature),
          userHandle: userHandle ? new TextDecoder().decode(userHandle) : undefined,
        },
        type: cred.type,
        clientExtensionResults: cred.getClientExtensionResults(),
      };

      // 5. Send the assertion to the server for verification
      const { customToken } = await verifyPasskey({ authenticationResponse: authenticationResponseJSON });
      
      if (customToken) {
        // 6. Sign in to Firebase with the custom token
        await signInWithCustomToken(customToken);
        toast({
          title: 'Login Biometrik Berhasil',
          description: 'Selamat datang kembali!',
        });
        return true; 
      } else {
        throw new Error("Token otentikasi tidak diterima dari server.");
      }
    } catch (err: any) {
      console.error(err);
      toast({
        title: 'Login Biometrik Gagal',
        description: err.message || 'Tidak dapat memverifikasi. Pastikan Anda sudah mendaftarkan perangkat ini.',
        variant: 'destructive',
      });
      return false; 
    } finally {
      setLoading(false);
    }
  };

  return { loading, registerBiometrics, signInWithBiometrics };
}

    
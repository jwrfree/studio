
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';
import { z } from 'zod';

export const runtime = 'nodejs';

// GET: Fetch all transactions for the logged-in user
export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const transactions = await prisma.transaction.findMany({
      where: {
        userId: session.user.id,
      },
      orderBy: {
        date: 'desc',
      },
    });

    // Manually convert Date objects to strings to avoid serialization issues
    const sanitizedTransactions = transactions.map(t => ({
      ...t,
      date: t.date.toISOString(),
      createdAt: t.createdAt.toISOString(),
      updatedAt: t.updatedAt.toISOString(),
    }));


    return NextResponse.json(sanitizedTransactions);
  } catch (error) {
    console.error('Error fetching transactions:', error);
    return NextResponse.json({ error: 'Failed to fetch transactions' }, { status: 500 });
  }
}

const postTransactionSchema = z.object({
  amount: z.number(),
  type: z.enum(['income', 'expense']),
  category: z.string(),
  wallet: z.string(),
  description: z.string(),
  date: z.string().datetime(),
});

// POST: Create a new transaction
export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const parsedData = postTransactionSchema.parse(body);

    const newTransaction = await prisma.transaction.create({
      data: {
        ...parsedData,
        date: new Date(parsedData.date), // Convert ISO string back to Date for Prisma
        userId: session.user.id,
      },
    });

    return NextResponse.json(newTransaction, { status: 201 });
  } catch (error) {
     if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Invalid input data', details: error.errors }, { status: 400 });
    }
    console.error('Error creating transaction:', error);
    return NextResponse.json({ error: 'Failed to create transaction' }, { status: 500 });
  }
}


const putTransactionSchema = z.object({
  id: z.string(),
  amount: z.number().optional(),
  type: z.enum(['income', 'expense']).optional(),
  category: z.string().optional(),
  wallet: z.string().optional(),
  description: z.string().optional(),
  date: z.string().datetime().optional(),
});


// PUT: Update an existing transaction
export async function PUT(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const parsedData = putTransactionSchema.parse(body);
    const { id, ...dataToUpdate } = parsedData;
    
    // Convert date string back to Date object if it exists
    const finalData = dataToUpdate.date 
        ? { ...dataToUpdate, date: new Date(dataToUpdate.date) }
        : dataToUpdate;

    const updatedTransaction = await prisma.transaction.update({
      where: {
        id: id,
        userId: session.user.id, // Ensure user can only update their own transactions
      },
      data: finalData,
    });
    
    return NextResponse.json(updatedTransaction);
  } catch (error) {
     if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Invalid input data', details: error.errors }, { status: 400 });
    }
    console.error('Error updating transaction:', error);
    return NextResponse.json({ error: 'Failed to update transaction' }, { status: 500 });
  }
}


const deleteTransactionSchema = z.object({
  id: z.string(),
});

// DELETE: Delete a transaction
export async function DELETE(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) {
        return NextResponse.json({ error: 'Transaction ID is required' }, { status: 400 });
    }

    await prisma.transaction.delete({
      where: {
        id: id,
        userId: session.user.id, // Ensure user can only delete their own transactions
      },
    });

    return NextResponse.json({ message: 'Transaction deleted successfully' }, { status: 200 });
  } catch (error) {
    console.error('Error deleting transaction:', error);
    return NextResponse.json({ error: 'Failed to delete transaction' }, { status: 500 });
  }
}

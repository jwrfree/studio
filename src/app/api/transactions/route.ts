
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

    // Manually convert Date objects to strings and Decimal to number to avoid serialization issues
    const sanitizedTransactions = transactions.map(t => ({
      ...t,
      amount: t.amount.toNumber(), // Convert Decimal to number for JSON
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
  amount: z.number().positive('Amount must be positive'),
  type: z.enum(['income', 'expense']),
  category: z.string().min(1, 'Category is required'),
  wallet: z.string().min(1, 'Wallet is required'),
  description: z.string().min(1, 'Description is required').max(100),
  date: z.string().datetime('Invalid date format'),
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

    return NextResponse.json({
        ...newTransaction,
        amount: newTransaction.amount.toNumber(),
    }, { status: 201 });

  } catch (error) {
     if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Invalid input data', details: error.errors }, { status: 400 });
    }
    console.error('Error creating transaction:', error);
    return NextResponse.json({ error: 'Failed to create transaction' }, { status: 500 });
  }
}


const putTransactionSchema = z.object({
  id: z.string().cuid('Invalid transaction ID'),
  amount: z.number().positive('Amount must be positive').optional(),
  type: z.enum(['income', 'expense']).optional(),
  category: z.string().min(1, 'Category is required').optional(),
  wallet: z.string().min(1, 'Wallet is required').optional(),
  description: z.string().min(1, 'Description is required').max(100).optional(),
  date: z.string().datetime('Invalid date format').optional(),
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

    // Check if the transaction exists and belongs to the user
    const existingTransaction = await prisma.transaction.findFirst({
        where: { id: id, userId: session.user.id }
    });

    if (!existingTransaction) {
        return NextResponse.json({ error: 'Transaction not found or not owned by user' }, { status: 404 });
    }

    const updatedTransaction = await prisma.transaction.update({
      where: {
        id: id,
      },
      data: finalData,
    });
    
    return NextResponse.json({
        ...updatedTransaction,
        amount: updatedTransaction.amount.toNumber(),
    });
  } catch (error) {
     if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Invalid input data', details: error.errors }, { status: 400 });
    }
    console.error('Error updating transaction:', error);
    return NextResponse.json({ error: 'Failed to update transaction' }, { status: 500 });
  }
}


const deleteTransactionSchema = z.object({
  id: z.string().cuid('Invalid CUID format for transaction ID'),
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
    
    // Validate the ID from the query parameter
    deleteTransactionSchema.parse({ id });

    // Check if the transaction exists and belongs to the user before deleting
    const existingTransaction = await prisma.transaction.findFirst({
        where: { id: id!, userId: session.user.id }
    });

    if (!existingTransaction) {
        return NextResponse.json({ error: 'Transaction not found or not owned by user' }, { status: 404 });
    }

    await prisma.transaction.delete({
      where: {
        id: id!,
      },
    });

    return NextResponse.json({ message: 'Transaction deleted successfully' }, { status: 200 });
  } catch (error) {
     if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Invalid input data', details: error.errors }, { status: 400 });
    }
    console.error('Error deleting transaction:', error);
    return NextResponse.json({ error: 'Failed to delete transaction' }, { status: 500 });
  }
}

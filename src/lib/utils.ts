import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(value: number | string): string {
  if (typeof value === 'string') {
    value = Number(value.replace(/[^0-9]/g, ''));
  }
  if (isNaN(value) || value === 0) return '';
  return value.toLocaleString('id-ID');
}

export function parseCurrency(value: string): number {
  if (!value) return 0;
  return Number(String(value).replace(/[^0-9]/g, ''));
}

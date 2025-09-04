import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Formats a number as Indonesian Rupiah (IDR) currency.
 * e.g. 10000 -> "Rp10.000"
 */
export function formatCurrency(value: number | string): string {
  let numericValue = typeof value === 'string' ? parseCurrency(value) : value;
  if (isNaN(numericValue)) return '';
  
  return new Intl.NumberFormat("id-ID", { 
    style: "currency", 
    currency: "IDR",
    maximumFractionDigits: 0,
    minimumFractionDigits: 0,
  }).format(numericValue);
}

/**
 * Parses a formatted currency string into a number.
 * e.g. "Rp10.000" -> 10000
 */
export function parseCurrency(value: string): number {
  if (!value) return 0;
  return Number(String(value).replace(/[^0-9]/g, ''));
}

/**
 * Formats a date string or object into a localized date string.
 * e.g. new Date() -> "19 Sep 2024"
 */
export function formatDate(date: Date | string): string {
    return new Intl.DateTimeFormat("id-ID", { dateStyle: "medium" }).format(new Date(date));
}

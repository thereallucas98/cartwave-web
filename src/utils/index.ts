import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { WHATSAPP_NUMBERS, WA_MESSAGES } from "@/constants";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function whatsappUrl(
  number: keyof typeof WHATSAPP_NUMBERS,
  message: keyof typeof WA_MESSAGES,
): string {
  return `https://wa.me/${WHATSAPP_NUMBERS[number]}?text=${encodeURIComponent(WA_MESSAGES[message])}`;
}

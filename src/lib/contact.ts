import { z } from "zod";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const telegramRegex = /^@[a-zA-Z0-9_]{3,}$/;

export function isEmailAddress(value: string): boolean {
  return emailRegex.test(value.trim());
}

export function isValidContactChannel(value: string): boolean {
  const trimmed = value.trim();
  if (emailRegex.test(trimmed)) return true;
  if (telegramRegex.test(trimmed)) return true;
  const digits = trimmed.replace(/\D/g, "");
  return digits.length >= 7 && /^[+\d\s().-]+$/.test(trimmed);
}

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(100),
  email: z
    .string()
    .trim()
    .max(254)
    .refine(
      isValidContactChannel,
      "Please enter a valid email, WhatsApp number, or Telegram @handle.",
    ),
  company: z.string().trim().max(150).optional(),
  message: z.string().trim().min(1, "Please tell us about your project.").max(5000),
});
export const contactEndpoint = "https://api.web3forms.com/submit";
// Web3Forms documents this as a public, browser-side form identifier, not a private API credential.
export const contactFormId = "5b4ae6df-586b-429e-a27c-2a45b0e29ab4";

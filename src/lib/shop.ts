/** The shop's WhatsApp number, as wa.me wants it: country code first, no plus sign */
export const WHATSAPP_NUMBER = "2349039911512";

const naira = new Intl.NumberFormat("en-NG", { maximumFractionDigits: 0 });

/** 32000 -> "₦32,000" */
export const formatNaira = (amount: number) => `₦${naira.format(amount)}`;

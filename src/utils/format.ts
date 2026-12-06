export function formatPKR(amount: number): string {
  return `Rs. ${new Intl.NumberFormat('en-PK').format(Math.round(amount))}`;
}

export function isValidPakistaniPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return /^03\d{9}$/.test(digits) || /^923\d{9}$/.test(digits);
}

export function normalizePhoneInput(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 4) return digits;
  return `${digits.slice(0, 4)}-${digits.slice(4)}`;
}

export function formatOrderDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-PK', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

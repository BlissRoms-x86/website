export function mailto(recipient: string, subject: string, body?: string) {
  const href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}`;
  return body === undefined ? href : `${href}&body=${encodeURIComponent(body)}`;
}

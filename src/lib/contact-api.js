export async function sendContactMessage({ name, email, subject, message }) {
  const response = await fetch('/api/contact', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      name,
      email,
      subject,
      message,
    }),
  });

  const payload = await response.json();
  if (!response.ok) {
    throw new Error(payload?.error || 'Failed to send contact message');
  }

  if (payload?.warning) {
    throw new Error(payload.warning);
  }

  return payload;
}

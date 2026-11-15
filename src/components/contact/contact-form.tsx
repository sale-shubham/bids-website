'use client';
import * as React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { API_URL } from '@/constants/urls';
import { contactSchema, type ContactValues } from './contact-schema';

type Errors = Partial<Record<keyof ContactValues, string>>;

const EMPTY: ContactValues = { name: '', email: '', subject: '', message: '' };

const fieldClass =
  'w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm shadow-soft outline-hidden transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 aria-invalid:border-destructive';

// Plain-fetch client island. POST {API}/contact is public (no credentials, no cookies);
// the API allows this site's origin in CORS. Error body shape:
// { success: false, error: { code, message } }. 429 = TOO_MANY_REQUESTS (5/hour/IP),
// 400 = validation (VALIDATION_ERROR).
export function ContactForm() {
  const [values, setValues] = React.useState<ContactValues>(EMPTY);
  const [errors, setErrors] = React.useState<Errors>({});
  const [status, setStatus] = React.useState<'idle' | 'sending' | 'sent'>('idle');
  const [failure, setFailure] = React.useState<string | null>(null);

  const set = (key: keyof ContactValues) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setValues((v) => ({ ...v, [key]: e.target.value }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFailure(null);
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof ContactValues;
        next[key] ??= issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    setStatus('sending');
    try {
      const res = await fetch(`${API_URL}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });
      if (res.ok) {
        setStatus('sent');
        return;
      }
      const body = (await res.json().catch(() => null)) as {
        error?: { code?: string; message?: string };
      } | null;
      const code = body?.error?.code;
      setFailure(
        res.status === 429 || code === 'TOO_MANY_REQUESTS'
          ? 'You have sent several messages recently. Please wait a little while before trying again.'
          : (body?.error?.message ?? 'Could not send your message. Please try again.'),
      );
    } catch {
      setFailure('Could not reach the server. Check your connection and try again.');
    }
    setStatus('idle');
  }

  if (status === 'sent') {
    return (
      <div
        role="status"
        className="flex flex-col items-center gap-3 rounded-2xl border bg-card p-10 text-center shadow-soft"
      >
        <CheckCircle2 className="h-12 w-12 text-success" aria-hidden />
        <h2 className="text-xl font-semibold">Message sent</h2>
        <p className="max-w-sm text-sm text-muted-foreground">
          Thanks for reaching out. We will reply to the email you provided as soon as we can.
        </p>
        <Button
          variant="outline"
          onClick={() => {
            setValues(EMPTY);
            setStatus('idle');
          }}
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5 rounded-2xl border bg-card p-6 shadow-soft sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Name" error={errors.name}>
          <input
            id="name"
            autoComplete="name"
            value={values.name}
            onChange={set('name')}
            aria-invalid={!!errors.name}
            className={fieldClass}
          />
        </Field>
        <Field id="email" label="Email" error={errors.email}>
          <input
            id="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={set('email')}
            aria-invalid={!!errors.email}
            className={fieldClass}
          />
        </Field>
      </div>
      <Field id="subject" label="Subject" error={errors.subject}>
        <input
          id="subject"
          value={values.subject}
          onChange={set('subject')}
          aria-invalid={!!errors.subject}
          className={fieldClass}
        />
      </Field>
      <Field id="message" label="Message" error={errors.message}>
        <textarea
          id="message"
          rows={6}
          value={values.message}
          onChange={set('message')}
          aria-invalid={!!errors.message}
          className={fieldClass}
        />
      </Field>
      {failure && (
        <p
          role="alert"
          className="rounded-lg border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive"
        >
          {failure}
        </p>
      )}
      <Button type="submit" variant="brand" size="lg" loading={status === 'sending'}>
        {status === 'sending' ? 'Sending...' : 'Send message'}
      </Button>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        {label} <span className="text-destructive">*</span>
      </label>
      {children}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}

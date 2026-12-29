"use client";

import Link from "next/link";
import { useRef, useState } from "react";

/*
 * Mock contact form (Shlomi's design, 2026-12-29). There is no backend
 * and no destination mailbox yet, so this form must never collect,
 * transmit or store personal data: submit is intercepted locally,
 * validation runs in the browser only, and the visitor is told clearly
 * — before and after pressing send — that nothing was sent or saved.
 */

type FieldName = "name" | "email" | "phone" | "order" | "subject" | "message";

const fields: {
  name: FieldName;
  label: string;
  placeholder: string;
  type: string;
  autoComplete?: string;
  required: boolean;
  textarea?: boolean;
}[] = [
  {
    name: "name",
    label: "שם מלא",
    placeholder: "שם מלא",
    type: "text",
    autoComplete: "name",
    required: true,
  },
  {
    name: "email",
    label: "כתובת דוא״ל",
    placeholder: "כתובת דוא״ל",
    type: "email",
    autoComplete: "email",
    required: true,
  },
  {
    name: "phone",
    label: "מספר טלפון",
    placeholder: "מספר טלפון",
    type: "tel",
    autoComplete: "tel",
    required: true,
  },
  {
    name: "order",
    label: "מספר הזמנה (לא חובה)",
    placeholder: "מספר הזמנה (לא חובה)",
    type: "text",
    required: false,
  },
  {
    name: "subject",
    label: "נושא הפנייה",
    placeholder: "נושא הפנייה",
    type: "text",
    required: true,
  },
  {
    name: "message",
    label: "תוכן ההודעה",
    placeholder: "תוכן ההודעה",
    type: "text",
    required: true,
    textarea: true,
  },
];

const mockNotice =
  "הדמיה עיצובית בלבד — הטופס טרם חובר. הפרטים שתזינו אינם נשלחים ואינם נשמרים.";

function validate(values: Record<FieldName, string>) {
  const errors: Partial<Record<FieldName, string>> = {};
  if (!values.name.trim()) errors.name = "יש להזין שם מלא.";
  if (!values.email.trim()) {
    errors.email = "יש להזין כתובת דוא״ל.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "כתובת הדוא״ל אינה תקינה.";
  }
  if (!values.phone.trim()) {
    errors.phone = "יש להזין מספר טלפון.";
  } else if (!/^\+?[\d\s-]{9,17}$/.test(values.phone.trim())) {
    errors.phone = "מספר הטלפון אינו תקין.";
  }
  if (!values.subject.trim()) errors.subject = "יש להזין נושא לפנייה.";
  if (!values.message.trim()) errors.message = "יש להזין תוכן הודעה.";
  return errors;
}

export default function ContactForm() {
  const [values, setValues] = useState<Record<FieldName, string>>({
    name: "",
    email: "",
    phone: "",
    order: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [status, setStatus] = useState("");
  const fieldRefs = useRef<Partial<Record<FieldName, HTMLElement | null>>>({});

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    // Mock only: never send or store anything.
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    const firstError = fields.find((field) => nextErrors[field.name]);
    if (firstError) {
      setStatus("יש לתקן את השדות המסומנים. לא נשלח דבר.");
      fieldRefs.current[firstError.name]?.focus();
      return;
    }
    setStatus(
      "זו הדמיה עיצובית — הטופס טרם חובר, ולכן ההודעה לא נשלחה והפרטים לא נשמרו.",
    );
  };

  const inputClass =
    "w-full border bg-white px-4 py-3.5 text-right text-base text-ink placeholder:text-[#8a857e]";

  return (
    <form noValidate onSubmit={onSubmit} aria-describedby="contact-mock-note">
      <p
        id="contact-mock-note"
        className="mb-6 border border-[#d9d5cf] bg-white/60 px-4 py-3 text-center text-sm leading-6 text-[#555]"
      >
        {mockNotice}
      </p>

      <div className="flex flex-col gap-4">
        {fields.map((field) => {
          const error = errors[field.name];
          const errorId = `contact-${field.name}-error`;
          const common = {
            id: `contact-${field.name}`,
            name: field.name,
            value: values[field.name],
            placeholder: field.placeholder,
            required: field.required,
            "aria-required": field.required,
            "aria-invalid": error ? true : undefined,
            "aria-describedby": error ? errorId : undefined,
            onChange: (
              event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
            ) => {
              setValues((current) => ({
                ...current,
                [field.name]: event.target.value,
              }));
              setErrors((current) => ({ ...current, [field.name]: undefined }));
            },
            className: `${inputClass} ${
              error ? "border-[#b3261e]" : "border-[#d9d5cf]"
            } ${field.textarea ? "min-h-36 resize-y" : ""}`,
          };
          return (
            <div key={field.name}>
              <label htmlFor={common.id} className="sr-only">
                {field.label}
                {field.required ? " (חובה)" : ""}
              </label>
              {field.textarea ? (
                <textarea
                  {...common}
                  rows={5}
                  ref={(node) => {
                    fieldRefs.current[field.name] = node;
                  }}
                />
              ) : (
                <input
                  {...common}
                  type={field.type}
                  autoComplete={field.autoComplete}
                  dir={field.name === "email" || field.name === "phone" ? "ltr" : undefined}
                  ref={(node) => {
                    fieldRefs.current[field.name] = node;
                  }}
                />
              )}
              {error ? (
                <p id={errorId} className="mt-1.5 text-sm text-[#b3261e]">
                  {error}
                </p>
              ) : null}
            </div>
          );
        })}
      </div>

      <p className="mt-6 text-center text-sm leading-6 text-[#555]">
        {mockNotice}{" "}
        <Link href="/privacy" className="underline">
          מדיניות הפרטיות
        </Link>
      </p>

      <button
        type="submit"
        className="mt-4 w-full cursor-pointer bg-[#171717] px-6 py-4 text-base text-white hover:bg-[#333]"
      >
        שליחת הודעה
      </button>

      <p aria-live="polite" className="mt-4 min-h-6 text-center text-sm leading-6">
        {status}
      </p>
    </form>
  );
}

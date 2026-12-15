"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

type CopyStatus = "idle" | "copying" | "copied" | "unavailable";

/*
 * The email row. With JavaScript it is a button that copies the address.
 * Without JavaScript, and after a copy that failed, it is a mail link.
 */
export default function CopyEmailButton({
  email,
  children,
}: {
  email: string;
  children?: ReactNode;
}) {
  const [hydrated, setHydrated] = useState(false);
  const [status, setStatus] = useState<CopyStatus>("idle");
  const fallbackLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    setHydrated(true);
  }, []);

  // The button had the focus. Give the focus to the link that replaces it.
  useEffect(() => {
    if (status === "unavailable") fallbackLink.current?.focus();
  }, [status]);

  const copyEmail = async () => {
    setStatus("copying");
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("unavailable");
    }
  };

  const label = (
    <>
      {children}
      <span className="link-label">{email}</span>
    </>
  );

  return (
    <div className="copy-email">
      {!hydrated || status === "unavailable" ? (
        <a ref={fallbackLink} href={`mailto:${email}`} className="contact-link">
          {label}
        </a>
      ) : (
        <button
          type="button"
          className="contact-link"
          aria-label={`Copy email address ${email}`}
          onClick={copyEmail}
          disabled={status === "copying"}
        >
          {label}
        </button>
      )}
      <p role="status">
        {status === "copied" && "Copied."}
        {status === "unavailable" && "Copy is unavailable. Use this email link."}
      </p>
    </div>
  );
}

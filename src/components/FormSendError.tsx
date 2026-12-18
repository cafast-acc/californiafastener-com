"use client";

import { SALES_EMAIL, SALES_PHONE_DISPLAY, SALES_PHONE_HREF } from "@/lib/formSubmit";

/**
 * Shown in place of a confirmation when a lead form's request never reached
 * Jotform (blocked, offline, or timed out). The visitor's typed details stay
 * in the form; this panel gives them three ways forward. Styles live in
 * cf-shared.css (.cf-send-error*).
 */
export function FormSendError({
  onRetry,
  retrying,
  mailtoHref,
  hasFiles = false,
}: {
  onRetry: () => void;
  retrying: boolean;
  mailtoHref: string;
  hasFiles?: boolean;
}) {
  return (
    <div className="cf-send-error" role="alert">
      <p className="cf-send-error-title">Your request didn&apos;t go through.</p>
      <p className="cf-send-error-body">
        Nothing was sent. That&apos;s usually a connection hiccup or a browser blocker. Your details
        are still filled in, so you can try again, email it to us, or call.
        {hasFiles && " If you email it, please attach your files to the email."}
      </p>
      <div className="cf-send-error-actions">
        <button type="button" className="cf-send-error-btn" onClick={onRetry} disabled={retrying}>
          {retrying ? "Trying again…" : "Try again"}
        </button>
        <a className="cf-send-error-btn cf-send-error-btn--ghost" href={mailtoHref}>
          Email it to us instead
        </a>
        <a className="cf-send-error-call no-swap" href={SALES_PHONE_HREF}>
          Call {SALES_PHONE_DISPLAY}
        </a>
      </div>
      <p className="cf-send-error-fine">Or write to {SALES_EMAIL}.</p>
    </div>
  );
}

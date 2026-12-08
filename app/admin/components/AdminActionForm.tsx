"use client";

import { useActionState, useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";
import type { AdminActionState } from "@/app/admin/actions";

type AdminAction = (state: AdminActionState, formData: FormData) => Promise<AdminActionState>;

type AdminActionFormProps = {
  action: AdminAction;
  children: React.ReactNode;
  className?: string;
  successReset?: boolean;
};

const initialState: AdminActionState = { ok: false, message: "", error: "" };

export function AdminActionForm({ action, children, className, successReset = false }: AdminActionFormProps) {
  const [state, formAction] = useActionState(action, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.ok && successReset) formRef.current?.reset();
  }, [state, successReset]);

  return (
    <form ref={formRef} className={className} action={formAction}>
      {children}
      {state.message || state.error ? (
        <div key={`${state.message}-${state.error}`} className={`admin-toast ${state.ok ? "admin-toast--success" : "admin-toast--error"}`} role={state.ok ? "status" : "alert"} aria-live={state.ok ? "polite" : "assertive"}>
          {state.ok ? state.message : state.error}
        </div>
      ) : null}
    </form>
  );
}

export function AdminSubmitButton({
  children,
  pendingText = "Saving...",
  className = "admin-button wide",
}: {
  children: React.ReactNode;
  pendingText?: string;
  className?: string;
}) {
  const { pending } = useFormStatus();

  return (
    <button className={className} type="submit" disabled={pending} aria-busy={pending}>
      {pending ? <span className="admin-spinner" aria-hidden="true" /> : null}
      {pending ? pendingText : children}
    </button>
  );
}

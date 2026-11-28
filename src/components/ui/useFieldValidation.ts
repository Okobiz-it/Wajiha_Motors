"use client";

import { useEffect, useRef } from "react";

/**
 * Attaches light-dismiss fallback for browsers lacking native `dialog.closedBy`
 * and syncs `showModal()` / `close()` with React boolean state.
 */
export function useModalDialog(isOpen: boolean, onClose: () => void) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      onClose();
    };

    dialog.addEventListener("close", handleClose);

    // Fallback for browsers without native closedby="any" support
    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    const handlePointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    const hasNativeClosedBy = "closedBy" in HTMLDialogElement.prototype;
    if (!hasNativeClosedBy) {
      dialog.addEventListener("pointerdown", handlePointerDown);
      dialog.addEventListener("pointerup", handlePointerUp);
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      if (!hasNativeClosedBy) {
        dialog.removeEventListener("pointerdown", handlePointerDown);
        dialog.removeEventListener("pointerup", handlePointerUp);
      }
    };
  }, [onClose]);

  return dialogRef;
}

/**
 * Syncs `aria-invalid` and `aria-describedby` (referencing `data-error`)
 * with `:user-invalid` after user interaction or submit attempt.
 */
export function useAfterInteractionValidation(formRef: React.RefObject<HTMLFormElement | null>, active = true) {
  useEffect(() => {
    const form = formRef.current;
    if (!form || !active) return;

    const controls = () =>
      Array.from(form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>("input, select, textarea"));

    const linkError = (el: HTMLElement, shown: boolean) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute("aria-describedby") || "")
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
      else el.removeAttribute("aria-describedby");
    };

    const supportsUserInvalid = typeof CSS !== "undefined" && CSS.supports("selector(:user-invalid)");

    const syncControl = (el: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement, forceCheck = false) => {
      const isInvalid = supportsUserInvalid
        ? el.matches(":user-invalid")
        : forceCheck
          ? !el.validity.valid
          : el.classList.contains("user-invalid-fallback") && !el.validity.valid;

      if (!supportsUserInvalid && forceCheck) {
        el.classList.toggle("user-invalid-fallback", !el.validity.valid);
        el.classList.toggle("user-valid-fallback", el.validity.valid);
      }

      el.setAttribute("aria-invalid", isInvalid ? "true" : "false");
      linkError(el, isInvalid);
    };

    controls().forEach((el) => {
      el.setAttribute("aria-invalid", "false");
      linkError(el, false);
    });

    const onBlur = (e: Event) => {
      const t = e.target as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
      if (t?.matches?.("input, select, textarea")) syncControl(t, true);
    };
    const onInput = (e: Event) => {
      const t = e.target as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
      if (t?.matches?.("input, select, textarea")) syncControl(t, false);
    };
    const onInvalid = (e: Event) => {
      const t = e.target as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
      if (t?.matches?.("input, select, textarea")) syncControl(t, true);
    };
    const onReset = () => {
      setTimeout(() => {
        controls().forEach((el) => {
          el.classList.remove("user-invalid-fallback", "user-valid-fallback");
          el.setAttribute("aria-invalid", "false");
          linkError(el, false);
        });
      });
    };

    form.addEventListener("blur", onBlur, true);
    form.addEventListener("input", onInput);
    form.addEventListener("change", onBlur, true);
    form.addEventListener("invalid", onInvalid, true);
    form.addEventListener("reset", onReset, true);

    return () => {
      form.removeEventListener("blur", onBlur, true);
      form.removeEventListener("input", onInput);
      form.removeEventListener("change", onBlur, true);
      form.removeEventListener("invalid", onInvalid, true);
      form.removeEventListener("reset", onReset, true);
    };
  }, [formRef, active]);
}

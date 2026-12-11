import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, MapPin, MessageSquareText, Send, X } from 'lucide-react';

interface DemoModalProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Native <dialog> walkthrough triggered by "Watch Demo" in the Hero section.
 * Uses showModal(), closedby="any", and a pointer-outside fallback per modern web guidance.
 */
export function DemoModal({ open, onClose }: DemoModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      onClose();
    };

    dialog.addEventListener('close', handleClose);

    // Fallback light-dismiss for browsers without <dialog closedby="any">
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

    const supportsClosedBy = 'closedBy' in HTMLDialogElement.prototype;
    if (!supportsClosedBy) {
      dialog.addEventListener('pointerdown', handlePointerDown);
      dialog.addEventListener('pointerup', handlePointerUp);
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      if (!supportsClosedBy) {
        dialog.removeEventListener('pointerdown', handlePointerDown);
        dialog.removeEventListener('pointerup', handlePointerUp);
      }
    };
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="demo-modal-title"
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      <div className="p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4 border-b border-[var(--civora-line-subtle)] pb-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--civora-bg-badge)] px-3 py-1 text-[12px] font-medium text-[var(--civora-green-accent)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--civora-green-accent)]" />
              CIVORA Platform Walkthrough
            </span>
            <h1
              id="demo-modal-title"
              className="mt-2.5 text-[22px] font-bold leading-tight text-[var(--civora-ink-primary)]"
            >
              From Citizen Report to Resolved City Infrastructure
            </h1>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close demo dialog"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--civora-line-hairline)] text-[var(--civora-ink-secondary)] hover:bg-[var(--civora-bg-canvas)] hover:text-[var(--civora-ink-primary)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <ol className="mt-5 space-y-4">
          <li className="flex items-start gap-3.5 rounded-xl border border-[var(--civora-line-subtle)] bg-[var(--civora-bg-surface)] p-4">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--civora-bg-badge)] text-[var(--civora-green-accent)]">
              <Send className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-[15px] font-semibold text-[var(--civora-ink-primary)]">
                1. Pinpoint the Area &amp; Problem
              </h2>
              <p className="mt-1 text-[14px] leading-[1.5] text-[var(--civora-ink-secondary)]">
                Select an issue like non-working streetlights or delayed electricity, choose your
                ward/street, and receive a live ticket ID immediately.
              </p>
            </div>
          </li>

          <li className="flex items-start gap-3.5 rounded-xl border border-[var(--civora-line-subtle)] bg-[var(--civora-bg-surface)] p-4">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--civora-bg-badge)] text-[var(--civora-green-accent)]">
              <MapPin className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-[15px] font-semibold text-[var(--civora-ink-primary)]">
                2. Showcase Area Hotspots Publicly
              </h2>
              <p className="mt-1 text-[14px] leading-[1.5] text-[var(--civora-ink-secondary)]">
                Residents in the same neighborhood can see active issues on the Track page and
                confirm they are affected—raising priority for the management team.
              </p>
            </div>
          </li>

          <li className="flex items-start gap-3.5 rounded-xl border border-[var(--civora-line-subtle)] bg-[var(--civora-bg-surface)] p-4">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--civora-bg-badge)] text-[var(--civora-green-accent)]">
              <MessageSquareText className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-[15px] font-semibold text-[var(--civora-ink-primary)]">
                3. Direct Management Updates &amp; Resolution
              </h2>
              <p className="mt-1 text-[14px] leading-[1.5] text-[var(--civora-ink-secondary)]">
                Municipal leads assign field crews, set ETAs, and post official updates directly
                into each report&apos;s timeline until verified resolved.
              </p>
            </div>
          </li>
        </ol>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--civora-line-subtle)] pt-4">
          <span className="inline-flex items-center gap-1.5 text-[13px] text-[var(--civora-ink-muted)]">
            <CheckCircle2 className="h-4 w-4 text-[var(--civora-green-accent)]" aria-hidden="true" />
            Try reporting or switching to the Management view anytime.
          </span>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="rounded-full border border-[var(--civora-line-hairline)] px-4 py-2 text-[14px] font-medium text-[var(--civora-ink-secondary)] hover:bg-[var(--civora-bg-canvas)]"
            >
              Close
            </button>
            <Link
              to="/report"
              onClick={() => dialogRef.current?.close()}
              className="rounded-full bg-[var(--civora-green-deep)] px-5 py-2 text-[14px] font-medium text-white hover:bg-[var(--civora-green-deep-hover)]"
            >
              Try Reporting Now
            </Link>
          </div>
        </div>
      </div>
    </dialog>
  );
}

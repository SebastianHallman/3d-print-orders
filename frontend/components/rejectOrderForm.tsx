import { useState, type FormEvent } from "react";

type RejectOrderFormProps = {
  isSaving: boolean;
  onSubmit: (reason: string) => void;
  onCancel: () => void;
};

export default function RejectOrderForm({ isSaving, onSubmit, onCancel }: RejectOrderFormProps) {
  const [reason, setReason] = useState("");
  const trimmedReason = reason.trim();

  function submitRejection(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (trimmedReason && !isSaving) onSubmit(trimmedReason);
  }

  return (
    <form className="grid w-full gap-3" onSubmit={submitRejection}>
      <label className="grid gap-1 text-sm">
        Reason for rejection
        <textarea
          className="rounded-md border border-foreground/40 bg-background px-3 py-2 text-foreground"
          rows={3}
          required
          disabled={isSaving}
          value={reason}
          onChange={(e) => setReason(e.currentTarget.value)}
        />
      </label>
      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={isSaving || !trimmedReason}
          className="rounded-md border border-rose bg-blush px-3 py-2 text-sm font-medium text-cocoa disabled:opacity-65"
        >
          Reject order
        </button>
        <button
          type="button"
          disabled={isSaving}
          onClick={onCancel}
          className="rounded-md border border-foreground/40 px-3 py-2 text-sm disabled:opacity-65"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

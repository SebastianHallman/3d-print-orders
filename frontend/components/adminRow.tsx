import { useState } from "react";
import type { Order } from "@/api/orders";
import RejectOrderForm from "./rejectOrderForm";

type AdminRowProps = {
  order: Order;
  onOrderStatusChanged: (id: number, status: string, rejectionReason?: string) => Promise<boolean>;
  onOrderDelete: (id: number) => void;
};

export default function AdminRow({ order, onOrderStatusChanged, onOrderDelete }: AdminRowProps) {
  const [isRejecting, setIsRejecting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const status = order.status.toUpperCase();
  const createdAt = order.createdAt ? new Date(order.createdAt) : null;

  async function saveStatus(nextStatus: string, reason?: string) {
    setIsSaving(true);
    try {
      const saved = await onOrderStatusChanged(order.id, nextStatus, reason);
      if (saved) setIsRejecting(false);
    } finally {
      setIsSaving(false);
    }
  }

  function changeStatus(nextStatus: string) {
    if (nextStatus === "REJECTED") {
      setIsRejecting(true);
      return;
    }

    setIsRejecting(false);
    if (nextStatus !== status) void saveStatus(nextStatus);
  }

  return (
    <li className="flex flex-wrap items-center justify-between gap-4 py-4">
      <div className="min-w-0 wrap-anywhere">
        <p className="font-semibold">{order.model}</p>
        <p>{order.customer}</p>
        {createdAt && Number.isFinite(createdAt.getTime()) && (
          <p className="text-sm">
            Created <time dateTime={createdAt.toISOString()}>{createdAt.toLocaleString()}</time>
          </p>
        )}
        {status === "REJECTED" && order.rejectionReason?.trim() && (
          <p className="whitespace-pre-wrap text-sm">Rejection reason: {order.rejectionReason}</p>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <label className="flex flex-wrap items-center gap-2 text-sm">
          Status
          <select
            value={isRejecting ? "REJECTED" : status}
            disabled={isSaving}
            className="rounded-md border border-foreground/40 bg-background px-3 py-2 text-foreground"
            onChange={(e) => changeStatus(e.currentTarget.value)}
          >
            <option value="QUEUED">Queued</option>
            <option value="PRINTING">Printing</option>
            <option value="COMPLETED">Completed</option>
            <option value="REJECTED">Rejected</option>
          </select>
        </label>
        <button
          type="button"
          aria-label={`Delete order ${order.id}`}
          disabled={isSaving}
          className="rounded-md border border-rose bg-blush px-3 py-2 text-sm font-medium text-cocoa disabled:opacity-65"
          onClick={() => onOrderDelete(order.id)}
        >
          Delete
        </button>
      </div>
      {isRejecting && (
        <RejectOrderForm
          isSaving={isSaving}
          onSubmit={(reason) => void saveStatus("REJECTED", reason)}
          onCancel={() => setIsRejecting(false)}
        />
      )}
    </li>
  );
}

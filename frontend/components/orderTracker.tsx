"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { getOrder, type OrderTrackingResponse } from "@/api/orders";

const steps = [
  { status: "QUEUED", label: "Queued", text: "Waiting for its turn on the printer." },
  { status: "PRINTING", label: "Printing", text: "On the printer right now." },
  { status: "COMPLETED", label: "Completed", text: "Done! Come and pick it up." },
];

type Result = { state: "found"; order: OrderTrackingResponse } | { state: "missing" } | { state: "error" };

export default function OrderTracker({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const orderId = Number(id);
  const validId = Number.isInteger(orderId) && orderId > 0;
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    if (!validId) return;
    const controller = new AbortController();
    getOrder(orderId, controller.signal)
      .then((order) => {
        if (controller.signal.aborted) return;
        setResult(order ? { state: "found", order } : { state: "missing" });
      })
      .catch(() => {
        if (!controller.signal.aborted) setResult({ state: "error" });
      });
    return () => controller.abort();
  }, [orderId, validId]);

  if (!validId || result?.state === "missing") {
    return (
      <p>
        We could not find that order. <Link className="underline" href="/">Back to the start page</Link>
      </p>
    );
  }
  if (result?.state === "error") return <p role="alert">Could not load the order right now. Try again later.</p>;
  if (!result) return <p role="status">Loading order…</p>;

  const { order } = result;
  const status = order.status.toUpperCase();
  const current = steps.findIndex((step) => step.status === status);
  const createdAt = order.createdAt ? new Date(order.createdAt) : null;

  return (
    <section aria-labelledby="order-heading" className="rounded-3xl bg-background p-6 text-foreground shadow-2xl sm:p-8">
      <p className="text-sm">Order #{order.id}</p>
      <h1 id="order-heading" className="mt-1 wrap-anywhere text-3xl font-bold">{order.model}</h1>
      {createdAt && Number.isFinite(createdAt.getTime()) && (
        <p className="mt-2 text-sm">
          Created <time dateTime={createdAt.toISOString()}>{createdAt.toLocaleString()}</time>
        </p>
      )}
      {status === "REJECTED" ? (
        <div className="mt-8">
          <h2 className="text-xl font-semibold">Order rejected</h2>
          {order.rejectionReason?.trim() && (
            <p className="mt-2 whitespace-pre-wrap wrap-anywhere">{order.rejectionReason}</p>
          )}
        </div>
      ) : (
        <ol className="mt-8 grid gap-4">
          {steps.map((step, i) => {
            const done = i <= current;
            return (
              <li
                key={step.status}
                aria-current={i === current ? "step" : undefined}
                className={`flex items-start gap-4 ${done ? "" : "opacity-50"}`}
              >
                <span
                  aria-hidden="true"
                  className={`grid size-10 shrink-0 place-items-center rounded-full border font-bold ${
                    done ? "border-cocoa bg-pistachio text-cocoa" : "border-foreground/40"
                  }`}
                >
                  {i + 1}
                </span>
                <span>
                  <span className="block text-xl font-semibold">{step.label}</span>
                  <span className="block">{step.text}</span>
                </span>
              </li>
            );
          })}
        </ol>
      )}
      <Link
        href="/"
        className="mt-8 inline-block rounded-md border border-cocoa bg-pistachio px-4 py-2 font-medium text-cocoa hover:bg-blush"
      >
        Order something else
      </Link>
    </section>
  );
}

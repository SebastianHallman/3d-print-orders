const steps = [
  { title: "Order", text: "Fill in the form with your name and what you want printed." },
  { title: "Sebbe prints", text: "Your order goes in the queue and ends up on the printer." },
  { title: "Pick it up", text: "Come and get it when it is done. A hug as payment is fine." },
];

export default function HowItWorks() {
  return (
    <section aria-labelledby="how-heading" className="mx-auto max-w-7xl px-5 pb-12 sm:px-10 lg:px-16">
      <h2 id="how-heading" className="mb-6 text-3xl font-bold">How it works</h2>
      <ol className="grid gap-3 md:grid-cols-3 md:gap-5">
        {steps.map((step, i) => (
          <li key={step.title} className="rounded-2xl border border-foreground/15 p-6">
            <span aria-hidden="true" className="grid size-10 place-items-center rounded-full bg-pistachio font-bold text-cocoa">
              {i + 1}
            </span>
            <p className="mt-4 mb-1 text-xl font-semibold">{step.title}</p>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

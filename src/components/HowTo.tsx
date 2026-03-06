export default function HowTo() {
  const steps = [
    {
      num: "1",
      title: "Enter the Website URL",
      desc: "Type or paste the URL of any publicly accessible webpage you want to screenshot into the input field above.",
    },
    {
      num: "2",
      title: "Customize Your Capture",
      desc: "Pick a viewport width \u2014 mobile (320px), tablet (768px), desktop (1280px), or Full HD (1920px). Toggle full-page mode for long pages.",
    },
    {
      num: "3",
      title: "Capture & Download PNG",
      desc: "Click Capture and our screenshot generator renders the page in a real browser. Download your pixel-perfect PNG screenshot instantly \u2014 no watermarks.",
    },
  ];

  return (
    <section className="px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-2 text-center text-3xl font-bold tracking-tight text-gray-900">
          How to Screenshot a Website Online — Free &amp; Instant
        </h2>
        <p className="mb-10 text-center text-gray-500">
          Capture any webpage in three simple steps with our free screenshot tool.
        </p>
        <div className="grid gap-8 sm:grid-cols-3">
          {steps.map((s) => (
            <div key={s.num} className="text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-violet-100 text-lg font-bold text-violet-700">
                {s.num}
              </div>
              <h3 className="mb-2 text-lg font-semibold text-gray-900">{s.title}</h3>
              <p className="text-sm leading-relaxed text-gray-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

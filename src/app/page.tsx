"use client";

import { FormEvent, useState } from "react";

const trustItems = [
  "Mobile service",
  "Local Central Valley detailer",
  "Interior reset packages",
  "Quote requests answered quickly",
];

const includedItems = [
  "Vacuum seats, carpets, and floor mats",
  "Wipe down dashboard, console, doors, and trim",
  "Cup holders and crevice cleaning",
  "Interior glass cleaning",
  "Light stain attention",
  "Odor refresh",
  "Final inspection",
];

const beforeAfterCards = [
  {
    title: "Family SUV Interior",
    caption: "Demo photo slots for seats, mats, and high-traffic family messes.",
  },
  {
    title: "Daily Driver Refresh",
    caption: "Replace with real customer photos that show the everyday reset.",
  },
  {
    title: "Work Truck Cleanup",
    caption: "A clear before and after area for dirt, dust, and jobsite wear.",
  },
];

const steps = [
  {
    title: "Send your vehicle details",
    body: "Tell us your vehicle type, condition, and location.",
  },
  {
    title: "Get a quote",
    body: "We confirm the package, price range, and available times.",
  },
  {
    title: "We come to you",
    body: "Your vehicle gets cleaned at your home, work, or another approved location.",
  },
  {
    title: "Enjoy the reset",
    body: "Step back into a cleaner, fresher vehicle.",
  },
];

const adHooks = [
  "Your car's interior does not need a miracle. It needs two focused hours and someone who knows what they're doing.",
  "Fresno drivers: if your vehicle has become a rolling snack cabinet, we can help.",
  "Interior Reset Detail starting at $149. We come to you in Fresno, Clovis, and nearby areas.",
];

const followUpMessages = [
  "Thanks for reaching out! Can you send a few photos of the vehicle interior so we can confirm the best package and price range?",
  "We have openings this week for mobile detailing in the Fresno/Clovis area. Would morning or afternoon work better for you?",
  "Just checking in - would you still like help getting your vehicle cleaned up this week?",
];

function scrollToQuote() {
  document.getElementById("quote")?.scrollIntoView({ behavior: "smooth" });
}

function scrollToOffer() {
  document.getElementById("included")?.scrollIntoView({ behavior: "smooth" });
}

export default function Home() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="min-h-screen bg-[#f8f7f2] text-[#202725]">
      <section className="relative overflow-hidden border-b border-[#e6e0d4] bg-[#fbfaf6]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-10 sm:px-8 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:py-16">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d8e6df] bg-white px-3 py-1 text-sm font-medium text-[#2d6654]">
              Valley Shine Mobile Detailing
            </div>
            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.02] tracking-normal text-[#17201d] sm:text-6xl lg:text-7xl">
              Mobile Car Detailing That Comes To You
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#53605b] sm:text-xl">
              Get your vehicle cleaned, refreshed, and road-ready without
              leaving your driveway. Valley Shine Mobile Detailing serves
              Fresno, Clovis, and nearby Central Valley areas.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={scrollToQuote}
                className="rounded-md bg-[#19765c] px-6 py-4 text-base font-semibold text-white shadow-sm transition hover:bg-[#135d49]"
              >
                Request a Quote
              </button>
              <button
                onClick={scrollToOffer}
                className="rounded-md border border-[#bfc9c3] bg-white px-6 py-4 text-base font-semibold text-[#1d2a26] transition hover:border-[#19765c] hover:text-[#19765c]"
              >
                See What&apos;s Included
              </button>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-3 text-sm font-medium text-[#3f4b47] sm:grid-cols-4">
              {["Starting at $149", "Fresno & Clovis area", "Interior and exterior options", "Mobile service"].map(
                (item) => (
                  <div
                    key={item}
                    className="rounded-md border border-[#e2ddd2] bg-white px-4 py-3"
                  >
                    {item}
                  </div>
                ),
              )}
            </div>
          </div>

          <div className="rounded-lg border border-[#d7e1dc] bg-white p-4 shadow-[0_24px_60px_rgba(31,41,37,0.12)]">
            <div className="flex min-h-[360px] flex-col justify-between overflow-hidden rounded-md bg-[#dfe8e4] p-5 sm:min-h-[480px]">
              <div className="flex items-center justify-between text-sm font-semibold text-[#36564d]">
                <span>Clean interior demo visual</span>
                <span>Mobile detail</span>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex h-44 items-center justify-center rounded-md border border-dashed border-[#8da59c] bg-[#cfdad5] text-center text-lg font-semibold text-[#40554e]">
                  Before
                </div>
                <div className="flex h-44 items-center justify-center rounded-md bg-[#f8fffb] text-center text-lg font-semibold text-[#19765c] shadow-sm">
                  After
                </div>
              </div>
              <div className="rounded-md bg-white/90 p-5">
                <p className="text-2xl font-semibold text-[#17201d]">
                  Before/After Photo Area
                </p>
                <p className="mt-2 text-sm leading-6 text-[#5a6661]">
                  Placeholder for real Valley Shine customer photos once the
                  business is ready to publish.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#e6e0d4] bg-white">
        <div className="mx-auto grid max-w-7xl gap-3 px-5 py-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
          {trustItems.map((item) => (
            <div
              key={item}
              className="flex items-center gap-3 text-sm font-semibold text-[#34403c]"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-[#19765c]" />
              {item}
            </div>
          ))}
        </div>
      </section>

      <section id="included" className="bg-[#f8f7f2] py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#19765c]">
              Main offer
            </p>
            <h2 className="mt-3 text-4xl font-semibold text-[#17201d] sm:text-5xl">
              Interior Reset Detail - Starting at $149
            </h2>
            <p className="mt-6 text-lg leading-8 text-[#53605b]">
              Your car&apos;s interior does not need a miracle. It needs
              focused attention, the right tools, and someone who knows how to
              bring it back to life.
            </p>
            <p className="mt-4 text-lg leading-8 text-[#53605b]">
              This package is built for daily drivers, family vehicles, work
              cars, and anyone tired of crumbs, dust, pet hair, stains, and
              mystery console stickiness. We do not judge. We clean.
            </p>
            <button
              onClick={scrollToQuote}
              className="mt-8 rounded-md bg-[#19765c] px-6 py-4 font-semibold text-white transition hover:bg-[#135d49]"
            >
              Request My Quote
            </button>
          </div>
          <div className="rounded-lg border border-[#e0dbd0] bg-white p-5 shadow-sm">
            <div className="grid gap-3 sm:grid-cols-2">
              {includedItems.map((item) => (
                <div
                  key={item}
                  className="rounded-md bg-[#f8f7f2] px-4 py-4 text-sm font-medium text-[#34403c]"
                >
                  <span className="mr-2 text-[#19765c]">+</span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-3xl">
            <h2 className="text-4xl font-semibold text-[#17201d] sm:text-5xl">
              See The Difference A Good Detail Makes
            </h2>
            <p className="mt-4 text-lg leading-8 text-[#53605b]">
              Demo placeholders make the page show-ready now and can be
              replaced with real customer photos later.
            </p>
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {beforeAfterCards.map((card) => (
              <article
                key={card.title}
                className="rounded-lg border border-[#e0dbd0] bg-[#fbfaf6] p-4"
              >
                <h3 className="text-xl font-semibold text-[#17201d]">
                  {card.title}
                </h3>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="flex aspect-[4/3] items-center justify-center rounded-md border border-dashed border-[#b6aaa0] bg-[#eee8df] text-sm font-semibold text-[#6f6257]">
                    Before placeholder
                  </div>
                  <div className="flex aspect-[4/3] items-center justify-center rounded-md bg-[#e4f3ed] text-sm font-semibold text-[#19765c]">
                    After placeholder
                  </div>
                </div>
                <p className="mt-4 text-sm leading-6 text-[#5a6661]">
                  {card.caption}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f8f7f2] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-4xl font-semibold text-[#17201d] sm:text-5xl">
            Simple Booking. No Guesswork.
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <article
                key={step.title}
                className="rounded-lg border border-[#e0dbd0] bg-white p-5"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-md bg-[#19765c] text-sm font-bold text-white">
                  {index + 1}
                </div>
                <h3 className="mt-5 text-xl font-semibold text-[#17201d]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#5a6661]">
                  {step.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="quote" className="bg-white py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#19765c]">
              Quote request
            </p>
            <h2 className="mt-3 text-4xl font-semibold text-[#17201d] sm:text-5xl">
              Request A Quote
            </h2>
            <p className="mt-5 text-lg leading-8 text-[#53605b]">
              Share the basics and Valley Shine can confirm the right package,
              price range, and timing.
            </p>
          </div>
          <form
            onSubmit={handleSubmit}
            className="rounded-lg border border-[#dfe3df] bg-[#fbfaf6] p-5 shadow-sm sm:p-6"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-semibold text-[#34403c]">
                Name
                <input required className="field" name="name" />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-[#34403c]">
                Phone
                <input required className="field" name="phone" type="tel" />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-[#34403c]">
                Email
                <input className="field" name="email" type="email" />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-[#34403c]">
                Vehicle type
                <input className="field" name="vehicle" />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-[#34403c]">
                City/service area
                <input className="field" name="city" />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-[#34403c]">
                Preferred day/time
                <input className="field" name="time" />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-[#34403c] sm:col-span-2">
                What do you need cleaned?
                <textarea className="field min-h-28 resize-y" name="needs" />
              </label>
            </div>
            <div className="mt-4 rounded-md border border-dashed border-[#b9c5bf] bg-white p-4 text-sm font-medium text-[#5a6661]">
              Photos can be sent by text after submitting.
            </div>
            <button
              type="submit"
              className="mt-5 w-full rounded-md bg-[#19765c] px-6 py-4 font-semibold text-white transition hover:bg-[#135d49]"
            >
              Send Quote Request
            </button>
            {submitted ? (
              <p className="mt-4 rounded-md bg-[#e4f3ed] p-4 text-sm font-semibold leading-6 text-[#155b48]">
                Thanks! This is a demo form. On a real page, this request would
                be sent directly to the business owner.
              </p>
            ) : null}
          </form>
        </div>
      </section>

      <section className="bg-[#f8f7f2] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-4xl font-semibold text-[#17201d] sm:text-5xl">
            Example Facebook Post Copy
          </h2>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {adHooks.map((hook, index) => (
              <article
                key={hook}
                className="rounded-lg border border-[#e0dbd0] bg-white p-5"
              >
                <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#19765c]">
                  Hook {index + 1}
                </p>
                <p className="mt-4 text-lg leading-8 text-[#34403c]">{hook}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 rounded-md bg-white p-4 text-sm leading-6 text-[#5a6661]">
            This section is included to show how ServicePilot AI can provide
            ready-to-use marketing copy with each booking page.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-4xl font-semibold text-[#17201d] sm:text-5xl">
            Example Follow-Up Messages
          </h2>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {followUpMessages.map((message, index) => (
              <article
                key={message}
                className="rounded-lg border border-[#e0dbd0] bg-[#fbfaf6] p-5"
              >
                <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#19765c]">
                  Message {index + 1}
                </p>
                <p className="mt-4 text-base leading-7 text-[#34403c]">
                  {message}
                </p>
              </article>
            ))}
          </div>
          <p className="mt-6 rounded-md bg-[#f8f7f2] p-4 text-sm leading-6 text-[#5a6661]">
            These messages help turn quote requests into actual bookings.
          </p>
        </div>
      </section>

      <section className="bg-[#17201d] px-5 py-16 text-white sm:px-8 sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <h2 className="text-4xl font-semibold sm:text-5xl">
              Ready For A Cleaner Vehicle?
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-[#d2ddd8]">
              Request a quote today and we&apos;ll help you choose the right
              detail package for your vehicle.
            </p>
          </div>
          <button
            onClick={scrollToQuote}
            className="w-full rounded-md bg-white px-6 py-4 font-semibold text-[#17201d] transition hover:bg-[#e4f3ed] sm:w-auto"
          >
            Request A Quote
          </button>
        </div>
      </section>
    </main>
  );
}

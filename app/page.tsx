import ExperienceItem from "@/components/ExperienceItem";

const beliefs = [
  {
    belief: "Enthusiasm matters!",
    reasons: ["It's much easier to work on things that are exciting to you"],
  },
  {
    belief: "It's important to do things fast",
    reasons: [
      "You learn more per unit time, because you meet real use cases and feedback sooner",
      "Going fast makes you prioritise and focus on what really matters",
    ],
  },
  {
    belief: "Lean teams are better",
    reasons: [
      "Faster decisions, fewer meetings, more fun",
      "A team of great individuals, empowered to make decisions and exercise their judgment, wins consistently",
    ],
  },
  {
    belief: "Successful people move on from setbacks fast",
    reasons: [
      "They know they have to move on one day anyway, so they focus on what's next right away",
    ],
  },
];

export default function HomePage() {
  return (
    <div className="max-w-2xl">
      <section className="mb-12">
        <p className="leading-relaxed">
          Senior Product Manager at{" "}
          <a href="https://blinkit.com" target="_blank" rel="noopener noreferrer" className="text-link">
            Blinkit
          </a>
          , working on supply chain: first mile, brand experience, and payments.
          With hands-on experience across quick-commerce and fintech, I thrive at the
          intersection of strategy, people, and execution, bringing clarity to define
          what to build and the grit to see it through.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-semibold mb-2">Experience</h2>
        <div>
          <ExperienceItem
            years="2024 – now"
            role="Senior Product Manager"
            company="Blinkit"
            description="Building supply chain products: first mile operations, brand experience, and merchant payments."
          />

          <ExperienceItem
            years="2021 – 2024"
            role="Senior Product Manager"
            company="PayU"
            description={
              <>
                Growth and core payments: $2Bn GTV across affordability & EMI,
                loyalty & offers, and frictionless card payments.
              </>
            }
          />

          <ExperienceItem
            years="2020 – 2021"
            role="Associate Product Manager"
            company="Cashfree Payments"
            description="Payments infrastructure: payouts at 99.5% success rate, India's first RBI-cohort cross-border MVP, and Banking as a Service launch."
          />

          <ExperienceItem
            years="2018"
            role="Summer Research Intern"
            company="ISCTE Business School, Lisbon"
            description={
              <>
                Research on Indian e-commerce with{" "}
                <a
                  href="https://www.linkedin.com/in/paulo-rita/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                >
                  Prof. Paulo Rita
                </a>{" "}
                and{" "}
                <a
                  href="https://www.linkedin.com/in/fernando-batista-a26a78b/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                >
                  Prof. Fernando Batista
                </a>
                , comparing Amazon and Flipkart on consumer engagement, social media
                strategy, and business models.
              </>
            }
          />
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-lg font-semibold mb-2">Things I believe</h2>
        <ul className="list-disc pl-5 space-y-3">
          {beliefs.map(({ belief, reasons }) => (
            <li key={belief}>
              {belief}
              <ul className="list-[circle] pl-5 mt-1 text-sm" style={{ color: "var(--color-muted)" }}>
                {reasons.map((reason) => (
                  <li key={reason}>{reason}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

    </div>
  );
}

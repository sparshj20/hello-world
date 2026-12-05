import Link from "next/link";
import ExperienceItem from "@/components/ExperienceItem";

const beliefs = [
  {
    belief: "Enthusiasm matters!",
    reasons: ["It's much easier to work on things that are exciting to you"],
  },
  {
    belief: "It's important to do things fast",
    reasons: [
      "You learn more per unit time, because you understand real use cases and feedback sooner",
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
      <section className="mb-12 space-y-4 leading-relaxed">
        <p>
          I&apos;m a product enthusiast and a builder. With hands-on experience across
          quick-commerce and fintech, I thrive at the intersection of strategy, people,
          and execution, bringing clarity to define what to build and the grit to see
          it through.
        </p>
        <p>
          Most recently, I was a Senior Product Manager at{" "}
          <a href="https://blinkit.com" target="_blank" rel="noopener noreferrer" className="text-link">
            Blinkit
          </a>
          , working on supply chain: first mile, brand experience, and payments. Now I
          advise{" "}
          <a href="https://ouru.ai" target="_blank" rel="noopener noreferrer" className="text-link">
            Ouru AI
          </a>
          , a <strong>voice-first family AI assistant</strong>, and build AI tools for
          problems I run into, like{" "}
          <Link href="/misc/loop" className="text-link">
            Loop
          </Link>
          . I believe the next big shift is software that acts for people, and
          that&apos;s where I want to build next: agentic commerce, payments, and
          assistants.
        </p>
        <p>
          Outside work, I travel, take{" "}
          <Link href="/misc" className="text-link">
            photos
          </Link>
          , and follow the Premier League.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-semibold mb-2">Experience</h2>
        <div>
          <ExperienceItem
            years="2026 – now"
            role="Product Advisor"
            company="Ouru AI"
            description="Helping build a voice-first AI assistant for families."
          />

          <ExperienceItem
            years="2024 – 2026"
            role="Senior Product Manager"
            company="Blinkit"
            description="Built products for the suppliers who stock Blinkit's warehouses. Launched an AI system that reads 22,500 invoices a day, and got suppliers paid on time far more often."
          />

          <ExperienceItem
            years="2021 – 2024"
            role="Senior Product Manager"
            company="PayU"
            description="Led a team of 2 PMs and 8 engineers that grew PayU's EMI and affordability business from $1.5B to $2.1B a year. Won the PayU LEAP Award in 2024."
          />

          <ExperienceItem
            years="2020 – 2021"
            role="Associate Product Manager"
            company="Cashfree Payments"
            description="Scaled Cashfree's payouts product to about 1 million transactions a day. Joined as a Product Analyst and was promoted to Associate Product Manager in 8 months."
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

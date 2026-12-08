import { FloatingShape } from "@/components/floating-shape";

const goals = [
  {
    number: 1,
    text: "Become a Fullstack Developer.",
    color: "lilac",
  },
  {
    number: 2,
    text: "Build AI-agent-based applications that solve real-world problems.",
    color: "amber",
  },
  {
    number: 3,
    text: "Become a businessman in the IT world, my biggest goal.",
    color: "green",
  },
];

export function Goals() {
  return (
    <section id="goals" className="goals" aria-labelledby="goals-title">
      <div className="container">
        <p className="section-label goals__label">Goals &amp; Vision</p>
        <h2 id="goals-title" className="section-heading goals__heading">
          Where I&apos;m heading.
        </h2>

        <ol className="goals__grid">
          {goals.map((goal) => (
            <li key={goal.number}>
              <span className={`goals__number goals__number--${goal.color}`}>
                {goal.number}
              </span>
              <p>{goal.text}</p>
            </li>
          ))}
        </ol>

        <p className="goals__note">
          I am highly interested in Crypto Trading and Web Development, and I
          intend to keep growing in Computer Science.
        </p>
      </div>

      <FloatingShape
        type="flower"
        color="sky"
        className="goals__shape"
      />
    </section>
  );
}

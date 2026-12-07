const toolkit = [
  {
    title: "Front end",
    items: ["React", "TypeScript", "JavaScript", "Next.js", "Tailwind CSS", "HTML and CSS"],
  },
  {
    title: "Back end",
    items: ["Node.js", "Express", "Supabase", "PostgreSQL", "MongoDB", "Firebase"],
  },
  { title: "Also", items: ["Python", "Java", "Git and GitHub"] },
];

const values = [
  "Clean code that's easy to maintain",
  "Design that starts with the user",
  "Always learning something new",
  "Working closely with my team",
];

const About = () => (
  <section id="about" className="section">
    <div className="page">
      <h2 className="h2 reveal">About me</h2>
      <p className="reveal mt-8 max-w-[30ch] text-[clamp(1.5rem,1.1rem+1.6vw,2.25rem)] leading-[1.25] font-medium tracking-[-0.02em]">
        I like building apps that are easy to use, and solving the tricky
        problems behind them, like realtime sync in Collaboard.
      </p>

      <div className="mt-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
        {toolkit.map((group) => (
          <div key={group.title} className="lg:col-span-3">
            <h3 className="text-sm font-medium text-muted-foreground">{group.title}</h3>
            <ul className="mt-4 space-y-1.5 text-lg">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
        <aside className="note self-start p-6 [--tilt:2.5deg] sm:max-w-sm lg:col-span-3 lg:max-w-none">
          <h3 className="font-semibold">How I work</h3>
          <ul className="mt-3 space-y-2 text-[15px] leading-snug">
            {values.map((value) => (
              <li key={value}>{value}</li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  </section>
);

export default About;

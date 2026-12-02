const skills = [
  {
    name: "HTML",
    icon: "</>",
    color: "from-orange-500 to-amber-600 text-white",
  },
  {
    name: "CSS",
    icon: "#",
    color: "from-blue-500 to-indigo-600 text-white",
  },
  {
    name: "JavaScript",
    icon: "JS",
    color: "from-amber-400 to-yellow-500 text-white",
  },
  {
    name: "React",
    icon: "⚛",
    color: "from-cyan-400 to-blue-500 text-white",
  },
  {
    name: "Next.js",
    icon: "N",
    color: "from-zinc-700 to-zinc-900 text-white dark:from-zinc-100 dark:to-zinc-300 dark:text-zinc-900",
  },
  {
    name: "Angular",
    icon: "A",
    color: "from-red-500 to-rose-600 text-white",
  },
  {
    name: "Node.js",
    icon: "⬢",
    color: "from-emerald-500 to-green-600 text-white",
  },
  {
    name: "PHP",
    icon: "PHP",
    color: "from-indigo-500 to-purple-600 text-white",
  },
  {
    name: "Python",
    icon: "Py",
    color: "from-sky-500 to-amber-500 text-white",
  },
  {
    name: "Tailwind CSS",
    icon: "TW",
    color: "from-teal-400 to-cyan-500 text-white",
  },
  {
    name: "Bootstrap",
    icon: "B",
    color: "from-purple-600 to-violet-700 text-white",
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-card-bg/50" aria-labelledby="skills-heading">
      <div className="mx-auto max-w-5xl">
        <h2 id="skills-heading" className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground text-center">
          Competenze
        </h2>
        <div className="mt-2 mx-auto w-16 h-1 rounded-full bg-blue-600 dark:bg-blue-400" aria-hidden="true" />

        <div className="mt-12 flex flex-wrap justify-center gap-4 sm:gap-6">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="skill-card group flex flex-col items-center justify-center w-[calc(50%-0.5rem)] sm:w-[calc(33.333%-1rem)] md:w-[calc(25%-1.2rem)] lg:w-[130px] flex-grow lg:flex-grow-0 rounded-2xl border border-card-border bg-background p-6 text-center transition-all hover:border-blue-500/40 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-500/5"
            >
              <div
                aria-hidden="true"
                className={`flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br ${skill.color} font-bold text-lg shadow-md group-hover:scale-110 transition-transform duration-300`}
              >
                {skill.icon}
              </div>
              <h3 className="mt-4 text-base font-semibold text-foreground group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {skill.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

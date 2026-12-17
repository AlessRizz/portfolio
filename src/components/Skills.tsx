import {
  AngularIcon,
  BootstrapIcon,
  CssIcon,
  HtmlIcon,
  JavaScriptIcon,
  NextJsIcon,
  NodeJsIcon,
  PhpIcon,
  PythonIcon,
  ReactIcon,
  TailwindIcon,
} from "./SkillIcons";

const skills = [
  { name: "HTML", Icon: HtmlIcon },
  { name: "CSS", Icon: CssIcon },
  { name: "JavaScript", Icon: JavaScriptIcon },
  { name: "React", Icon: ReactIcon },
  { name: "Next.js", Icon: NextJsIcon },
  { name: "Angular", Icon: AngularIcon },
  { name: "Node.js", Icon: NodeJsIcon },
  { name: "PHP", Icon: PhpIcon },
  { name: "Python", Icon: PythonIcon },
  { name: "Tailwind CSS", Icon: TailwindIcon },
  { name: "Bootstrap", Icon: BootstrapIcon },
];

export default function Skills() {
  return (
    <section id="skills" tabIndex={-1} className="py-24 px-6 bg-card-bg/50 focus:outline-none" aria-labelledby="skills-heading">
      <div className="mx-auto max-w-5xl">
        <h2 id="skills-heading" className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground text-center">
          Competenze
        </h2>
        <div className="mt-2 mx-auto w-16 h-1 rounded-full bg-accent" aria-hidden="true" />

        <ul role="list" className="mt-12 flex flex-wrap justify-center gap-4 sm:gap-6">
          {skills.map(({ name, Icon }) => (
            <li
              key={name}
              className="group flex flex-col items-center justify-center w-[calc(50%-0.5rem)] sm:w-[calc(33.333%-1rem)] md:w-[calc(25%-1.2rem)] lg:w-auto lg:min-w-32.5 rounded-2xl border border-card-border bg-background p-6 text-center transition-[transform,border-color,box-shadow] duration-200 hover:border-accent hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-500/5 motion-reduce:transition-[border-color,box-shadow] motion-reduce:hover:translate-y-0"
            >
              <div
                aria-hidden="true"
                className="flex items-center justify-center w-14 h-14 rounded-2xl bg-card-bg border border-card-border/80 shadow-sm group-hover:scale-110 transition-transform duration-300 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              >
                <Icon />
              </div>
              <span className="mt-4 text-base font-semibold text-foreground group-hover:text-accent transition-colors">
                {name}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

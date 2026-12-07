import { Facebook, Github, Linkedin } from "lucide-react";

const EMAIL = "axel.jansson.ahlen@gmail.com";

const socials = [
  { label: "GitHub", href: "https://github.com/Ackemannen", Icon: Github },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/axel-jansson-%C3%A5hl%C3%A9n-3965b8329/",
    Icon: Linkedin,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=100006313607491&locale=sv_SE",
    Icon: Facebook,
  },
];

const Contact = () => (
  <section id="contact" className="section">
    <div className="page">
      <h2 className="h2 reveal">Leave me a note</h2>
      <p className="mt-6 max-w-[38ch] text-lg leading-relaxed text-muted-foreground">
        Have a role or a project in mind? Email me and I'll get back to you.
      </p>
      <a
        href={`mailto:${EMAIL}`}
        className="link mt-10 inline-block text-[clamp(1.375rem,0.9rem+2.4vw,3rem)] font-semibold tracking-[-0.03em] decoration-2 [overflow-wrap:anywhere]"
      >
        {EMAIL}
      </a>
      <p className="mt-3 text-muted-foreground">Based in Norrköping, Sweden</p>
      <ul className="mt-10 flex flex-wrap gap-3">
        {socials.map(({ label, href, Icon }) => (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-md border px-4 text-sm font-medium transition-colors hover:border-foreground/40 hover:bg-surface"
            >
              <Icon className="size-4" /> {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Contact;

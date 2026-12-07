const links = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const Navigation = () => (
  <header className="sticky top-0 z-20 bg-background/80 backdrop-blur-md">
    <nav
      aria-label="Primary"
      className="page flex h-16 items-center justify-between gap-6 text-sm sm:text-[15px]"
    >
      <a href="#hero" className="font-semibold tracking-tight">
        Axel Jansson Åhlén
      </a>
      <ul className="flex items-center gap-4 sm:gap-8">
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  </header>
);

export default Navigation;

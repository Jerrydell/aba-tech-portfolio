import { site } from "@/data/site";

export function Footer() {
  const links = [["GitHub", site.github], ["LinkedIn", site.linkedin], ["Email", `mailto:${site.email}`], ["Back to top", "#top"]];
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {site.brand}. {site.tagline}</p>
        <ul className="flex flex-wrap gap-x-5">
          {links.map(([label, href]) => (
            <li key={label}><a href={href} className="block py-2 hover:text-accent">{label}</a></li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

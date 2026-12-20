import { ExternalLink } from './SiteLayout';

const projects = [
  {
    name: 'Scrumbop',
    href: 'https://scrumbop.com/',
    icon: '/assets/scrumbop-favicon.svg',
    iconClassName: 'project-icon',
    description: 'Scrumbop is a casual sports simulation for people too busy for real sports.',
  },
  {
    name: 'Primetime Mine',
    href: 'https://primetimemine.com/',
    icon: '/assets/primetime-favicon.svg',
    iconClassName: 'project-icon',
    description:
      'A quixotic campaign to revive primetime television. Build and share your own weekly TV schedule.',
  },
  {
    name: 'Minwell',
    href: 'https://github.com/klenwell/minwell',
    icon: '/assets/white-rabbit.gif',
    iconClassName: 'project-icon rabbit-icon',
    description:
      'This site is an open exploration of how to build software quickly and maintainably with AI agents.',
  },
];

export function RecentProjects() {
  return (
    <section id="projects" tabIndex={-1} className="section-block">
      <h2>Recent projects</h2>
      <div className="projects">
        {projects.map((project) => (
          <article key={project.name}>
            <h3>
              <ExternalLink href={project.href}>
                <img
                  className={project.iconClassName}
                  src={project.icon}
                  alt=""
                  width="44"
                  height="44"
                />
                {project.name}
              </ExternalLink>
            </h3>
            <p>{project.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

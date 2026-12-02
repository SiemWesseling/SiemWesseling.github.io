import {
    HashRouter,
    Link,
    Navigate,
    Route,
    Routes,
    useParams,
} from "react-router-dom";
import { projects } from "./data/projects";

const categoryFilters = {
    production: {
        title: "Production & Design",
        categories: ["Commercial Game"],
    },
    "game-jams": {
        title: "Game Jams",
        categories: ["Game Jam"],
    },
    "school-projects": {
        title: "School Projects",
        categories: ["School Project"],
    },
    "personal-projects": {
        title: "Personal Projects",
        categories: ["Personal Project"],
    },
};

function SiteHeader() {
    return (
        <header className="site-header">
            <div className="container nav">
                <a className="brand" href="index.html">
                    Siem Wesseling
                </a>
                <nav className="main-nav" aria-label="Main navigation">
                    <a href="about.html">• About</a>
                    <a href="projects.html#">Projects</a>
                    <a href="skills.html">Skills</a>
                    <a href="resume.html">Resume</a>
                    <a href="aiusage.html">AI Usage</a>
                    <a href="contact.html">Contact •</a>
                </nav>
            </div>
        </header>
    );
}

function SiteFooter() {
    return (
        <footer className="site-footer">
            <div className="container footer-inner">
                <p>© 2026 Siem Wesseling</p>
                <a className="text-link" href="index.html">
                    Back to home <span aria-hidden="true">→</span>
                </a>
            </div>
        </footer>
    );
}

function ProjectCard({ project }) {
    return (
        <Link
            className="react-project-card"
            to={`/project/${project.slug}`}
        >
            {project.image ? (
                <img
                    className="react-project-card-image"
                    src={project.image}
                    alt=""
                    loading="lazy"
                />
            ) : (
                <div
                    className="react-project-card-image react-project-card-image--empty"
                    aria-hidden="true"
                />
            )}
            <div className="react-project-card-content">
                <span className="tag">{project.category}</span>
                <h2>{project.title}</h2>
                {project.subtitle && (
                    <p className="react-project-subtitle">
                        {project.subtitle}
                    </p>
                )}
                {/* <p>{project.description}</p> */}
            </div>
        </Link>
    );
}

function ProjectArchive() {
    const { category } = useParams();
    const activeFilter = category ? categoryFilters[category] : null;

    if (category && !activeFilter) {
        return <Navigate to="/" replace />;
    }

    const visibleProjects = activeFilter
        ? projects.filter((project) =>
              activeFilter.categories.includes(project.category),
          )
        : projects;

    return (
        <>
            <section className="hero projects-hero">
                <div className="container">
                    <p className="eyebrow">Project archive</p>
                    <h1>{activeFilter?.title ?? "All projects"}</h1>
                    <p className="lead">
                        Explore my game development, school, and personal
                        projects.
                    </p>
                    <nav
                        className="react-project-filters"
                        aria-label="Filter projects"
                    >
                        <Link to="/">All</Link>
                        {Object.entries(categoryFilters).map(
                            ([slug, filter]) => (
                                <Link
                                    key={slug}
                                    to={`/category/${slug}`}
                                    aria-current={
                                        category === slug ? "page" : undefined
                                    }
                                >
                                    {filter.title}
                                </Link>
                            ),
                        )}
                    </nav>
                </div>
            </section>

            <section className="section">
                <div className="container react-project-grid">
                    {visibleProjects.map((project) => (
                        <ProjectCard key={project.slug} project={project} />
                    ))}
                </div>
            </section>
        </>
    );
}

function ProjectDetail() {
    const { slug } = useParams();
    const project = projects.find((item) => item.slug === slug);

    if (!project) {
        return (
            <main className="container react-project-not-found">
                <p className="eyebrow">Project archive</p>
                <h1>Project not found</h1>
                <Link className="text-link" to="/">
                    ← Back to all projects
                </Link>
            </main>
        );
    }

    return (
        <main className="container react-project-detail">
            <Link className="text-link" to="/">
                ← Back to all projects
            </Link>

            <header className="react-project-detail-header">
                <p className="eyebrow">
                    {project.category}
                    {project.year ? ` · ${project.year}` : ""}
                </p>
                <h1>{project.title}</h1>
                {project.subtitle && (
                    <p className="react-project-detail-subtitle">
                        {project.subtitle}
                    </p>
                )}
                <p className="lead">{project.description}</p>
                {project.descriptionIsPlaceholder && (
                    <p className="react-project-placeholder">
                        This description is placeholder text from the original
                        portfolio.
                    </p>
                )}
                {project.links?.length > 0 && (
                    <div className="actions">
                        {project.links.map((link) => (
                            <a
                                className="button primary"
                                href={link.url}
                                key={link.url}
                                target="_blank"
                                rel="noreferrer"
                            >
                                {link.label}
                            </a>
                        ))}
                    </div>
                )}
            </header>

            {project.image && (
                <img
                    className="react-project-hero-image"
                    src={project.image}
                    alt={`${project.title}${project.subtitle ? ` - ${project.subtitle}` : ""}`}
                />
            )}

            <div className="react-project-body">
                <article className="react-project-content">
                    {project.content.map((section) => (
                        <section key={section.heading}>
                            <h2>{section.heading}</h2>
                            {section.isPlaceholder && (
                                <p className="react-project-placeholder">
                                    This section is placeholder text from the
                                    original portfolio.
                                </p>
                            )}
                            {section.paragraphs.map((paragraph) => (
                                <p key={paragraph}>{paragraph}</p>
                            ))}
                        </section>
                    ))}
                </article>

                {project.gallery?.length > 0 && (
                    <section
                        className="react-project-gallery"
                        aria-label="Project screenshots"
                    >
                        {project.gallery.map((item) => (
                            <img
                                key={item.image}
                                src={item.image}
                                alt={item.alt}
                                loading="lazy"
                            />
                        ))}
                    </section>
                )}
            </div>
        </main>
    );
}

export default function ProjectsApp() {
    return (
        <HashRouter>
            <SiteHeader />
            <Routes>
                <Route path="/" element={<ProjectArchive />} />
                <Route
                    path="/category/:category"
                    element={<ProjectArchive />}
                />
                <Route path="/project/:slug" element={<ProjectDetail />} />
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
            <SiteFooter />
        </HashRouter>
    );
}

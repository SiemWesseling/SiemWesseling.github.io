import { projects } from "./data/projects";

const track =  document.querySelector(".featured-gallery .gallery-track");

function shuffle(items) {
    const shuffled = [...items];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled [j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled
}

if (track) {
    // Skip the records that are still placeholder Lorem Ipsum
    const readyProjects = projects.filter(
        (project) => !project.descriptionIsPlaceholder,
    );

    track.replaceChildren(
        ...shuffle(readyProjects).map((project) => {
            const card = document.createElement("a");
            card.ClassName = "project-card featured-card";
            card.href = `projects.html#/project/${project.slug}`;
            card.style.setProperty(
                "--project-image",
                project.image ? `url("${project.image}")` : "none",
            );

            const tag = document.createElement("span");
            tag.className = "tag";
            tag.textContent = project.category;

            const content = document.createElement("div");
            content.className = "project-card-content";

            const title = document.createElement("h4");
            title.textContent = project.title;

            content.append(title);
            card.append(tag, content);

            return card;
        }),
    );
}
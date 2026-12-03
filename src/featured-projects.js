import { projects } from "./data/projects.js";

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
    const featuredProjects = shuffle(
        projects.filter((project) => !project.descriptionIsPlaceholder),
    );

    const cards = featuredProjects.map((project) => {
        const card = document.createElement("a");
        card.className = "project-card featured-card";
        card.href = `projects.html#/project/${project.slug}`;

        if (project.image) {
            card.style.setProperty(
                "--project-image",
                `url("${project.image}")`,
            );
        }

        const tag = document.createElement("span");
        tag.className = "tag";
        tag.textContent = project.category;

        const content = document.createElement("div");
        content.className = "project-card-content";

        const title = document.createElement("h4");
        title.textContent = project.title;

        const description = document.createElement("p");
        //description.textContent = project.description;

        content.append(title, description);
        card.append(tag, content);

        return card;
    });

    track.replaceChildren(...cards);
}
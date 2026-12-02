import { resolve } from "node:path";
import { defineConfig } from "vite";

export default defineConfig({
    base: "./",
    build: {
        rollupOptions: {
            input: {
                index: resolve(process.cwd(), "index.html"),
                projects: resolve(process.cwd(), "projects.html"),
                about: resolve(process.cwd(), "about.html"),
                resume: resolve(process.cwd(), "resume.html"),
                skills: resolve(process.cwd(), "skills.html"),
            },
        },
    },
});

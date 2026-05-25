import { projects } from "./products";

const hostname = window.location.hostname;

for (const project of projects.filter((p) => p.hostnameMatches(hostname))) {
    project.favicon.apply();
    project.transform();
    project.initRedirects();

    const observer = new MutationObserver(() => project.interceptDOMImgs());
    observer.observe(document.body, { childList: true, subtree: true });
}

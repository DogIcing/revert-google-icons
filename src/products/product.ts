import { Messages } from "../message";

type TransformFunction = (
    //todo: pass utils if required in the future
) => void;

interface Redirect {
    find: RegExp | string;
    replace: string;
    id: number;
    data?: RedirectData | undefined;
}

type CSSProperties = Extract<keyof CSSStyleDeclaration, string>;

interface RedirectData {
    selector: string;
    css?: Partial<Record<CSSProperties, string>>;
}

export class Product {
    _favicon: string;
    _hostname: RegExp;
    _redirects: Redirect[];

    transform: TransformFunction;

    constructor(config: {
        favicon: string,
        hostname: RegExp,
        transform: TransformFunction,
        redirect?: Redirect[],
    }) {
        const assetPath = `build/${config.favicon}`;
        this._favicon = chrome.runtime.getURL(assetPath);
        this._hostname = config.hostname;
        this.transform = config.transform;
        this._redirects = config.redirect ?? [];
    }

    hostnameMatches = (host: string) => this._hostname.test(host);

    favicon = {
        get: () => this._favicon,
        apply: () => {
            document.querySelectorAll("link[rel*='icon']")
                .forEach((link) => link.remove());

            const link = document.createElement("link");
            link.type = "image/png";
            link.rel = "shortcut icon";
            link.href = this._favicon;

            const head = document.getElementsByTagName("head")[0];
            if (!head) return console.error("No head found in DOM");
            head.appendChild(link);
        },
    }

    redirect(
        id: Redirect["id"],
        find: Redirect["find"],
        replace: Redirect["replace"],
        data: Redirect["data"],
    ) {
        this._redirects.push({
            id, find, replace, data,
        });

        return this;
    }

    private isAbsolute = (path: string) => path.indexOf('://') > 0 || path.indexOf('//') === 0;

    initRedirects() {
        for (const redirect of this._redirects) {
            const isRegex = typeof redirect.find === "object";
            const resolvedReplace =
                this.isAbsolute(redirect.replace) ? redirect.replace :
                    chrome.runtime.getURL(`build/${redirect.replace}`);

            chrome.runtime.sendMessage({
                action: Messages.SetRedirect,
                update: {
                    removeRuleIds: [redirect.id],
                    addRules: [{
                        id: redirect.id,
                        priority: 1,
                        action: {
                            type: "redirect",
                            redirect: { url: resolvedReplace }
                        },
                        condition: {
                            resourceTypes: ["image"],
                            ...(isRegex
                                ? { regexFilter: (redirect.find as RegExp).source.replace(/\\\//g, '/') }
                                : { urlFilter: redirect.find as string }
                            )
                        }

                    }]
                }
            });

            if (redirect.data) {
                const selector = redirect.data.selector;

                if (redirect.data.css) {
                    function updateElements(root = document) {
                        const elements = root.querySelectorAll(selector);
                        elements.forEach((_el) => {
                            const el = _el as HTMLElement;

                            if (redirect.data?.css) {
                                Object.entries(redirect.data.css).forEach(([prop, value]) => {
                                    el.style[prop as any] = value;
                                });
                            }
                        });
                    }

                    const observer = new MutationObserver((mutations) => {
                        mutations.forEach((mutation) => {
                            if (mutation.addedNodes.length) updateElements();
                        });
                    });

                    observer.observe(document.body, {
                        childList: true,
                        subtree: true,
                    });

                    updateElements();
                }
            }
        };

        return this;
    }

    interceptDOMImgs() {
        const images = document.querySelectorAll('img');
        for (const img of images) {
            for (const redirect of this._redirects) {
                const isRegex = typeof redirect.find === "object";
                const currentSrc = img.src;

                const matches = isRegex ?
                    (redirect.find as RegExp).test(currentSrc) :
                    currentSrc.includes(redirect.find as string);

                if (matches) {
                    const resolvedReplace = this.isAbsolute(redirect.replace)
                        ? redirect.replace
                        : chrome.runtime.getURL(`build/${redirect.replace}`);

                    if (img.src !== resolvedReplace) {
                        img.src = resolvedReplace;
                        img.srcset = "";
                    }
                }
            }
        }
    }
}

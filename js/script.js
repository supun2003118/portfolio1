// SECTION: MOTION PREFERENCE & NAVIGATION
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const header = document.querySelector(".header");

function setMenuState(isOpen) {
    if (!menuBtn || !navLinks) return;

    navLinks.classList.toggle("active", isOpen);
    menuBtn.setAttribute("aria-expanded", String(isOpen));

    const icon = menuBtn.querySelector("i");
    if (icon) {
        icon.classList.toggle("fa-bars", !isOpen);
        icon.classList.toggle("fa-xmark", isOpen);
    }
}

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
        const nextState = !navLinks.classList.contains("active");
        setMenuState(nextState);
    });

    document.querySelectorAll(".nav-links a").forEach((link) => {
        link.addEventListener("click", () => setMenuState(false));
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && navLinks.classList.contains("active")) {
            setMenuState(false);
            menuBtn.focus();
        }
    });
}

window.addEventListener("scroll", () => {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 50);
}, { passive: true });


// SECTION: CONFIGURATION LOADER & HELPERS
function getPortfolioConfig() {
    if (typeof PORTFOLIO_CONFIG === "object" && PORTFOLIO_CONFIG !== null) {
        return PORTFOLIO_CONFIG;
    }
    return null;
}

function escapeHtml(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function isSafeIconClass(iconClass) {
    return typeof iconClass === "string" && /^fa-(solid|regular|brands)\s+fa-[a-z0-9-]+$/i.test(iconClass.trim());
}

function isSafeHttpUrl(url) {
    return typeof url === "string" && /^https?:\/\//i.test(url.trim());
}

function isSafeCertificateUrl(value) {
    if (typeof value !== "string" || !value.trim()) return false;

    const url = value.trim();
    if (isSafeHttpUrl(url)) return true;

    // Allow simple relative asset paths, but reject absolute paths, traversal,
    // backslashes, and URL schemes.
    return /^(?!\/)(?!.*(?:^|\/)\.\.(?:\/|$))[A-Za-z0-9._/-]+$/.test(url);
}

function isValidEmail(email) {
    return typeof email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

const activeConfig = getPortfolioConfig();


// SECTION: HERO TYPING ANIMATION
const typingText = document.getElementById("typingText");
const roleWords =
    activeConfig && Array.isArray(activeConfig.personal?.roleWords) && activeConfig.personal.roleWords.length
        ? activeConfig.personal.roleWords
        : [
              "ICT Undergraduate",
              "Aspiring Software Engineer",
              "Web Developer",
              "Problem Solver"
          ];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
    if (!typingText || roleWords.length === 0) return;

    const currentWord = String(roleWords[wordIndex] ?? "");

    if (prefersReducedMotion) {
        typingText.textContent = currentWord;
        return;
    }

    charIndex += deleting ? -1 : 1;
    typingText.textContent = currentWord.slice(0, Math.max(0, charIndex));

    let delay = deleting ? 45 : 90;

    if (!deleting && charIndex === currentWord.length) {
        deleting = true;
        delay = 1800;
    } else if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % roleWords.length;
    }

    setTimeout(typeEffect, delay);
}

typeEffect();


// SECTION: PROFILE IMAGE & CV LINKS
function applyAssetsAndCvConfig(config) {
    const personal = config?.personal;
    if (!personal) return;

    const introEl = document.getElementById("heroIntro");
    if (introEl && personal.introduction) {
        introEl.textContent = personal.introduction;
    }

    if (personal.profileImage) {
        document.querySelectorAll("[data-profile-image]").forEach((img) => {
            img.src = personal.profileImage;
            img.addEventListener("error", () => {
                img.classList.add("is-broken");
            }, { once: true });
        });
    }

    const cvPath = typeof personal.cvPath === "string" ? personal.cvPath.trim() : "";
    const cvAvailable = Boolean(personal.cvAvailable && cvPath);

    document.querySelectorAll("[data-cv-link]").forEach((link) => {
        if (cvAvailable) {
            link.setAttribute("href", cvPath);
            link.setAttribute("download", "");
            link.removeAttribute("aria-disabled");
            link.classList.remove("is-disabled");
            if (link.classList.contains("btn")) {
                link.innerHTML = 'Download CV <i class="fa-solid fa-download" aria-hidden="true"></i>';
            }
        } else {
            link.setAttribute("href", "#contact");
            link.removeAttribute("download");
            link.setAttribute("aria-disabled", "true");
            link.classList.add("is-disabled");
            if (link.classList.contains("btn")) {
                link.innerHTML = 'CV Pending <i class="fa-solid fa-download" aria-hidden="true"></i>';
            }
        }
    });
}


// SECTION: SOCIAL & CONTACT LINKS
function applySocialAndContactLinks(config) {
    const links = config?.links || {};
    const contact = config?.contact || {};

    const githubUrl = isSafeHttpUrl(links.github) ? links.github.trim() : "";
    const linkedinUrl = isSafeHttpUrl(links.linkedin) ? links.linkedin.trim() : "";
    const emailAddress = isValidEmail(links.email) ? links.email.trim() : "";

    document.querySelectorAll('[data-social="github"]').forEach((anchor) => {
        if (githubUrl) {
            anchor.setAttribute("href", githubUrl);
            anchor.setAttribute("target", "_blank");
            anchor.setAttribute("rel", "noopener noreferrer");
            anchor.classList.remove("is-hidden-link");
        } else {
            anchor.classList.add("is-hidden-link");
        }
    });

    document.querySelectorAll('[data-social="linkedin"]').forEach((anchor) => {
        if (linkedinUrl) {
            anchor.setAttribute("href", linkedinUrl);
            anchor.setAttribute("target", "_blank");
            anchor.setAttribute("rel", "noopener noreferrer");
            anchor.classList.remove("is-hidden-link", "is-disabled");
            anchor.removeAttribute("aria-disabled");
        } else {
            anchor.setAttribute("href", "#contact");
            anchor.setAttribute("aria-disabled", "true");
            anchor.classList.add("is-disabled");
        }
    });

    document.querySelectorAll('[data-social="email"]').forEach((anchor) => {
        if (emailAddress) {
            anchor.setAttribute("href", `mailto:${emailAddress}`);
            anchor.removeAttribute("aria-disabled");
            anchor.classList.remove("is-disabled");
        } else {
            anchor.setAttribute("href", "#contact");
            anchor.setAttribute("aria-disabled", "true");
            anchor.classList.add("is-disabled");
        }
    });

    const contactEmailLink = document.getElementById("contactEmailLink");
    if (contactEmailLink) {
        if (emailAddress) {
            contactEmailLink.textContent = emailAddress;
            contactEmailLink.setAttribute("href", `mailto:${emailAddress}`);
            contactEmailLink.classList.remove("is-disabled");
            contactEmailLink.removeAttribute("aria-disabled");
        } else {
            contactEmailLink.textContent = contact.emailPlaceholderText || "Email not configured yet";
            contactEmailLink.setAttribute("href", "#contact");
            contactEmailLink.classList.add("is-disabled");
            contactEmailLink.setAttribute("aria-disabled", "true");
        }
    }

    const contactGithubLink = document.getElementById("contactGithubLink");
    if (contactGithubLink) {
        if (githubUrl) {
            contactGithubLink.setAttribute("href", githubUrl);
            contactGithubLink.textContent = githubUrl.replace(/^https?:\/\//i, "");
            contactGithubLink.classList.remove("is-disabled");
            contactGithubLink.removeAttribute("aria-disabled");
        } else {
            contactGithubLink.textContent = "GitHub not configured yet";
            contactGithubLink.setAttribute("href", "#contact");
            contactGithubLink.classList.add("is-disabled");
            contactGithubLink.setAttribute("aria-disabled", "true");
        }
    }

    const contactLocation = document.getElementById("contactLocation");
    if (contactLocation && contact.location) {
        contactLocation.textContent = contact.location;
    }
}


// SECTION: ABOUT
function renderAboutSection(config) {
    const about = config?.about;
    if (!about) return;

    try {
        const badgeTitle = document.querySelector('[data-config="about-badge-title"]');
        const badgeSubtitle = document.querySelector('[data-config="about-badge-subtitle"]');
        const heading = document.getElementById("aboutHeading");
        const paragraphsEl = document.getElementById("aboutParagraphs");
        const infoGrid = document.getElementById("aboutInfoGrid");

        if (badgeTitle && about.badgeTitle) badgeTitle.textContent = about.badgeTitle;
        if (badgeSubtitle && about.badgeSubtitle) badgeSubtitle.textContent = about.badgeSubtitle;
        if (heading && about.heading) heading.textContent = about.heading;

        if (paragraphsEl && Array.isArray(about.paragraphs) && about.paragraphs.length) {
            paragraphsEl.innerHTML = about.paragraphs
                .map((text) => `<p>${escapeHtml(text)}</p>`)
                .join("");
        }

        if (infoGrid && Array.isArray(about.info) && about.info.length) {
            infoGrid.innerHTML = about.info
                .map((item) => `<div><span>${escapeHtml(item.label)}</span><strong>${escapeHtml(item.value)}</strong></div>`)
                .join("");
        }
    } catch (error) {
        console.warn("Unable to render About section from config:", error);
    }
}


// SECTION: SKILLS
function renderSkillsSection(config) {
    const grid = document.getElementById("skillsGrid");
    if (!grid || !Array.isArray(config?.skills) || !config.skills.length) return;

    try {
        grid.innerHTML = config.skills
            .map((skill) => {
                const iconClass = isSafeIconClass(skill.icon) ? skill.icon.trim() : "fa-solid fa-code";
                const tags = Array.isArray(skill.tags)
                    ? skill.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")
                    : "";

                return `
                    <article class="skill-card">
                        <div class="skill-icon">
                            <i class="${iconClass}" aria-hidden="true"></i>
                        </div>
                        <h3>${escapeHtml(skill.title)}</h3>
                        <p>${escapeHtml(skill.description)}</p>
                        <div class="skill-tags">${tags}</div>
                    </article>
                `;
            })
            .join("");
    } catch (error) {
        console.warn("Unable to render Skills section from config:", error);
    }
}


// SECTION: PROJECTS & IMAGE GALLERIES
function getProjectScreenshots(project) {
    const paths = Array.isArray(project?.images) ? project.images : [];

    return paths
        .map((entry) => typeof entry === "string" ? entry.trim() : "")
        .filter((path) => path && isSafeCertificateUrl(path));
}

function attachProjectImageFallbacks(container) {
    if (!container) return;

    container.querySelectorAll(".project-image").forEach((wrapper) => {
        const img = wrapper.querySelector("img");
        if (!img) return;

        const showFallback = () => {
            if (wrapper.classList.contains("is-placeholder")) return;
            wrapper.classList.add("is-placeholder");

            const iconClass = isSafeIconClass(wrapper.dataset.fallbackIcon)
                ? wrapper.dataset.fallbackIcon.trim()
                : "fa-solid fa-folder-open";
            const label = wrapper.dataset.fallbackLabel || "Preview Pending";
            const placeholder = document.createElement("div");
            placeholder.className = "project-placeholder";
            placeholder.innerHTML = `<i class="${iconClass}" aria-hidden="true"></i><span>${escapeHtml(label)}</span>`;
            wrapper.appendChild(placeholder);
        };

        img.addEventListener("error", showFallback);
        img.addEventListener("load", () => {
            wrapper.classList.remove("is-placeholder");
            wrapper.querySelector(".project-placeholder")?.remove();
        });
        if (img.complete && img.naturalWidth === 0) showFallback();
    });

    container.querySelectorAll(".project-thumbnail img").forEach((img) => {
        img.addEventListener("error", () => img.closest(".project-thumbnail")?.classList.add("is-broken"));
        if (img.complete && img.naturalWidth === 0) img.closest(".project-thumbnail")?.classList.add("is-broken");
    });
}

function renderProjectGallery(project, projectIndex, inDialog = false) {
    const screenshots = getProjectScreenshots(project);
    const galleryId = inDialog ? "project-dialog-gallery" : `project-gallery-${projectIndex}`;
    const fallbackIcon = isSafeIconClass(project.fallbackIcon)
        ? project.fallbackIcon.trim()
        : "fa-solid fa-folder-open";
    const fallbackLabel = project.fallbackLabel || "Preview Pending";
    const firstScreenshot = screenshots[0] || "";
    const emptyPreview = `<div class="project-placeholder"><i class="${fallbackIcon}" aria-hidden="true"></i><span>${escapeHtml(fallbackLabel)}</span></div>`;
    const image = `
        <div class="project-image" data-fallback-icon="${escapeHtml(fallbackIcon)}" data-fallback-label="${escapeHtml(fallbackLabel)}">
            ${firstScreenshot ? `<img data-project-main-image src="${escapeHtml(firstScreenshot)}" alt="${escapeHtml(project.title)} screenshot 1 of ${screenshots.length}" width="800" height="480" loading="lazy" decoding="async">` : emptyPreview}
            <span class="project-number">${escapeHtml(project.number)}</span>
            ${inDialog ? "" : `<span class="project-preview-action"><i class="fa-solid fa-up-right-and-down-left-from-center" aria-hidden="true"></i><span>View details</span></span>`}
        </div>`;

    return `
        <div class="project-gallery${inDialog ? " project-gallery-dialog" : ""}" id="${galleryId}" data-project-gallery>
            ${inDialog ? image : `<button class="project-preview-trigger" type="button" data-project-open="${projectIndex}" aria-label="View project details and screenshots for ${escapeHtml(project.title)}">${image}</button>`}
            ${screenshots.length > 1 ? `
                <div class="project-thumbnails" role="group" aria-label="${escapeHtml(project.title)} screenshots">
                    ${screenshots.map((path, index) => `
                        <button class="project-thumbnail${index === 0 ? " is-active" : ""}" type="button" data-project-thumb="${index}"
                                aria-label="Show screenshot ${index + 1} of ${screenshots.length}" aria-pressed="${index === 0}">
                            <img src="${escapeHtml(path)}" alt="" loading="lazy" decoding="async"><span>${String(index + 1).padStart(2, "0")}</span>
                        </button>`).join("")}
                </div>` : screenshots.length === 1 ? `<span class="project-gallery-count">1 screenshot</span>` : ""}
        </div>`;
}

function renderProjectLinks(project, includeLegacyLink = false) {
    const links = [];
    const githubUrl = typeof project.githubUrl === "string" && isSafeHttpUrl(project.githubUrl.trim()) ? project.githubUrl.trim() : "";
    const demoUrl = typeof project.demoUrl === "string" && isSafeHttpUrl(project.demoUrl.trim()) ? project.demoUrl.trim() : "";
    const legacyUrl = typeof project.url === "string" && isSafeHttpUrl(project.url.trim()) ? project.url.trim() : "";

    if (githubUrl) links.push({ label: "GitHub", url: githubUrl, icon: "fa-brands fa-github" });
    if (demoUrl) links.push({ label: "Live Demo", url: demoUrl, icon: "fa-solid fa-arrow-up-right-from-square" });
    if (includeLegacyLink && legacyUrl && legacyUrl !== githubUrl && legacyUrl !== demoUrl) {
        links.push({ label: "View Project", url: legacyUrl, icon: "fa-solid fa-arrow-up-right-from-square" });
    }
    return links;
}

function renderOptionalProjectDetails(project) {
    return [
        { label: "Problem", value: project.problem },
        { label: "Objectives", value: project.objectives },
        { label: "Key Features", value: project.features }
    ].map(({ label, value }) => {
        const items = Array.isArray(value) ? value : value ? [value] : [];
        if (!items.length) return "";
        const content = items.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
        return `<section class="project-detail-block"><h3>${label}</h3>${items.length > 1 ? `<ul>${content}</ul>` : `<p>${escapeHtml(items[0])}</p>`}</section>`;
    }).join("");
}

function renderProjectDialog(project, projectIndex) {
    const technologies = Array.isArray(project.tech)
        ? project.tech.map((item) => `<span>${escapeHtml(item)}</span>`).join("")
        : "";
    const links = renderProjectLinks(project, true);
    const status = typeof project.status === "string" && project.status.trim()
        ? `<span class="project-status">${escapeHtml(project.status.trim())}</span>`
        : "";
    const projectType = typeof project.projectType === "string" && project.projectType.trim()
        ? `<span class="project-type">${escapeHtml(project.projectType.trim())}</span>`
        : "";

    return `
        <div class="project-dialog-header">
            <div><span class="project-category">${escapeHtml(project.category)}</span><h2 id="projectDialogTitle">${escapeHtml(project.title)}</h2></div>
            <button class="project-dialog-close" type="button" data-project-close aria-label="Close project details"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button>
        </div>
        <div class="project-dialog-meta">${projectType}${status}</div>
        <div class="project-dialog-layout">
            <div class="project-dialog-media">${renderProjectGallery(project, projectIndex, true)}</div>
            <div class="project-dialog-copy">
                <section class="project-detail-block"><h3>Overview</h3><p>${escapeHtml(project.description)}</p></section>
                ${renderOptionalProjectDetails(project)}
                ${technologies ? `<section class="project-detail-block"><h3>Technologies</h3><div class="project-tech">${technologies}</div></section>` : ""}
                ${links.length ? `<div class="project-dialog-links">${links.map((link) => `<a class="project-link" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer"><i class="${link.icon}" aria-hidden="true"></i>${link.label}</a>`).join("")}</div>` : ""}
            </div>
        </div>`;
}

function renderProjectsSection(config) {
    const grid = document.getElementById("projectsGrid");
    const dialog = document.getElementById("projectDetailsDialog");
    const dialogContent = document.getElementById("projectDialogContent");
    if (!grid || !Array.isArray(config?.projects) || !config.projects.length) return;

    try {
        grid.innerHTML = config.projects.map((project, index) => {
            const tech = Array.isArray(project.tech)
                ? project.tech.map((item) => `<span>${escapeHtml(item)}</span>`).join("")
                : "";
            const links = renderProjectLinks(project, true);
            const category = project.category ? `<span class="project-category">${escapeHtml(project.category)}</span>` : "";
            const projectType = typeof project.projectType === "string" && project.projectType.trim()
                ? `<span class="project-type">${escapeHtml(project.projectType.trim())}</span>`
                : "";
            const status = typeof project.status === "string" && project.status.trim()
                ? `<span class="project-status">${escapeHtml(project.status.trim())}</span>`
                : "";
            const linkMarkup = links.length
                ? links.map((link) => `<a class="project-link" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer"><i class="${link.icon}" aria-hidden="true"></i>${link.label}</a>`).join("")
                : `<span class="project-link is-disabled" aria-disabled="true">Link Pending</span>`;

            return `
                <article class="project-card" data-project-index="${index}">
                    ${renderProjectGallery(project, index)}
                    <div class="project-content">
                        <div class="project-card-meta">${category}${projectType}${status}</div>
                        <h3>${escapeHtml(project.title)}</h3>
                        <p>${escapeHtml(project.description)}</p>
                        <div class="project-tech">${tech}</div>
                        <div class="project-card-actions">
                            <button class="project-details-button" type="button" data-project-open="${index}">View Details<i class="fa-solid fa-arrow-right" aria-hidden="true"></i></button>
                            ${linkMarkup}
                        </div>
                    </div>
                </article>`;
        }).join("");

        attachProjectImageFallbacks(grid);

        if (dialog && dialogContent) {
            grid.addEventListener("click", (event) => {
                const thumbnail = event.target.closest("[data-project-thumb]");
                if (thumbnail) {
                    const card = thumbnail.closest(".project-card");
                    const project = config.projects[Number(card?.dataset.projectIndex)];
                    const gallery = thumbnail.closest("[data-project-gallery]");
                    const screenshots = getProjectScreenshots(project || {});
                    const selectedIndex = Number(thumbnail.dataset.projectThumb);
                    selectProjectScreenshot(gallery, project, screenshots, selectedIndex);
                    updateProjectThumbnailState(gallery, thumbnail);
                    return;
                }

                const openButton = event.target.closest("[data-project-open]");
                if (!openButton) return;
                const projectIndex = Number(openButton.dataset.projectOpen);
                const project = config.projects[projectIndex];
                if (!project) return;
                dialog.dataset.projectIndex = String(projectIndex);
                dialogContent.innerHTML = renderProjectDialog(project, projectIndex);
                attachProjectImageFallbacks(dialogContent);
                dialog.showModal();
                dialog.querySelector("[data-project-close]")?.focus();
            });

            dialog.addEventListener("click", (event) => {
                if (event.target === dialog || event.target.closest("[data-project-close]")) {
                    dialog.close();
                    return;
                }

                const thumbnail = event.target.closest("[data-project-thumb]");
                if (!thumbnail) return;
                const gallery = thumbnail.closest("[data-project-gallery]");
                const project = config.projects[Number(dialog.dataset.projectIndex)];
                const screenshots = getProjectScreenshots(project || {});
                const selectedIndex = Number(thumbnail.dataset.projectThumb);
                selectProjectScreenshot(gallery, project, screenshots, selectedIndex);
                updateProjectThumbnailState(gallery, thumbnail);
            });

            dialog.addEventListener("cancel", (event) => {
                event.preventDefault();
                dialog.close();
            });

            document.addEventListener("keydown", (event) => {
                if (event.key === "Escape" && dialog.open) {
                    event.preventDefault();
                    dialog.close();
                }
            }, true);

            dialog.addEventListener("close", () => {
                grid.querySelector(`.project-card[data-project-index="${dialog.dataset.projectIndex}"] [data-project-open]`)?.focus();
            });
        }
    } catch (error) {
        console.warn("Unable to render Projects section from config:", error);
    }
}

function updateProjectThumbnailState(gallery, selectedThumbnail) {
    gallery?.querySelectorAll(".project-thumbnail").forEach((thumbnail) => {
        const isActive = thumbnail === selectedThumbnail;
        thumbnail.classList.toggle("is-active", isActive);
        thumbnail.setAttribute("aria-pressed", String(isActive));
    });
}

function selectProjectScreenshot(gallery, project, screenshots, selectedIndex) {
    const image = gallery?.querySelector("[data-project-main-image]");
    const selectedPath = screenshots[selectedIndex];
    if (!image || !selectedPath) return;

    image.classList.remove("is-changing");
    void image.offsetWidth;
    image.classList.add("is-changing");
    image.src = selectedPath;
    image.alt = `${project.title} screenshot ${selectedIndex + 1} of ${screenshots.length}`;
    gallery.querySelector(".project-image")?.classList.remove("is-placeholder");
    gallery.querySelector(".project-placeholder")?.remove();
    image.addEventListener("animationend", (event) => {
        if (event.animationName === "projectScreenshotFade") image.classList.remove("is-changing");
    }, { once: true });
}


// SECTION: CERTIFICATES
function renderCertificatesSection(config) {
    const dialog = document.getElementById("certificatePreviewDialog");
    const previewContent = document.getElementById("certificatePreviewContent");
    const previewTitle = document.getElementById("certificatePreviewTitle");
    const previewIssuer = document.getElementById("certificatePreviewIssuer");
    const previewType = document.getElementById("certificatePreviewType");
    const downloadLink = document.getElementById("certificateDownload");
    const credentialLink = document.getElementById("certificateCredential");
    let activeTrigger = null;
    let lockedScrollY = 0;

    const groups = [
        {
            gridId: "certificatesGrid",
            entries: config?.certificates,
            emptyMessage: "No IT or technology certificates have been added yet.",
            category: "certificate"
        },
        {
            gridId: "sportsAchievementsGrid",
            entries: [
                ...(Array.isArray(config?.sportsAchievements) ? config.sportsAchievements : []),
                ...(Array.isArray(config?.cricketAchievements) ? config.cricketAchievements : []),
                ...(Array.isArray(config?.universitySports) ? config.universitySports : [])
            ],
            emptyMessage: "No sports achievements have been added yet.",
            category: "sports"
        }
    ];

    groups.forEach(({ gridId, entries, emptyMessage, category }) => {
        const grid = document.getElementById(gridId);
        if (!grid) return;

        if (!Array.isArray(entries) || !entries.some((item) => typeof item?.title === "string" && item.title.trim())) {
            grid.innerHTML = `<p class="certificates-empty">${escapeHtml(emptyMessage)}</p>`;
            return;
        }

        grid.innerHTML = entries.map((item, index) => {
            const title = typeof item?.title === "string" && item.title.trim()
                ? item.title.trim()
                : "";
            if (!title) return "";

            const issuer = typeof item.issuer === "string" ? item.issuer.trim() : "";
            const organization = typeof item.organization === "string"
                ? item.organization.trim()
                : "";
            const sportEventName = typeof item.sportEventName === "string"
                ? item.sportEventName.trim()
                : "";
            const date = typeof item.date === "string" ? item.date.trim() : "";
            const year = typeof item.year === "string" || typeof item.year === "number"
                ? String(item.year).trim()
                : "";
            const assetValue = typeof item.file === "string" && item.file.trim()
                ? item.file
                : item.image;
            const assetUrl = isSafeCertificateUrl(assetValue) ? assetValue.trim() : "";
            const isPdf = /\.pdf(?:[?#]|$)/i.test(assetUrl);
            const credentialUrl = isSafeCertificateUrl(item.credentialUrl)
                ? item.credentialUrl.trim()
                : "";

            const details = category === "sports"
                ? [
                    sportEventName
                        ? `<p class="certificate-detail">${escapeHtml(sportEventName)}</p>`
                        : "",
                    organization
                        ? `<p class="certificate-issuer">${escapeHtml(organization)}</p>`
                        : "",
                    year
                        ? `<p class="certificate-date">${escapeHtml(year)}</p>`
                        : ""
                ].join("")
                : [
                    issuer
                        ? `<p class="certificate-issuer">${escapeHtml(issuer)}</p>`
                        : "",
                    date
                        ? `<p class="certificate-date">${escapeHtml(date)}</p>`
                        : ""
                ].join("");

            const placeholder = `
                <div class="certificate-placeholder" aria-hidden="true">
                    <i class="fa-solid fa-award"></i>
                    <span>Preview unavailable</span>
                </div>`;

            const imageContent = assetUrl && !isPdf
                ? `<img src="${escapeHtml(assetUrl)}"
                        alt="${category === "sports" ? "Sports achievement certificate" : `${escapeHtml(title)} image`}"
                        loading="lazy"
                        decoding="async">
                   ${placeholder}`
                : assetUrl
                    ? `<div class="certificate-placeholder" aria-hidden="true">
                           <i class="fa-solid fa-file-pdf"></i>
                           <span>PDF certificate</span>
                       </div>`
                    : placeholder;

            const viewLink = credentialUrl
                ? `<a class="certificate-link"
                      href="${escapeHtml(credentialUrl)}"
                      target="_blank"
                      rel="noopener noreferrer">View Certificate
                       <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
                   </a>`
                : "";
            const cardContent = category === "sports"
                ? `<div class="certificate-content">
                       <h4>${escapeHtml(title)}</h4>
                       ${organization ? `<p class="certificate-issuer">${escapeHtml(organization)}</p>` : ""}
                       ${viewLink}
                   </div>`
                : `<div class="certificate-content">
                       <h4>${escapeHtml(title)}</h4>
                       ${details}
                       ${viewLink}
                   </div>`;

            return `
                <article class="certificate-card">
                    <button class="certificate-media${isPdf ? " is-pdf" : ""}${assetUrl ? "" : " is-placeholder"}" type="button"
                            data-certificate-open="${escapeHtml(gridId)}:${index}"
                            aria-label="${category === "sports" ? "Preview sports achievement certificate" : `Preview certificate or achievement: ${escapeHtml(title)}`}">
                        ${imageContent}
                        <span class="certificate-open-hint" aria-hidden="true">
                            <i class="fa-solid fa-up-right-and-down-left-from-center"></i>
                        </span>
                    </button>
                    ${cardContent}
                </article>`;
        }).join("");

        grid.querySelectorAll(".certificate-media img").forEach((img) => {
            img.addEventListener("error", () => {
                img.classList.add("is-broken");
                img.closest(".certificate-media")?.classList.add("is-placeholder");
            }, { once: true });
        });

        grid.addEventListener("click", (event) => {
            const trigger = event.target.closest("[data-certificate-open]");
            if (!trigger || !dialog || !previewContent) return;

            const [sourceGridId, itemIndex] = trigger.dataset.certificateOpen.split(":");
            const item = entries[Number(itemIndex)];
            if (!item) return;

            const assetValue = typeof item.file === "string" && item.file.trim()
                ? item.file
                : item.image;
            const assetUrl = isSafeCertificateUrl(assetValue) ? assetValue.trim() : "";
            const title = typeof item.title === "string" ? item.title.trim() : "Certificate preview";
            const issuer = typeof item.issuer === "string" && item.issuer.trim()
                ? item.issuer.trim()
                : (item.organization || item.sportEventName || "");
            const date = item.date || item.year || "";
            const credentialUrl = isSafeCertificateUrl(item.credentialUrl)
                ? item.credentialUrl.trim()
                : "";
            const type = typeof item.type === "string" && item.type.trim()
                ? item.type.trim()
                : sourceGridId === "sportsAchievementsGrid" ? "Sports achievement" : "Certificate";
            const isSports = sourceGridId === "sportsAchievementsGrid";

            const previewMeta = previewTitle.parentElement;
            if (previewMeta) previewMeta.hidden = isSports;
            if (isSports) dialog.setAttribute("aria-label", "Sports achievement certificate preview");
            else dialog.removeAttribute("aria-label");
            previewTitle.textContent = isSports ? "" : title;
            previewIssuer.textContent = [issuer, date].filter(Boolean).join(" · ");
            previewIssuer.hidden = !previewIssuer.textContent;
            previewType.textContent = isSports ? "" : type;
            previewContent.innerHTML = assetUrl
                ? /\.pdf(?:[?#]|$)/i.test(assetUrl)
                    ? `<iframe src="${escapeHtml(assetUrl)}" title="${escapeHtml(title)} PDF preview"></iframe>`
                    : `<img src="${escapeHtml(assetUrl)}" alt="${escapeHtml(title)}">`
                : `<div class="certificate-preview-empty"><i class="fa-solid fa-award" aria-hidden="true"></i><span>Preview unavailable</span></div>`;

            downloadLink.href = assetUrl || "#";
            downloadLink.hidden = !assetUrl;
            credentialLink.href = credentialUrl || "#";
            credentialLink.hidden = !credentialUrl;
            activeTrigger = trigger;
            lockedScrollY = window.scrollY;
            document.body.style.setProperty("--certificate-dialog-scroll-y", `-${lockedScrollY}px`);
            document.body.classList.add("certificate-dialog-open");
            dialog.showModal();
            dialog.querySelector("[data-certificate-close]")?.focus();
        });

        const carousel = grid.closest(".certificate-carousel");
        const scrollButtons = carousel?.querySelectorAll("[data-certificate-scroll]") || [];
        const updateScrollButtons = () => {
            const maxScroll = grid.scrollWidth - grid.clientWidth;
            scrollButtons.forEach((button) => {
                button.disabled = button.dataset.certificateScroll === "left"
                    ? grid.scrollLeft <= 1
                    : grid.scrollLeft >= maxScroll - 1;
            });
        };

        scrollButtons.forEach((button) => {
            button.addEventListener("click", () => {
                const direction = button.dataset.certificateScroll === "left" ? -1 : 1;
                grid.scrollBy({
                    left: direction * Math.max(grid.clientWidth * 0.8, 240),
                    behavior: prefersReducedMotion ? "auto" : "smooth"
                });
            });
        });
        grid.addEventListener("scroll", updateScrollButtons, { passive: true });
        grid.addEventListener("wheel", (event) => {
            if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
            const maxScroll = grid.scrollWidth - grid.clientWidth;
            const nextScroll = Math.max(0, Math.min(maxScroll, grid.scrollLeft + event.deltaY));
            if (nextScroll === grid.scrollLeft) return;
            event.preventDefault();
            grid.scrollLeft = nextScroll;
        }, { passive: false });
        window.addEventListener("resize", updateScrollButtons);
        requestAnimationFrame(updateScrollButtons);
    });

    if (dialog && previewContent) {
        dialog.addEventListener("keydown", (event) => {
            if (event.key === "Escape" && dialog.open) {
                event.preventDefault();
                dialog.close();
            }
        });
        dialog.addEventListener("cancel", (event) => {
            event.preventDefault();
            dialog.close();
        });
        dialog.addEventListener("click", (event) => {
            if (event.target === dialog || event.target.closest("[data-certificate-close]")) {
                dialog.close();
            }
        });
        dialog.addEventListener("close", () => {
            previewContent.replaceChildren();
            document.body.classList.remove("certificate-dialog-open");
            document.body.style.removeProperty("--certificate-dialog-scroll-y");
            window.scrollTo({ top: lockedScrollY, behavior: "instant" });
            activeTrigger?.focus();
            activeTrigger = null;
        });
    }
}


// SECTION: EDUCATION & CURRENT FOCUS
function renderEducationAndFocus(config) {
    try {
        const timeline = document.getElementById("educationTimeline");
        if (timeline && Array.isArray(config?.education) && config.education.length) {
            timeline.innerHTML = config.education
                .map((entry) => {
                    const institutionHtml = entry.institution
                        ? `<h4>${escapeHtml(entry.institution)}</h4>`
                        : "";
                    const tagsHtml =
                        Array.isArray(entry.tags) && entry.tags.length
                            ? `<div class="timeline-tags">${entry.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}</div>`
                            : "";

                    return `
                        <div class="timeline-item">
                            <div class="timeline-dot"></div>
                            <div class="timeline-card">
                                <span class="timeline-year">${escapeHtml(entry.year)}</span>
                                <h3>${escapeHtml(entry.title)}</h3>
                                ${institutionHtml}
                                <p>${escapeHtml(entry.description)}</p>
                                ${tagsHtml}
                            </div>
                        </div>
                    `;
                })
                .join("");
        }

        const focus = config?.focus;
        if (!focus) return;

        const eyebrow = document.getElementById("focusEyebrow");
        const heading = document.getElementById("focusHeading");
        const desc = document.getElementById("focusDescription");
        const items = document.getElementById("focusItems");

        if (eyebrow && focus.eyebrow) eyebrow.textContent = focus.eyebrow;
        if (heading && focus.headingHtml) heading.innerHTML = focus.headingHtml;
        if (desc && focus.description) desc.textContent = focus.description;
        if (items && Array.isArray(focus.items) && focus.items.length) {
            items.innerHTML = focus.items
                .map((item) => {
                    const iconClass = isSafeIconClass(item.icon) ? item.icon.trim() : "fa-solid fa-check";
                    return `<div><i class="${iconClass}" aria-hidden="true"></i><span>${escapeHtml(item.label)}</span></div>`;
                })
                .join("");
        }
    } catch (error) {
        console.warn("Unable to render Education/Focus sections from config:", error);
    }
}

applyAssetsAndCvConfig(activeConfig);
applySocialAndContactLinks(activeConfig);
renderAboutSection(activeConfig);
renderSkillsSection(activeConfig);
renderProjectsSection(activeConfig);
renderCertificatesSection(activeConfig);
renderEducationAndFocus(activeConfig);


// SECTION: SCROLL REVEAL
const animatedElements = document.querySelectorAll(".section, .hero-text, .hero-visual");

if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    animatedElements.forEach((element) => element.classList.add("show"));
} else {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12 }
    );

    animatedElements.forEach((element) => observer.observe(element));
}


// SECTION: ACTIVE NAVIGATION
const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let currentSection = "";

    sections.forEach((section) => {
        if (window.scrollY >= section.offsetTop - 150) {
            currentSection = section.getAttribute("id");
        }
    });

    navItems.forEach((link) => {
        const isCurrent = link.getAttribute("href") === `#${currentSection}`;
        link.classList.toggle("active", isCurrent);
    });
}, { passive: true });


// SECTION: CONTACT FORM (FORMSPREE + VALIDATION)
const contactForm = document.getElementById("contactForm");
const contactSubmitBtn = document.getElementById("contactSubmitBtn");
const formStatus = document.getElementById("formStatus");

function setFormStatus(message, stateClass) {
    if (!formStatus) return;
    formStatus.textContent = message;
    formStatus.className = "form-status";
    if (stateClass) {
        formStatus.classList.add(stateClass);
    }
}

function validateContactFields(form) {
    const fields = [
        form.querySelector("#name"),
        form.querySelector("#email"),
        form.querySelector("#subject"),
        form.querySelector("#message")
    ];

    let isValid = true;
    fields.forEach((field) => {
        field?.classList.remove("is-invalid");
        field?.removeAttribute("aria-invalid");
    });

    const [nameInput, emailInput, subjectInput, messageInput] = fields;

    if (!nameInput || !nameInput.value.trim()) {
        nameInput?.classList.add("is-invalid");
        nameInput?.setAttribute("aria-invalid", "true");
        isValid = false;
    }

    if (!emailInput || !isValidEmail(emailInput.value)) {
        emailInput?.classList.add("is-invalid");
        emailInput?.setAttribute("aria-invalid", "true");
        isValid = false;
    }

    if (!subjectInput || !subjectInput.value.trim()) {
        subjectInput?.classList.add("is-invalid");
        subjectInput?.setAttribute("aria-invalid", "true");
        isValid = false;
    }

    if (!messageInput || !messageInput.value.trim()) {
        messageInput?.classList.add("is-invalid");
        messageInput?.setAttribute("aria-invalid", "true");
        isValid = false;
    }

    return isValid;
}

if (contactForm) {
    let isSubmitting = false;

    contactForm.addEventListener("submit", async function (event) {
        event.preventDefault();
        if (isSubmitting) return;

        if (!validateContactFields(contactForm)) {
            setFormStatus("Please fill in all fields with a valid email address.", "is-error");
            return;
        }

        const endpoint =
            typeof activeConfig?.contact?.formspreeEndpoint === "string"
                ? activeConfig.contact.formspreeEndpoint.trim()
                : "";

        if (!/^https:\/\/formspree\.io\/f\/[A-Za-z0-9]+$/i.test(endpoint)) {
            setFormStatus(
                "Contact form is not configured yet. Add a Formspree endpoint in js/config.js to send messages.",
                "is-error"
            );
            return;
        }

        isSubmitting = true;
        const originalButtonHtml = contactSubmitBtn ? contactSubmitBtn.innerHTML : "";

        if (contactSubmitBtn) {
            contactSubmitBtn.disabled = true;
            contactSubmitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Sending...';
        }
        setFormStatus("Sending your message...", "is-loading");

        try {
            const formData = new FormData(contactForm);
            const response = await fetch(endpoint, {
                method: "POST",
                body: formData,
                headers: {
                    Accept: "application/json"
                }
            });

            if (response.ok) {
                contactForm.reset();
                setFormStatus("Thank you! Your message has been sent.", "is-success");
            } else {
                setFormStatus("Could not send your message. Please try again later.", "is-error");
            }
        } catch (error) {
            setFormStatus("Network error while sending message. Please try again.", "is-error");
        } finally {
            isSubmitting = false;
            if (contactSubmitBtn) {
                contactSubmitBtn.disabled = false;
                contactSubmitBtn.innerHTML = originalButtonHtml;
            }
        }
    });
}


// SECTION: CURRENT YEAR
const yearEl = document.getElementById("year");
if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}


// SECTION: THEME TOGGLE
const themeToggle = document.getElementById("themeToggle");
const rootElement = document.documentElement;

function applyTheme(theme, savePreference = false) {
    const nextTheme = theme === "light" ? "light" : "dark";
    rootElement.dataset.theme = nextTheme;

    if (themeToggle) {
        const isLight = nextTheme === "light";
        themeToggle.setAttribute("aria-pressed", String(isLight));
        themeToggle.setAttribute(
            "aria-label",
            isLight
                ? "Theme: light mode. Activate to switch to dark mode."
                : "Theme: dark mode. Activate to switch to light mode."
        );
    }

    if (savePreference) {
        try {
            localStorage.setItem("portfolio-theme", nextTheme);
        } catch {
            // Theme still works for this page if storage is unavailable.
        }
    }
}

applyTheme(rootElement.dataset.theme);

themeToggle?.addEventListener("click", () => {
    const nextTheme = rootElement.dataset.theme === "light" ? "dark" : "light";
    applyTheme(nextTheme, true);
});
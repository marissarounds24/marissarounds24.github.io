
// Photography
const photoGroups = [
    {
        title: "Rule of Thirds",
        description: "Positioning subjects using a three-by-three composition grid.",
        photos: [
            "images/rule-of-thirds-1.png",
            "images/rule-of-thirds-2.png",
            "images/rule-of-thirds-3.png",
            "images/rule-of-thirds-4.png",
            "images/rule-of-thirds-5.png"
        ]
    },
    {
        title: "Framing",
        description: "Using surrounding elements to draw attention to the subject.",
        photos: [
            "images/framing-1.png",
            "images/framing-2.png",
            "images/framing-3.png",
            "images/framing-4.png",
            "images/framing-5.png"
        ]
    },
    {
        title: "Leading Lines",
        description: "Guiding the viewer’s eye through the composition.",
        photos: [
            "images/leading-lines-1.png",
            "images/leading-lines-2.png",
            "images/leading-lines-3.png",
            "images/leading-lines-4.png",
            "images/leading-lines-5.png"
        ]
    },
    {
        title: "Two-Point Linear Perspective",
        description: "Exploring depth through lines converging in two directions.",
        photos: [
            "images/2-Point-Linear-1.png",
            "images/2-Point-Linear-2.png"
        ]
    },
    {
        title: "Forced Perspective",
        description: "Using scale and viewpoint to create visual illusions.",
        photos: [
            "images/forced-persective-1.png",
            "images/forced-persective-2.png",
            "images/forced-persective-3.png"
        ]
    }
];

// Audio Projects
const audioFiles = {
    podcast: "https://www.youtube.com/watch?v=y_OaqHR7i7g",
    psa: "media/COM222- PSA.mp3"
};

// Video Projects
const videoLinks = {
    montage: "https://www.youtube.com/watch?v=GfEBPvPhdoU",
    vertical: "https://www.youtube.com/shorts/IOz1fuQpeZo"
};

// Mobile Navigation
const menu = document.querySelector(".menu");

if (menu) {
    menu.addEventListener("click", () => {
        const open = document.querySelector("nav")
            .classList.toggle("open");

        menu.setAttribute("aria-expanded", String(open));
    });
}

// Photography Gallery
const gallery = document.querySelector("#gallery");

if (gallery) {
    const all = [];
    const dialog = document.querySelector("#lightbox");
    let active = 0;

    function show(i) {
        if (!all.length || !dialog) return;

        const step = i < active ? -1 : 1;
        let attempts = 0;

        active = (i + all.length) % all.length;

        while (all[active].missing && attempts++ < all.length) {
            active = (active + step + all.length) % all.length;
        }

        if (all[active].missing) return;

        const item = all[active];

        dialog.querySelector("img").src = item.src;
        dialog.querySelector("img").alt = item.label;
        dialog.querySelector("p").textContent = item.label;

        if (!dialog.open) {
            dialog.showModal();
        }
    }

    photoGroups.forEach(group => {
        const section = document.createElement("section");
        section.className = "gallery-group";

        const head = document.createElement("div");
        head.className = "group-head";

        const h = document.createElement("h2");
        h.textContent = group.title;

        const desc = document.createElement("p");
        desc.textContent = group.description;

        head.append(h, desc);
        section.append(head);

        const grid = document.createElement("div");
        grid.className = "photo-grid";

        group.photos.forEach((src, i) => {
            const label = `${group.title} · ${String(i + 1).padStart(2, "0")}`;

            if (src) {
                const index = all.push({ src, label }) - 1;

                const b = document.createElement("button");
                b.className = "photo";
                b.type = "button";

                const img = document.createElement("img");
                img.alt = label;
                img.loading = "lazy";

                const caption = document.createElement("span");
                caption.textContent = label;

                img.addEventListener("error", () => {
                    b.disabled = true;
                    b.classList.add("placeholder");
                    img.remove();

                    caption.textContent = label + " · File not added";
                    all[index].missing = true;
                });

                b.append(img, caption);
                img.src = src;

                b.addEventListener("click", () => show(index));

                grid.append(b);
            } else {
                const empty = document.createElement("div");
                empty.className = "placeholder";
                empty.textContent = `Photo ${i + 1} · To be added`;

                grid.append(empty);
            }
        });

        section.append(grid);
        gallery.append(section);
    });

    if (dialog) {
        dialog.querySelector(".close").onclick = () => {
            dialog.close();
        };

        dialog.querySelector(".prev").onclick = () => {
            show(active - 1);
        };

        dialog.querySelector(".next").onclick = () => {
            show(active + 1);
        };

        dialog.addEventListener("click", e => {
            if (e.target === dialog) {
                dialog.close();
            }
        });

        dialog.addEventListener("keydown", e => {
            if (e.key === "ArrowLeft") {
                show(active - 1);
            }

            if (e.key === "ArrowRight") {
                show(active + 1);
            }
        });
    }
}

// Media Placeholder Messages
function note(el, message) {
    const p = document.createElement("p");
    p.className = "media-note";
    p.textContent = message;

    el.append(p);
}

// Convert YouTube and Vimeo links to embed URLs
function embedURL(value) {
    try {
        const u = new URL(value);
        const host = u.hostname.toLowerCase();

        // YouTube
        if (
            [
                "youtube.com",
                "www.youtube.com",
                "m.youtube.com",
                "youtu.be",
                "www.youtube-nocookie.com"
            ].includes(host)
        ) {
            const id = host === "youtu.be"
                ? u.pathname.split("/")[1]
                : u.searchParams.get("v") ||
                  u.pathname.match(
                      /^\/(?:shorts|embed|live)\/([^/]+)/
                  )?.[1];

            if (id && /^[\w-]{11}$/.test(id)) {
                return "https://www.youtube-nocookie.com/embed/" + id;
            }
        }

        // Vimeo
        if (
            [
                "vimeo.com",
                "www.vimeo.com",
                "player.vimeo.com"
            ].includes(host)
        ) {
            const m = u.pathname.match(
                /(?:\/video)?\/(\d+)(?:\/([a-zA-Z0-9]+))?/
            );

            if (m) {
                const hash = u.searchParams.get("h") || m[2];

                return "https://player.vimeo.com/video/" +
                    m[1] +
                    (hash ? "?h=" + encodeURIComponent(hash) : "");
            }
        }
    } catch {
        return null;
    }

    return null;
}

// Create Embedded Video Player
// Existing CSS controls landscape and vertical video sizing.
function createEmbed(src, title) {
    const frame = document.createElement("iframe");

    frame.src = src;
    frame.title = title;
    frame.allowFullscreen = true;

    frame.allow =
        "accelerometer; autoplay; encrypted-media; " +
        "gyroscope; picture-in-picture; fullscreen";

    frame.referrerPolicy = "strict-origin-when-cross-origin";

    return frame;
}

// Audio Players
document.querySelectorAll("[data-audio]").forEach(el => {
    const type = el.dataset.audio;
    const src = audioFiles[type];

    if (!src) {
        note(el, "Audio recording to be added.");
        return;
    }

    const embed = embedURL(src);

    if (embed) {
        // YouTube Podcast
        const frame = createEmbed(
            embed.replace(
                "www.youtube-nocookie.com",
                "www.youtube.com"
            ),
            "Podcast"
        );

        frame.style.cssText =
            "display:block;" +
            "width:100%;" +
            "height:auto;" +
            "aspect-ratio:16/9;" +
            "min-height:200px;" +
            "border:0;";

        el.append(frame);

        // Fallback link to YouTube
        const link = document.createElement("a");

        link.href = src;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "Watch podcast on YouTube";

        el.append(link);

    } else {
        // Local PSA Audio Player
        const audio = document.createElement("audio");

        audio.controls = true;
        audio.preload = "metadata";

        audio.style.cssText =
            "display:block;" +
            "width:100%;" +
            "min-height:54px;";

        audio.addEventListener("error", () => {
            note(
                el,
                "Unable to load PSA. Check the exact filename and extension: " + src
            );

            console.error(
                "Audio error:",
                audio.error,
                audio.src
            );
        });

        audio.src = src;

        el.append(audio);
    }
});

// Video Players
document.querySelectorAll("[data-video]").forEach(el => {
    const type = el.dataset.video;
    const src = embedURL(videoLinks[type]);

    if (src) {
        const frame = createEmbed(
            src,
            type + " video"
        );

        el.append(frame);

    } else {
        note(el, "Public or unlisted video link to be added.");
    }
});

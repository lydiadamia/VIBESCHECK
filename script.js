const moodData = {
    happy: {
        title: "Radiant & Happy 😊",
        message: "You're glowing with positive energy today! Ride this wave and share a little kindness with someone around you.",
        tip: "Vibe Tip: Write down one thing making you smile today."
    },
    sad: {
        title: "Soft & Reflective 🥺",
        message: "It's completely okay to have quieter, heavier days. Be gentle with yourself and take things one small step at a time.",
        tip: "Vibe Tip: Make a warm drink and put on a comforting song."
    },
    bored: {
        title: "Restless & Bored 😴",
        message: "Your brain is craving a spark! A tiny change of scenery or a 5-minute creative challenge can flip your whole day around.",
        tip: "Vibe Tip: Try the Random Challenge below to shake things up!"
    },
    chill: {
        title: "Calm & Chill 😎",
        message: "Unbothered and steady. You're in a great headspace to enjoy the moment, listen to good music, or do something creative.",
        tip: "Vibe Tip: Check your Music Vibe for your ideal soundtrack."
    },
    excited: {
        title: "Electric & Excited 🤩",
        message: "Main-character energy! Channel that momentum into something bold, fun, or memorable today.",
        tip: "Vibe Tip: Start a project or reach out to a friend you miss."
    }
};

const quizzes = {
    personality: {
        tag: "01 / PERSONALITY QUIZ",
        title: "What's Your Social Vibe?",
        questions: [
            {
                q: "It's Friday evening with zero plans. What sounds best?",
                options: [
                    { text: "Cozy night in with a movie, snack, and blanket", type: "introvert" },
                    { text: "Coffee or dinner with one or two close friends", type: "ambivert" },
                    { text: "Going out where the energy and crowd are", type: "extrovert" }
                ]
            },
            {
                q: "At a gathering where you only know one person, you usually...",
                options: [
                    { text: "Stick close to them and observe the room", type: "introvert" },
                    { text: "Chat with a few new people, then take a breather", type: "ambivert" },
                    { text: "Work the room and make three new friends", type: "extrovert" }
                ]
            },
            {
                q: "How do you recharge after a busy week?",
                options: [
                    { text: "Pure solo time — phone on silent", type: "introvert" },
                    { text: "A mix of quiet morning + casual hangout later", type: "ambivert" },
                    { text: "Being around fun people and good conversation", type: "extrovert" }
                ]
            },
            {
                q: "In a group project, your natural role is...",
                options: [
                    { text: "Deep thinker who crafts thoughtful details", type: "introvert" },
                    { text: "Bridge builder who connects ideas and people", type: "ambivert" },
                    { text: "Energizer who kicks off brainstorming out loud", type: "extrovert" }
                ]
            }
        ],
        results: {
            introvert: {
                badge: "🌙",
                name: "Cozy Introvert",
                desc: "Thoughtful, observant, and deeply creative. You shine in meaningful 1-on-1 conversations and recharge best in peaceful spaces.",
                traits: ["Deep Listener", "Creative Mind", "Peaceful Energy"]
            },
            ambivert: {
                badge: "🦋",
                name: "Balanced Ambivert",
                desc: "Adaptable and intuitive. You love good company when the vibe is right, yet treasure your solo downtime just as much.",
                traits: ["Adaptable", "Great Connector", "Balanced Vibe"]
            },
            extrovert: {
                badge: "☀️",
                name: "Radiant Extrovert",
                desc: "Warm, expressive, and energized by connection. You bring life to any room and love turning moments into shared memories.",
                traits: ["Social Spark", "Bold Energy", "People Magnet"]
            }
        }
    },
    music: {
        tag: "03 / MUSIC VIBE",
        title: "Find Your Soundtrack",
        questions: [
            {
                q: "Pick your ideal backdrop for a walk:",
                options: [
                    { text: "Rainy afternoon with soft streetlights", type: "lofi" },
                    { text: "Golden hour sunset on a quiet street", type: "indie" },
                    { text: "Bright sunny morning with iced coffee", type: "pop" }
                ]
            },
            {
                q: "What draws you to a song first?",
                options: [
                    { text: "The beat and chill atmosphere", type: "lofi" },
                    { text: "Honest lyrics and warm guitar/piano", type: "indie" },
                    { text: "An infectious chorus you have to sing along to", type: "pop" }
                ]
            },
            {
                q: "Pick a color palette for your mood:",
                options: [
                    { text: "Soft lavender & midnight blue", type: "lofi" },
                    { text: "Warm peach & sage green", type: "indie" },
                    { text: "Bright buttercup & bubblegum pink", type: "pop" }
                ]
            }
        ],
        results: {
            lofi: {
                badge: "🎧",
                name: "Lo-Fi Dreamer",
                desc: "Your soundtrack is smooth, nostalgic, and calming — warm vinyl crackles, mellow beats, and late-night focus.",
                traits: ["Chill Beats", "Night Owl", "Dreamy Focus"]
            },
            indie: {
                badge: "🌷",
                name: "Golden Hour Indie",
                desc: "Your soundtrack feels like a road trip at sunset — soulful melodies, heartfelt storytelling, and effortless warmth.",
                traits: ["Sunset Aesthetic", "Storyteller", "Warm & Genuine"]
            },
            pop: {
                badge: "⚡",
                name: "Upbeat Pop Spark",
                desc: "Your soundtrack is pure serotonin — catchy hooks, upbeat rhythms, and instant mood-boosting anthems.",
                traits: ["High Energy", "Feel-Good", "Main Character"]
            }
        }
    }
};

const challenges = [
    {
        icon: "📸",
        title: "Mini Photo Hunt",
        desc: "Take a photo of something pretty, weird, or colorful you'd normally walk right past today."
    },
    {
        icon: "💌",
        title: "Send an Unexpected Compliment",
        desc: "Text a friend or family member one genuine thing you appreciate about them — no occasion needed."
    },
    {
        icon: "🎶",
        title: "New Genre Roulette",
        desc: "Play a full song from a music genre or country you've never explored before."
    },
    {
        icon: "🌿",
        title: "10-Minute Screen Break",
        desc: "Step away from screens for 10 minutes: stretch, look outside, and sip a glass of water."
    },
    {
        icon: "✍️",
        title: "3-Line Time Capsule",
        desc: "Write three short sentences about where you are in life right now to read next month."
    },
    {
        icon: "🍵",
        title: "Treat Yourself Mindfully",
        desc: "Make or grab your favorite drink and enjoy it without multitasking or scrolling."
    }
];

// Mood Checker
const moodButtons = document.querySelectorAll(".mood-btn");
const moodResult = document.getElementById("mood-result");

moodButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const moodKey = btn.dataset.mood;
        const info = moodData[moodKey];
        if (!info) return;

        moodButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        moodResult.innerHTML = `
            <h3>${info.title}</h3>
            <p>${info.message}</p>
            <span class="mood-tip">${info.tip}</span>
        `;
        moodResult.hidden = false;
    });
});

// Modal & Activities
const modal = document.getElementById("activity-modal");
const modalBody = document.getElementById("modal-body");
const modalClose = document.getElementById("modal-close");

let lastChallengeIndex = -1;

function openModal(html) {
    modalBody.innerHTML = html;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalClose.focus();
}

function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
}

modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
});

function startQuiz(quizKey) {
    const quiz = quizzes[quizKey];
    if (!quiz) return;

    let step = 0;
    const counts = {};

    function renderQuestion() {
        const item = quiz.questions[step];
        const optionsHtml = item.options
            .map((opt, idx) => `<button type="button" class="quiz-option" data-idx="${idx}">${opt.text}</button>`)
            .join("");

        openModal(`
            <span class="modal-tag">${quiz.tag}</span>
            <h2 class="modal-title" id="modal-title">${quiz.title}</h2>
            <p class="quiz-progress">Question ${step + 1} of ${quiz.questions.length}</p>
            <p class="modal-desc">${item.q}</p>
            <div class="quiz-options">${optionsHtml}</div>
        `);

        modalBody.querySelectorAll(".quiz-option").forEach((btn) => {
            btn.addEventListener("click", () => {
                const chosen = item.options[Number(btn.dataset.idx)];
                counts[chosen.type] = (counts[chosen.type] || 0) + 1;
                step += 1;

                if (step < quiz.questions.length) {
                    renderQuestion();
                } else {
                    renderResult();
                }
            });
        });
    }

    function renderResult() {
        const topType = Object.keys(counts).reduce((a, b) => (counts[a] >= counts[b] ? a : b));
        const res = quiz.results[topType];
        const traitsHtml = res.traits.map((t) => `<span>${t}</span>`).join("");

        openModal(`
            <span class="modal-tag">${quiz.tag} — RESULT</span>
            <div class="result-badge">${res.badge}</div>
            <h2 class="modal-title" id="modal-title">${res.name}</h2>
            <p class="modal-desc">${res.desc}</p>
            <div class="result-traits">${traitsHtml}</div>
            <div class="modal-actions">
                <button type="button" class="main-btn" id="retake-btn">Retake Quiz ↻</button>
                <button type="button" class="secondary-btn" id="done-btn">Done</button>
            </div>
        `);

        document.getElementById("retake-btn").addEventListener("click", () => startQuiz(quizKey));
        document.getElementById("done-btn").addEventListener("click", closeModal);
    }

    renderQuestion();
}

function showRandomChallenge() {
    let idx;
    do {
        idx = Math.floor(Math.random() * challenges.length);
    } while (idx === lastChallengeIndex && challenges.length > 1);
    lastChallengeIndex = idx;

    const ch = challenges[idx];

    openModal(`
        <span class="modal-tag">04 / RANDOM CHALLENGE</span>
        <div class="result-badge">${ch.icon}</div>
        <h2 class="modal-title" id="modal-title">${ch.title}</h2>
        <p class="modal-desc">${ch.desc}</p>
        <div class="modal-actions">
            <button type="button" class="main-btn" id="accept-challenge">I'll Do It! ✓</button>
            <button type="button" class="secondary-btn" id="next-challenge">Another One ↻</button>
        </div>
    `);

    document.getElementById("next-challenge").addEventListener("click", showRandomChallenge);
    document.getElementById("accept-challenge").addEventListener("click", (e) => {
        e.target.textContent = "Challenge Accepted! 🎉";
        e.target.disabled = true;
    });
}

document.querySelectorAll("[data-activity]").forEach((el) => {
    el.addEventListener("click", () => {
        const activity = el.dataset.activity;
        if (activity === "challenge") {
            showRandomChallenge();
        } else {
            startQuiz(activity);
        }
    });
});

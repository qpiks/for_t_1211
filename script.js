const clock = document.getElementById("clock");

function updateClock() {
    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    clock.textContent = now;
}
updateClock();
setInterval(updateClock, 1000);

let topZ = 10;

function openWindow(id) {
    const element = document.getElementById(id);
    element.classList.remove("hidden");  // shows it
    topZ = topZ + 1;
    element.style.zIndex = topZ;         // puts it in front of the others
}

function closeWindow(id) {
    const element = document.getElementById(id);
    element.classList.add("hidden");     // hides it
}

const photos = [
    { src: "photos/photo_1.jpg", caption: "singapore airport!" },
    { src: "photos/photo_2.jpg", caption: "super cute in central park" },
    { src: "photos/photo_3.jpg", caption: "love u a lot <3" },
    { src: "photos/photo_4.jpg", caption: "we look so funny here" },
    { src: "photos/photo_5.jpg", caption: "u r gae" },
    { src: "photos/photo_6.jpg", caption: "kissing homies goodnight" },
    { src: "photos/photo_7.jpg", caption: "my dorm >:)" },
    { src: "photos/photo_8.jpg", caption: "more new york pda" },    // ...all 8
];

let current = 0;

function showPhoto() {
    const photo = photos[current];
    document.getElementById("slide-img").src = photo.src;
    document.getElementById("slide-caption").textContent = photo.caption;
    document.getElementById("slide-counter").textContent = (current + 1) + " / " + photos.length;
}
function nextPhoto() {
    if (current === photos.length - 1) {
        current = -1;
    }
    current = current + 1;
    showPhoto();
}
function prevPhoto() {
    if (current === 0) {
        current = photos.length;
    }
    current = current - 1;
    showPhoto();
}

/* ---------------- TRIVIA ---------------- */

// correct = the index of the right answer (0 = first). "all" = every answer is right.
const trivia = [
    {
        question: "how many times have we seen the sunrise together?",
        answers: ["0", "1", "2", "3"],
        correct: 1,
        note: "1, by the seaside! 🌅"
    },
    {
        question: "where was our first kiss?",
        answers: ["escalators by the academic building", "2nd floor, 2nd hall", "behind starbucks", "underground parking lot"],
        correct: 2,
        note: "behind starbucks. that's when you said you did NOT want to kiss me >:("
    },
    {
        question: "when is my mom's birthday?",
        answers: ["29th august", "27th august", "17th august", "21st august"],
        correct: 1,
        note: "27th august!"
    },
    {
        question: "what is my zodiac sign?",
        answers: ["virgo", "libra", "capricorn", "aries"],
        correct: 0,
        note: "virgo ♍"
    },
    {
        question: "what do i NOT know how to do?",
        answers: ["crochet a plushie", "sew a dress", "underwater handstand", "cook besh"],
        correct: 3,
        note: "cook besh... ne kelinka"
    },
    {
        question: "what am I NOT allergic to?",
        answers: ["honey", "tomato pollen", "cat fur", "watermelon"],
        correct: 0,
        note: "honey! 🍯"
    },
    {
        question: "where do you want to go on the next break?",
        answers: ["japan", "mainland China", "vietnam", "thailand"],
        correct: "all",
        note: "every place is worth being in if u r there ✈️"
    }
];

let questionIndex = 0;
let score = 0;

function showQuestion() {
    const item = trivia[questionIndex];
    document.getElementById("trivia-counter").textContent = "question " + (questionIndex + 1) + " / " + trivia.length;
    document.getElementById("trivia-question").textContent = item.question;

    // Build one button per answer
    const answersBox = document.getElementById("trivia-answers");
    answersBox.innerHTML = "";                       // remove the old buttons
    item.answers.forEach(function (answer, i) {
        const btn = document.createElement("button");  // make a new <button>
        btn.textContent = answer;
        btn.className = "answer-btn";
        btn.onclick = function () { checkAnswer(i); };
        answersBox.appendChild(btn);                   // put it on the page
    });

    document.getElementById("trivia-note").classList.add("hidden");
    document.getElementById("trivia-next").classList.add("hidden");
}

function checkAnswer(chosen) {
    const item = trivia[questionIndex];
    const isRight = item.correct === "all" || chosen === item.correct;
    if (isRight) {
        score = score + 1;
    }

    // Color the buttons: right answer(s) green, wrong pick red, and lock them
    const buttons = document.querySelectorAll("#trivia-answers button");
    buttons.forEach(function (btn, i) {
        btn.disabled = true;
        if (item.correct === "all" || i === item.correct) {
            btn.classList.add("correct");
        } else if (i === chosen) {
            btn.classList.add("wrong");
        }
    });

    const note = document.getElementById("trivia-note");
    note.textContent = (isRight ? "correct! " : "nope! ") + item.note;
    note.classList.remove("hidden");

    const nextBtn = document.getElementById("trivia-next");
    nextBtn.textContent = questionIndex === trivia.length - 1 ? "see my score >" : "next >";
    nextBtn.classList.remove("hidden");
}

function nextQuestion() {
    questionIndex = questionIndex + 1;
    if (questionIndex < trivia.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById("trivia-quiz").classList.add("hidden");
    document.getElementById("trivia-result").classList.remove("hidden");
    document.getElementById("trivia-score").textContent = score + " / " + trivia.length;

    let message;
    if (score === trivia.length) {
        message = "perfect score! you know me so well 💕";
    } else if (score >= 4) {
        message = "not bad... but we need to talk 😤";
    } else {
        message = "thats cuz u like ur ex more";
    }
    document.getElementById("trivia-message").textContent = message;
}

function restartTrivia() {
    questionIndex = 0;
    score = 0;
    document.getElementById("trivia-result").classList.add("hidden");
    document.getElementById("trivia-quiz").classList.remove("hidden");
    showQuestion();
}

showQuestion();   // load the first question when the page opens
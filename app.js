// =========================
// ELEMENTS
// =========================

const diaryInput = document.getElementById("diaryInput");
const analyzeBtn = document.getElementById("analyzeBtn");
const saveBtn = document.getElementById("saveBtn");
const moodResult = document.getElementById("moodResult");
const entriesContainer = document.getElementById("entriesContainer");
const themeBtn = document.getElementById("themeBtn");
const assistantText = document.getElementById("assistantText");

const routineInput = document.getElementById("routineInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const routineList = document.getElementById("routineList");

const highlightList = document.getElementById("highlightList");

// =========================
// MOOD ANALYZER
// =========================

function analyzeMood(text) {

    text = text.toLowerCase();

    const happyWords = [
        "happy",
        "great",
        "awesome",
        "amazing",
        "fun",
        "love",
        "excited",
        "good",
        "enjoyed",
        "success"
    ];

    const sadWords = [
        "sad",
        "cry",
        "depressed",
        "upset",
        "bad",
        "hurt",
        "lonely",
        "miss"
    ];

    const stressWords = [
        "stress",
        "tired",
        "pressure",
        "exam",
        "deadline",
        "workload",
        "anxiety"
    ];

    let happyScore = 0;
    let sadScore = 0;
    let stressScore = 0;

    happyWords.forEach(word => {
        if (text.includes(word)) happyScore++;
    });

    sadWords.forEach(word => {
        if (text.includes(word)) sadScore++;
    });

    stressWords.forEach(word => {
        if (text.includes(word)) stressScore++;
    });

    let mood = "😐 Neutral";

    if (happyScore > sadScore && happyScore > stressScore) {
        mood = "😊 Happy";
    }

    else if (sadScore > happyScore && sadScore > stressScore) {
        mood = "😢 Sad";
    }

    else if (stressScore > happyScore && stressScore > sadScore) {
        mood = "😫 Stressed";
    }

    updateAssistant(mood);

    return mood;
}

// =========================
// ASSISTANT RESPONSE
// =========================

function updateAssistant(mood) {

    if (mood.includes("Happy")) {

        assistantText.innerText =
            "You seem happy today! Keep doing what makes you smile.";

    }

    else if (mood.includes("Sad")) {

        assistantText.innerText =
            "You may be feeling down. Try talking with a friend or doing something you enjoy.";

    }

    else if (mood.includes("Stressed")) {

        assistantText.innerText =
            "You seem stressed. Consider taking breaks and managing tasks step by step.";

    }

    else {

        assistantText.innerText =
            "Your mood seems balanced today. Keep journaling consistently.";

    }
}

// =========================
// ANALYZE BUTTON
// =========================

analyzeBtn.addEventListener("click", () => {

    const text = diaryInput.value.trim();

    if (!text) {

        alert("Please write something first.");
        return;
    }

    const mood = analyzeMood(text);

    moodResult.innerHTML = `
        <strong>${mood}</strong>
        <br><br>
        Analysis completed successfully.
    `;

    generateHighlights(text);
});

// =========================
// HIGHLIGHTS
// =========================

function generateHighlights(text) {

    const words = text.split(" ");

    highlightList.innerHTML = "";

    const importantWords = words.filter(word =>
        word.length > 7
    );

    if (importantWords.length === 0) {

        highlightList.innerHTML =
            "<li>No major highlights detected.</li>";

        return;
    }

    importantWords.slice(0, 5).forEach(word => {

        const li = document.createElement("li");

        li.textContent = word;

        highlightList.appendChild(li);
    });
}

// =========================
// SAVE DIARY ENTRY
// =========================

saveBtn.addEventListener("click", () => {

    const text = diaryInput.value.trim();

    if (!text) {

        alert("Write something first.");
        return;
    }

    const mood = analyzeMood(text);

    const entry = {

        id: Date.now(),

        text: text,

        mood: mood,

        date: new Date().toLocaleString()
    };

    let entries =
        JSON.parse(localStorage.getItem("diaryEntries")) || [];

    entries.unshift(entry);

    localStorage.setItem(
        "diaryEntries",
        JSON.stringify(entries)
    );

    displayEntries();

    diaryInput.value = "";

    alert("Diary entry saved!");
});

// =========================
// DISPLAY ENTRIES
// =========================

function displayEntries() {

    const entries =
        JSON.parse(localStorage.getItem("diaryEntries")) || [];

    entriesContainer.innerHTML = "";

    entries.forEach(entry => {

        const card = document.createElement("div");

        card.classList.add("entry-card");

        card.innerHTML = `
            <h3>${entry.mood}</h3>

            <div class="entry-date">
                ${entry.date}
            </div>

            <p>${entry.text}</p>

            <button
                class="delete-btn"
                onclick="deleteEntry(${entry.id})"
            >
                Delete
            </button>
        `;

        entriesContainer.appendChild(card);
    });
}

// =========================
// DELETE ENTRY
// =========================

function deleteEntry(id) {

    let entries =
        JSON.parse(localStorage.getItem("diaryEntries")) || [];

    entries = entries.filter(
        entry => entry.id !== id
    );

    localStorage.setItem(
        "diaryEntries",
        JSON.stringify(entries)
    );

    displayEntries();
}

// =========================
// ROUTINE PLANNER
// =========================

addTaskBtn.addEventListener("click", () => {

    const task = routineInput.value.trim();

    if (!task) return;

    let tasks =
        JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.push(task);

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

    routineInput.value = "";

    displayTasks();
});

function displayTasks() {

    const tasks =
        JSON.parse(localStorage.getItem("tasks")) || [];

    routineList.innerHTML = "";

    tasks.forEach((task, index) => {

        const li = document.createElement("li");

        li.innerHTML = `
            ${task}

            <button
                onclick="deleteTask(${index})"
            >
                ❌
            </button>
        `;

        routineList.appendChild(li);
    });
}

function deleteTask(index) {

    let tasks =
        JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.splice(index, 1);

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

    displayTasks();
}

// =========================
// DARK MODE
// =========================

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (
        document.body.classList.contains("dark")
    ) {

        themeBtn.innerText =
            "☀️ Light Mode";

        localStorage.setItem(
            "theme",
            "dark"
        );

    }

    else {

        themeBtn.innerText =
            "🌙 Dark Mode";

        localStorage.setItem(
            "theme",
            "light"
        );
    }
});

// =========================
// LOAD THEME
// =========================

function loadTheme() {

    const theme =
        localStorage.getItem("theme");

    if (theme === "dark") {

        document.body.classList.add("dark");

        themeBtn.innerText =
            "☀️ Light Mode";
    }
}

// =========================
// INIT
// =========================

loadTheme();
displayEntries();
displayTasks();
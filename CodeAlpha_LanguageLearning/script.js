const words = [
    {
        word: "Hello",
        meaning: "A greeting",
        translation: "నమస్కారం"
    },
    {
        word: "Beautiful",
        meaning: "Very attractive",
        translation: "అందమైన"
    },
    {
        word: "Friend",
        meaning: "A person you like",
        translation: "స్నేహితుడు"
    },
    {
        word: "Thank You",
        meaning: "Expression of gratitude",
        translation: "ధన్యవాదాలు"
    },
    {
        word: "Knowledge",
        meaning: "Information and understanding",
        translation: "జ్ఞానం"
    }
];

let index = 0;

function displayWord() {
    document.getElementById("word").innerText =
        words[index].word;

    document.getElementById("meaning").innerText =
        "Meaning: " + words[index].meaning;

    document.getElementById("translation").innerText =
        "Telugu: " + words[index].translation;

    document.getElementById("count").innerText =
        "Word " + (index + 1) + " of " + words.length;
}

function nextWord() {
    index = (index + 1) % words.length;
    displayWord();
}

function speakWord() {
    let speech = new SpeechSynthesisUtterance(
        words[index].word
    );

    speech.lang = "en-US";
    window.speechSynthesis.speak(speech);
}

displayWord();
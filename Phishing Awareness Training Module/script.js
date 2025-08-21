// Slides data
const slides = [
    {
        title: "What is Phishing?",
        content: "Phishing is a cyber attack where attackers trick you into giving personal information like passwords or credit card details."
    },
    {
        title: "Recognizing Phishing Emails",
        content: "Look for suspicious links, unknown senders, urgent messages, and spelling errors."
    },
    {
        title: "Fake Websites",
        content: "Check the URL carefully. Phishing sites often mimic real websites but have small differences."
    },
    {
        title: "Social Engineering Tactics",
        content: "Attackers may impersonate colleagues or trusted organizations to trick you into giving sensitive info."
    },
    {
        title: "Best Practices",
        content: "Never click on unknown links, verify emails with the sender, use two-factor authentication, and report suspicious messages."
    },
    {
        title: "Time for a Quiz!",
        content: "Let's see what you remember.",
        quiz: true
    }
];

let currentSlide = 0;

function showSlide() {
    const slide = slides[currentSlide];
    document.getElementById('slide-title').innerText = slide.title;
    document.getElementById('slide-content').innerText = slide.content;

    if (slide.quiz) {
        document.getElementById('slide').style.display = "none";
        document.getElementById('quiz').style.display = "block";
    } else {
        document.getElementById('slide').style.display = "block";
        document.getElementById('quiz').style.display = "none";
    }
}

function nextSlide() {
    if (currentSlide < slides.length - 1) {
        currentSlide++;
        showSlide();
    }
}

function prevSlide() {
    if (currentSlide > 0) {
        currentSlide--;
        showSlide();
    }
}

function checkAnswer(button, isCorrect) {
    const result = document.getElementById('quiz-result');
    if (isCorrect) {
        result.innerText = "Correct! This is a common sign of phishing.";
        result.style.color = "green";
    } else {
        result.innerText = "Incorrect. Try again!";
        result.style.color = "red";
    }
}

// Initialize first slide
showSlide();

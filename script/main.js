// Adding the quiz logic

let score = 0;

// Assuming the correct answers are as follows:

const correctAnswers = {
    q1: "Hyper Text Markup Language", 
    q2: "CSS",
    q3: "JavaScript",
    q4: "Cascading Style Sheets"
};

// Function to calculate score

function calculateScore() {
    let score = 0;
    for (let question in correctAnswers) {
        const userAnswer = document.querySelector(`input[name="${question}"]:checked`);
        if (userAnswer && userAnswer.value === correctAnswers[question]) {
            score++;
        }
    }
    return score;
}

// Event listener for the submit button

document.getElementById("submitQuiz").addEventListener("click", function(event) {
    event.preventDefault(); // Prevent form submission
    const score = calculateScore();
    alert(`Your score is: ${score}/4`);
}); 




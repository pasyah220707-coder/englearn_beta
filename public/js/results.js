document.addEventListener('DOMContentLoaded', () => {
    const resultsContainer = document.getElementById('results-container');
    const quizTitleElement = document.getElementById('quiz-title');

    const resultData = sessionStorage.getItem('quizResult');

    if (!resultData) {
        resultsContainer.innerHTML = '<p>No quiz results found. Please complete a quiz first.</p>';
        return;
    }

    sessionStorage.removeItem('quizResult');

    const { topicId, score, correctCount, totalQuestions, results, title } = JSON.parse(resultData);

    quizTitleElement.textContent = `Results: ${title}`;
    resultsContainer.innerHTML = '';

    // Tampilkan ringkasan skor
    const scoreElement = document.createElement('div');
    scoreElement.className = 'score-summary';
    scoreElement.innerHTML = `
        <h2>Total Score: ${score}</h2>
        <p>Correct Answers: <strong>${correctCount} / ${totalQuestions}</strong></p>
    `;
    resultsContainer.appendChild(scoreElement);

    // Tampilkan ulasan setiap pertanyaan
    results.forEach(result => {
        const card = document.createElement('div');
        card.className = `result-card ${result.isCorrect ? 'correct-answer' : 'incorrect-answer'}`;

        let optionsHTML = '';
        result.options.forEach(option => {
            let className = '';
            if (option === result.correctAnswer) {
                className = 'correct-option';
            } else if (option === result.userAnswer && !result.isCorrect) {
                className = 'incorrect-option';
            }
            optionsHTML += `<li class="${className}">${option}</li>`;
        });

        const pointsInfo = result.isCorrect
            ? `<p class="points-earned">+${result.pointsEarned} points</p>`
            : '';

        card.innerHTML = `
            <h3>${result.text}</h3>
            <ul class="result-options">${optionsHTML}</ul>
            ${!result.isCorrect ? `<p class="correct-answer-text"><strong>Correct Answer:</strong> ${result.correctAnswer}</p>` : ''}
            ${pointsInfo}
        `;

        const explanationText = result.explanation
            || (typeof window.getQuizExplanation === 'function' ? window.getQuizExplanation(topicId, result.questionId) : '');

        if (explanationText) {
            const explanationBox = document.createElement('div');
            explanationBox.className = 'explanation-box';

            const label = document.createElement('strong');
            label.textContent = '💡 Pembahasan: ';

            const textSpan = document.createElement('span');
            textSpan.textContent = explanationText;

            explanationBox.appendChild(label);
            explanationBox.appendChild(textSpan);
            card.appendChild(explanationBox);
        }

        resultsContainer.appendChild(card);
    });

    const backButton = document.createElement('a');
    backButton.href = '/';
    backButton.className = 'back-to-topics-btn';
    backButton.textContent = 'Back to Topics';
    resultsContainer.appendChild(backButton);
});

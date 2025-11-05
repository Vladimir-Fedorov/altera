document.querySelectorAll('.accordion__question').forEach(question => {
  question.addEventListener('click', () => {
    const answer = question.nextElementSibling;
    const isActive = question.classList.contains('accordion__question--active');

    if (isActive) {
      question.classList.remove('accordion__question--active');
      answer.classList.remove('accordion__answer--active');
    } else {
      question.classList.add('accordion__question--active');
      answer.classList.add('accordion__answer--active');
    }
  });
});


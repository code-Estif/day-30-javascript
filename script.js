const quotes = [
      "Talk is cheap. Show me the code. — Linus Torvalds",
      "First, solve the problem. Then, write the code. — John Johnson",
      "Experience is the name everyone gives to their mistakes. — Oscar Wilde",
      "In order to be irreplaceable, one must always be different. — Coco Chanel",
      "Java is to JavaScript what car is to Carpet. — Chris Heilmann",
      "Knowledge is power. — Francis Bacon",
      "Fix the cause, not the symptom.",
      "Code is like humor. When you have to explain it, it’s bad.",
      "Before software can be reusable it first has to be usable.",
      "Make it work, make it right, make it fast. — Kent Beck"
    ];

    function newQuote() {
      const randomIndex = Math.floor(Math.random() * quotes.length);
      const selected = quotes[randomIndex];

      const quoteDiv = document.getElementById("quote");
      quoteDiv.style.opacity = 0;

      setTimeout(() => {
        quoteDiv.textContent = selected;
        quoteDiv.style.opacity = 1;
      }, 300);
    }
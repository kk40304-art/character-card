let current = 0;
let isFront = true;

const card = document.getElementById("card");

function renderCard() {
  const data = flashcards[current];

  if (isFront) {
    card.innerHTML = data.hanzi;
    card.classList.remove("back");
  } else {
    card.innerHTML = `
      <div class="back">
        <div class="pinyin">${data.pinyin}</div>
        <div>${data.korean}</div>
      </div>
    `;
    card.classList.add("back");
  }
}

card.addEventListener("click", () => {
  isFront = !isFront;
  renderCard();
});

function nextCard() {
  current = (current + 1) % flashcards.length;
  isFront = true;
  renderCard();
}

function prevCard() {
  current = (current - 1 + flashcards.length) % flashcards.length;
  isFront = true;
  renderCard();
}

renderCard();
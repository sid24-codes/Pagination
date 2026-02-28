const cards = [
  { heading: "Mocking Bird", image: "bird.jpg", description: "A small bird known for its ability to mimic sounds." },
  { heading: "Parrot", image: "bird2.jpg", description: "Colorful and intelligent, often kept as pets." },
  { heading: "Eagle", image: "bird.jpg", description: "Powerful bird of prey with excellent vision." },
  { heading: "Owl", image: "bird2.jpg", description: "Nocturnal bird, symbol of wisdom." },
  { heading: "Sparrow", image: "bird.jpg", description: "Small, social bird commonly found near humans." },
  { heading: "Flamingo", image: "bird2.jpg", description: "Famous for its pink color and standing on one leg." },
  { heading: "Peacock", image: "bird.jpg", description: "Known for its beautiful and colorful tail feathers." },
  { heading: "Kingfisher", image: "bird2.jpg", description: "Small, colorful bird that hunts fish." },
  { heading: "Hummingbird", image: "bird.jpg", description: "Tiny bird that can hover and move rapidly." },
  { heading: "Woodpecker", image: "bird2.jpg", description: "Bird known for pecking wood to find insects." }
];

let currentIndex = 0;

const cardContainer = document.querySelector(".card-container");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

function renderCard(index) {
  const card = cards[index];
  cardContainer.innerHTML = `
    <div class="card">
      <div class="card-image" style="background-image: url('${card.image}');"></div>
      <div class="card-content">
        <h2 class="card-title">${card.heading}</h2>
        <p class="card-description">${card.description}</p>
      </div>
    </div>
  `;
  document.querySelector(".page-info").textContent = `${index + 1} / ${cards.length}`;
}

prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + cards.length) % cards.length;
  renderCard(currentIndex);
});

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % cards.length;
  renderCard(currentIndex);
});

renderCard(currentIndex);
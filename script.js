"use strict";

const recommendationForm = document.getElementById("recommendation_form");
const recommendationInput = document.getElementById("new_recommendation");
const recommendationList = document.getElementById("recommendation_list");
const popup = document.getElementById("popup");
const closePopupButton = document.getElementById("close_popup");

function showPopup() {
  popup.classList.add("is-visible");
  popup.setAttribute("aria-hidden", "false");
  closePopupButton.focus();
}

function closePopup() {
  popup.classList.remove("is-visible");
  popup.setAttribute("aria-hidden", "true");
}

function addRecommendation() {
  const message = recommendationInput.value.trim();

  if (!message) {
    recommendationInput.focus();
    return false;
  }

  const card = document.createElement("article");
  card.className = "recommendation recommendation-card";

  const quoteMark = document.createElement("span");
  quoteMark.className = "quote-mark";
  quoteMark.setAttribute("aria-hidden", "true");
  quoteMark.textContent = "“";

  const quote = document.createElement("blockquote");
  quote.textContent = message;

  const author = document.createElement("p");
  author.className = "recommendation-author";
  author.textContent = "— A portfolio visitor";

  card.append(quoteMark, quote, author);
  recommendationList.append(card);
  recommendationInput.value = "";
  showPopup();
  return true;
}

recommendationForm.addEventListener("submit", (event) => {
  event.preventDefault();
  addRecommendation();
});

closePopupButton.addEventListener("click", closePopup);

popup.addEventListener("click", (event) => {
  if (event.target === popup) {
    closePopup();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && popup.classList.contains("is-visible")) {
    closePopup();
  }
});

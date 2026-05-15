class TechMapExplorer {
  constructor() {
    this.filterButtons = document.querySelectorAll(".filter-btn");
    this.pathCards = document.querySelectorAll(".path-card");
    this.saveButtons = document.querySelectorAll(".save-path-btn");
    this.savedPaths = new Set();
  }

  init() {
    this.setupFilterButtons();
    this.setupSaveButtons();
  }

  setupFilterButtons() {
    this.filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const selectedCategory = button.dataset.category;

        this.updateActiveFilter(button);
        this.filterCards(selectedCategory);
      });
    });
  }

  updateActiveFilter(activeButton) {
    this.filterButtons.forEach((button) => {
      button.classList.remove("active");
    });

    activeButton.classList.add("active");
  }

  filterCards(category) {
    this.pathCards.forEach((card) => {
      const cardCategory = card.dataset.category;

      if (category === "All" || cardCategory === category) {
        card.classList.remove("hide");
      } else {
        card.classList.add("hide");
      }
    });
  }

  setupSaveButtons() {
    this.saveButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const pathId = button.dataset.pathId;
        this.savePath(pathId, button);
      });
    });
  }

  async savePath(pathId, button) {
    try {
      const response = await fetch("/api/favorites", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ pathId })
      });

      const data = await response.json();

      console.log(data);

      button.textContent = "Saved";
      button.classList.add("saved");
      button.disabled = true;

    } catch (error) {
      console.error("Error saving favorite:", error);
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const techMapExplorer = new TechMapExplorer();
  techMapExplorer.init();
});
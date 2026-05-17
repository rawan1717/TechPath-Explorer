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
    this.setupCardTilt();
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
        this.toggleSavePath(pathId, button);
      });
    });
  }

  toggleSavePath(pathId, button) {
    if (this.savedPaths.has(pathId)) {
      this.savedPaths.delete(pathId);

      button.textContent = "Save";
      button.classList.remove("saved");

      console.log("Unsaved path ID:", pathId);
    } else {
      this.savedPaths.add(pathId);

      button.textContent = "Saved";
      button.classList.add("saved");

      console.log("Saved path ID:", pathId);
    }
  }

  setupCardTilt() {
    this.pathCards.forEach((card) => {
      card.addEventListener("mousemove", (event) => {
        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const rotateX = ((y / rect.height) - 0.5) * -5;
        const rotateY = ((x / rect.width) - 0.5) * 5;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const techMapExplorer = new TechMapExplorer();
  techMapExplorer.init();
});
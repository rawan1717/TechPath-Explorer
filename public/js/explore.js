class TechMapExplorer {
  constructor() {
    this.filterButtons = document.querySelectorAll(".filter-btn");
    this.pathCards = document.querySelectorAll(".path-card");
    this.saveButtons = document.querySelectorAll(".save-path-btn");
  }

  init() {
    this.setupFilterButtons();
    this.setupSaveButtons();
    this.setupCardTilt();
  }

  setupFilterButtons() {
    this.filterButtons.forEach((button) => {
      button.addEventListener("click", (event) => {
        event.preventDefault();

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
      button.addEventListener("click", async (event) => {
        event.preventDefault();
        event.stopPropagation();

        const pathId = button.dataset.pathId;

        if (!pathId) {
          console.error("Missing pathId");
          return;
        }

        const isSaved = button.classList.contains("saved");

        try {
          const response = await fetch(
            isSaved ? `/api/favorites/by-path/${pathId}` : "/api/favorites",
            {
              method: isSaved ? "DELETE" : "POST",
              headers: {
                "Content-Type": "application/json"
              },
              body: isSaved ? null : JSON.stringify({ pathId })
            }
          );

          if (response.status === 401) {
            window.location.href = "/login";
            return;
          }

          if (!response.ok) {
            console.error("Error updating favorite");
            return;
          }

          if (isSaved) {
            this.setButtonUnsaved(button);
          } else {
            this.setButtonSaved(button);
          }

        } catch (error) {
          console.error("Error updating favorite:", error);
        }
      });
    });
  }

  setButtonSaved(button) {
    button.textContent = "Saved";
    button.classList.add("saved");
    button.style.backgroundColor = "#22c55e";
    button.style.borderColor = "#22c55e";
    button.style.color = "#ffffff";
  }

  setButtonUnsaved(button) {
    button.textContent = "Save";
    button.classList.remove("saved");
    button.style.backgroundColor = "";
    button.style.borderColor = "";
    button.style.color = "";
  }

  setupCardTilt() {
    this.pathCards.forEach((card) => {
      card.addEventListener("mousemove", (event) => {
        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const rotateX = ((y / rect.height) - 0.5) * -5;
        const rotateY = ((x / rect.width) - 0.5) * 5;

        card.style.transform =
          `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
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
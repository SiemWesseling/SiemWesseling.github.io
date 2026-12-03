const galleries = document.querySelectorAll(".gallery");

galleries.forEach((gallery) => {
    const track = gallery.querySelector(".gallery-track");
    const previousButton = gallery.querySelector(".gallery-arrow--left");
    const nextButton = gallery.querySelector(".gallery-arrow--right");

    if (!track || !previousButton || !nextButton) {
        return;
    }

    const getScrollDistance = () => {
        const card = track.querySelector(".project-card");

        if (!card) {
            return track.clientWidth;
        }

        const cardWidth = card.getBoundingClientRect().width;
        const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
        const cardsPerClick = 3;

        return cardWidth * cardsPerClick + gap * (cardsPerClick - 1);
    };

    previousButton.addEventListener("click", () => {
        track.scrollBy({
            left: -getScrollDistance(),
            behavior: "smooth"
        });
    });

    nextButton.addEventListener("click", () => {
        track.scrollBy({
            left: getScrollDistance(),
            behavior: "smooth"
        });
    });
});
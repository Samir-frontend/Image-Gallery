const images = [
    "nature1.jpg",
    "nature2.jpg",
    "city1.jpg",
    "city2.jpg",
    "animal1.jpg",
    "animal2.jpg"
];

let current = 0;
let slideInterval = null;

const mainImage = document.getElementById("mainImage");
const imageNumber = document.getElementById("imageNumber");

/* Update Main Image */

function updateImage() {
    mainImage.src = images[current];
    imageNumber.textContent = current + 1;
}

/* Next Image */

function nextImage() {
    current = (current + 1) % images.length;
    updateImage();
}

/* Previous Image */

function prevImage() {
    current = (current - 1 + images.length) % images.length;
    updateImage();
}

/* Auto Play */

function startSlide() {

    if (slideInterval) return;

    slideInterval = setInterval(() => {
        nextImage();
    }, 2000);
}

/* Stop Auto Play */

function stopSlide() {
    clearInterval(slideInterval);
    slideInterval = null;
}

/* Filter Images */

function filterImages(category) {

    const galleryImages =
        document.querySelectorAll(".gallery img");

    galleryImages.forEach(img => {

        if (
            category === "all" ||
            img.classList.contains(category)
        ) {
            img.style.display = "block";
        }
        else {
            img.style.display = "none";
        }

    });

}

/* Gallery Image Click */

const galleryImages =
    document.querySelectorAll(".gallery-img");

galleryImages.forEach((img, index) => {

    img.addEventListener("click", () => {

        mainImage.src = img.src;

        current = images.findIndex(
            image => img.src.includes(image)
        );

        imageNumber.textContent = current + 1;

    });

});

/* Lightbox */

const lightbox =
    document.getElementById("lightbox");

const lightboxImg =
    document.getElementById("lightboxImg");

mainImage.addEventListener("click", () => {

    lightbox.style.display = "flex";

    lightboxImg.src = mainImage.src;

});

/* Close Lightbox */

document.getElementById("closeLightbox")
.addEventListener("click", () => {

    lightbox.style.display = "none";

});

/* Click Outside Image */

lightbox.addEventListener("click", (e) => {

    if (e.target === lightbox) {
        lightbox.style.display = "none";
    }

});

/* Keyboard Navigation */

document.addEventListener("keydown", (e) => {

    if (e.key === "ArrowRight") {
        nextImage();
    }

    if (e.key === "ArrowLeft") {
        prevImage();
    }

    if (e.key === "Escape") {
        lightbox.style.display = "none";
    }

});

/* Initialize */

updateImage();



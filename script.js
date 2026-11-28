
// Shared navigation and Products-page slideshow
document.addEventListener("DOMContentLoaded", () => {

  // Mobile navigation
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.textContent = isOpen ? "×" : "☰";
    });
  }

  // Slideshow
  const slideImage = document.getElementById("slide-image");
  if (!slideImage) return;

  const products = [
    { name: 'Brita 6 Piece', image: 'images/Brita aqua 6 Piece.jpg', enquiry: 'Brita Blue 6 Piece' },
    { name: 'Brita 6 Piece', image: 'images/Brita Green 6 Piece.jpg', enquiry: 'Brita Green 6 Piece' },
    { name: 'Square 9 Piece', image: 'images/Chorus Red 9 Piece.jpg', enquiry: 'Square Red 9 Piece' },
    { name: 'Round 9 Piece', image: 'images/Round Red 9 Piece.jpg', enquiry: 'Round Red 9 Piece' },
    { name: 'Round 9 Piece', image: 'images/Round Tukri Golden 9 Piece.jpg', enquiry: 'Round Tukri Golden 9 Piece' },
    { name: 'Round 9 Piece', image: 'images/Round Golden 9 Piece.jpg', enquiry: 'Round Golden 9 Piece' },
    { name: 'Round 9 Piece', image: 'images/Round Grey 9 Piece.jpg', enquiry: 'Round Grey 9 Piece' },
    { name: 'Square 9 Piece', image: 'images/Square Grey 9 Piece.jpg', enquiry: 'Square Grey 9 Piece' },
    { name: 'Square 9 Piece', image: 'images/Chorus Golden 9 Piece.jpg', enquiry: 'Square Golden 9 Piece' },
    { name: 'Round 9 Piece', image: 'images/Round Tukri Grey 9 Piece.jpg', enquiry: 'Round Tukri Grey 9 Piece' },
    { name: 'Round Brown 6 Piece', image: 'images/Round Brown 6 Piece.jpg', enquiry: 'Round Brown 6 Piece' },
    { name: 'Square 6 Piece', image: 'images/Chorus Brown 6 Piece.jpg', enquiry: 'Square Brown 6 Piece' },
    { name: 'Round 6 Piece', image: 'images/Round 6 Piece.jpg', enquiry: 'Round Brown 6 Piece' },
    { name: 'Shefon 7 Piece', image: 'images/Shefon 7 Piece (Grey Color).jpg', enquiry: 'Shefon Grey 7 Piece' },
    { name: 'Shefon 7 Piece', image: 'images/Shefon 7 Piece (Pink Color).jpg', enquiry: 'Shefon Pink 7 Piece' },
    { name: 'Shefon 7 Piece', image: 'images/Shefon 7 Piece (Red color).jpg', enquiry: 'Shefon Red 7 Piece' },
    { name: 'Shefon 7 Piece', image: 'images/Shefon Cream White.jpg', enquiry: 'Shefon Cream White 7 Piece' },
    { name: 'Shefon 7 Piece', image: 'images/Shefon 7 Piece.jpg', enquiry: 'Shefon Brown 7 Piece' }
  ];

  const nameElement = document.getElementById("slide-name");
  const countElement = document.getElementById("slide-count");
  const whatsappElement = document.getElementById("slide-whatsapp");
  const dotsContainer = document.getElementById("slide-dots");
  const previousButton = document.querySelector(".slide-arrow.prev");
  const nextButton = document.querySelector(".slide-arrow.next");

  let currentIndex = 0;
  let timer = null;

  function showSlide(index) {
    currentIndex = (index + products.length) % products.length;

    const product = products[currentIndex];

    slideImage.src = product.image;
    slideImage.alt = product.enquiry;

    nameElement.textContent = product.name;

    countElement.textContent =
      String(currentIndex + 1).padStart(2, "0") +
      " / " +
      String(products.length).padStart(2, "0");

    whatsappElement.href =
      "https://wa.me/923244099132?text=" +
      encodeURIComponent(
        "Assalam-o-Alaikum! I am interested in " +
        product.enquiry + "."
      );

    [...dotsContainer.children].forEach((dot, i) => {
      dot.classList.toggle("active", i === currentIndex);
      dot.setAttribute(
        "aria-current",
        i === currentIndex ? "true" : "false"
      );
    });
  }

  // Create slideshow dots
  products.forEach((product, index) => {
    const dot = document.createElement("button");

    dot.type = "button";
    dot.className = "slide-dot";
    dot.setAttribute(
      "aria-label",
      "Show " + product.name + " slide " + (index + 1)
    );

    dot.addEventListener("click", () => {
      showSlide(index);
      restartTimer();
    });

    dotsContainer.appendChild(dot);
  });

  function nextSlide() {
    showSlide(currentIndex + 1);
  }

  function previousSlide() {
    showSlide(currentIndex - 1);
  }

  function startTimer() {
    clearInterval(timer);
    timer = setInterval(nextSlide, 1000);
  }

  function restartTimer() {
    startTimer();
  }

  nextButton.addEventListener("click", () => {
    nextSlide();
    restartTimer();
  });

  previousButton.addEventListener("click", () => {
    previousSlide();
    restartTimer();
  });

  // Pause on hover, resume when mouse leaves
  const slideshow = document.querySelector(".slideshow");

  slideshow.addEventListener("mouseenter", () => {
    clearInterval(timer);
  });

  slideshow.addEventListener("mouseleave", () => {
    startTimer();
  });

  // Start automatically
  showSlide(0);
  startTimer();

});

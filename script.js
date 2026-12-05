
// Bito/Shefon Kitchen Jars
// Shared navigation and Bootstrap product slideshow

document.addEventListener("DOMContentLoaded", () => {

  // MOBILE NAVIGATION
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {

      const isOpen = nav.classList.toggle("open");

      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.textContent = isOpen ? "×" : "☰";

    });
  }


  // ALL PRODUCTS
  const products = [

    {
      name: "Brita 6 Piece",
      image: "images/Brita aqua 6 Piece.jpg",
      enquiry: "Brita Blue 6 Piece"
    },

    {
      name: "Brita 6 Piece",
      image: "images/Brita Green 6 Piece.jpg",
      enquiry: "Brita Green 6 Piece"
    },

    {
      name: "Square 9 Piece",
      image: "images/Chorus Red 9 Piece.jpg",
      enquiry: "Square Red 9 Piece"
    },

    {
      name: "Round 9 Piece",
      image: "images/Round Red 9 Piece.jpg",
      enquiry: "Round Red 9 Piece"
    },

    {
      name: "Round 9 Piece",
      image: "images/Round Tukri Golden 9 Piece.jpg",
      enquiry: "Round Tukri Golden 9 Piece"
    },

    {
      name: "Round 9 Piece",
      image: "images/Round Golden 9 Piece.jpg",
      enquiry: "Round Golden 9 Piece"
    },

    {
      name: "Round 9 Piece",
      image: "images/Round Grey 9 Piece.jpg",
      enquiry: "Round Grey 9 Piece"
    },

    {
      name: "Square 9 Piece",
      image: "images/Square Grey 9 Piece.jpg",
      enquiry: "Square Grey 9 Piece"
    },

    {
      name: "Square 9 Piece",
      image: "images/Chorus Golden 9 Piece.jpg",
      enquiry: "Square Golden 9 Piece"
    },

    {
      name: "Round 9 Piece",
      image: "images/Round Tukri Grey 9 Piece.jpg",
      enquiry: "Round Tukri Grey 9 Piece"
    },

    {
      name: "Round 6 Piece",
      image: "images/Round Brown 6 Piece.jpg",
      enquiry: "Round Brown 6 Piece"
    },

    {
      name: "Square 6 Piece",
      image: "images/Chorus Brown 6 Piece.jpg",
      enquiry: "Square Brown 6 Piece"
    },

    {
      name: "Round 6 Piece",
      image: "images/Round 6 Piece.jpg",
      enquiry: "Round Brown 6 Piece"
    },

    {
      name: "Shefon 7 Piece",
      image: "images/Shefon 7 Piece (Grey Color).jpg",
      enquiry: "Shefon Grey 7 Piece"
    },

    {
      name: "Shefon 7 Piece",
      image: "images/Shefon 7 Piece (Pink Color).jpg",
      enquiry: "Shefon Pink 7 Piece"
    },

    {
      name: "Shefon 7 Piece",
      image: "images/Shefon 7 Piece (Red color).jpg",
      enquiry: "Shefon Red 7 Piece"
    },

    {
      name: "Shefon 7 Piece",
      image: "images/Shefon Cream White.jpg",
      enquiry: "Shefon Cream White 7 Piece"
    },

    {
      name: "Shefon 7 Piece",
      image: "images/Shefon 7 Piece.jpg",
      enquiry: "Shefon Brown 7 Piece"
    }

  ];


  // CREATE BOOTSTRAP SLIDESHOWS
  const carousels = document.querySelectorAll(
    "[data-product-carousel]"
  );

  carousels.forEach((carouselElement) => {

    const inner = carouselElement.querySelector(
      "[data-carousel-inner]"
    );

    const indicators = carouselElement.querySelector(
      "[data-carousel-indicators]"
    );

    const nameElement = carouselElement.parentElement.querySelector(
      "[data-carousel-name]"
    );

    const countElement = carouselElement.parentElement.querySelector(
      "[data-carousel-count]"
    );

    const whatsappElement = carouselElement.parentElement.querySelector(
      "[data-carousel-whatsapp]"
    );


    // Generate all slides and indicators
    products.forEach((product, index) => {

      // SLIDE
      const slide = document.createElement("div");

      slide.className =
        "carousel-item" + (index === 0 ? " active" : "");

      const img = document.createElement("img");

      img.src = product.image;
      img.alt = product.enquiry + " spice jar set";

      if (index === 0) {
        img.fetchPriority = "high";
      } else {
        img.loading = "lazy";
      }

      slide.appendChild(img);
      inner.appendChild(slide);


      // INDICATOR
      const indicator = document.createElement("button");

      indicator.type = "button";

      indicator.setAttribute(
        "data-bs-target",
        "#" + carouselElement.id
      );

      indicator.setAttribute(
        "data-bs-slide-to",
        String(index)
      );

      indicator.setAttribute(
        "aria-label",
        "Show " + product.enquiry
      );

      if (index === 0) {
        indicator.classList.add("active");
        indicator.setAttribute("aria-current", "true");
      }

      indicators.appendChild(indicator);

    });


    // UPDATE PRODUCT INFORMATION
    function updateProductInfo(index) {

      const product = products[index];

      if (nameElement) {
        nameElement.textContent = product.name;
      }

      if (countElement) {
        countElement.textContent =
          String(index + 1).padStart(2, "0") +
          " / " +
          String(products.length).padStart(2, "0");
      }

      if (whatsappElement) {

        const message =
          "Assalam-o-Alaikum! I am interested in " +
          product.enquiry + ".";

        whatsappElement.href =
          "https://wa.me/923244099132?text=" +
          encodeURIComponent(message);

      }

    }


    // INITIAL PRODUCT
    updateProductInfo(0);


    // UPDATE WHEN SLIDE CHANGES
    carouselElement.addEventListener(
      "slid.bs.carousel",
      (event) => {

        updateProductInfo(event.to);

      }
    );


    // START BOOTSTRAP CAROUSEL
    if (typeof bootstrap !== "undefined") {

      bootstrap.Carousel.getOrCreateInstance(
        carouselElement,
        {
          interval: 2500,
          ride: "carousel",
          pause: "hover",
          wrap: true,
          touch: true
        }
      );

    }

  });

});

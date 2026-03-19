const mainImage = document.getElementById("main-img");
const thumbnails = document.querySelectorAll(".thumb img");
const heading = document.querySelector("h1");

// Typing animation for heading
const text = heading.textContent;
let index = 0;
heading.textContent = "";
heading.classList.add("typing");

function typeText() {
  if (index < text.length) {
    heading.textContent += text[index];
    index++;
    setTimeout(typeText, 80);
  } else {
    // Remove cursor after typing is complete
    heading.classList.remove("typing");
  }
}

// Start typing animation
typeText();

// Set the first image as active by default
thumbnails[0].classList.add("active");

// Display the name of the selected image
function updateImageName(thumb) {
  const imageName = document.getElementById("image-name");
  const name = thumb.dataset.name;
  imageName.textContent = name;
  imageName.classList.remove("glow");
  // Trigger reflow to restart animation
  void imageName.offsetWidth;
  imageName.classList.add("glow");
}

// Set the first image name on load
updateImageName(thumbnails[0]);

thumbnails.forEach((thumb) => {
  thumb.addEventListener("click", () => {
    // Add fade out animation
    mainImage.classList.add("fade-out");

    // Wait for fade out, then change image and fade in
    setTimeout(() => {
      mainImage.src = thumb.src;
      mainImage.classList.remove("fade-out");

      // Remove active class from all thumbnails
      thumbnails.forEach((t) => t.classList.remove("active"));

      // Add active class to clicked thumbnail
      thumb.classList.add("active");

      // Update the image name with glow animation
      updateImageName(thumb);
    }, 250);
  });
});

function toggleSidebar() {
  const sidebar = document.getElementById("sidebar");
  sidebar.classList.toggle("active");
}

// Typing Animation
document.addEventListener("DOMContentLoaded", () => {
  const text = "Welcome to my portfolio!";
  const typewriter = document.querySelector(".typewriter-text");
  let index = 0;

  function type() {
    if (index < text.length) {
      typewriter.textContent += text.charAt(index);
      index++;
      setTimeout(type, 100); // typing speed
    }
  }

  type();
});

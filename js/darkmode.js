const darkModeBtn =
document.getElementById("darkModeBtn");

if (darkModeBtn) {

  // Load saved theme
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
  }

  darkModeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if (
      document.body.classList.contains("dark-mode")
    ) {
      localStorage.setItem(
        "theme",
        "dark"
      );
    } else {
      localStorage.setItem(
        "theme",
        "light"
      );
    }

  });

}
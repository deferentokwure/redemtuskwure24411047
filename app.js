const topBtn = document.getElementById("topBtn");
const modeBtn = document.getElementById("modeBtn");

window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    topBtn.style.display = "block";
  } else {
    topBtn.style.display = "none";
  }
});

topBtn.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

modeBtn.addEventListener("click", function () {
  document.body.classList.toggle("light-mode");

  if (document.body.classList.contains("light-mode")) {
    modeBtn.textContent = "☀️ Mode";
  } else {
    modeBtn.textContent = "🌙 Mode";
  }
});

alert("Selamat datang di Website Profil Pribadi Redemtus Kwure");
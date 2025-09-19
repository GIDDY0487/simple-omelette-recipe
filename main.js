const shareIcon = document.querySelector('.share-icon');
const popup = document.querySelector('.icons-profile-container');

shareIcon.addEventListener("click", function () {
  if (popup.style.opacity === "0" || popup.style.opacity === "") {
    popup.style.opacity = "1";
  } else {
    popup.style.opacity = "0";
  }
});



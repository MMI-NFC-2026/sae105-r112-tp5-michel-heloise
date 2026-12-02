// *** LIGHTBOX ***

// *** LIGHTBOX ***

const lightbox= document.querySelector("#lightbox");

const lightbox_img = document.querySelector("#lightbox img");

lightbox?.addEventListener("click", () => lightbox.close());

document.body.addEventListener("click", (evt) => {
  if (!evt.target.matches("[data-full-img]")) return;
  lightbox_img.src = evt.target.dataset.fullImg;
  lightbox.showModal();
});

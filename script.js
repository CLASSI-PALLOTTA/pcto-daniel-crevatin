// Clic su un'anteprima per ingrandirla, clic di nuovo per chiudere
const finestra = document.createElement("dialog");
const grande = document.createElement("img");
finestra.append(grande);
document.body.append(finestra);
document.querySelectorAll("figure img").forEach(img =>
  img.addEventListener("click", () => {
    grande.src = img.src;
    grande.alt = img.alt;
    finestra.showModal();
  }));
finestra.addEventListener("click", () => finestra.close());

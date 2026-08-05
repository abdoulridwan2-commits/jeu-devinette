let button = document.getElementById("button");
let form = document.getElementById("form");
let message = document.getElementById("message");
let link = document.getElementById("link");

const secretNumber = Math.floor(Math.random() * 200);
let attemps = 10;

button.onclick = function () {
  const input = document.getElementById("input");
  if (input.value != "") {
    if (input.value < secretNumber) {
      message.innerText = "le nombre est plus grands que" + input.value + "";
      message.style.color = "blue";
    } else if (input.value > secretNumber) {
      message.innerText = "le nombre est plus petit que" + input.value + "";
      message.style.color = "blue";
    }

    if (attemps == 0) {
      message.innerText =
        "vous avez perdu , essayer encore pour trouver la reponses " +
        secretNumber +
        "";
      message.style.color = "red";
      form.style.display = "none";
      link.style.display = "none";
    }
    attemps--;
    if (input.value == secretNumber) {
      message.innerText =
        "Bravo , vous avez trouver le nombre qui est " + secretNumber + "";
      message.style.color = "green";
      form.style.display = "none";
      link.style.display = "flex";
    }
  } else {
    message.innerText = "le champ est vide !";
    message.style.color = "red";
  }
};

let isModalOpen = false;
let contrastToggle = false; 

function toggleContrast() {
  contrastToggle = !contrastToggle;
  if (contrastToggle) {
      document.body.classList += "dark-theme"
  }
  else{
    document.body.classList.remove("dark-theme")
  }

}


const mailBtn = document.querySelector(".mail__btn");
const modal = document.querySelector(".modal");
const modalExit = document.querySelector(".modal__exit")
mailBtn.addEventListener("click", () => {
  modal.classList.add("is-open");
});
modalExit.addEventListener("click", () => {
  modal.classList.remove("is-open");
})

function contact(event) {
  event.preventDefault();
  const loading = document.querySelector(".modal__overlay--loading");
  const success = document.querySelector(".modal__overlay--sucess");

  emailjs
    .sendForm("service_sbbw7kx", "template_c7275r3", event.target)
    .then(() => {
      loading.classlist.remove("modal__overlay--visable");
      success.classlist += " modal__overlay--visable";
    })
    .catch(() => {
      loading.classlist.remove("modal__overlay--visible");
      alert(
        "The email service is temporaily unavailable. Please contact me directly at nicole.fisk06@outlook.com",
      );
    });
}


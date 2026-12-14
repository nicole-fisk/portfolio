let isModalOpen = false;
let contrastToggle = false; 
const scaleFactor = 1 / 20;

function moveBackground(event) {
  const shapes = document.querySelectorAll(".shape");
  const x = event.clientX * scaleFactor;
  const y = event.clientY * scaleFactor;

  for (let i = 0; i < shapes.length; ++i) {
    const isOdd = i % 2 !== 0;
    const boolInt = isOdd ? -1 : 1;
    shapes[i].style.transform = `translate(${x}px, ${y * boolInt}px)`
  }
}

function toggleContrast() {
  contrastToggle = !contrastToggle;
  if (contrastToggle) {
      document.body.classList += 'dark-theme'
  }
  else{
    document.body.classList.remove('dark-theme')
  }

}


function toggleModal() {
  document.body.classList.toggle('modal--open');
}

document.querySelector('.mail__btn').addEventListener('click', toggleModal);

function contact(event) {
  event.preventDefault();
  const loading = document.querySelector('.modal__overlay--loading');
  const success = document.querySelector('.modal__overlay--sucess');

  emailjs
    .sendForm('service_sbbw7kx', 'template_c7275r3', event.target)
    .then(() => {
      loading.classlist.remove('modal__overlay--visable');
      success.classlist += ' modal__overlay--visable';
    })
    .catch(() => {
      loading.classlist.remove('modal__overlay--visible');
      alert(
        "The email service is temporaily unavailable. Please contact me directly at nicole.fisk06@outlook.com",
      );
    });
}


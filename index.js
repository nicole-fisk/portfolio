
function contact (event) {
  event.preventDefault ();
  const loading = document.querySelector('.modal__overlay--loading')
  const success = document.querySelector('.modal__overlay--sucess')

  emailjs
    .sendForm(
    'service_sbbw7kx',
    'template_c7275r3'
    event.target )
    .then (() => {
        setTimeout (() => {
  loading.classlist.remove ("modal__overlay--visable")
  success.classlist += " modal__overlay--visable";
    }).catch ((
      => 
        loading.classlist.remove("modal__overlay--visible");
      alert(
        "The email service is temporaily unavailable. Please contact me directly at nicole.fisk06@outlook.com"
      );
    ))
}

let slideIndex=0;
function changeSlide(n) {
  const slides=document.querySelectorAll('.slide');
  slides[slideIndex].classList.remove('active');
  slideIndex=(slideIndex+n+slides.length)%slides.length;
  slides[slideIndex].classList.add('active');
}
function openModal(itemName) {
  document.getElementById('catText').innerText = `Спасибо, что выбрали нас. Наш пушистый менеджер уже бежит всё оформлять! 🐾`;
  document.getElementById('modal').classList.add('open');
}

function closeModal() {
  document.getElementById('modal').classList.remove('open');
}
function sendForm(e) {
  e.preventDefault();
  alert('Заявка отправлена! Мы скоро свяжемся с вами.');
  closeModal();
}

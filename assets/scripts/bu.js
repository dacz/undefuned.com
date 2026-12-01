function openm() {
  window.open(kala(openmc));
}
function openp() {
  window.open(kala(openpc));
}
const openmc = '6d61696c746f3a64617669646340756e646566756e65642e636f6d';
const openpc = '74656c3a2b343230373330353239373331';
function kala(s) {
  return s.split('').reduce((acc, it, i) => i % 2 ? [...acc.slice(0, acc.length - 1), [...(acc.slice(acc.length - 1)[0]), it]] : [...acc, [it]], []).map(i => parseInt(i.join(''), 16)).map(i => String.fromCharCode(i)).join('');
}
function kala2(s) {
  s = s.slice(4);
  return s.slice(0, 4) + ' ' + s.slice(4, 7) + ' ' + s.slice(7, 10) + ' ' + s.slice(10, 13);
}

const dialog = document.getElementById('contact-me');
// const button = document.getElementById('lets-talk');
const buttons = document.querySelectorAll('.lets-talk');
buttons.forEach(button => {
  button.addEventListener('click', (e) => {
    e.preventDefault();
    document.querySelector('#openm span').innerText = kala(openmc).slice(7);
    document.querySelector('#openp span').innerText = kala2(kala(openpc));
    dialog.showModal()
  });
});
dialog.addEventListener('show', () => {
  dialog.focus()
});
// dialog.addEventListener('close', () => { });


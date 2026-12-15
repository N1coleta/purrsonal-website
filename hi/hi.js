
const leftButton = document.querySelector('.option-left');
const rightButton = document.querySelector('.option-right');

const aboutButton = document.querySelector('#about');
aboutButton.addEventListener('click', () => {
    window.location.href = '../index.html';
});
const now = document.querySelector('#nowPage');
now.addEventListener('click', () => {
    window.location.href = '../now/index.html';
});



leftButton.addEventListener("click", (e) => {

  e.stopPropagation(); 
});

rightButton?.addEventListener("click", (e) => {
  e.stopPropagation(); 
});
leftButton.addEventListener('click', function(e){
    window.location.href="https://nerds.monster/niki/prev";
});
rightButton.addEventListener('click', function(e){
    window.location.href="https://nerds.monster/niki/next";
});



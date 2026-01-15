const buttons = document.querySelectorAll('.button')
// console.log(buttons)

const body = document.querySelector('body');

buttons.forEach(function (button) {
  // console.log(button);
  
  // here adding an eventlistener on button'-> i.e. when user clicks on button, execute this function
  button.addEventListener('click', function (e) {
    // console.log(e);
    // console.log(e.target);
    // e.target is "the element that was clicked"
    if (e.target.id === 'grey') {
      body.style.backgroundColor = e.target.id;
    }
    if (e.target.id === 'pink') {
      body.style.backgroundColor = e.target.id;
    }
    if (e.target.id === 'turquoise') {
      body.style.backgroundColor = e.target.id;
    }
    if (e.target.id === 'yellow') {
      body.style.backgroundColor = e.target.id;
    }
    
  });
});
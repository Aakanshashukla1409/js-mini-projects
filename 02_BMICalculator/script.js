// selecting form as submit button usme hai!
const form = document.querySelector('form')

// adding eventlistener
form.addEventListener('submit', function(e){
    e.preventDefault();

    //taking input of height,weight inside as eventlistener se pehle le lenge to empty value aajayegi usme(Values must be taken inside the event listener)
    //also .value gives a string value, so parsing it to int
    const height = parseInt(document.querySelector('#height').value)
    const weight = parseInt(document.querySelector('#weight').value)
    const result = document.querySelector('#result')

    if(height==="" || height<0 || isNaN(height)){
        result.innerHTML = `Please give valid height ${height}`
    }
    else if(weight==="" || weight<0 || isNaN(weight)){
        result.innerHTML = `Please give valid weight ${weight}`
    } else{
        const bmi = (weight / ((height * height) / 10000)).toFixed(2); //used .toFixed(2)-> gives result upto 2 decimal places
        result.innerHTML = `<span>${bmi}</span>`//thou bmi could hv been returned directly but span tag se it can be style(css file me styled hai result, go n see!)
    }

})
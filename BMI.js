 const form = document.querySelector('form');
 form.addEventListener('submit',function(e){
    e.preventDefault();

    const Height = parseInt(document.querySelector('#Height').value);
    const Weight = parseInt(document.querySelector('#Weight').value);
    const result = document.querySelector('#result')

    if(Height === '' || Height < 0 || isNaN(Height)){
        result.innerHTML = `please give a valid height ${Height}`;

    } else if (Weight === '' || Weight < 0 || isNaN(Weight)){
        result.innerHTML = `please give a valid Weight ${Weight}`;
    }
    else {
      const BMI =   (Weight/ ((Height*Height)/10000)).toFixed(2);
        let category;

    if (BMI < 18.6) {
        category = "Underweight";
    } 
    else if (BMI >= 18.6 && BMI <= 24.9) {
        category = "Normal";
    } 
    else {
        category = "Overweight";
    }

    result.innerHTML = `
        <span>BMI: ${BMI}</span>
        <br>
        <span>Category: ${category}</span>
    `;
}
    }
 );
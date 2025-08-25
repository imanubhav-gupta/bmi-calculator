function calculateBMI(){
    let height=document.getElementById("height").value;
    let weight=document.getElementById("weight").value;
    let result=document.getElementById("result");

    if(height === ""|| weight === ""){
        result.innerHTML= "Please enter both height and weight.";
        result.style.color="red";
        return;
    }
    height=parseFloat(height);
    weight=parseFloat(weight);

    let bmi=(weight/((height/100)**2)).toFixed(2);

    let category="";
    if(bmi<18.5){
        category="Underweight";
        result.style.color="blue";
    }
    else if(bmi >= 18.5 && bmi < 25){
        category="Normal";
        result.style.color="green";

    }
    else if(bmi>=25 && bmi <30){
        category="Overweight";
        result.style.color="Orange"

    }
    else{
        category="Obese";
        result.style.color="red";
    }
    result.innerHTML=`your bmi is <strong>${bmi}</strong> (${category})`;
}
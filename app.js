"use strict";

const gypsumInput = document.getElementById("gypsumInput");
const waterResult = document.getElementById("waterResult");

function calculate(){
  const gypsum = Number(gypsumInput.value);
  if(!gypsum || gypsum <= 0){
    waterResult.textContent = "0";
    return;
  }
  const water = gypsum / 4;
  waterResult.textContent = water.toFixed(0);
}

gypsumInput.addEventListener("input", calculate);
calculate();

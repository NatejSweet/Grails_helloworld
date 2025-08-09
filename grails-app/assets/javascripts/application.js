// This is a manifest file that'll be compiled into application.js.
//
// Any JavaScript file within this directory can be referenced here using a relative path.
//
// You're free to add application-wide JavaScript to this file, but it's generally better
// to create separate JavaScript files as needed.
//
//= require jquery-3.5.1.min
//= require popper.min
//= require bootstrap
//= require_self

let savedNumbers = [];
function incrementCounter() {
    let count = document.getElementById("count");
    if (count) {
        let currentValue = parseInt(count.innerText, 10);
        if (!isNaN(currentValue)) {
            count.innerText = currentValue + 1;
        } else {
            console.error("Counter value is not a number");
        }
    }
}

function decrementCounter(){
    let count = document.getElementById("count");
    if (count) {
        let currentValue = parseInt(count.innerText, 10);
        if (!isNaN(currentValue)){
            count.innerText= currentValue - 1;
        }

    }
}

function clearCounter() {
    let count = document.getElementById("count");
    if (count) {
        count.innerText = "0";
    }
}

function saveNumber() {
    let count = document.getElementById("count");
    if (count) {
        currentValue = parseInt(count.innerText, 10);
        if (!isNaN(currentValue)) {
            savedNumbers.push(currentValue);
            rerenderSavedNumbers();
        }
    }
}


function createSavedNumber(value, index) {
    let listItem = document.createElement('li');
    listItem.innerText = `${value} `;

    let deleteButton = document.createElement('button');
    deleteButton.innerText = "Delete";
    deleteButton.id = `delBtn_${index}`
    deleteButton.onclick = function() {
        deleteSavedNumber(index);
    };

    listItem.appendChild(deleteButton);
    return listItem;
}

function deleteSavedNumber(index){
    if (index > -1 && index < savedNumbers.length) {
        savedNumbers.splice(index, 1);
    }
    rerenderSavedNumbers()
}

function rerenderSavedNumbers(){
    let numberList = document.getElementById('savedNumbers');
    if (numberList) {
        numberList.innerHTML = '';
        for (let i = 0; i < savedNumbers.length; i++){
            numberList.appendChild(createSavedNumber(savedNumbers[i], i));
        }
    }
}
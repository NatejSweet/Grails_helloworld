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
        fetch('/number/increment', { method: 'POST' })
            .then(response => response.json())
            .then(data => {
                if (typeof data.count !== 'undefined') {
                    count.innerText = data.count;
                }
            })
            .catch(error => {
                console.error('Error incrementing counter:', error);
            });
    }
}

function decrementCounter(){
    let count = document.getElementById("count");
    if (count){
        fetch('/number/decrement', {method: 'POST'})
            .then(response => response.json())
            .then(data => {
                if (typeof data.count !== 'undefined') {
                    count.innerText = data.count;
                }
            })
            .catch(error => {
                console.error('Error decrementing counter:', error);
            })
    }
}

function clearCounter() {
    let count = document.getElementById("count");
    if (count){
        fetch('/number/clear', {method: 'POST'})
            .then(response => response.json())
            .then(data => {
                if (typeof data.count !== 'undefined') {
                    count.innerText = data.count;
                }
            })
            .catch(error => {
                console.error('Error decrementing counter:', error);
            })
    }
}

function saveNumber() {
    let count = document.getElementById("count");
    if (count){
        fetch('/number/save', {method: 'POST'})
            .then(response => response.json())
            .then(data => {
                if (typeof data.numbers !== 'undefined') {
                    rerenderSavedNumbers(data.numbers);
                }
            })
            .catch(error => {
                console.error('Error saving number:', error);
            })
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
    fetch(`/number/delete/${index}`, {method: 'POST'})
            .then(response => response.json())
            .then(data => {
                if (typeof data.numbers !== 'undefined') {
                    rerenderSavedNumbers(data.numbers);
                }
            })
            .catch(error => {
                console.error('Error deleting number:', error);
            })
}

function rerenderSavedNumbers(savedNumbers){
    let numberList = document.getElementById('savedNumbers');
    if (numberList) {
        numberList.innerHTML = '';
        for (let i = 0; i < savedNumbers.length; i++){
            numberList.appendChild(createSavedNumber(savedNumbers[i], i));
        }
    }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        incrementCounter,
        decrementCounter,
        clearCounter,
        saveNumber,
        createSavedNumber,
        deleteSavedNumber,
        rerenderSavedNumbers,
        savedNumbers
    };
}

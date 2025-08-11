var {
    incrementCounter,
    decrementCounter,
    clearCounter,
    saveNumber,
    savedNumbers
} = require('../../../grails-app/assets/javascripts/application.js');

describe('Counter functions', function() {
    beforeEach(function() {
        document.body.innerHTML = `
            <span id="count">0</span>
            <ul id="savedNumbers"></ul>
        `;
        document.getElementById('count').innerText='0';
        savedNumbers.length = 0;
    });

    it('increments the counter', function() {
        incrementCounter();
        expect(document.getElementById('count').innerText).toBe(1);
    });

    it('decrements the counter', function(){
        document.getElementById('count').innerText = '2';
        decrementCounter();
        expect(document.getElementById('count').innerText).toBe(1);
    });

    it('clears the counter', function() {
        document.getElementById('count').innerText = '5';
        clearCounter();
        expect(document.getElementById('count').innerText).toBe(0);
    });

    it('saves a number', function(){
        document.getElementById('count').innerText = '5';
        saveNumber();
        expect(savedNumbers).toContain(5);
    });
});
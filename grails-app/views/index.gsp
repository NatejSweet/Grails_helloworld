<!doctype html>
<html>
<head>
    <meta name="layout" content="alt"/>
    <asset:javascript src="application.js"/>
    <title>Welcome to Grails</title>
</head>
<body>
<p> okay, what next?</p>
<button id="incCountBtn" onClick="incrementCounter();">Increment Count</button>
<button id="decCountBtn" onClick="decrementCounter();">Decrement Count</button>

<button id="clearCountBtn" onClick="clearCounter();">Clear Count</button>
<p>Count: <span id="count">0</span></p>
<button id="saveCountBtn" onClick="saveNumber();">Save Number</button>
<h3>Saved Numbers</h3>
<ul id="savedNumbers">
    <g:each in="${savedNumbers}" var="number" status="i">
        <li>Saved #${i+1}: ${number}</li>
    </g:each>
</ul>
</body>
</html>

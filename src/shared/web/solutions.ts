/** Model answers used by the smoke test. The practice screen does not import this file. */
export const WEB_SOLUTIONS: Record<string, string> = {
  'web-html-shell': `<html>
  <head>
    <title>School Site</title>
  </head>
  <body>
  </body>
</html>
`,
  'web-html-headings': `<h1>Welcome</h1>
<h2>Topics</h2>
<h3>Today</h3>
<p>This is a paragraph</p>
`,
  'web-html-link': `<a href="rules.html">Club rules</a>
`,
  'web-html-image': `<img src="logo.png" alt="School logo" height="80" width="80">
`,
  'web-html-lists': `<ul>
  <li>CPU</li>
  <li>RAM</li>
</ul>
<ol>
  <li>Crawl</li>
  <li>Index</li>
  <li>Query</li>
</ol>
`,
  'web-html-form': `<form>
  <input type="text" name="age" id="age">
  <input type="password" name="secret">
  <input type="submit" value="Join">
</form>
`,
  'web-html-class-id': `<div class="infoBox" id="menu">
  <p id="message"></p>
</div>
`,
  'web-html-sheet-script': `<link rel="stylesheet" href="style.css">
<script>
</script>
`,
  'web-css-element': `h1 {
  color: navy;
  font-family: Arial;
  font-size: 24px;
}
`,
  'web-css-class': `.infoBox {
  background-color: green;
}
`,
  'web-css-id': `#menu {
  background-color: #A2441B;
  border-color: navy;
  border-style: solid;
  border-width: 1px;
}
`,
  'web-css-size': `img {
  height: 80px;
  width: 120px;
}
`,
  'web-js-inner': `chosenElement = document.getElementById("example");
chosenElement.innerHTML = "Hello World";
`,
  'web-js-write': `document.write("Hello World");
`,
  'web-js-alert': `alert("You must be 16 or over");
`,
  'web-js-function': `function checkAge() {
  var ageBox = document.getElementById("age");
  if (ageBox.value == "") {
    alert("Enter an age");
  }
}
`,
  'web-slide-club': `<style>
h1 {
  color: navy;
  font-family: Arial;
  font-size: 24px;
}
.infoBox {
  background-color: #EEEEEE;
  border-color: navy;
  border-style: solid;
  border-width: 1px;
}
#message {
  color: red;
}
</style>
<link rel="stylesheet" href="club.css">
<h1>Join the robotics club</h1>
<div class="infoBox">
  <form>
    <p>Age</p>
    <input type="text" name="age" id="age">
    <input type="submit" value="Join">
  </form>
  <ul>
    <li>Bring a laptop</li>
    <li>Sign in at the desk</li>
  </ul>
  <p id="message"></p>
  <p id="places"></p>
</div>
<a href="rules.html">Club rules</a>
<script>
function checkAge() {
  var ageBox = document.getElementById("age");
  var message = document.getElementById("message");
  if (ageBox.value == "") {
    message.innerHTML = "Enter an age";
    return false;
  }
  if (ageBox.value < 16) {
    alert("You must be 16 or over");
    return false;
  }
  message.innerHTML = "Age accepted on this device";
  var places = document.getElementById("places");
  places.innerHTML = "12 places left";
  alert("Welcome to the club");
  return true;
}
</script>
`,
  'web-slide-html': `<ul>
  <li>CPU</li>
  <li>RAM</li>
</ul>
<a href="notes.html">More notes</a>
`,
  'web-slide-css': `h1 {
  color: navy;
}

.infoBox {
  background-color: green;
}
`,
  'web-slide-js': `box = document.getElementById("total");
box.innerHTML = "Saved";
`,
  'web-slide-page': `<link rel="stylesheet" href="style.css">
<h1>Quiz</h1>
<div class="infoBox">
  <ul>
    <li>10 questions</li>
    <li>20 minutes</li>
  </ul>
  <form>
    <input type="text" id="score" name="score">
    <input type="submit" value="Save">
  </form>
  <p id="result"></p>
</div>
<script>
function showScore() {
  var box = document.getElementById("score");
  var result = document.getElementById("result");
  if (box.value == "") {
    alert("Enter a score");
  } else {
    result.innerHTML = "Score saved";
  }
}
</script>
`
}

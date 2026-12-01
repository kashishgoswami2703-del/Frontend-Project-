// ===== DATA: array of objects (one object per festival) =====
var festivals = [
  {id:1, name:"Diwali", state:"All India", month:"November", category:"Religious", image:"images/diwali.jpg",
   short:"The festival of lights celebrating good over evil.",
   history:"Diwali marks Lord Rama's return to Ayodhya after 14 years of exile.",
   significance:"It symbolises the victory of light over darkness and knowledge over ignorance.",
   rituals:"Lighting diyas, Lakshmi Puja, rangoli, bursting crackers.",
   food:"Laddu, Jalebi, Barfi, Chakli",
   attire:"New traditional clothes such as sarees and kurtas"},
  {id:2, name:"Holi", state:"Uttar Pradesh", month:"March", category:"Seasonal", image:"images/holi.jpg",
   short:"The festival of colours that welcomes spring.",
   history:"Holi is linked to the legend of Prahlad and Holika.",
   significance:"It celebrates the arrival of spring and the triumph of good over evil.",
   rituals:"Holika Dahan bonfire, playing with colours, singing and dancing.",
   food:"Gujiya, Thandai, Dahi Bhalla",
   attire:"White clothes that show the colours well"},
  {id:3, name:"Onam", state:"Kerala", month:"September", category:"Harvest", image:"images/onam.jpg",
   short:"Kerala's harvest festival welcoming King Mahabali.",
   history:"Onam remembers the legendary King Mahabali who ruled Kerala.",
   significance:"It celebrates harvest, unity and the spirit of equality.",
   rituals:"Pookalam flower carpets, boat races, Kathakali, Pulikali.",
   food:"Onam Sadya served on a banana leaf, Payasam",
   attire:"Kasavu saree and mundu (white and gold)"},
  {id:4, name:"Pongal", state:"Tamil Nadu", month:"January", category:"Harvest", image:"images/pongal.jpg",
   short:"A four-day harvest festival thanking the Sun God.",
   history:"Pongal is an ancient Tamil festival of thanksgiving for the harvest.",
   significance:"Farmers thank the Sun, nature and cattle for a good harvest.",
   rituals:"Boiling milk until it overflows, kolam designs, decorating cattle.",
   food:"Sakkarai Pongal, Ven Pongal",
   attire:"Silk sarees and veshti"},
  {id:5, name:"Baisakhi", state:"Punjab", month:"April", category:"Harvest", image:"images/baisakhi.jpg",
   short:"Punjab's harvest festival and Sikh new year.",
   history:"In 1699 Guru Gobind Singh founded the Khalsa Panth on this day.",
   significance:"It marks the wheat harvest and the Sikh new year.",
   rituals:"Visiting gurdwaras, Nagar Kirtan, Bhangra and Gidda.",
   food:"Makki di Roti, Sarson da Saag, Lassi",
   attire:"Colourful turbans, kurta, Patiala suits"},
  {id:6, name:"Durga Puja", state:"West Bengal", month:"October", category:"Religious", image:"images/durgapuja.jpg",
   short:"A grand celebration of Goddess Durga.",
   history:"It celebrates Goddess Durga's victory over the demon Mahishasura.",
   significance:"It represents the power of good over evil and is Bengal's biggest festival.",
   rituals:"Pandal visits, Dhunuchi dance, Sindoor Khela, idol immersion.",
   food:"Khichuri, Rasgulla, Sandesh",
   attire:"Red-and-white saree, dhoti-kurta"},
  {id:7, name:"Republic Day", state:"All India", month:"January", category:"National", image:"images/republic.jpg",
   short:"Celebrates the day the Constitution of India came into effect.",
   history:"The Constitution of India came into force on 26 January 1950.",
   significance:"It honours democracy, unity and the Constitution.",
   rituals:"Flag hoisting, the parade at Rajpath, cultural tableaux.",
   food:"Sweets such as Jalebi and Laddu",
   attire:"Clothes in saffron, white and green"},
  {id:8, name:"Ganesh Chaturthi", state:"Maharashtra", month:"September", category:"Religious", image:"images/ganesh.jpg",
   short:"The birthday of Lord Ganesha.",
   history:"The public celebration was popularised by Lokmanya Tilak.",
   significance:"Lord Ganesha is the remover of obstacles and god of wisdom.",
   rituals:"Installing idols, aarti, processions, immersion in water.",
   food:"Modak, Puran Poli",
   attire:"Traditional kurta, nauvari saree"},
  {id:9, name:"Hornbill Festival", state:"Nagaland", month:"December", category:"Regional", image:"images/hornbill.jpg",
   short:"The 'Festival of Festivals' of the Naga tribes.",
   history:"Started in 2000 to protect and show Naga heritage.",
   significance:"It brings all Naga tribes together to share their culture.",
   rituals:"Tribal dances, folk songs, traditional games, craft displays.",
   food:"Smoked pork with bamboo shoot, sticky rice",
   attire:"Colourful tribal dress with beads and feathers"}
];

var months = ["January","February","March","April","May","June","July","August","September","October","November","December"];

// ===== NAVBAR and FOOTER (same on every page, so we write them once) =====
function loadNavbarFooter() {
  var nav = document.getElementById("navbar");
  var foot = document.getElementById("footer");
  if (nav) {
    nav.innerHTML = '<nav class="navbar"><a href="index.html" class="logo">Festival Explorer</a>' +
      '<div class="links"><a href="index.html">Home</a><a href="explore.html">Explore Festivals</a>' +
      '<a href="calendar.html">Calendar</a><a href="quiz.html">Quiz</a><a href="login.html">Login</a></div></nav>';
  }
  if (foot) {
    foot.innerHTML = '<footer><h3>Festival Explorer</h3>' +
      '<p>An educational platform to explore the festivals of India.</p>' +
      '<p><a href="index.html">Home</a> | <a href="explore.html">Explore</a> | <a href="calendar.html">Calendar</a> | <a href="quiz.html">Quiz</a></p>' +
      '<p>&copy; 2026 Festival Explorer. All rights reserved.</p></footer>';
  }
}

// ===== SHOW FESTIVAL CARDS =====
function showCards(list, boxId) {
  var box = document.getElementById(boxId);
  var html = "";
  if (list.length == 0) {
    box.innerHTML = "<p class='msg'>No festivals found. Try different filters.</p>";
    return;
  }
  for (var i = 0; i < list.length; i++) {
    var f = list[i];
    html += '<div class="card">' +
      '<img src="' + f.image + '" alt="' + f.name + '">' +
      '<div class="card-body"><h3>' + f.name + '</h3>' +
      '<p>' + f.short + '</p>' +
      '<p class="info">' + f.state + ' | ' + f.month + ' | ' + f.category + '</p>' +
      '<a class="btn small" href="details.html?id=' + f.id + '">Read More</a></div></div>';
  }
  box.innerHTML = html;
}

// ===== EXPLORE PAGE: search + filter =====
function filterFestivals() {
  var text = document.getElementById("search").value.toLowerCase();
  var state = document.getElementById("state").value;
  var month = document.getElementById("month").value;
  var category = document.getElementById("category").value;
  var result = [];
  for (var i = 0; i < festivals.length; i++) {
    var f = festivals[i];
    var ok = true;
    if (text != "" && f.name.toLowerCase().indexOf(text) == -1) ok = false;
    if (state != "" && f.state != state) ok = false;
    if (month != "" && f.month != month) ok = false;
    if (category != "" && f.category != category) ok = false;
    if (ok) result.push(f);
  }
  showCards(result, "results");
}

function fillSelects() {
  var stateBox = document.getElementById("state");
  var monthBox = document.getElementById("month");
  var seen = [];
  for (var i = 0; i < festivals.length; i++) {
    if (seen.indexOf(festivals[i].state) == -1) {
      seen.push(festivals[i].state);
      stateBox.innerHTML += "<option>" + festivals[i].state + "</option>";
    }
  }
  for (var j = 0; j < months.length; j++) {
    monthBox.innerHTML += "<option>" + months[j] + "</option>";
  }
}

function startExplore() {
  fillSelects();
  // links from home page look like explore.html?category=Harvest
  var q = location.search.substring(1).split("=");
  if (q.length == 2) {
    document.getElementById(q[0]).value = decodeURIComponent(q[1]);
  }
  filterFestivals();
}

function clearFilters() {
  document.getElementById("search").value = "";
  document.getElementById("state").value = "";
  document.getElementById("month").value = "";
  document.getElementById("category").value = "";
  filterFestivals();
}

// ===== DETAILS PAGE =====
function showDetails() {
  var id = location.search.split("=")[1];
  var box = document.getElementById("detailBox");
  for (var i = 0; i < festivals.length; i++) {
    var f = festivals[i];
    if (f.id == id) {
      document.title = f.name + " - Festival Explorer";
      box.innerHTML = '<h1>' + f.name + '</h1>' +
        '<p class="info">' + f.state + ' | ' + f.month + ' | ' + f.category + '</p>' +
        '<img class="big" src="' + f.image + '" alt="' + f.name + '">' +
        '<table>' +
        '<tr><th>History</th><td>' + f.history + '</td></tr>' +
        '<tr><th>Cultural Significance</th><td>' + f.significance + '</td></tr>' +
        '<tr><th>Rituals</th><td>' + f.rituals + '</td></tr>' +
        '<tr><th>Traditional Food</th><td>' + f.food + '</td></tr>' +
        '<tr><th>Traditional Attire</th><td>' + f.attire + '</td></tr></table>';
      return;
    }
  }
  box.innerHTML = "<p class='msg'>Festival not found.</p>";
}

// ===== CALENDAR PAGE =====
function showCalendar() {
  var html = "<tr><th>Month</th><th>Festivals</th></tr>";
  for (var i = 0; i < months.length; i++) {
    var names = "";
    for (var j = 0; j < festivals.length; j++) {
      if (festivals[j].month == months[i]) {
        names += '<a href="details.html?id=' + festivals[j].id + '">' + festivals[j].name + '</a> ';
      }
    }
    if (names == "") names = "-";
    html += "<tr><td>" + months[i] + "</td><td>" + names + "</td></tr>";
  }
  document.getElementById("calendarTable").innerHTML = html;
}

// ===== QUIZ PAGE =====
var questions = [
  {q:"Which festival is called the festival of lights?", options:["Holi","Diwali","Onam","Baisakhi"], answer:1},
  {q:"Onam is mainly celebrated in which state?", options:["Kerala","Punjab","Bihar","Assam"], answer:0},
  {q:"Which festival is the festival of colours?", options:["Pongal","Diwali","Holi","Durga Puja"], answer:2},
  {q:"Pongal is a festival of which season/event?", options:["Winter snow","Harvest","Monsoon","Rocket launch"], answer:1},
  {q:"Durga Puja is most famous in which state?", options:["Gujarat","Goa","Punjab","West Bengal"], answer:3}
];

function showQuiz() {
  var html = "";
  for (var i = 0; i < questions.length; i++) {
    html += "<div class='question'><p><b>" + (i + 1) + ". " + questions[i].q + "</b></p>";
    for (var j = 0; j < questions[i].options.length; j++) {
      html += "<label><input type='radio' name='q" + i + "' value='" + j + "'> " + questions[i].options[j] + "</label><br>";
    }
    html += "</div>";
  }
  document.getElementById("quizBox").innerHTML = html;
}

function checkQuiz() {
  var score = 0;
  for (var i = 0; i < questions.length; i++) {
    var choices = document.getElementsByName("q" + i);
    for (var j = 0; j < choices.length; j++) {
      if (choices[j].checked && j == questions[i].answer) score++;
    }
  }
  var msg = "Your score: " + score + " / " + questions.length + ". ";
  if (score == 5) msg += "Excellent!";
  else if (score >= 3) msg += "Good job!";
  else msg += "Keep exploring festivals!";
  document.getElementById("quizResult").innerHTML = msg;
}

// ===== LOGIN / REGISTER VALIDATION =====
function validateLogin() {
  var email = document.getElementById("email").value;
  var pass = document.getElementById("password").value;
  var msg = document.getElementById("message");
  if (email == "" || pass == "") { msg.innerHTML = "Please fill all fields."; msg.className = "error"; return false; }
  if (email.indexOf("@") == -1) { msg.innerHTML = "Enter a valid email."; msg.className = "error"; return false; }
  if (pass.length < 6) { msg.innerHTML = "Password must be at least 6 characters."; msg.className = "error"; return false; }
  msg.innerHTML = "Login successful! Welcome back."; msg.className = "success";
  return false; // stops the page from reloading
}

function validateRegister() {
  var name = document.getElementById("name").value;
  var email = document.getElementById("email").value;
  var pass = document.getElementById("password").value;
  var pass2 = document.getElementById("confirm").value;
  var msg = document.getElementById("message");
  if (name == "" || email == "" || pass == "" || pass2 == "") { msg.innerHTML = "Please fill all fields."; msg.className = "error"; return false; }
  if (email.indexOf("@") == -1) { msg.innerHTML = "Enter a valid email."; msg.className = "error"; return false; }
  if (pass.length < 6) { msg.innerHTML = "Password must be at least 6 characters."; msg.className = "error"; return false; }
  if (pass != pass2) { msg.innerHTML = "Passwords do not match."; msg.className = "error"; return false; }
  msg.innerHTML = "Registration successful, " + name + "!"; msg.className = "success";
  return false;
}

// ===== HOME PAGE: show first 6 festivals as featured =====
function showFeatured() {
  showCards(festivals.slice(0, 6), "featured");
}

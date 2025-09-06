const kidQuestions = [
  { question: "What does HTML stand for?",
     options:
     [
      "HyperText Makeup Language",
       "HyperText Markup Language",
     "HighText Marking Language",
      "Hyper Tool Multi Language"],
      answer: "HyperText Markup Language" },
  { question: "Which tag is used to display an image in HTML?",
     options: [
      "<image>", 
                "<pic>",
                 "<img>", 
                 "<src>"],
      answer: "<img>" },
  { question: "CSS is used for?",
     options: [
      "Structure",
       "Styling",
       "Database",
       "Networking"],
      answer: "Styling" },
  { question: "Which symbol is used for comments in JavaScript?",
     options: [
      "//",
       "/* */", 
     
       "#", 
     
      "<!-- -->"],
     
      answer: "//" },
  { question: "Which is the smallest heading tag in HTML?",
     options:
      ["<h1>", 
      "<h6>",
       "<h3>",
       "<h5>"]
     , answer: "<h6>" },
  { question: "Which attribute is used to provide alternate text for an image?",
     options:
      ["title", 
      "alt",
       "src", 
      "href"],
      answer: "alt" },
  { question: "Which HTML tag is used to create a hyperlink?",
     options:
      ["<link>",
       "<a>", 
      "<href>",
       "<hyper>"],
      answer: "<a>" },
  { question: "What does CSS stand for?", 
    options: [
      "Creative Style Sheets",
       "Cascading Style Sheets",
       "Computer Style Sheets", 
      "Colorful Style Sheets"],
     answer: "Cascading Style Sheets" },
  { question: "Which input type is used to create a password field?", 
    options: [
      "text",
       "password", 
      "number",
       "email"],
     answer: "password" },
  { question: "Which tag is used for line breaks in HTML?",
     options: [
      "<break>",
       "<br>",
       "<lb>", 
      "<line>"],
      answer: "<br>" },
  { question: "In HTML, <ul> is used for?",
     options: [
      "Ordered List", 
      "Unordered List", 
      "Underline", 
      "Upload"],
      answer: "Unordered List" },
  { question: "Which file extension is correct for JavaScript?",
     options: [
      ".js", 
      ".java",
       ".jsx",
       ".jss"],
      answer: ".js" },
  { question: "Which HTML element is used to display a table?",
     options: [
      "<tbl>",
       "<table>",
       "<tr>",
       "<td>"],
      answer: "<table>" },
  { question: "Which property changes text color in CSS?",
     options: [
      "font-color",
       "text-color",
       "color",
       "background-color"],
      answer: "color" },
  { question: "Which tag creates a checkbox in HTML?",
     options: [
      "<input type='checkbox'>",
       "<checkbox>", 
      "<check>",
       "<cb>"],
      answer: "<input type='checkbox'>" },
  { question: "Which HTML tag is used for videos?",
     options: [
      "<movie>",
       "<video>",
       "<vid>",
       "<media>"],
      answer: "<video>" },
  { question: "Which attribute specifies the URL in an <a> tag?",
     options: [
      "src",
       "alt",
       "link",
       "href"],
      answer: "href" },
  { question: "Which symbol is used for id selector in CSS?",
     options: [
      ".",
       "#",
       "*",
       "&"],
      answer: "#" },
  { question: "Which HTML tag is used for bold text?", 
    options: [
      "<b>",
       "<strong>",
       "<bold>",
       "Both <b> and <strong>"],
     answer: "Both <b> and <strong>" },
  { question: "Which tag is used to insert a horizontal line?",
     options: 
     [
      "<line>",
       "<hr>", "<hl>", 
      "<border>"], 
     answer: "<hr>" }
];

const advancedQuestions = [
  { question: "Which keyword is used to declare a constant variable in JavaScript?", options: ["var", "let", "const", "static"], answer: "const" },
  { question: "Which CSS property creates space inside an element?", options: ["margin", "padding", "spacing", "border-spacing"], answer: "padding" },
  { question: "Which company developed JavaScript?", options: ["Google", "Netscape", "Microsoft", "Oracle"], answer: "Netscape" },
  { question: "What is the default position value in CSS?", options: ["absolute", "fixed", "relative", "static"], answer: "static" },
  { question: "Which method is used to add an element at the end of an array in JS?", options: ["push()", "pop()", "shift()", "unshift()"], answer: "push()" },
  { question: "Which operator checks both value and type in JS?", options: ["==", "===", "=", "!="], answer: "===" },
  { question: "Which HTML tag is used to define metadata?", options: ["<meta>", "<head>", "<data>", "<info>"], answer: "<meta>" },
  { question: "Which function converts JSON string to object?", options: ["JSON.parse()", "JSON.stringify()", "parse.JSON()", "objectify()"], answer: "JSON.parse()" },
  { question: "Which HTML tag defines a dropdown list?", options: ["<input>", "<select>", "<option>", "<dropdown>"], answer: "<select>" },
  { question: "Which pseudo-class styles the first child element?", options: [":first", ":first-child", ":child-first", ":start"], answer: ":first-child" },
  { question: "Which method is used to select an element by ID in JS?", options: ["getElementById()", "querySelector()", "getById()", "getElement()"], answer: "getElementById()" },
  { question: "Which CSS property makes text bold?", options: ["font-style", "font-weight", "bold", "text-bold"], answer: "font-weight" },
  { question: "Which HTML tag defines an inline frame?", options: ["<iframe>", "<frame>", "<embed>", "<window>"], answer: "<iframe>" },
  { question: "Which method removes the last element of an array?", options: ["shift()", "pop()", "splice()", "delete()"], answer: "pop()" },
  { question: "Which protocol is more secure for websites?", options: ["HTTP", "FTP", "SMTP", "HTTPS"], answer: "HTTPS" },
  { question: "Which CSS property controls text size?", options: ["font-size", "text-size", "size", "font"], answer: "font-size" },
  { question: "Which method is used to write content into HTML document in JS?", options: ["console.log()", "document.write()", "innerHTML()", "print()"], answer: "document.write()" },
  { question: "Which tag is used to define a list item?", options: ["<li>", "<ul>", "<ol>", "<list>"], answer: "<li>" },
  { question: "Which symbol is used for class selector in CSS?", options: [".", "#", "*", "&"], answer: "." },
  { question: "Which keyword stops the execution of a loop?", options: ["stop", "exit", "break", "end"], answer: "break" }
];

let quizQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let user = {};

function startQuiz() {
  const name = document.getElementById("name").value.trim();
  const age = document.getElementById("age").value.trim();
  const studentClass = document.getElementById("studentClass").value.trim();

  if (!name || !age || !studentClass) {
    alert("⚠️ Please fill all fields!");
    return;
  }

  user = { name, age, studentClass };

  // ✅ age check
  quizQuestions = parseInt(age) > 15 ? [...advancedQuestions] : [...kidQuestions];

  document.getElementById("userForm").classList.add("hidden");
  document.getElementById("quiz").classList.remove("hidden");

  shuffleQuestions();
  loadQuestion();
}

function shuffleQuestions() {
  quizQuestions.sort(() => Math.random() - 0.5);
}

function loadQuestion() {
  if (currentQuestionIndex >= quizQuestions.length) {
    endQuiz();
    return;
  }

  const questionData = quizQuestions[currentQuestionIndex];
  document.getElementById("question").textContent = questionData.question;

  const optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";

  questionData.options.forEach(option => {
    const button = document.createElement("button");
    button.textContent = option;
    button.className = "option-btn";
    button.onclick = () => selectOption(option);
    optionsDiv.appendChild(button);
  });
}

function selectOption(selected) {
  const questionData = quizQuestions[currentQuestionIndex];
  const buttons = document.querySelectorAll(".option-btn");

  buttons.forEach(btn => {
    if (btn.textContent === questionData.answer) {
      btn.classList.add("correct");
    } else if (btn.textContent === selected) {
      btn.classList.add("wrong");
    }
    btn.disabled = true;
  });

  if (selected === questionData.answer) {
    score++;
  }

  setTimeout(nextQuestion, 1000);
}

function nextQuestion() {
  currentQuestionIndex++;
  loadQuestion();
}

function endQuiz() {
  document.getElementById("quiz").classList.add("hidden");
  document.getElementById("result").classList.remove("hidden");

  document.getElementById("resultText").textContent =
    `${user.name}, Age: ${user.age}, Class: ${user.studentClass}\n` +
    `Your Score: ${score} / ${quizQuestions.length}`;
}
{
let quizQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let user = {};
let timer;
let timeLeft = 30; // har question ke liye 30 sec
}
function startQuiz() {
  const name = document.getElementById("name").value.trim();
  const age = document.getElementById("age").value.trim();
  const studentClass = document.getElementById("studentClass").value.trim();

  if (!name || !age || !studentClass) {
    alert("⚠️ Please fill all fields!");
    return;
  }

  user = { name, age, studentClass };

  // ✅ age check
  quizQuestions = parseInt(age) > 15 ? [...advancedQuestions] : [...kidQuestions];

  document.getElementById("userForm").classList.add("hidden");
  document.getElementById("quiz").classList.remove("hidden");

  shuffleQuestions();
  loadQuestion();
}

function shuffleQuestions() {
  quizQuestions.sort(() => Math.random() - 0.5);
}

function loadQuestion() {
  if (currentQuestionIndex >= quizQuestions.length) {
    endQuiz();
    return;
  }

  clearInterval(timer);
  timeLeft = 30;
  document.getElementById("timeLeft").textContent = timeLeft;

  timer = setInterval(() => {
    timeLeft--;
    document.getElementById("timeLeft").textContent = timeLeft;

    if (timeLeft <= 0) {
      clearInterval(timer);
      nextQuestion();
    }
  }, 1000);

  const questionData = quizQuestions[currentQuestionIndex];
  document.getElementById("question").textContent = questionData.question;

  const optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";

  questionData.options.forEach(option => {
    const button = document.createElement("button");
    button.textContent = option;
    button.className = "option-btn";
    button.onclick = () => selectOption(option);
    optionsDiv.appendChild(button);
  });
}

function selectOption(selected) {
  clearInterval(timer);
  const questionData = quizQuestions[currentQuestionIndex];
  const buttons = document.querySelectorAll(".option-btn");

  buttons.forEach(btn => {
    if (btn.textContent === questionData.answer) {
      btn.classList.add("correct");
    } else if (btn.textContent === selected) {
      btn.classList.add("wrong");
    }
    btn.disabled = true;
  });

  if (selected === questionData.answer) {
    score++;
  }

  setTimeout(nextQuestion, 1000);
}

function nextQuestion() {
  currentQuestionIndex++;
  loadQuestion();
}

function endQuiz() {
  clearInterval(timer);
  document.getElementById("quiz").classList.add("hidden");
  document.getElementById("result").classList.remove("hidden");

  document.getElementById("resultText").textContent =
    `${user.name}, Age: ${user.age}, Class: ${user.studentClass}\n` +
    `Your Score: ${score} / ${quizQuestions.length}`;
}

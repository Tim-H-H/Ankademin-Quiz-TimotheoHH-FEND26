const questions = [
    {
        question: "What size is this sensor?",
        options: ["One-inch", "Micro-four-thirds", "aps-c", "Full-frame", "Medium format"],
        answer: 2,
        img: "./Images/Canon-Eos-R7-APSC-Sensor-IMG_1798-1024x576.webp",
        feedback: "The sensor in the image is APS-C. It is larger than one-inch and Micro Four Thirds sensors, but smaller than full-frame."
    },
    {
        question: "What does DSLR stand for?",
        options: ["Digital Single-Lens Reflex", "Direct Single-Lens Reflex", "Digital Static-Lens Reflex", "Direct Static-Lens Reflex"],
        answer: 0,
        img: "./Images/Nikon-D7500-DSLR.webp",
        feedback: "DSLR stands for Digital Single-Lens Reflex, which refers to a type of camera that uses a mirror mechanism to reflect light from the lens up into an optical viewfinder."
    },
    {
        question: "What can be an effective guide for good composition?",
        options: ["Rule of thirds", "Golden ratio", "Leading lines", "All of the above"],
        answer: 3,
        img: "./Images/Person-holding-camera.webp",
        feedback: "All of the options listed can be effective guides for good composition in photography. The rule of thirds, golden ratio, and leading lines are all techniques that can help create visually appealing and balanced images."
    },
    {
        question: "What is the main purpose of a camera's built in light meter?",
        options: ["To measure the amount of light entering the camera", "To control the camera's exposure settings", "To adjust the camera's focus", "To display the camera's battery level"],
        answer: 0,
        img: "./Images/Common-Camera-Metering-Modes.webp",
        feedback: "The main purpose of a camera's built-in light meter is to measure the amount of light entering the camera, which helps in determining the correct exposure settings."
    },
    {
        question: "What is a 'prime' lens?",
        options: ["A lens of a fixed focal length", "A portrait lens", "A lens with good image quality"],
        answer: 0,
        img: "./Images/Sigma35mm.webp",
        feedback: "A 'prime' lens is a lens of a fixed focal length, meaning it cannot zoom. These lenses are often known for their sharp image quality and wider maximum apertures."
    },
    {
        question: "How many pixels would make up a 16megapixel image?",
        options: ["160000 pixels", "1.6 million pixels", "16 million pixels", "160 million pixels"],
        answer: 2,
        img: "./Images/large-format-image-sensor.webp",
        feedback: "A 16megapixel image would have 16 million pixels."
    },
    {
        question: "Which of the following shutter speed settings would be best for 'panning' shots?",
        options: ["1/1000 second", "1/250 second", "1/60 second"],
        answer: 2,
        img: "./Images/panning-photography-1.webp",
        feedback: "For 'panning' shots, a slower shutter speed like 1/60 second is typically used to create motion blur while keeping the subject relatively sharp."
    },
    {
        question: "How many stops difference is there between f16 and f8?",
        options: ["1 stop", "2 stops", "3 stops", "4 stops"],
        answer: 1,
        img: "./Images/f-stops.webp",
        feedback: "There are 2 stops difference between f16 and f8."
    },
    {
        question: "Which of the following best describes depth of field?",
        options: ["Lenses with the best optical clarity", "The blurry effect of large aperture lenses", "The range of sharpness behind and in front of the focus point"],
        answer: 2,
        img: "./Images/interior-building-defocused_1194-1125.webp",
        feedback: "Depth of field refers to the range of sharpness behind and in front of the focus point in an image. A larger depth of field means more of the image is in focus, while a shallower depth of field results in more background and foreground blur."
    },
    {
        question: "If you were to shoot a portrait image which of the following aperture settings would most likely be your best option to blur the background?",
        options: ["f/1.4", "f/2.8", "f/5.6", "f/8"],
        answer: 0,
        img: "./Images/blur_background_hero_9bab6513c4.webp",
        feedback: "A wider aperture (lower f-number) like f/1.4 would create a shallower depth of field, resulting in a blurred background."
    }
];

const quiz = document.querySelector("#quiz");
const resultBox = document.querySelector("#result");
const progress = document.querySelector("#progress");
const questionText = document.querySelector("#question");
const image = document.querySelector("#image");
const options = document.querySelector("#options");
const feedback = document.querySelector("#feedback");
const scoreText = document.querySelector("#score");
const nextButton = document.querySelector("#next");
const restartButton = document.querySelector("#restart");

let current = 0;
let score = 0;

function render() {
  const currentquestion = questions[current];

  progress.textContent = "Question " + (current + 1) + " of " + questions.length;
  questionText.textContent = currentquestion.question;
  image.src = currentquestion.img;
  image.alt = currentquestion.question;
  feedback.textContent = "";
  nextButton.classList.add("hidden");
  options.innerHTML = "";

  currentquestion.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.textContent = option;
    button.addEventListener("click", () => {
      checkAnswer(index);
    });
    options.append(button);
  });
}

function checkAnswer(chosen) {
  const currentquestion = questions[current];
  const buttons = document.querySelectorAll("#options button");

  buttons.forEach((button) => {
    button.disabled = true;
  });

  buttons[currentquestion.answer].classList.add("correct");

  if (chosen === currentquestion.answer) {
    score++;
  } else {
    buttons[chosen].classList.add("wrong");
  }

  feedback.textContent = currentquestion.feedback;
  nextButton.classList.remove("hidden");
}

function next() {
  current++;

  if (current < questions.length) {
    render();
  } else {
    quiz.classList.add("hidden");
    resultBox.classList.remove("hidden");
    scoreText.textContent = "You scored " + score + " out of " + questions.length;
  }
}

function restart() {
  current = 0;
  score = 0;
  resultBox.classList.add("hidden");
  quiz.classList.remove("hidden");
  render();
}

nextButton.addEventListener("click", next);
restartButton.addEventListener("click", restart);

render();

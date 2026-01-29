import * as El from "./selector.js";

console.log(El);
// in first load the bag of the wiin be dispply none
El.resulteWine.style.display = "none";
El.resultelose.style.display = "none";

//  THe Hard
let difecolt = "Medium";

//All buttons
El.buttons.forEach((e) => {
  /* Time.textContent = 0 */
  e.addEventListener("click", function () {
    El.buttons.forEach((e) => {
      e.classList.remove("buttonclick");
      e.removeAttribute("name");
    });
    e.classList.add("buttonclick");
    e.setAttribute("name", "don");

    if (e.textContent !== "Passage" && e.textContent !== "Timed(60s)") {
      difecolt = e.textContent;
      console.log(e.textContent);
      getData();
    }
  });
});

// TimedStop
El.TimedStop.addEventListener("click", function () {
  El.Time.textContent = 60;
});
// thhe dont with time
El.Passage.addEventListener("click", function () {
  El.Time.textContent = "0";
});

// First button
El.btnstart.addEventListener("click", function () {
  if (El.Time.textContent == 60) {
    Timed();
  }
  El.blure.classList.remove("blur");
  El.startpage.style.display = "none";
  El.typinput.focus();

  //All span  in  text area not correct
  document.querySelectorAll("#text-display span").forEach((span) => {
    span.classList.remove("corect", "uncorect");
  });
});

/* Fecth API */
async function getData() {
  try {
    let respons = await fetch("./data.json");
    if (!respons.ok) {
      throw new Error("Fild of git Data");
    }
    let jsdata = await respons.json();
    rendarData(jsdata);
  } catch (error) {
    console.log("fild", error);
  }
}
getData();

// get the data
function rendarData(data) {
  if (difecolt == "Medium") {
    characterCheckMedium(data);
  }
  if (difecolt == "Hard") {
    characterCheckHard(data);
  }
  if (difecolt == "Easy") {
    characterCheckEasy(data);
  }
}

function characterCheckEasy(data) {
  let random = Math.floor(Math.random() * data.Easy.length);

  let selecttext = data.Easy[random].text;
  El.textarea.innerHTML = selecttext
    .split("")
    .map((char) => {
      return `<span>${char}</span>`;
    })
    .join("");
  theinputFun();
}

function characterCheckMedium(data) {
  let random = Math.floor(Math.random() * data.Medium.length);

  let selecttext = data.Medium[random].text;
  El.textarea.innerHTML = selecttext
    .split("")
    .map((char) => {
      return `<span>${char}</span>`;
    })
    .join("");
  theinputFun();
}

function characterCheckHard(data) {
  let random = Math.floor(Math.random() * data.Hard.length);

  let selecttext = data.Hard[random].text;
  El.textarea.innerHTML = selecttext
    .split("")
    .map((char) => {
      return `<span>${char}</span>`;
    })
    .join("");

  theinputFun();
}

function theinputFun() {
  let spans = document.querySelectorAll("#text-display span");
  El.input.addEventListener("input", function () {
    El.best.textContent = 0;
    let Wparesult = 0;
    El.Accuracy.textContent = spans.length;
    const uservalue = El.input.value.split("");
    spans.forEach((charspan, index) => {
      charspan.classList.add("corect");
      const userChar = uservalue[index];
      if (userChar == null) {
        charspan.classList.remove("corect", "uncorect");
      } else if (userChar.toLowerCase() === charspan.textContent.toLowerCase()) {
        document.querySelector('audio').play();
        El.best.textContent = +El.best.textContent + 1;
        El.Accuracy.textContent -= 1;
        Wparesult = Wparesult + 1;
        charspan.classList.add("corect");
        charspan.classList.remove("uncorect");
      } else {
        document.querySelector('audio').play();
        Wparesult = Wparesult - 1;
        charspan.classList.add("uncorect");
        charspan.classList.remove("corect");
      }
    });
    El.Wpa.textContent = Wparesult;
    if (Wparesult < 0) {
    El.Wpa.textContent = 0;
    } else {
      El.Wpa.textContent = Wparesult;
    }
    if (spans.length == uservalue.length) {
      TheEnd(spans);
      console.log(spans);
    }
  });
}

let timer;
function Timed() {
  timer = setInterval(() => {
    El.Time.textContent = +El.Time.textContent - 1;
    if (El.Time.textContent == "0") {
      clearInterval(timer);
      TheEnd();
    }
  }, 1000);
}

function TheEnd(spans) {
  console.log(spans);
  El.main.style.display = "none";
  El.nav.style.display = "none";
  clearInterval(timer);
  if (parseInt(El.best.textContent) >= 20) {
    theresulteWine(spans);
    console.log(parseInt(El.best.textContent));
  }
  if (parseInt(El.best.textContent) < 20) {
    theresultelose(spans);
  }
}

function theresulteWine(spans) {
  El.resulteWine.style.display = "block";
  El.resulteWPA.textContent = El.best.textContent;

  El.ScorAccuracy.textContent =
    (
      (El.best.textContent /
        document.querySelectorAll("#text-display span").length) *
      100
    ).toFixed(1) + "%";
  El.ScoreCharacters.textContent = El.Accuracy.textContent;
  El.Goodresult.textContent = El.Wpa.textContent;

  El.Restart.addEventListener("click", function () {
    El.resulteWine.style.display = "none";
    El.main.style.display = "block";
    El.nav.style.display = "flex";
    El.blure.classList.add("blur");
    El.startpage.style.display = "block";
    El.typinput.focus();
    El.input.value = "";
    El.Time.textContent = 60;
    El.input.focus();

    /*Timed() */
  });
}

function theresultelose(spans) {
  El.resultelose.style.display = "block";
  El.resulteWPA2.textContent = El.best.textContent;

  El.ScorAccuracy.textContent =
    (
      (El.best.textContent /
        document.querySelectorAll("#text-display span").length) *
      100
    ).toFixed(1) + "%";
  El.ScoreCharacters2.textContent = El.Accuracy.textContent;
  El.Goodresult2.textContent = El.Wpa.textContent;

  El.Restart2.addEventListener("click", function () {
    El.resultelose.style.display = "none";
    El.main.style.display = "block";
    El.nav.style.display = "flex";
    El.blure.classList.add("blur");
    El.startpage.style.display = "block";
    El.typinput.focus();
    El.input.value = "";
    getData();
    console.log(spans);
    El.Time.textContent = 60;
    El.input.focus();
  });
}

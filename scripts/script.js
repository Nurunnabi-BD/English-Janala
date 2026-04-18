const loadlessons = () => {
  fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res) => res.json())
    .then((json) => displayLesson(json.data));
};

const removeClass = () => {
  const classBtn = document.querySelectorAll(".all-btn");
  classBtn.forEach((btn) => btn.classList.remove("active"));
};

const loadLevelWords = (id) => {
  menagSpinner(true);
  const url = `https://openapi.programming-hero.com/api/level/${id}`;
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      removeClass();
      const lessonBtn = document.getElementById(`lesson-btn-${id}`);
      lessonBtn.classList.add("active");
      singleWord(data.data);
    });
};

const singleWord = (words) => {
  const wordsContainer = document.getElementById("words-container");
  wordsContainer.innerHTML = "";

  if (words.length == 0) {
    wordsContainer.innerHTML = `
      <div class="text-center col-span-full">
        <img class="mx-auto" src="./assets/alert-error.png" />
        <p class="md:text-[14px] font-bangla text-[#79716B] py-3">
          এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।
        </p>
        <h2 class="md:text-[34px] font-bangla pb-4 font-bold">নেক্সট Lesson এ যান</h2>
      </div>
    `;
    menagSpinner(false);
    return;
  }

  words.forEach((word) => {
    const wordDiv = document.createElement("div");
    wordDiv.innerHTML = `
      <div class="bg-white text-center rounded-xl shadow-sm py-10 px-5">
        <h2 class="md:text-[32px] font-bold py-3">${word.word ? word.word : "শব্দ পাওয়া যায়নি"}</h2>
        <p class="md:text-[20px] font-medium py-3">Meaning /Pronounciation</p>
        <div class="md:text-[32px] font-semibold py-3 font-bangla">
          "${word.meaning ? word.meaning : "অর্থ পাওয়া যায়নি"} / ${word.pronunciation ? word.pronunciation : "Pronunciation পাওয়া যায়নি"}"
        </div>
        <div class="flex justify-between items-center pt-5">
          <button onClick="loadWordDetail(${word.id})" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]">
            <i class="fa-solid fa-circle-info"></i>
          </button>
          <button onClick="my_modal_5.showModal()" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]">
            <i class="fa-solid fa-volume-high"></i>
          </button>
        </div>
      </div>
    `;
    wordsContainer.append(wordDiv);
  });
  menagSpinner(false);
};

const createElement = (arr) => {
  const htmlElements = arr.map((a) => `<span class="btn">${a}</span>`);
  return htmlElements.join(" ");
};

const menagSpinner = (status) => {
  if (status == true) {
    document.getElementById("spinner").classList.remove("hidden");
    document.getElementById("words-container").classList.add("hidden");
  } else {
    document.getElementById("words-container").classList.remove("hidden");
    document.getElementById("spinner").classList.add("hidden");
  }
};

const loadWordDetail = async (id) => {
  const url = `https://openapi.programming-hero.com/api/word/${id}`;
  const res = await fetch(url);
  const details = await res.json();
  displayWordDetails(details.data);
};

const displayWordDetails = (data) => {
  const detailsBox = document.getElementById("details-container");
  detailsBox.innerHTML = `
          <h1 class="text-[16px] md:text-[35px] font-bangla font-bold">${data.word} (<i class="fa-solid fa-microphone-lines"></i>:${data.pronunciation})</h1>
          <div class="">
            <h2 class="font-bold mb-2">Meaning</h2>
            <p>${data.meaning}</p>
          </div>
          <div class="">
            <h2 class="font-bold mb-2">Example</h2>
            <p>${data.sentence}</p>
          </div>
          <div class="">
            <h2 class="font-bold font-bangla mb-2">সমার্থক শব্দ গুলো</h2>
            <div class="">${createElement(data.synonyms)}</div>
          </div>
  `;
  document.getElementById("word_model").showModal();
};

const displayLesson = (lessons) => {
  const levelContainer = document.getElementById("level-container");
  levelContainer.innerHTML = "";
  for (let lesson of lessons) {
    const btnDiv = document.createElement("div");
    btnDiv.innerHTML = `      
              <button id="lesson-btn-${lesson.level_no}" onClick="loadLevelWords(${lesson.level_no})" class="btn btn-outline btn-info all-btn">
                <i class="fa-solid fa-book-open"></i>Lesson ${lesson.level_no}
              </button>`;
    levelContainer.append(btnDiv);
  }
};
loadlessons();

const vocabularyWords = [
  { word: "বই", meaning: "Book" },
  { word: "কলম", meaning: "Pen" },
  { word: "টেবিল", meaning: "Table" },
  { word: "কাপ", meaning: "Cup" },
  { word: "ঘর", meaning: "Room" },
  { word: "বাগান", meaning: "Garden" },
  { word: "গাছ", meaning: "Tree" },
  { word: "পানি", meaning: "Water" },
  { word: "খাবার", meaning: "Food" },
  { word: "বন্ধু", meaning: "Friend" }
];

function displayVocabulary() {
  const vocabularyList = document.getElementById('vocabulary-list');
  vocabularyList.innerHTML = '';

  vocabularyWords.forEach(item => {
    const listItem = document.createElement('li');
    listItem.textContent = `${item.word} - ${item.meaning}`;
    vocabularyList.appendChild(listItem);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  displayVocabulary();
});
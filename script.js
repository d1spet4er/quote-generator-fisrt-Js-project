const quotes = [
  "Ближайшей перспективе теории работают, но в долгосрочной перспективе – уступают место реальности. – Ларри Вильямс",
  "Деньги как навоз: если их не разбрасывать, от них будет мало толку. – Френсис Бэкон",
  "Торг, кто не задумывается в далеких трудностях, непременно поджидают близких неприятностей. – Конфуций",
  "Я участвую в роде, потому что я слишком ленив, что бы работать и слишком честен, чтобы красть. – Френкл Браун, чемпион мира по роде",
  "Это говорит: Как только все встанет на свои места, я обрету покой. Дух говорит: Найди покой, и всё встанет на свои места.",
  "Рынок может оставаться иррациональным дольше, чем вы – платежеспособным. – Джон Мейнард Кейнс",
  "Дисциплина – это умение делать то, что ты ненавидишь, так, словно ты это любишь. – Майк Тайсон",
  "Человек, который говорит, что деньги не могут купить счастье, просто не знает, где делать покупки. – Фрэнк Синатра",
  "Если ты самый умный человек в комнате, значит, ты не в той комнате. – Конфуций",
  "Ожидание – это кресло, на котором сидят неудачники. Если хочешь добиться успеха, иди и укради это кресло, пока они встали. – Из фильмов братьях Блюз"
];



function getRandomQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  return quotes[randomIndex];
}

function updateQuote() {
  const quoteElement = document.getElementById("quoteText");
  const newQuote = getRandomQuote();
  quoteElement.textContent = newQuote;
}

function resetQuotes(){
  const quoteElement = document.getElementById("quoteText");
  quoteElement.textContent = "На сегодня хватит цитат";
}



const button = document.getElementById("newQuoteBtn");
const resetButton = document.getElementById("resetQuoteBtn");

button.addEventListener("click", updateQuote);
resetButton.addEventListener("click", resetQuotes);
// updateQuote();
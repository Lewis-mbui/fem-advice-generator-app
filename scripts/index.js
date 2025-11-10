const adviceIdElem = document.querySelector('.js-advice-id');
const quoteContainer = document.querySelector('.js-quote');
const dice = document.querySelector('.js-dice');
const advice = {
  id: 117,
  text: "It is easy to sit up and take notice, what's difficult is getting up and taking action"
};

function render() {
  adviceIdElem.innerText = advice.id;
  quoteContainer.innerText = advice.text;
}

dice.addEventListener('click', async () => {
  const response = await fetch('https://api.adviceslip.com/advice');
  const parsed = await response.json();
  advice.id = parsed.slip.id;
  advice.text = parsed.slip.advice;
  render();
});

render();



const suit = ['♦', '♥', '♠', '♣'];
const value = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
const suitClasses ={
  '♦': 'diamond',
  '♥': 'heart',
  '♠': 'spade',
  '♣': 'club',

}

 window.onload = function() { 

  const randomSuitIndex = Math.floor(Math.random() * suit.length);
  const selectedSuit = suit[randomSuitIndex];
  const randomValueIndex = Math.floor(Math.random() * value.length);
  const selectedValue = value[randomValueIndex];
  const cardContainer = document.getElementById("card-container")
  cardContainer.innerHTML = `
    <div class="top-suit">${selectedSuit}</div>
    <div class="number">${selectedValue}</div>
    <div class="bottom-suit">${selectedSuit}</div>
    `
    const suitClass = suitClasses[selectedSuit];
    cardContainer.classList.add(suitClass);
  }; 


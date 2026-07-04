const cards = ["Pikachu","Charizard","Bulbasaur"];

function openPack(){
    const card =
        cards[Math.floor(Math.random()*cards.length)];

    document.getElementById("card").innerText =
        "You pulled: " + card;
}
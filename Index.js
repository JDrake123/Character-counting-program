const characters = document.getElementById("characters");
const characterCount = document.getElementById("characterCount");

function countCharacters(){
    const count = characters.value.replace(/\s/g, '').length;
    characterCount.innerHTML = `Characters counted: ${count}`;
}

characters.addEventListener("input", countCharacters);
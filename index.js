let secret=Math.floor(Math.random()*100)
console.log(secret)
let verifica = document.querySelector(".verifica")
let input = document.querySelector(".input")
let text = document.querySelector(".mic")
let incercari = document.querySelector(".incercari")
let agent = document.querySelector(".agent")
let newGame = document.querySelector("#new-game")
let container2 = document.querySelector(".container2")
let istoric = document.querySelector(".istoric")
let count=0
verifica.addEventListener("click",function(){
  count++
  incercari.textContent=`Incercari: ${count}`
  agent.style.backgroundColor="#dbeafe"
  text.style.color="#1e40af"
  let numar = Number(input.value)
  if(numar < 0 || numar > 100){
    text.textContent="Introdu un număr între 1 și 100!"
    agent.style.backgroundColor="#fee2e2"
    text.style.color="#b91c1c"
    return 
  }
  if(numar === secret){
    text.textContent=`🎉 Felicitări! Ai ghicit în ${count} încercări!`
    secret=Math.floor(Math.random()*100)
    agent.style.backgroundColor="#dcfce7"
    text.style.color="#166534"
    newGame.style.display="block"
    verifica.style.display="none"
    input.style.display="none"
    let div = document.createElement("div")
    div.className="nr-win"
    div.textContent=numar
    container2.appendChild(div)

    console.log(secret)
  }
  else if(numar < secret){
    text.textContent="📈Prea mic! Incearca un numar mai mare."
    let div = document.createElement("div")
    div.className="nr-mic"
    div.textContent=numar
    container2.appendChild(div)
  }
  else{
    text.textContent="📉 Prea mare! Încearcă un număr mai mic."
    let div = document.createElement("div")
    div.className="nr-mare"
    div.textContent=numar
    container2.appendChild(div)
  }
  istoric.style.display="block"
  input.value=""
})
newGame.addEventListener("click",function(){
  agent.style.backgroundColor="#dbeafe"
  text.style.color="#1e40af"
  text.textContent="Ghicește un număr între 1 și 100!"
  newGame.style.display="none"
  input.style.display="block"
  verifica.style.display="block"
  count=0
  incercari.textContent="Incercari: 0"
  container2.innerHTML=""
  istoric.style.display="none"

})
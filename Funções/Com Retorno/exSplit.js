
let userName = "Vitoria Gonçalves de Farias"
function getFirstName(name){
  let firstName = name.split(" ")[0] 
  return firstName
}

console.log("Seja Bem-Vindo(a) " + getFirstName(userName))

//Dentro do split colocar a especificação: Espaço, Caracteres etc..
// Ao lado do split colocar a posição desejada
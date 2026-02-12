// AND (&&) --> Os dois valores tem que ser verdadeiros
let moedasColetadas = 100
let item = "Estrela"
let validarVitoria = (moedasColetadas >= 100) && (item === "Estrela")
console.log(
  "Moedas Coletadas: " + moedasColetadas + 
  "\nItem : " + item + 
  "\nGanhou? : " + validarVitoria)
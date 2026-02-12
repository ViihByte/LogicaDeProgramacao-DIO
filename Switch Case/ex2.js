let fruta = "Morango"
switch(fruta){
  case "Laranja" :
  console.log("Suco de Laranja")
  break
  case "Banana" : //Se uma das duas forem atendidas, executa a parte do codigo
  case "Morango" :
  console.log("Vitamina")
  break
  case "Maçã" :
  console.log("Vitamina de Maçã")
  break

  default:
  console.log("Suco Genérico")
}
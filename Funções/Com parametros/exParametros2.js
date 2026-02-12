//Para quando um valor não for colocado
function torrar(pao, nome = "Cliente"){ //deixar os  valores opcionais por ultimo
  console.log("Torrada feita com " + pao +
              "\nPedido por " + nome)
}

torrar("pão de forma", "Viih")
torrar("Pão de Queijo")

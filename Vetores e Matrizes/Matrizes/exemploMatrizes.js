//Matrizes --> Armarios de linhas e colunas
//Vetor --> Armarios de linhas

const mensagemPokemon = "O Pokemon "
const sexoPokemon = "- do sexo "
const nivelPokemon = " - está no nivel "

//Matriz --> Contem varios vetores dentro
let timePokemon = [["Pikachu", "M", 1 ] , ["Charmander", "F", 3]]
console.log(mensagemPokemon + timePokemon[0][0] + sexoPokemon + timePokemon[0][1] + nivelPokemon + timePokemon[0][2])
console.log( mensagemPokemon + timePokemon[1][0] + sexoPokemon + timePokemon[1][1] + nivelPokemon + timePokemon[1][2])

/*
Variavel --> Informações simples
Vetor --> Coleção de valores do mesmo tipo
Matriz --> Coleção de vetores do mesmo tipo (Organizado) --> para tipos diferentes de dados pois as colunas vão estar organizadas


  */
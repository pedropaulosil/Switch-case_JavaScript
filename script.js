function iniciar(){   
var estilodefilme = parseInt(prompt
    ("Qual seu gênero de filme favorito?" + "\n"));
function switchfilmes(){
        switch (estilodefilme) {
        case 1:
            estilodefilme = "Ação."
            document.write ("Seu gênero de filme favorito é " + estilodefilme)
            window.location.href = "filmesdeacao.html";
            break;
        case 2:
            estilodefilme = "Comédia."
            document.write ("Seu gênero de filme favorito é " + estilodefilme)
            window.location.href = "filmesdecomedia.html";
            break;
        case 3:
            estilodefilme = "Drama."
            document.write ("Seu gênero de filme favorito é " + estilodefilme)
            window.location.href = "filmesdedrama.html";
            break;
        case 4:
            estilodefilme = "Terror."
            document.write ("Seu gênero de filme favorito é " + estilodefilme)
            window.location.href = "filmesdeterror.html";
            break;
        case 5:
            estilodefilme = "Ficcão Cientifíca."
            document.write ("Seu gênero de filme favorito é " + estilodefilme)
            window.location.href = "filmesdeficcao.html";
            break;
        case 6:
            estilodefilme = "Romance."
            document.write ("Seu gênero de filme favorito é " + estilodefilme)
            window.location.href = "filmesderomance.html";
            break;
        } 
    }
        if (estilodefilme == null ){
            prompt("Insira um número válido.")
            switchfilmes();
        } else if(estilodefilme>6){
            estilodefilme = parseInt(prompt("Insira um número menor que 6."))
            switchfilmes();
        } else{
            switchfilmes();
        }

}
const botaoiniciar = document.getElementById("iniciarbtn");
botaoiniciar.addEventListener('click', iniciar);

const opcao1 = document.getElementById("opcao1");
opcao1.addEventListener('click', irparapage);
const opcao2 = document.getElementById("opcao2");
opcao2.addEventListener('click', irparapage2);
const opcao3 = document.getElementById("opcao3");
opcao3.addEventListener('click', irparapage3);
const opcao4 = document.getElementById("opcao4");
opcao4.addEventListener('click', irparapage4);
const opcao5 = document.getElementById("opcao5");
opcao5.addEventListener('click', irparapage5);
const opcao6 = document.getElementById("opcao6");
opcao6.addEventListener('click', irparapage6);
   
function irparapage(opcao1){
         window.location.href = "filmesdeacao.html";}
function irparapage2(opcao2){
        window.location.href = "filmesdecomedia.html";}
function irparapage3(opcao3){
        window.location.href = "filmesdedrama.html";}
function irparapage4(opcao4){
        window.location.href = "filmesdeterror.html";}
function irparapage5(opcao5){
        window.location.href = "filmesdeficcao.html";}
function irparapage6(opcao6){
        window.location.href = "filmesderomance.html";}

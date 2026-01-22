/* ESERCIZIO 1
 Scrivi una funzione chiamata "crazySum" che riceve due numeri interi come parametri.
 La funzione deve ritornare la somma di quei due valori, ma se il loro valore è lo stesso allora deve ritornare la loro somma moltiplicata per 3.
*/
/*
let somma = 0
let num1 = parseInt(prompt("Inserisci il primo numero"))
let num2 = parseInt(prompt("Inserisci il secondo numero"))
function crazySum(n1, n2){
    if (n1===n2){
        somma = (n1+n2)*3
    }else{
        somma = n1+n2
    }
    return somma
}

let risultato = crazySum(num1,num2)
console.log(`Il risultato della funzione crazySum è ${risultato}`)
*/

/* ESERCIZIO 2
 Scrivi una funzione chiamata "boundary", che accetta un numero intero come parametro e ritorna true se tale parametro è incluso tra 20 e 100 (incluso) o se è esattamente uguale a 400.
*/
//Creazione funzione
//Input numero intero
//controllo se è incluso tra 20 e 100 (incluso) e fornisci true
//controllo se è esattamente uguale a 400
/*
let n = parseInt(prompt("Inserisci un numero"))
function boundary(numero) {
    return (numero >= 20 && numero <= 100) || numero === 400
}
let res = boundary(n)
console.log(res)
*/

/* ESERCIZIO 3
 Scrivi una funzione chiamata "reverseString", che accetta una stringa come parametro e la ritorna invertita (es.: EPICODE => EDOCIPE).
*/
/*
function reverseString(stringa) {
    let str = ""
    for(let i = stringa.length-1;i>=0;i--){
        str += stringa[i] 
       }
    return str
}

let frase = "CIAO"
let stringaInvertita = reverseString(frase)
console.log(`Stringa non invertita -> ${frase}`)
console.log(`Stringa invertita -> ${stringaInvertita}`)
*/

/* ESERCIZIO 4
 Scrivi una funzione chiamata "upperFirst", che accetta una stringa come parametro e la ritorna rendendo maiuscola ogni lettera iniziale di ogni parola.
*/
/*
function upperFirst(stringa) {
    return stringa
    .split(" ") //divide la frase in parole (se non ci fosse stato lo spazio tra le "" avrebbe contato ogni singola lettera)
    .map(parola => parola.charAt(0).toUpperCase()+parola.slice(1)) //map lavora sugli array ossia sulle parole create invece slice sui caratteri rimanenti della parola
    //parola indica ogni parola nella quale sta lavorando e con charAt(0) prendiamo la prima lettera e la rendiamo maiuscola
    //infine con +slice(1) ci concateniamo il resto della parola partendo dall'indice 1 in poi
    .join(" "); //ricompone la frase in parole (se non ci fosse stato lo spazio tra le "" avrebbe contato ogni singola lettera)
}

let frase = prompt("Inserisci una frase da elaborare in minuscolo")
let str = upperFirst(frase)
console.log(str)
*/

/* ESERCIZIO 5
 Scrivi una funzione chiamata "giveMeRandom", che accetta come parametro un numero chiamato n e ritorna un array contenente n numeri random contenuti tra 0 e 10.
*/
/*let input = parseInt(prompt("Inserisci un numero tra 0 e 10"))

function giveMeRandom(n){
    let array = []
    for ( let i=0;i<n;i++){ //con i<n dico che deve fare questa iterazione il numero di volte salvato imposto nel parametro
        let random = Math.floor(Math.random() * 11)
        //Math.random() genera un numero tra 0(incluso) e 1(escluso) quindi a caso tra 0 e 1
        // *11 -> porta il range a -> 0-10.999... ossia lo trasforma in un numero tra 0 e 10
        //Math.floor() - tronca - 0-10 inclusi ossia toglie i decimali( es 4.7 diventa 4)
        //tutto questo da un numero intero tra 0 e 10
        array.push(random)
    }
    return array
}

let valore = giveMeRandom(input)
console.log(valore)
*/

//EXTRA:
/* ESERCIZIO 1
 Scrivi una funzione chiamata "area" che riceve due parametri (l1, l2) e calcola l'area del rettangolo associato.
*/
/*
function area(l1,l2){
    let areaRettangolo = l1*l2
    return areaRettangolo
}

let lato1 = parseInt(prompt("Inserisci il valore del primo lato"))
let lato2 = parseInt(prompt("Inserisci il valore del secondo lato"))
let areaTotale = area(lato1,lato2)
console.log(`L'area del rettangolo è ${areaTotale}`)
*/

/* ESERCIZIO 2
 Scrivi una funzione chiamata "crazyDiff" che calcola la differenza assoluta tra un numero fornito e 19.
 Se il valore calcolato è più grande di 19, la funzione deve tornare tale risultato moltiplicato per 3.
*/
/*
function crazyDiff(input) {
    let secondoInput = 19
    let differenza = Math.abs(input - secondoInput) //Math.abs() permette di rendere sempre positivo il risultato
    return differenza
}

let n = parseInt(prompt("Inserisci un numero da poter calcolare la differenza assoluta con 19"))
let risultato = crazyDiff(n)
if (risultato > 19) {
    console.log(`Il risultato normale è ${risultato}`)
    risultato *= 3
    console.log(`Il risultato moltiplicato per 3 è ${risultato}`)
}
*/
/* ESERCIZIO 3
 Scrivi una funzione chiamata "codify" che accetta una stringa come parametro.
 La funzione deve aggiungere la parola "code" all'inizio della stringa fornita e ritornare il risultato, ma se la stringa fornita comincia proprio con "code" allora deve ritornarla senza modifiche.
*/
/*
function codify(string) {
    if (string.startsWith("code")){
        //se la stringa inizia con "code" non fare modifiche 
        //stratsWith verifica se la stringa inizia con "code"
        return string
    } else {
        return "code"+string
    }
}
let input = prompt("Inserisci una stringa")
let stringa = codify(input)
console.log(stringa)
*/
/* ESERCIZIO 4
 Scrivi una funzione chiamata "check3and7" la quale accetta un numero intero positivo come parametro.
 La funzione deve controllare che tale parametro sia un multiplo di 3 o di 7, e in tal caso tornare true; altrimenti deve tornare false.
 SUGGERIMENTO: operatore modulo
*/
/*
function check3and7(numero){
    if(numero%3===0 || numero%7===0){
        return true
    } else{
        return false
    }
}

let check = parseInt(prompt("Inserisci un numero multiplo di 3 o 7"))
let risultato = check3and7(check)
console.log(risultato)
*/

/* ESERCIZIO 5
 Scrivi una funzione chiamata "cutString", che accetta una stringa come parametro e la ritorna senza il primo e l'ultimo carattere.
*/
/*
function cutString(string) {
    if (!string || string.length<3){
        return ("Lunghezza non valida")
    }
    return string.slice(1,-1)
}
console.log("Stringa inserita: frase")
let risultato = cutString("frase")
console.log(`Stringa tagliata: ${risultato}`)
*/
function calcola() {

    document.getElementById("spinner").style.display = "none";

    let num = parseInt(document.getElementById("numero").value);
    let p = document.getElementById("para");

    if (isNaN(num) || num <= 0) {
        p.innerHTML = "Inserisci un numero intero positivo.";
        return;
    }

    const divisori = [];

    for (let i = 1; i <= num; i++) {
        if (num % i == 0) {
            divisori.push(i);
        }
    }

    p.innerHTML = "I divisori del numero sono: " + divisori;

     if (divisori.length <= 2) {
        p.innerHTML += "<br> Il numero è primo";
        p.style.backgroundColor = "red";
    } else  {
        p.style.backgroundColor = "transparent";
    }
}

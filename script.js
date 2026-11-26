// ========================================================
// 1. HTML-ELEMENTE GREIFEN (DOM-Zugriff)
// holen die  3 Buttons und die Warenkorb-Anzeige anhand ihrer ID,
// um später mit JavaScript darauf zugreifen zu können.
// ========================================================

let kaufen_btn_1 = document.getElementById('kaufen_btn_1');
let kaufen_btn_2 = document.getElementById('kaufen_btn_2');
let kaufen_btn_3 = document.getElementById('kaufen_btn_3');



let warenkorb_anzahl = document.getElementById('warenkorb_anzahl');
let anzahl = 0; // Warenkorb soll am Anfang auf 0 stehen 

// ========================================================
// 2. KLICK-EVENTS FÜR DIE PRODUKTE (Warenkorb hochzählen)
// Jeder Klick erhöht die Zahl und aktualisiert die Anzeige live im HTML.
// ========================================================

kaufen_btn_1.addEventListener('click', function () {
  // 1. Zähle die Variable um 1 hoch 
  anzahl = anzahl + 1;
  // 2. Schreibe die neue Zahl direkt in das <span>-Element im HTML
  warenkorb_anzahl.textContent = anzahl;
  // 3. Kurze Kontrollmeldung in der Browser-Konsole
  console.log('Warenkorb-Stand:', anzahl);
});


kaufen_btn_2.addEventListener('click', function () {
  // 1. Zähle die Variable um 1 hoch 
  anzahl = anzahl + 1;
  // 2. Schreibe die neue Zahl direkt in das <span>-Element im HTML
  warenkorb_anzahl.textContent = anzahl;
  // 3. Kurze Kontrollmeldung in der Browser-Konsole
  console.log('Warenkorb-Stand:', anzahl);
});





kaufen_btn_3.addEventListener('click', function () {
  // 1. Zähle die Variable um 1 hoch 
  anzahl = anzahl + 1;
  // 2. Schreibe die neue Zahl direkt in das <span>-Element im HTML
  warenkorb_anzahl.textContent = anzahl;
  // 3. Kurze Kontrollmeldung in der Browser-Konsole
  console.log('Warenkorb-Stand:', anzahl);
});



kaufen_btn_1.addEventListener('click', changeBGColor);

function changeBGColor(event) {
  let randomColor = Math.floor(Math.random() * 0xffffff).toString(16);
  kaufen_btn_1.style.backgroundColor = '#' + randomColor;

  console.log('wurde gecklickt');
}


//console.log('kaufen_btn_1');



const Ticket = {
  email: "test@gmail.com",
  problem: "tasten",
  print() {
    console.log(this.email + " " + this.problem);

  }
};



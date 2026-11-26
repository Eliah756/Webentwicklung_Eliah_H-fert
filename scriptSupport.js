// 1. Elemente anhand ihrer ID holen (Elemente aus dem HTML holen)
let support_form = document.getElementById('support_form');
let email_feld = document.getElementById('email');
let problem_feld = document.getElementById('problem');

// Die Liste mit den Start-Tickets (array)
const ticketListe = [
  {
    email: "test@gmail.com",
    problem: "tasten",
    print() {
      console.log(this.email + " " + this.problem);
    }
  },
  {
    email: "kunde2@web.de",
    problem: "bildschirm\nbleibt schwarz",
    print() {
      console.log(this.email + "\n" + this.problem);
    }
  }
];

// 2. Auf das Absenden ("submit") warten
// Normalerweise lädt der Browser bei jedem Absenden sofort die Seite neu (alle Daten wären weg!).
// event.preventDefault() stoppt dieses Neuladen, damit JavaScript die Daten in Ruhe verarbeiten kann.
support_form.addEventListener('submit', function(event) {

    // Verhindert das Neuladen der Seite:
    event.preventDefault();

    // Text auslesen:
    // .value liest den Text aus, den der Kunde eingetippt hat.
    let eingegebene_email = email_feld.value;
    let eingegebenes_problem = problem_feld.value;

    // Das Objekt bauen:
    // Fasst E-Mail und Problem in einem einzigen Objekt zusammen (wie ein digitaler Karteikarteneintrag).
    const ticket = {
        email: eingegebene_email,
        problem: eingegebenes_problem,
        print() {
            console.log(this.email + " " + this.problem);
        }
    };

    // Ausgeben:
    console.log("Neues Ticket-Objekt:", ticket);
    ticket.print();

    alert("Danke! Dein Ticket wurde erfasst.");

    // Hängt das neue Ticket an  Liste (Array) an:
    ticketListe.push(ticket);

    // Wandelt das gesamte Array in Text um und speichert es im LocalStorage:
    let listeAlsJson = JSON.stringify(ticketListe);
    localStorage.setItem('alle_tickets', listeAlsJson);

    // Alle Tickets in der Konsole ausgeben:
    ticketListe.forEach(ticket => {
        ticket.print();
    });
});
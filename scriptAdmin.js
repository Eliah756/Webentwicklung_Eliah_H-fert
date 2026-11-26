
// 1. Die beiden Tabellen aus dem HTML holen
let tabelleOffen = document.getElementById('tabelle_offen');
let tabelleErledigt = document.getElementById('tabelle_erledigt');

// 2. Daten aus dem LocalStorage laden (oder leere Liste starten)
let ticketListe = JSON.parse(localStorage.getItem('alle_tickets')) || [];

// 3. Funktion zum Anzeigen der Tabellen
function zeigeTickets() {
    // Beide Tabellen zuerst leeren damit nichts doppelt angezeigt wird
    tabelleOffen.innerHTML = '';
    tabelleErledigt.innerHTML = '';

    // Für jedes Ticket prüfen, in welche Tabelle es gehört: Alle Tickets nacheinander durchgehen
    
    ticketListe.forEach((ticket, index) => {
        
        // Jedes neue Ticket startet als "offen"
        //wenn ticket keinen status hat dann gib ihm ienen 
        if (!ticket.status) {
            ticket.status = 'offen';
        }
    // Prüfen in welche Tabelle das Ticket gehört
        if (ticket.status === 'offen') {
         
            tabelleOffen.innerHTML += `
                <tr>
                    <td>#${1001 + index}</td>
                    <td>${ticket.email}</td>
                    <td>${ticket.problem}</td>
                    <td>Offen</td>
                    <td><button onclick="ticketErledigen(${index})">Erledigt</button></td>
                </tr>
            `;
        } else {
            // Gehört in Tabelle 2 (Erledigt):
            tabelleErledigt.innerHTML += `
                <tr>
                    <td>#${1001 + index}</td>
                    <td>${ticket.email}</td>
                    <td>${ticket.problem}</td>
                    <td>Erledigt</td>
                    <td><button onclick="ticketLoeschen(${index})">Löschen</button></td>
                </tr>
`;
        }
    });
}

// 4. Klick auf den "Erledigt"-Button:
function ticketErledigen(index) {
    ticketListe[index].status = 'erledigt'; // Status ändern
    localStorage.setItem('alle_tickets', JSON.stringify(ticketListe)); // Im Speicher aktualisieren
    zeigeTickets(); // Tabellen neu zeichnen
}

// 5. Klick auf den "Löschen"-Button:
function ticketLoeschen(index) {
    ticketListe.splice(index, 1); // Aus der Liste löschen
    localStorage.setItem('alle_tickets', JSON.stringify(ticketListe)); // Im Speicher aktualisieren
    zeigeTickets(); // Tabellen neu zeichnen
}

// 6. Beim Laden der Seite sofort ausführen:
zeigeTickets();



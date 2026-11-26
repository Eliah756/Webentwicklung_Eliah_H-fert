// ==========================================
// Dark Mode Umschalten
// ==========================================
let themeBtn = document.getElementById('theme_toggle');
//sucht im HTML nach dem Button mit der ID theme_toggle und speichert ihn in der Variable themeBtn
// 1. Beim Laden prüfen, ob Dark Mode im local storage gespeichert war
if (localStorage.getItem('theme') === 'dark') {
    //wenn ja dann hängt er an den <body> sofort die css-Klasse dark mode an wodurch das dunkle Css aktiv wird und ändert den textt auf dem Button zu Hell
    document.body.classList.add('dark-mode');
    if (themeBtn) themeBtn.textContent = '☀️ Hell';
}
// 2. Klick-Event für den Button
if (themeBtn) {

    // wartet darauf, dass der Nutzer auf den Button klickt 
    themeBtn.addEventListener('click', function () {
        // Wie ein lichtschalter wo man umschalten kann (ist die Klasse dark mode schon da -> Er nimmt sie weg wird hell)
        document.body.classList.toggle('dark-mode');
        if (document.body.classList.contains('dark-mode')) {
            themeBtn.textContent = '☀️ Hell';
            // speichert die aktuelle Wahl wieder fest im speicher ab 
            localStorage.setItem('theme', 'dark');
        } else {
            themeBtn.textContent = '🌙 Dunkel';
            localStorage.setItem('theme', 'light');
        }
    });
}
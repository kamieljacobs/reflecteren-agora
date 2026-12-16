# Reflecteren

Reflectieformulieren voor leerlingen. Drie of vier keer per jaar vullen leerlingen hier hun reflectiemoment in: eerst **Mijn kompas** (de vaste kern), daarna een **thema naar keuze** in drie niveaus (Start, Verdieping, Expert). Ze downloaden het resultaat als PDF of kopiëren het als tekst, om het in LEO te zetten.

**Site:** https://kamieljacobs.github.io/reflecteren-agora/

## Privacy

Alles blijft in de browser van de leerling (localStorage). Er is geen server, geen account en geen tracking. Leerlingen kunnen hun jaar als bestand downloaden en later terugzetten, en alles wissen op een gedeelde laptop.

## Bestanden

- `reflecties.js`: **alle vragen** (Mijn kompas, de zeven thema's, de halfjaarreflectie en het oudergesprek). Dit bestand staat precies zo ook in de coachsite (`kamieljacobs/coaching`, map `reflectiekast/`), waar de Reflectiekast er de papieren formulieren en coachkaarten mee maakt. Pas vragen alleen hier aan en kopieer het bestand naar de andere repository, zodat de twee sites gelijk blijven.
- `data.js`: de beeldtaal (gevoelsgezichtjes, icoontjes) en het klaarzetten van de formulieren voor de site.
- `app.js`: invullen, bewaren, PDF (met jsPDF in `vendor/`), tekst voor LEO, jaaroverzicht.
- `papier/`: de formulieren om te printen, zonder coachkaarten, gemaakt vanuit de Reflectiekast.

## Licentie

[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.nl). jsPDF valt onder de MIT-licentie, Lexend onder de SIL Open Font License.

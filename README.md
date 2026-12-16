# Reflecteren

Reflectieformulieren voor leerlingen. Drie of vier keer per jaar vullen leerlingen hier hun reflectiemoment in: eerst **Mijn kompas** (de vaste kern), daarna een **thema naar keuze** in drie niveaus (Start, Verdieping, Expert). Ze downloaden het resultaat als PDF of kopiëren het als tekst, om het in LEO te zetten.

**Site:** https://kamieljacobs.github.io/reflecteren-agora/

## Privacy

Alles blijft in de browser van de leerling (localStorage). Er is geen server, geen account en geen tracking. Leerlingen kunnen hun jaar als bestand downloaden en later terugzetten, en alles wissen op een gedeelde laptop.

## Bestanden

- **De vragen staan niet in deze repository.** Ze staan op één plek: `reflectiekast/reflecties.js` in de coachsite (`kamieljacobs/coaching`). Deze site laadt dat bestand rechtstreeks van https://kamieljacobs.github.io/coaching/reflectiekast/reflecties.js. Een vraag aanpassen doe je dus alleen in de coachsite; deze site is dan vanzelf mee (binnen ongeveer tien minuten).
- `data.js`: de beeldtaal (gevoelsgezichtjes, icoontjes) en het klaarzetten van de formulieren voor de site.
- `app.js`: invullen, bewaren, PDF (met jsPDF in `vendor/`), tekst voor LEO, jaaroverzicht.
- Op papier: de PDF's worden in de coachsite gemaakt (`reflectiekast/papier/`), automatisch opnieuw zodra de vragen veranderen. De pagina Op papier linkt ernaartoe.

## Licentie

[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.nl). jsPDF valt onder de MIT-licentie, Lexend onder de SIL Open Font License.

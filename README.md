# Quizkaarten

Een eenvoudige quiz met omdraaibare kaarten. Alles gebeurt in de browser; antwoorden worden niet verstuurd of opgeslagen.

## Starten

Open `index.html` in je browser. Kies een onderwerp, klik op de kaart om het antwoord te zien en gebruik de knoppen om door de vragen te bladeren. De voorbeeldonderwerpen staan in de map `onderwerpen`.

## Eigen onderwerpen toevoegen

1. Maak een kopie van bijvoorbeeld `onderwerpen/aardrijkskunde.js` in dezelfde map en geef die een nieuwe naam, zoals `geschiedenis.js`.
2. Pas de titel, beschrijving en vragen en antwoorden aan. Houd de aanhalingstekens, komma's en overige tekens in het bestand aan. Gebruik `\"` voor een dubbel aanhalingsteken binnen een tekst.
3. Voeg in `index.html` vóór de regel met `app.js` een regel toe voor het nieuwe bestand:

   ```html
   <script defer src="onderwerpen/geschiedenis.js"></script>
   ```

4. Sla de bestanden op en vernieuw de pagina.

Een onderwerp moet minstens één vraag hebben. De bestanden zijn JavaScript-bestanden met een eenvoudig vraag-antwoordformaat; gebruik alleen bestanden van een betrouwbare bron, omdat ze door de browser als code worden uitgevoerd. Een internetverbinding is niet nodig.

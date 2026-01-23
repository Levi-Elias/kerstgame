# kerstgame   


Maak een eenvoudige JavaScript browsergame genaamd **Death Slope**.

Concept:
- De game is geïnspireerd op downhill skateboarding zoals te zien in Rocket Power, maar gebruikt **snowboarden** als thema.
- De speler snowboardt automatisch een berg af (verticale of pseudo-3D scrolling).
- De speler kan links/rechts bewegen om obstakels te ontwijken.
- De game hoeft niet exact te lijken op de inspiratie, alleen het gevoel van snelheid en downhill.

Gameplay:
- Besturing via toetsenbord (A/D of pijltjes links/rechts).
- Continue gameloop met requestAnimationFrame.
- Toenemende snelheid na verloop van tijd.
- Score gebaseerd op overleefde tijd of afgelegde afstand.
- Game over bij botsing met een obstakel.

Obstakels:
- Dennenbomen
- Sneeuwhoopjes
- Stenen
- Obstakels verschijnen willekeurig en bewegen naar boven (of speler beweegt naar beneden).

Technisch:
- Gebruik **HTML, CSS en JavaScript (ES Modules)**.
- Gebruik een `<canvas>` voor rendering.
- Gebruik classes voor:
  - Player (snowboarder)
  - Obstacle
  - Game
- Gebruik variabelen, functies en datatypes .
- Gebruik een duidelijke gameloop.
- Houd de code simpel en leesbaar.

Structuur (voorbeeld):
- main.js (gameloop, game state)
- player.js (player class)
- obstacle.js (obstacle class)
- input.js (keyboard input)

Inspiratie & kennisniveau:
- Rocket Power downhill skateboarding (YouTube): https://www.youtube.com/watch?v=M2eDLTv1Y54
- Basis JavaScript workshops (variabelen, functies, classes, gameloop, input):
  - Workshop JS Basic Setup
  - Workshop Variables
  - Workshop Functions
  - Workshop Datatypes
  - Workshop Gameloop
  - Workshop Keyboard Input
  - Workshop Classes & Objects
(Niet alles hoeft gebruikt te worden.)

Extra (optioneel):
- Simpele rechthoeken of cirkels i.p.v. sprites.
- Achtergrond met witte sneeuwkleur.
- Console logs voor debugging.

Feedback:

Mitchell:
de game is leuk om te spelen ziet er leuk uit, maar een werkende database zou top zijn.
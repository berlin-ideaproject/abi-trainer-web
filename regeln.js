// Prüfungsregeln, Notenpunkte und Planungswerte – als Daten, nicht im Code der App.
// Je Land ein Eintrag (Schlüssel wie in katalog.js „laender“). „_“ gilt, wenn das Land keinen eigenen Eintrag hat.
// Berlin 2027 laut Prüfungsschwerpunkten der Senatsverwaltung (GK/LK, siehe Konzept/01_FUNKTIONEN.md F09).
// Teil B ist vereinfacht abgebildet (eine Analysis-Wahl, eine Wahl Stochastik/Geometrie) – vor der Veröffentlichung
// mit den aktuellen Prüfungsschwerpunkten abgleichen.
window.ABI_REGELN = {
  laender: {
    "BE/BB": {
      titel: "Berlin 2027",
      quelle: "Prüfungsschwerpunkte Mathematik 2027 (GK/LK), Senatsverwaltung für Bildung Berlin",
      gk: {
        gesamt: 285, teilAmax: 100,
        A: {pflicht: ["analysis", "stochastik", "geometrie"],
            wahl: [{name: "Wahlgruppe 1", gebiete: ["analysis", "stochastik", "geometrie"], waehle: 1},
                   {name: "Wahlgruppe 2", gebiete: ["analysis", "stochastik", "geometrie"], waehle: 1}]},
        B: {wahl: [{name: "Analysis", gebiete: ["analysis", "analysis"], waehle: 1},
                   {name: "Stochastik oder Geometrie", gebiete: ["stochastik", "geometrie"], waehle: 1}]},
        hilfsmittelA: "keine mathematischen Hilfsmittel", hilfsmittelB: "Taschenrechner, Formeldokument"
      },
      lk: {
        gesamt: 330, teilAmax: 110,
        A: {pflicht: ["analysis", "analysis", "stochastik", "geometrie"],
            wahl: [{name: "Wahlteil", gebiete: ["analysis", "analysis", "stochastik", "stochastik", "geometrie", "geometrie"], waehle: 2}]},
        B: {wahl: [{name: "Analysis", gebiete: ["analysis", "analysis"], waehle: 1},
                   {name: "Stochastik oder Geometrie", gebiete: ["stochastik", "geometrie"], waehle: 1}]},
        hilfsmittelA: "keine mathematischen Hilfsmittel", hilfsmittelB: "Taschenrechner, Formeldokument"
      }
    }
  },
  // Notenpunkte: ab Prozent → Punkte (übliche Tabelle der Länder; je Land überschreibbar)
  notenpunkte: {_: [[95, 15], [90, 14], [85, 13], [80, 12], [75, 11], [70, 10], [65, 9], [60, 8], [55, 7], [50, 6], [45, 5], [40, 4], [33, 3], [27, 2], [20, 1]]},
  // Lernplan: Anteil der Gebiete an der Prüfung (für die Reihenfolge der Themen)
  gewichte: {analysis: 0.5, stochastik: 0.25, geometrie: 0.25},
  ampel: {gelb: 45, gruen: 75},          // Beherrschung in Prozent
  bedarfMin: 60,                          // Minuten, um ein Unterthema von 0 % auf „sicher“ zu bringen
  minutenJeAufgabe: 2.5,
  minutenJeBE: 2                          // Richtzeit je Punkt (BE) einer Übungsaufgabe
};
// „ohne Angabe“: Berliner Regeln als Beispiel
window.ABI_REGELN.laender._ = window.ABI_REGELN.laender["BE/BB"];

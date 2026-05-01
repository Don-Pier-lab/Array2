function giocoDadi() {
  let tiri = prompt("Quanti tiri vuoi fare?");
  let p1 = 0;
  let p2 = 0;

  for (let i = 0; i < tiri; i++) {
    p1 += Math.floor(Math.random() * 6) + 1;
    p2 += Math.floor(Math.random() * 6) + 1;
  }

  console.log("Punteggio G1: " + p1);
  console.log("Punteggio G2: " + p2);

  if (p1 > p2) {
    console.log("Vince il Giocatore 1");
  } else if (p2 > p1) {
    console.log("Vince il Giocatore 2");
  } else {
    console.log("Pareggio!");
  }
}
giocoDadi();
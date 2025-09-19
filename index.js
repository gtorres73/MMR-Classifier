// classificador MMR valorant


let nomePlayer = 'Reyna'
let mmr = 11000;

if (mmr < 1000) {
  console.log(
    `Atualmente jogando de ${nomePlayer} seu MMR está abaixo de ${mmr} voce esta no ferro`
  );
} else if (mmr > 1.001 && mmr <= 2000) {
  console.log(
    `Atualmente jogando de ${nomePlayer} seu MMR é : ${mmr} Voce esta no bronze`
  );
} else if (mmr > 2.001 && mmr <= 5000) {
  console.log(
    `Atualmente jogando de ${nomePlayer} seu MMR é : ${mmr} Voce esta no prata`
  );
} else if (mmr > 5.001 && mmr <= 7000) {
  console.log(
    `Atualmente jogando de ${nomePlayer} seu MMR é : ${mmr} Voce esta no ouro`
  );
} else if (mmr > 7.001 && mmr <= 8000) {
  console.log(
    `Atualmente jogando de ${nomePlayer} seu MMR é : ${mmr} Voce esta no platina`
  );
} else if (mmr > 8.001 && mmr <= 9000) {
  console.log(
    `Atualmente jogando de ${nomePlayer} seu MMR é : ${mmr} Voce esta no ascendente`
  );
} else if (mmr > 9.001 && mmr <= 10000) {
  console.log(
    `Atualmente jogando de ${nomePlayer} seu MMR é : ${mmr} Voce esta no imortal`
  );
} else {
    console.log(
      `Atualmente jogando de ${nomePlayer} voce joga muito! seu MMR está em : ${mmr}. Voce esta no imortal`
    );
}

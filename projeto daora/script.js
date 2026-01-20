function criarPersonagem() {
  console.log("Botão clicado");

  const raca = document.getElementById("raca").value;
  const classe = document.getElementById("classe").value;

  let forca = 10;
  let destreza = 10;
  let inteligencia = 10;

  if (raca === "elfo") destreza += 2;
  if (raca === "anao") forca += 2;

  if (classe === "guerreiro") forca += 2;
  if (classe === "mago") inteligencia += 3;
  if (classe === "ladino") destreza += 3;

  document.getElementById("titulo").innerText =
    classe + " " + raca;

  document.getElementById("atributos").innerText =
    `Força: ${forca} | Destreza: ${destreza} | Inteligência: ${inteligencia}`;

  document.getElementById("descricao").innerText =
    "Personagem criado com sucesso.";
}

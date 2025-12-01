const personagens = [
    { nome: "Adam Warlock", funcao: "Strategist", img: "img/adam.webp" },
    { nome: "Angela", funcao: "Vanguard", img: "img/angela.webp" },
    { nome: "Black Panther", funcao: "Duelist", img: "img/pantera.webp" },
    { nome: "Black Widow", funcao: "Duelist", img: "img/viuva.webp" },
    { nome: "Blade", funcao: "Duelist", img: "img/blade.webp" },
    { nome: "Captain America", funcao: "Vanguard", img: "img/cap.webp" },
    { nome: "Cloak & Dagger", funcao: "Strategist", img: "img/manto e adaga.webp" },
    { nome: "Daredevil", funcao: "Duelist", img: "img/demolidor.webp" },
    { nome: "Doctor Strange", funcao: "Vanguard", img: "img/doutor estranho.webp" },
    { nome: "Emma Frost", funcao: "Vanguard", img: "img/emma.webp" },
    { nome: "Gambit", funcao: "Strategist", img: "img/gambit.webp" },
    { nome: "Groot", funcao: "Vanguard", img: "img/groot.webp" },
    { nome: "Hawkeye", funcao: "Duelist", img: "img/arqueiro.webp" },
    { nome: "Hela", funcao: "Duelist", img: "img/hela.webp" },
    { nome: "Hulk", funcao: "Vanguard", img: "img/hulk.webp" },
    { nome: "Human Torch", funcao: "Duelist", img: "img/tocha.webp" },
    { nome: "Invisible Woman", funcao: "Strategist", img: "img/sue.webp" },
    { nome: "Iron Fist", funcao: "Duelist", img: "img/punho.webp" },
    { nome: "Iron Man", funcao: "Duelist", img: "img/homemdeferro.webp" },
    { nome: "Jeff the Land Shark", funcao: "Strategist", img: "img/jeff.webp" },
    { nome: "Loki", funcao: "Strategist", img: "img/loki.webp" },
    { nome: "Luna Snow", funcao: "Strategist", img: "img/luna.webp" },
    { nome: "Magik", funcao: "Duelist", img: "img/magik.webp" },
    { nome: "Magneto", funcao: "Vanguard", img: "img/magneto.webp" },
    { nome: "Mantis", funcao: "Strategist", img: "img/mantis.webp" },
    { nome: "Moon Knight", funcao: "Duelist", img: "img/lua.webp" },
    { nome: "Namor", funcao: "Duelist", img: "img/namor.webp" },
    { nome: "Peni Parker", funcao: "Vanguard", img: "img/peni.webp" },
    { nome: "Phoenix", funcao: "Duelist", img: "img/fenix.webp" },
    { nome: "Psylocke", funcao: "Duelist", img: "img/Psylocke.webp" },
    { nome: "Punisher", funcao: "Duelist", img: "img/punidor.webp" },
    { nome: "Rocket Raccoon", funcao: "Strategist", img: "img/rocket.webp" },
    { nome: "Scarlet Witch", funcao: "Duelist", img: "img/wanda.webp" },
    { nome: "Squirrel Girl", funcao: "Duelist", img: "img/esquilo.webp" },
    { nome: "Spider-Man", funcao: "Duelist", img: "img/spider-man.webp" },
    { nome: "Star-Lord", funcao: "Duelist", img: "img/star-lord.webp" },
    { nome: "Storm", funcao: "Duelist", img: "img/storm.webp" },
    { nome: "The Thing", funcao: "Vanguard", img: "img/coisa.webp" },
    { nome: "Thor", funcao: "Vanguard", img: "img/thor.webp" },
    { nome: "Ultron", funcao: "Strategist", img: "img/ultron.webp" },
    { nome: "Venom", funcao: "Vanguard", img: "img/venom.webp" },
    { nome: "Winter Soldier", funcao: "Duelist", img: "img/soldado.webp" },
    { nome: "Wolverine", funcao: "Duelist", img: "img/wolverine.webp" }
];

let time = []

function renderPersonagens() {
    const container = document.getElementById("personagens");
    container.innerHTML = "";
    
    personagens.forEach(p => {
        const card = document.createElement("button");
       card.innerHTML = `
  <img src="${p.img}" class="foto">
  <span>${p.nome}</span>
  <small>${p.funcao}</small>
`;
        card.onclick = () => addToTeam(p);
        container.appendChild(card);
    });
}
function addToTeam(p) {
    if (time.length >= 6) {
        alert("Seu time já tem 6 membros!"); 
        return;
    }
    time.push(p);
    renderTime();
}

function renderTime() {
  const container = document.getElementById("time");
  container.innerHTML = "";

  time.forEach((p, index) => {
    const card = document.createElement("button");
    card.className = "card";

    card.innerHTML = `
      <img src="${p.img}" class="foto">
      <div class="info">
        <span class="nome">${p.nome}</span>
        <span class="funcao">${p.funcao}</span>
        <small class="remover">(Remover)</small>
      </div>
    `;
        card.onclick = () => {
            time.splice(index, 1);
            renderTime();
        };
        container.appendChild(card);
    });
}

renderPersonagens();

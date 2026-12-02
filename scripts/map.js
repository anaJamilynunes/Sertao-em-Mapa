// Coordenadas centrais de Quixadá - CE
const COORDENADAS_QUIXADA = [-4.9708, -39.0220];

// Base de ocorrências em Quixadá abrangendo todos os tipos e status
const ocorrencias = [
  {
    id: 1,
    titulo: "Acúmulo de água na pista",
    tipo: "Alagamento",
    status: "Aberto",
    endereco: "Rua Florêncio Lopes, Centro",
    descricao: "Ponto crítico de alagamento em dias de chuva forte dificultando a passagem de pedestres e motos.",
    lat: -4.9715,
    lng: -39.0165
  },
  {
    id: 2,
    titulo: "Descarte irregular de lixo e entulho",
    tipo: "Lixo",
    status: "Em Análise",
    endereco: "Av. Plácido Castelo, Campo Velho",
    descricao: "Acúmulo de resíduos domésticos e restos de obra obstruindo parte da calçada.",
    lat: -4.9668,
    lng: -39.0092
  },
  {
    id: 3,
    titulo: "Calçada obstruída por estrutura",
    tipo: "Ocupação",
    status: "Aberto",
    endereco: "Rua José de Alencar, Centro",
    descricao: "Ocupação irregular do passeio público obrigando pedestres a caminharem pela rua.",
    lat: -4.9694,
    lng: -39.0142
  },
  {
    id: 4,
    titulo: "Arco histórico danificado",
    tipo: "Outros",
    status: "Em Análise",
    endereco: "Av. José de Freitas Queiroz, Cedro",
    descricao: "Caminhão atingiu a estrutura histórica de acesso ao Açude Cedro. Área aguardando vistoria.",
    lat: -4.9795,
    lng: -39.0558
  },
  {
    id: 5,
    titulo: "Bueiro desobstruído na rotatória",
    tipo: "Alagamento",
    status: "Resolvidas",
    endereco: "Av. Presidente Vargas, Combate",
    descricao: "Equipe realizou a limpeza da drenagem pluvial evitando retenção de água no cruzamento.",
    lat: -4.9742,
    lng: -39.0195
  },
  {
    id: 6,
    titulo: "Mutirão de limpeza concluído",
    tipo: "Lixo",
    status: "Resolvidas",
    endereco: "Rua Rodrigues Júnior, Irajá",
    descricao: "Remoção de entulho acumulado próximo ao terreno baldio finalizada.",
    lat: -4.9728,
    lng: -39.0110
  }
];

// Cores dos marcadores por Tipo
const coresPorTipo = {
  "Lixo": "#d97706",
  "Alagamento": "#2563eb",
  "Ocupação": "#7c3aed",
  "Outros": "#dc2626"
};

// Classes visuais por Status
const classePorStatus = {
  "Aberto": "status-aberto",
  "Em Análise": "status-analise",
  "Resolvidas": "status-resolvidas"
};

// 1. Inicializa o OpenStreetMap via Leaflet
const mapa = L.map("mapa-osm").setView(COORDENADAS_QUIXADA, 13);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(mapa);

const camadaMarcadores = L.layerGroup().addTo(mapa);
let marcadorBusca = null;

// Estado atual dos filtros
let tipoSelecionado = "Todos";
let statusSelecionado = "Todos";
let termoBusca = "";

function criarIconeMarcador(tipo) {
  const cor = coresPorTipo[tipo] || "#dc2626";
  return L.divIcon({
    className: "pino-ocorrencia",
    html: `<span style="background-color: ${cor};"></span>`,
    iconSize: [20, 20],
    iconAnchor: [10, 10],
    popupAnchor: [0, -12]
  });
}

// 2. Renderiza os cards na caixa "Ocorrências" e os pinos no OpenStreetMap
function atualizarTela() {
  camadaMarcadores.clearLayers();

  const listaContainer = document.getElementById("lista-ocorrencias");
  const contador = document.getElementById("contador-ocorrencias");
  listaContainer.innerHTML = "";

  const filtradas = ocorrencias.filter((item) => {
    const bateTipo = tipoSelecionado === "Todos" || item.tipo === tipoSelecionado;
    const bateStatus = statusSelecionado === "Todos" || item.status === statusSelecionado;
    const texto = termoBusca.toLowerCase().trim();
    const bateBusca =
      !texto ||
      item.titulo.toLowerCase().includes(texto) ||
      item.endereco.toLowerCase().includes(texto) ||
      item.descricao.toLowerCase().includes(texto);

    return bateTipo && bateStatus && bateBusca;
  });

  contador.textContent = filtradas.length;

  if (filtradas.length === 0) {
    listaContainer.innerHTML = `<p class="mensagem-vazia">Nenhuma ocorrência encontrada para os filtros selecionados.</p>`;
    return;
  }

  filtradas.forEach((item) => {
    // Adiciona marcador no mapa
    const marcador = L.marker([item.lat, item.lng], {
      icon: criarIconeMarcador(item.tipo)
    }).addTo(camadaMarcadores);

    marcador.bindPopup(`
      <div class="popup-conteudo">
        <span class="badge-tipo" style="background:${coresPorTipo[item.tipo]}">${item.tipo}</span>
        <h4>${item.titulo}</h4>
        <p>${item.descricao}</p>
        <small><strong>Local:</strong> ${item.endereco}</small><br>
        <small><strong>Status:</strong> ${item.status}</small>
      </div>
    `);

    // Cria o card na caixa inferior "Ocorrências"
    const card = document.createElement("article");
    card.className = "card-ocorrencia";
    card.innerHTML = `
      <div class="card-cabecalho">
        <span class="badge-tipo" style="background:${coresPorTipo[item.tipo]}">${item.tipo}</span>
        <span class="badge-status ${classePorStatus[item.status]}">${item.status}</span>
      </div>
      <h3>${item.titulo}</h3>
      <p class="card-descricao">${item.descricao}</p>
      <span class="card-local">📍 ${item.endereco}</span>
    `;

    // Clicar no card centraliza o mapa na ocorrência e abre o popup
    card.addEventListener("click", () => {
      mapa.flyTo([item.lat, item.lng], 16, { duration: 0.8 });
      marcador.openPopup();
    });

    listaContainer.appendChild(card);
  });
}

// 3. Eventos dos botões de Filtro (Tipo)
const botoesTipo = document.querySelectorAll("#filtro-tipo .btn-pill");
botoesTipo.forEach((btn) => {
  btn.addEventListener("click", () => {
    botoesTipo.forEach((b) => b.classList.remove("ativo"));
    btn.classList.add("ativo");
    tipoSelecionado = btn.dataset.tipo;
    atualizarTela();
  });
});

// 4. Eventos dos botões de Status
const botoesStatus = document.querySelectorAll("#filtro-status .btn-pill");
botoesStatus.forEach((btn) => {
  btn.addEventListener("click", () => {
    botoesStatus.forEach((b) => b.classList.remove("ativo"));
    btn.classList.add("ativo");
    statusSelecionado = btn.dataset.status;
    atualizarTela();
  });
});

// 5. Busca por texto e geocodificação via Nominatim (OpenStreetMap)
const campoBusca = document.getElementById("campo-busca");
const btnLimparBusca = document.getElementById("btn-limpar-busca");

async function buscarRuaNoMapa(endereco) {
  if (!endereco.trim()) return;

  try {
    const query = encodeURIComponent(`${endereco}, Quixadá, Ceará, Brasil`);
    const resposta = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${query}&limit=1`);
    const dados = await resposta.json();

    if (dados.length > 0) {
      const { lat, lon, display_name } = dados[0];
      const coords = [parseFloat(lat), parseFloat(lon)];

      if (marcadorBusca) mapa.removeLayer(marcadorBusca);
      marcadorBusca = L.marker(coords)
        .addTo(mapa)
        .bindPopup(`<strong>Endereço encontrado:</strong><br>${display_name}`)
        .openPopup();

      mapa.flyTo(coords, 16);
    }
  } catch (erro) {
    console.error("Erro ao consultar OpenStreetMap:", erro);
  }
}

campoBusca.addEventListener("input", (e) => {
  termoBusca = e.target.value;
  atualizarTela();
});

campoBusca.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    buscarRuaNoMapa(campoBusca.value);
  }
});

btnLimparBusca.addEventListener("click", () => {
  campoBusca.value = "";
  termoBusca = "";
  if (marcadorBusca) {
    mapa.removeLayer(marcadorBusca);
    marcadorBusca = null;
  }
  mapa.setView(COORDENADAS_QUIXADA, 13);
  atualizarTela();
});

// Inicializa com todas as ocorrências visíveis
atualizarTela();
const COORDENADAS_QUIXADA = [-4.9708, -39.0220];

// const ocorrencias = [
//   {
//     id: 1,
//     titulo: "Acúmulo de água na pista",
//     tipo: "Alagamento",
//     status: "Abertas",
//     endereco: "Rua Florêncio Lopes, Centro",
//     descricao: "Ponto crítico de alagamento em dias de chuva forte dificultando a passagem de pedestres e motos.",
//     lat: -4.9715,
//     lng: -39.0165
//   },
//   {
//     id: 2,
//     titulo: "Descarte irregular de lixo e entulho",
//     tipo: "Lixo acumulado",
//     status: "Em análise",
//     endereco: "Av. Plácido Castelo, Campo Velho",
//     descricao: "Acúmulo de resíduos domésticos e restos de obra obstruindo parte da calçada.",
//     lat: -4.9668,
//     lng: -39.0092
//   },
//   {
//     id: 3,
//     titulo: "Obra pública paralisada na esquina",
//     tipo: "Obra parada",
//     status: "Abertas",
//     endereco: "Rua José de Alencar, Centro",
//     descricao: "Intervenção de drenagem aberta há semanas sem sinalização adequada para motoristas.",
//     lat: -4.9694,
//     lng: -39.0142
//   },
//   {
//     id: 4,
//     titulo: "Rua sem iluminação pública à noite",
//     tipo: "Iluminação pública",
//     status: "Em análise",
//     endereco: "Av. José de Freitas Queiroz, Cedro",
//     descricao: "Três postes seguidos com lâmpadas apagadas deixando o trecho escuro para pedestres.",
//     lat: -4.9795,
//     lng: -39.0558
//   },
//   {
//     id: 5,
//     titulo: "Arco histórico danificado por caminhão",
//     tipo: "Outros",
//     status: "Abertas",
//     endereco: "Av. Presidente Vargas, Combate",
//     descricao: "Estrutura danificada na via exigindo sinalização e vistoria técnica.",
//     lat: -4.9742,
//     lng: -39.0195
//   },
//   {
//     id: 6,
//     titulo: "Mutirão de limpeza concluído",
//     tipo: "Lixo acumulado",
//     status: "Resolvidas",
//     endereco: "Rua Rodrigues Júnior, Irajá",
//     descricao: "Remoção de entulho acumulado próximo ao terreno baldio finalizada.",
//     lat: -4.9728,
//     lng: -39.0110
//   }
// ];

const CHAVE_OCORRENCIAS = "ocorrencias-sertao";

// Recupera as ocorrências salvas
let ocorrencias = JSON.parse(
    localStorage.getItem("ocorrencias") || "[]"
);

// Salva as ocorrências
function salvarOcorrencias() {
    localStorage.setItem(
        CHAVE_OCORRENCIAS,
        JSON.stringify(ocorrencias)
    );
}

const categoriasConfig = {
  "Lixo acumulado": { cor: "#c94a15", letra: "L" },
  "Alagamento": { cor: "#1f618d", letra: "A" },
  "Obra parada": { cor: "#6c3483", letra: "O" },
  "Iluminação pública": { cor: "#d68910", letra: "I" },
  "Outros": { cor: "#5d6d7e", letra: "…" }
};

const LIMITES_INICIAIS_QUIXADA = L.latLngBounds(
  [-5.35, -39.55],
  [-4.65, -38.65]
);

const mapa = L.map("mapa-osm", {
  zoomControl: false,
  minZoom: 10,
  maxBounds: LIMITES_INICIAIS_QUIXADA,
  maxBoundsViscosity: 0.75
}).setView(COORDENADAS_QUIXADA, 13);

L.control.zoom({ position: "topright" }).addTo(mapa);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(mapa);

// Contorno aproximado usado só se a API do IBGE estiver fora do ar
const POLIGONO_FALLBACK_QUIXADA = {
  type: "Feature",
  geometry: {
    type: "Polygon",
    coordinates: [[
      [-39.32, -4.77], [-39.15, -4.74], [-38.94, -4.79],
      [-38.80, -4.90], [-38.83, -5.08], [-38.96, -5.20],
      [-39.18, -5.22], [-39.35, -5.12], [-39.40, -4.94],
      [-39.32, -4.77]
    ]]
  }
};

function extrairAneisLatLng(geojson) {
  const aneis = [];
  const processarGeometria = (geom) => {
    if (!geom) return;
    if (geom.type === "Polygon") {
      aneis.push(geom.coordinates[0].map(([lng, lat]) => [lat, lng]));
    } else if (geom.type === "MultiPolygon") {
      geom.coordinates.forEach((poly) => {
        aneis.push(poly[0].map(([lng, lat]) => [lat, lng]));
      });
    } else if (geom.type === "Feature") {
      processarGeometria(geom.geometry);
    } else if (geom.type === "FeatureCollection") {
      geom.features.forEach(processarGeometria);
    }
  };
  processarGeometria(geojson);
  return aneis;
}

function renderizarLimiteQuixada(geojson) {
  const aneisExternos = extrairAneisLatLng(geojson);

  // Polígono do mapa inteiro com Quixadá "recortada" no meio para escurecer o entorno
  if (aneisExternos.length > 0) {
    const mundo = [
      [-90, -180],
      [-90, 180],
      [90, 180],
      [90, -180]
    ];
    L.polygon([mundo, ...aneisExternos], {
      color: "transparent",
      fillColor: "#16324f",
      fillOpacity: 0.14,
      interactive: false
    }).addTo(mapa);
  }

  const camadaLimite = L.geoJSON(geojson, {
    style: {
      color: "#d93025",
      weight: 2.5,
      opacity: 0.9,
      dashArray: "6, 6",
      fillColor: "#d93025",
      fillOpacity: 0.03
    },
    interactive: false
  }).addTo(mapa);

  const bounds = camadaLimite.getBounds();
  if (bounds.isValid()) {
    mapa.setMaxBounds(bounds.pad(0.35));
  }
}

async function carregarLimiteQuixada() {
  // 2311306 é o código oficial de Quixadá-CE no IBGE
  const urlIBGE =
    "https://servicodados.ibge.gov.br/api/v3/malhas/municipios/2311306?formato=application/vnd.geo+json&qualidade=intermediaria";

  try {
    const resposta = await fetch(urlIBGE);
    if (!resposta.ok) throw new Error("Erro ao buscar malha do IBGE");
    const geojson = await resposta.json();
    renderizarLimiteQuixada(geojson);
  } catch (erro) {
    console.warn("Usando contorno aproximado de Quixadá-CE:", erro);
    renderizarLimiteQuixada(POLIGONO_FALLBACK_QUIXADA);
  }
}

carregarLimiteQuixada();

const camadaMarcadores = L.layerGroup().addTo(mapa);
let marcadorBusca = null;

const tiposSelecionados = new Set(Object.keys(categoriasConfig));
const statusSelecionados = new Set(["Aberta", "Em análise", "Resolvidas"]);
let termoBusca = "";

function obterConfigCategoria(tipo) {
  return categoriasConfig[tipo] || { cor: "#5d6d7e", letra: "?" };
}

function criarIconeMarcador(tipo) {
  const { cor, letra } = obterConfigCategoria(tipo);
  return L.divIcon({
    className: "pino-ocorrencia",
    html: `<span style="background-color: ${cor};">${letra}</span>`,
    iconSize: [26, 26],
    iconAnchor: [13, 13],
    popupAnchor: [0, -14]
  });
}

function atualizarTela() {
  camadaMarcadores.clearLayers();

  const listaContainer = document.getElementById("lista-ocorrencias");
  const contador = document.getElementById("contador-ocorrencias");
  listaContainer.innerHTML = "";

  const filtradas = ocorrencias.filter((item) => {
    const bateTipo = tiposSelecionados.has(item.tipo);
    const bateStatus = statusSelecionados.has(item.status);
    const texto = termoBusca.toLowerCase().trim();
    const bateBusca =
      !texto ||
      item.titulo.toLowerCase().includes(texto) ||
      item.tipo.toLowerCase().includes(texto) ||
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
    const { cor } = obterConfigCategoria(item.tipo);

    const marcador = L.marker([item.lat, item.lng], {
      icon: criarIconeMarcador(item.tipo)
    }).addTo(camadaMarcadores);

    marcador.bindPopup(`
      <div class="popup-conteudo">
        <span class="card-categoria">
          <span class="ponto-categoria" style="background-color:${cor}"></span>
          ${item.tipo}
        </span>
        <h4>${item.titulo}</h4>
        <p>${item.descricao}</p>
        <small><strong>Local:</strong> ${item.endereco}</small><br>
        <small><strong>Status:</strong> ${item.status}</small>
      </div>
    `);

    const card = document.createElement("article");
    card.className = "card-ocorrencia";
    card.innerHTML = `
      <div class="card-cabecalho">
        <span class="card-categoria">
          <span class="ponto-categoria" style="background-color:${cor}"></span>
          ${item.tipo}
        </span>
        <span class="card-status">${item.status}</span>
      </div>
      <h4>${item.titulo}</h4>
      <p class="card-descricao">${item.descricao}</p>
      <span class="card-local">${item.endereco}</span>
      
      <label class="controle-resolucao">
        <input
          type="checkbox"
          class="checkbox-resolucao"
          ${item.status === "Resolvidas" ? "checked" : ""}
        >
        <span>
          ${item.status === "Resolvidas"
            ? "Ocorrência resolvida"
            : "Marcar como resolvida"}
        </span>
      </label>
    `;

    // add o check 

    const checkbox = card.querySelector(".checkbox-resolucao");
    checkbox.addEventListener("change", () => {
      alterarStatusOcorrencia(item.id);
    });

    card.addEventListener("click", (evento) => {
      if(evento.target.closest(".controle-resolucao")) return;
      mapa.flyTo([item.lat, item.lng], 16, { duration: 0.8 });
      marcador.openPopup();
    });

    listaContainer.appendChild(card);
  });
}

document.querySelectorAll('#filtro-tipo input[type="checkbox"]').forEach((checkbox) => {
  checkbox.addEventListener("change", () => {
    if (checkbox.checked) {
      tiposSelecionados.add(checkbox.value);
    } else {
      tiposSelecionados.delete(checkbox.value);
    }
    atualizarTela();
  });
});

document.querySelectorAll('#filtro-status input[type="checkbox"]').forEach((checkbox) => {
  checkbox.addEventListener("change", () => {
    if (checkbox.checked) {
      statusSelecionados.add(checkbox.value);
    } else {
      statusSelecionados.delete(checkbox.value);
    }
    atualizarTela();
  });
});

const painelLateral = document.getElementById("painel-lateral");
const btnFecharFiltros = document.getElementById("btn-fechar-filtros");
const btnAbrirFiltros = document.getElementById("btn-abrir-filtros");

btnFecharFiltros.addEventListener("click", () => {
  painelLateral.classList.add("oculto");
  btnAbrirFiltros.hidden = false;
  mapa.invalidateSize();
});

btnAbrirFiltros.addEventListener("click", () => {
  painelLateral.classList.remove("oculto");
  btnAbrirFiltros.hidden = true;
  mapa.invalidateSize();
});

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

/* sair */

const modalSair = document.getElementById('modal-sair');
const btnSair = document.getElementById('btn-sair');
const btnCancelarSair = document.getElementById('btn-cancelar-sair');
const btnConfirmarSair = document.getElementById('btn-confirmar-sair');

btnSair.addEventListener('click', () => modalSair.showModal());
btnCancelarSair.addEventListener('click', () => modalSair.close());

modalSair.addEventListener('click', (e) => {
  if (e.target === modalSair) modalSair.close();
});

btnConfirmarSair.addEventListener('click', () => {
   localStorage.removeItem('usuarioLogado');
  sessionStorage.clear();
  window.location.href = 'login.html'
});

btnLimparBusca.addEventListener("click", () => {
  campoBusca.value = "";
  termoBusca = "";
  if (marcadorBusca) {
    mapa.removeLayer(marcadorBusca);
    marcadorBusca = null;
  }
  atualizarTela();
  campoBusca.focus();
});

atualizarTela();

function alterarStatusOcorrencia(id) {
    const ocorrencia = ocorrencias.find(
        item => item.id === id
    );

    if (!ocorrencia) return;

    ocorrencia.status =
        ocorrencia.status === "Aberta"
            ? "Resolvidas"
            : "Aberta";

    localStorage.setItem(
        "ocorrencias",
        JSON.stringify(ocorrencias)
    );

    atualizarTela();
}

// Registro de ocorrências

function registrarOcorrencia(novaOcorrencia) {

    ocorrencias.push(novaOcorrencia);
    localStorage.setItem(
        "ocorrencias",
        JSON.stringify(ocorrencias)
    );

    atualizarTela();

    mapa.flyTo(
        [novaOcorrencia.lat, novaOcorrencia.lng],
        16,
        { duration: 0.8 }
    );
}

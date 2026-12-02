
function inicializarFormularioOcorrencia() {

    const overlay = document.getElementById("overlay-ocorrencia");
    const btnAdicionar = document.getElementById("btn-adicionar-ocorrencia");
    const btnFechar = document.getElementById("btn-fechar-ocorrencia");

    const form = document.getElementById("form-ocorrencia");

    const campoLocal = document.getElementById("busca-local-ocorrencia");
    const btnBuscar = document.getElementById("btn-buscar-local");

    const resultadosLocal = document.getElementById("resultados-local");
    const localSelecionado = document.getElementById("local-selecionado");
    const enderecoConfirmado = document.getElementById("endereco-confirmado");

    const campoDescricao = document.getElementById("descricao-ocorrencia");
    const campoTitulo = document.getElementById("titulo-registro");

    let coordenadasSelecionadas = null;
    let enderecoSelecionado = null;

    btnAdicionar.addEventListener("click", () => {
        overlay.hidden = false;
    });

    function fecharModal() {
        overlay.hidden = true;
        form.reset();

        coordenadasSelecionadas = null;
        enderecoSelecionado = null;

        localSelecionado.hidden = true;
        resultadosLocal.innerHTML = "";
    }

    btnFechar.addEventListener("click", fecharModal);

    // Fecha ao clicar fora do formulário
    overlay.addEventListener("click", (evento) => {
        if (evento.target === overlay) {
            fecharModal();
        }
    });

    async function buscarEndereco() {
        const endereco = campoLocal.value.trim();

        if (!endereco) {
            resultadosLocal.textContent = "Digite um endereço para pesquisar.";
            return;
        }

        resultadosLocal.textContent = "Buscando endereços...";

        try {
            const query = encodeURIComponent(
                `${endereco}, Quixadá, Ceará, Brasil`
            );

            const url =
                `https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&limit=5&countrycodes=br&q=${query}`;

            const resposta = await fetch(url);

            if (!resposta.ok) {
                throw new Error("Erro ao buscar endereço.");
            }

            const dados = await resposta.json();
            resultadosLocal.innerHTML = "";

            if (dados.length === 0) {
                resultadosLocal.textContent = "Nenhum endereço encontrado.";
                return;
            }

            // Exibe os endereços encontrados
            dados.forEach((local) => {
                const resultado = document.createElement("button");

                resultado.type = "button";
                resultado.className = "resultado-endereco";
                resultado.textContent = local.display_name;

                resultado.addEventListener("click", () => {
                    selecionarEndereco(local);
                });

                resultadosLocal.appendChild(resultado);

            });

        } catch (erro) {
            console.error(erro);
            resultadosLocal.textContent =
                "Não foi possível buscar o endereço. Tente novamente.";

        }
    }

    function selecionarEndereco(local) {
        coordenadasSelecionadas = {
            lat: Number(local.lat),
            lng: Number(local.lon)
        };

        enderecoSelecionado = local.display_name;
        campoLocal.value = enderecoSelecionado;
        enderecoConfirmado.textContent = enderecoSelecionado;
        localSelecionado.hidden = false;
        resultadosLocal.innerHTML = "";
    }


    // Eventos da busca
    btnBuscar.addEventListener("click", buscarEndereco);

    campoLocal.addEventListener("keydown", (evento) => {
        if (evento.key === "Enter") {
            evento.preventDefault();
            buscarEndereco();
        }
    });


    // Se o usuário alterar o endereço, precisa selecionar novamente
    campoLocal.addEventListener("input", () => {
        coordenadasSelecionadas = null;
        enderecoSelecionado = null;
        localSelecionado.hidden = true;
        resultadosLocal.innerHTML = "";

    });


    // Enviar a ocorrencia
    form.addEventListener("submit", (evento) => {
        evento.preventDefault();

        //testes e verificações
        const tipoSelecionado = form.querySelector(
            'input[name="tipo"]:checked'
        );

        if (!coordenadasSelecionadas || !enderecoSelecionado) {
            return;
        }

        if (!tipoSelecionado) {
            return;
        }

        const novaOcorrencia = {
            id: Date.now(),
            titulo: campoTitulo.value.trim(),
            tipo: tipoSelecionado.value,
            status: "Abertas",
            endereco: enderecoSelecionado,
            descricao: campoDescricao.value.trim(),
            lat: coordenadasSelecionadas.lat,
            lng: coordenadasSelecionadas.lng
        };

        // Envia os dados para o mapa
        registrarOcorrencia(novaOcorrencia);
        fecharModal();
    });

}

inicializarFormularioOcorrencia();

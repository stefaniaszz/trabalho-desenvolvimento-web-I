/* Times iniciais */
let times = [
    {
        id: 1,
        sigla: "SF",
        nome: "San Francisco 49ers",
        localizacao: "Santa Clara, CA",
        ano: 1946,
        superbowls: 5,
        conferencia: "NFC West",
        logo: ""
    },
    {
        id: 2,
        sigla: "G",
        nome: "Green Bay Packers",
        localizacao: "Green Bay, WI",
        ano: 1921,
        superbowls: 4,
        conferencia: "NFC North",
        logo: ""
    },
    {
        id: 3,
        sigla: "DC",
        nome: "Dallas Cowboys",
        localizacao: "Arlington, TX",
        ano: 1960,
        superbowls: 5,
        conferencia: "NFC East",
        logo: ""
    },
    {
        id: 4,
        sigla: "PS",
        nome: "Pittsburgh Steelers",
        localizacao: "Pittsburgh, PA",
        ano: 1933,
        superbowls: 6,
        conferencia: "AFC North",
        logo: ""
    }
];

/* Elementos da pagina */
const form = document.getElementById("formTime");
const listaTimes = document.getElementById("listaTimes");
const filtro = document.getElementById("filtroConferencia");
const campoLogo = document.getElementById("logo");
const previewLogo = document.getElementById("previewLogo");
const mensagem = document.getElementById("mensagem");

let logoSelecionado = "";

/* Previa do logo */
campoLogo.addEventListener("change", function() {

    const arquivo = campoLogo.files[0];

    if (arquivo) {
        const leitor = new FileReader();

        leitor.onload = function() {
            logoSelecionado = leitor.result;
            previewLogo.src = logoSelecionado;
            previewLogo.style.display = "block";
        };

        leitor.readAsDataURL(arquivo);
    }

});

/* Cadastro de time */
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const localizacao = document.getElementById("localizacao").value;
    const ano = document.getElementById("ano").value;
    const superbowls = document.getElementById("superbowls").value;
    const conferencia = document.getElementById("conferencia").value;

    const novoTime = {
        id: Date.now(),
        sigla: nome.substring(0, 2).toUpperCase(),
        nome: nome,
        localizacao: localizacao,
        ano: ano,
        superbowls: superbowls,
        conferencia: conferencia,
        logo: logoSelecionado
    };

    times.push(novoTime);

    form.reset();

    logoSelecionado = "";
    previewLogo.src = "";
    previewLogo.style.display = "none";

    mensagem.textContent = "Time cadastrado com sucesso!";

    exibirTimes();

});

/* Exibir times */
function exibirTimes() {

    listaTimes.innerHTML = "";

    const conferenciaSelecionada = filtro.value;

    const timesFiltrados = times.filter(function(time) {

        if (conferenciaSelecionada === "Todas") {
            return true;
        }

        return time.conferencia.startsWith(conferenciaSelecionada);

    });

    timesFiltrados.forEach(function(time) {

        const card = document.createElement("div");
        card.className = "card-time";

        const cabecalho = document.createElement("div");
        cabecalho.className = "cabecalho-card";

        if (time.logo) {
            const imagem = document.createElement("img");
            imagem.src = time.logo;
            imagem.className = "logo-time";
            cabecalho.appendChild(imagem);
        } else {
            const sigla = document.createElement("div");
            sigla.className = "sigla";
            sigla.textContent = time.sigla;
            cabecalho.appendChild(sigla);
        }

        const nome = document.createElement("h3");
        nome.textContent = time.nome;

        cabecalho.appendChild(nome);
        card.appendChild(cabecalho);

        const localizacao = document.createElement("p");
        localizacao.textContent = "Localização: " + time.localizacao;
        card.appendChild(localizacao);

        const ano = document.createElement("p");
        ano.textContent = "Ano de Fundação: " + time.ano;
        card.appendChild(ano);

        const superbowls = document.createElement("p");
        superbowls.textContent = "Super Bowls: " + time.superbowls;
        card.appendChild(superbowls);

        const conferencia = document.createElement("p");
        conferencia.textContent = "Conferência: " + time.conferencia;
        card.appendChild(conferencia);

        const botaoApagar = document.createElement("button");
        botaoApagar.textContent = "Apagar";
        botaoApagar.className = "botao-apagar";

        botaoApagar.addEventListener("click", function() {
            apagarTime(time.id);
        });

        card.appendChild(botaoApagar);

        listaTimes.appendChild(card);

    });

}

/* Apagar time */
function apagarTime(id) {

    if (confirm("Deseja apagar este time?")) {

        times = times.filter(function(time) {
            return time.id !== id;
        });

        exibirTimes();

    }

}

/* Filtro de conferencia */
filtro.addEventListener("change", function() {
    exibirTimes();
});

/* Limpar previa do logo */
form.addEventListener("reset", function() {

    logoSelecionado = "";
    previewLogo.src = "";
    previewLogo.style.display = "none";

});

/* Mostrar times ao abrir a pagina */
exibirTimes();
// ==============================
// SISTEMA SIMPLES COM LOCALSTORAGE
// ==============================

const campos = [
  "nome",
  "cargo",
  "email",
  "telefone",
  "cidade",
  "resumo",
  "habilidades",
  "experiencia",
  "formacao"
];

const curriculo = document.getElementById("curriculo");
const cargoSelect = document.getElementById("cargo");
const campoOutroCargo = document.getElementById("campoOutroCargo");
const outroCargoInput = document.getElementById("outroCargo");
const modeloCurriculo = document.getElementById("modeloCurriculo");
const corPrincipal = document.getElementById("corPrincipal");

// ==============================
// FUNÇÕES AUXILIARES
// ==============================

function pegarValor(id) {
  const campo = document.getElementById(id);
  return campo ? campo.value.trim() : "";
}

function criarLista(texto) {
  if (texto === "") return "<p>Não informado.</p>";

  let listaHTML = "<ul>";

  texto.split(",").forEach(item => {
    if (item.trim() !== "") {
      listaHTML += `<li>${item.trim()}</li>`;
    }
  });

  listaHTML += "</ul>";
  return listaHTML;
}

// ==============================
// GERAR CURRÍCULO
// ==============================

function gerarCurriculo() {
  if (!curriculo) return;

  let nome = pegarValor("nome");
  let cargo = pegarValor("cargo");
  let email = pegarValor("email");
  let telefone = pegarValor("telefone");
  let cidade = pegarValor("cidade");
  let resumo = pegarValor("resumo");
  let habilidades = pegarValor("habilidades");
  let experiencia = pegarValor("experiencia");
  let formacao = pegarValor("formacao");

  if (cargo === "Outro...") {
    cargo = pegarValor("outroCargo");
  }

  if (nome === "") {
    alert("Digite seu nome antes de gerar o currículo.");
    return;
  }

  curriculo.innerHTML = `
    <div class="curriculo-cabecalho">
      <h1>${nome}</h1>
      <h3>${cargo || "Cargo não informado"}</h3>
      <p>${email || "Email não informado"} | ${telefone || "Telefone não informado"} | ${cidade || "Cidade não informada"}</p>
    </div>

    <hr>

    <section>
      <h2>Resumo Profissional</h2>
      <p>${resumo || "Não informado."}</p>
    </section>

    <section>
      <h2>Experiência</h2>
      <p>${experiencia || "Não informado."}</p>
    </section>

    <section>
      <h2>Formação</h2>
      <p>${formacao || "Não informado."}</p>
    </section>

    <section>
      <h2>Habilidades</h2>
      ${criarLista(habilidades)}
    </section>
  `;
}

// ==============================
// PROGRESSO
// ==============================

function atualizarProgresso() {
  const texto = document.getElementById("progressoTexto");
  const barra = document.getElementById("barraProgresso");

  if (!texto || !barra) return;

  let preenchidos = 0;

  campos.forEach(id => {
    const campo = document.getElementById(id);

    if (campo && campo.value.trim() !== "") {
      preenchidos++;
    }
  });

  let porcentagem = Math.round((preenchidos / campos.length) * 100);

  texto.innerText = porcentagem + "%";
  barra.style.width = porcentagem + "%";
}

// ==============================
// SALVAR / CARREGAR / LIMPAR
// ==============================

function salvarCurriculo() {
  let dados = {};

  campos.forEach(id => {
    dados[id] = pegarValor(id);
  });

  dados.outroCargo = pegarValor("outroCargo");
  dados.modelo = modeloCurriculo ? modeloCurriculo.value : "moderno";
  dados.cor = corPrincipal ? corPrincipal.value : "#7c3aed";

  localStorage.setItem("curriculoSalvo", JSON.stringify(dados));

  alert("Currículo salvo no navegador.");
}

function carregarCurriculo() {
  let dadosSalvos = localStorage.getItem("curriculoSalvo");

  if (!dadosSalvos) {
    alert("Nenhum currículo salvo encontrado.");
    return;
  }

  let dados = JSON.parse(dadosSalvos);

  campos.forEach(id => {
    const campo = document.getElementById(id);

    if (campo) {
      campo.value = dados[id] || "";
    }
  });

  if (outroCargoInput) outroCargoInput.value = dados.outroCargo || "";
  if (modeloCurriculo) modeloCurriculo.value = dados.modelo || "moderno";
  if (corPrincipal) corPrincipal.value = dados.cor || "#7c3aed";

  if (dados.cargo === "Outro..." && campoOutroCargo) {
    campoOutroCargo.style.display = "block";
  }

  trocarModelo();
  trocarTema();
  atualizarProgresso();
  gerarCurriculo();

  alert("Currículo carregado.");
}

function limparFormulario() {
  campos.forEach(id => {
    const campo = document.getElementById(id);

    if (campo) {
      campo.value = "";
    }
  });

  if (outroCargoInput) outroCargoInput.value = "";
  if (campoOutroCargo) campoOutroCargo.style.display = "none";

  if (curriculo) {
    curriculo.innerHTML = `<p class="placeholder">Preencha os dados para ver seu currículo aqui.</p>`;
  }

  atualizarProgresso();
}

// ==============================
// MODELOS E TEMA
// ==============================

function trocarModelo() {
  if (!curriculo || !modeloCurriculo) return;

  curriculo.classList.remove(
    "modelo-moderno",
    "modelo-classico",
    "modelo-minimalista",
    "modelo-tech"
  );

  curriculo.classList.add("modelo-" + modeloCurriculo.value);
}

function trocarTema() {
  if (!corPrincipal) return;

  document.documentElement.style.setProperty("--roxo", corPrincipal.value);
}

// ==============================
// WORD
// ==============================

function baixarWord() {
  if (!curriculo) return;

  if (curriculo.innerHTML.includes("Preencha os dados")) {
    alert("Gere o currículo antes de baixar.");
    return;
  }

  let conteudo = `
    <html>
      <head>
        <meta charset="UTF-8">
        <style>
          body {
            font-family: Arial, sans-serif;
            padding: 40px;
            color: #1e1b4b;
          }

          h1 {
            color: #4c1d95;
            text-align: center;
          }

          h3 {
            color: #7c3aed;
            text-align: center;
          }

          h2 {
            color: #4c1d95;
            border-bottom: 2px solid #ddd6fe;
            padding-bottom: 5px;
          }

          p, li {
            font-size: 14px;
            line-height: 1.6;
          }

          hr {
            border: none;
            border-top: 1px solid #ddd6fe;
          }
        </style>
      </head>
      <body>
        ${curriculo.innerHTML}
      </body>
    </html>
  `;

  let blob = new Blob([conteudo], {
    type: "application/msword"
  });

  let link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "curriculo.doc";

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// ==============================
// LOGIN FAKE
// ==============================

function cadastrarUsuario() {
  let nome = pegarValor("cadastroNome");
  let email = pegarValor("cadastroEmail");
  let senha = pegarValor("cadastroSenha");

  if (nome === "" || email === "" || senha === "") {
    alert("Preencha todos os campos.");
    return;
  }

  let usuario = {
    nome: nome,
    email: email,
    senha: senha
  };

  localStorage.setItem("usuarioCadastrado", JSON.stringify(usuario));

  alert("Cadastro realizado com sucesso!");
  window.location.href = "login.html";
}

function fazerLogin() {
  let email = pegarValor("loginEmail");
  let senha = pegarValor("loginSenha");

  let usuarioSalvo = localStorage.getItem("usuarioCadastrado");

  if (!usuarioSalvo) {
    alert("Nenhum usuário cadastrado.");
    return;
  }

  let usuario = JSON.parse(usuarioSalvo);

  if (email === usuario.email && senha === usuario.senha) {
    localStorage.setItem("usuarioLogado", "true");
    localStorage.setItem("nomeUsuarioLogado", usuario.nome);

    window.location.href = "dashboard.html";
  } else {
    alert("Email ou senha incorretos.");
  }
}

function sair() {
  localStorage.removeItem("usuarioLogado");
  localStorage.removeItem("nomeUsuarioLogado");

  window.location.href = "index.html";
}

function protegerPagina() {
  let logado = localStorage.getItem("usuarioLogado");

  if (document.body.classList.contains("protegida") && logado !== "true") {
    alert("Faça login para acessar essa página.");
    window.location.href = "login.html";
  }
}

function mostrarUsuarioDashboard() {
  const nomeArea = document.getElementById("nomeUsuario");

  if (nomeArea) {
    nomeArea.innerText = localStorage.getItem("nomeUsuarioLogado") || "Usuário";
  }
}

// ==============================
// EVENTOS
// ==============================

if (cargoSelect) {
  cargoSelect.addEventListener("change", function () {
    if (cargoSelect.value === "Outro...") {
      campoOutroCargo.style.display = "block";
    } else {
      campoOutroCargo.style.display = "none";
      outroCargoInput.value = "";
    }

    atualizarProgresso();
  });
}

if (modeloCurriculo) {
  modeloCurriculo.addEventListener("change", function () {
    trocarModelo();
  });
}

if (corPrincipal) {
  corPrincipal.addEventListener("input", function () {
    trocarTema();
  });
}

campos.forEach(id => {
  const campo = document.getElementById(id);

  if (campo) {
    campo.addEventListener("input", atualizarProgresso);
    campo.addEventListener("change", atualizarProgresso);
  }
});

protegerPagina();
mostrarUsuarioDashboard();
atualizarProgresso();
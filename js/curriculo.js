// ===============================
// INPUTS
// ===============================

const nomeInput = document.getElementById("nome");
const cargoInput = document.getElementById("cargo");
const emailInput = document.getElementById("email");
const telefoneInput = document.getElementById("telefone");
const linkedinInput = document.getElementById("linkedin");
const githubInput = document.getElementById("github");

const cursoInput = document.getElementById("curso");


// ===============================
// PREVIEW
// ===============================

const previewNome = document.getElementById("previewNome");
const previewCargo = document.getElementById("previewCargo");

const previewEmail = document.getElementById("previewEmail");
const previewTelefone = document.getElementById("previewTelefone");
const previewLinkedin = document.getElementById("previewLinkedin");
const previewGithub = document.getElementById("previewGithub");

const previewFormacao = document.getElementById("previewFormacao");


// ===============================
// PROGRESSO
// ===============================

const progressText = document.getElementById("progressText");
const progressBar = document.getElementById("progressBar");

function atualizarProgresso() {
    const campos = [
        nomeInput,
        cargoInput,
        emailInput,
        telefoneInput,
        linkedinInput,
        githubInput
    ];

    let preenchidos = 0;

    campos.forEach((campo) => {
        if (campo.value.trim() !== "") {
            preenchidos++;
        }
    });

    const porcentagem = Math.round((preenchidos / campos.length) * 100);

    progressText.textContent = porcentagem + "%";
    progressBar.style.width = porcentagem + "%";
}


// ===============================
// DADOS PESSOAIS
// ===============================

ligarCampo(
    nomeInput,
    previewNome,
    "Seu Nome"
);

ligarCampo(
    cargoInput,
    previewCargo,
    "Seu Cargo"
);

ligarCampo(
    emailInput,
    previewEmail
);

ligarCampo(
    telefoneInput,
    previewTelefone
);

ligarCampo(
    linkedinInput,
    previewLinkedin
);

ligarCampo(
    githubInput,
    previewGithub
);


// ===============================
// FORMAÇÃO
// ===============================

cursoInput.addEventListener("input", () => {

    previewFormacao.textContent =
        cursoInput.value || "Sua formação aparecerá aqui.";

    salvarDados();

});


// ===============================
// INICIAR
// ===============================

carregarDados();

// ===============================
// LOCAL STORAGE
// ===============================

function salvarDados() {

    localStorage.setItem("nome", nomeInput.value);
    localStorage.setItem("cargo", cargoInput.value);
    localStorage.setItem("email", emailInput.value);
    localStorage.setItem("telefone", telefoneInput.value);
    localStorage.setItem("linkedin", linkedinInput.value);
    localStorage.setItem("github", githubInput.value);
    localStorage.setItem("curso", cursoInput.value);



}

function carregarDados() {

    nomeInput.value = localStorage.getItem("nome") || "";
    cargoInput.value = localStorage.getItem("cargo") || "";
    emailInput.value = localStorage.getItem("email") || "";
    telefoneInput.value = localStorage.getItem("telefone") || "";
    linkedinInput.value = localStorage.getItem("linkedin") || "";
    githubInput.value = localStorage.getItem("github") || "";
    cursoInput.value = localStorage.getItem("curso") || "";

    previewNome.textContent = nomeInput.value || "Seu Nome";
    previewCargo.textContent = cargoInput.value || "Seu Cargo";
    previewEmail.textContent = emailInput.value;
    previewTelefone.textContent = telefoneInput.value;
    previewLinkedin.textContent = linkedinInput.value;
    previewGithub.textContent = githubInput.value;

    previewFormacao.textContent =
        cursoInput.value || "Sua formação aparecerá aqui.";

    atualizarProgresso();

}

function ligarCampo(input, preview, textoPadrao = "") {

    input.addEventListener("input", () => {

        preview.textContent =
            input.value || textoPadrao;

        atualizarProgresso();

        salvarDados();

    });

}
const nomeInput = document.getElementById("nome");
const cargoInput = document.getElementById("cargo");

const previewNome = document.getElementById("previewNome");
const previewCargo = document.getElementById("previewCargo");

nomeInput.addEventListener("input", () => {

    if(nomeInput.value === ""){

        previewNome.textContent = "Seu Nome";

    }else{

        previewNome.textContent = nomeInput.value;

    }

});

cargoInput.addEventListener("input", () => {

    if(cargoInput.value === ""){

        previewCargo.textContent = "Seu Cargo";

    }else{

        previewCargo.textContent = cargoInput.value;

    }

    

});

const cursoInput = document.getElementById("curso");
const previewFormacao = document.getElementById("previewFormacao");

cursoInput.addEventListener("input", () => {

    previewFormacao.textContent =
        cursoInput.value || "Sua formação aparecerá aqui.";

});


document.getElementById("imcForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let nombre = document.getElementById("nombre").value.trim();
    let peso = parseFloat(document.getElementById("peso").value);
    let altura = parseFloat(document.getElementById("altura").value);

    if (!nombre || isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
        document.getElementById("resultado").textContent = "Por favor ingresa datos válidos.";
        document.getElementById("resultado").className = "";
        document.getElementById("recomendacion").textContent = "";
        return;
    }

    let imc = peso / (altura * altura);
    let clasificacion = "";
    let recomendacion = "";
    let clase = "";

    if (imc < 18.5) {
        clasificacion = "Peso bajo";
        recomendacion = "Aumenta tu ingesta calórica y consulta con un nutricionista.";
        clase = "bajo";
    } else if (imc <= 24.9) {
        clasificacion = "Peso normal";
        recomendacion = "Mantén una dieta equilibrada y ejercicio regular.";
        clase = "normal";
    } else {
        clasificacion = "Sobrepeso";
        recomendacion = "Reduce el consumo de azúcares y aumenta la actividad física.";
        clase = "sobrepeso";
    }

    document.getElementById("resultado").textContent =
        ${nombre}, tu IMC es ${imc.toFixed(2)} → ${clasificacion};
    document.getElementById("resultado").className = clase;
    document.getElementById("recomendacion").textContent = recomendacion;
});
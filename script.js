// Taxas fixas para conversão
const taxas = {
    BRL: { USD: 0.18, EUR: 0.16 },
    USD: { BRL: 5.50, EUR: 0.90 },
    EUR: { BRL: 6.10, USD: 1.10 }
};

function converter() {
    const valor = Number(document.getElementById("valor").value);
    const origem = document.getElementById("origem").value;
    const destino = document.getElementById("destino").value;
    const resultado = document.getElementById("resultado");
    const lista = document.getElementById("lista");

    // Limpa resultados anteriores
    resultado.innerHTML = "";
    lista.innerHTML = "";

    // Tratamento de erros
    if (valor <= 0) {
        resultado.innerHTML = " O valor deve ser maior que zero.";
        return;
    }

    if (origem === destino) {
        resultado.innerHTML = " A moeda de origem e destino são iguais.";
        return;
    }

    // Obtém a taxa correspondente
    const taxa = taxas[origem][destino];
    const convertido = valor * taxa;

    // Exibe resultado principal
    resultado.innerHTML = `${valor} ${origem} = ${convertido.toFixed(2)} ${destino}`;

    // Gera lista de conversões de 1 a 10
    for (let i = 1; i <= 10; i++) {
        const valorConvertido = i * taxa;
        lista.innerHTML += `${i} ${origem} = ${valorConvertido.toFixed(2)} ${destino}<br>`;
    }
}
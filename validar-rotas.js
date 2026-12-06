// ETAPA 1: Criar o Array com 5 status HTTP (ex: 200, 201, 404, 200, 500)
const statusRespostas = [
    // Dica: coloque aqui 5 números separados por vírgula
];

// ETAPA 2: Criar a Arrow Function validarStatus(codigo) com if / else
const validarStatus = (codigo) => {
    // Dica: se codigo === 200 -> console.log("✅ PASSOU...")
    // senão -> console.log("❌ FALHOU...")
};

// ETAPA 3: Percorrer o array statusRespostas com .forEach()
console.log("Iniciando a validação de rotas...\n");

// Dica: statusRespostas.forEach((status) => { ... });

statusRespostas.forEach((status) => {
    validarStatus(status);
});
// Importa o módulo HTTP
const http = require("http");

// ====================
// DADOS
// ====================

const alunos = [
    {
        id: 1,
        nome: "Maria",
        idade: 18
    },
    {
        id: 2,
        nome: "Pedro",
        idade: 20
    },
    {
        id: 3,
        nome: "Ana",
        idade: 19
    }
];

const produtos = [
    {
        id: 1,
        nome: "Notebook",
        preco: 3500
    },
    {
        id: 2,
        nome: "Mouse",
        preco: 80
    },
    {
        id: 3,
        nome: "Teclado",
        preco: 120
    }
];

const empresa = {
    nome: "Iris Company",
    cidade: "Recife",
    segmento: "Tecnologia"
};

// ====================
// SERVIDOR
// ====================

const servidor = http.createServer((req, res) => {

    // Permite acesso da página HTML
    res.setHeader("Access-Control-Allow-Origin", "*");

    // Define que a resposta será JSON
    res.setHeader("Content-Type", "application/json");

    // Rota inicial
    if (req.url === "/") {

        res.end(JSON.stringify({
            mensagem: "Minha Primeira API"
        }));

    }

    // Rota alunos
    else if (req.url === "/alunos") {

        res.end(JSON.stringify(alunos));

    }

    // Rota produtos
    else if (req.url === "/produtos") {

        res.end(JSON.stringify(produtos));

    }

    // Rota empresa
    else if (req.url === "/empresa") {

        res.end(JSON.stringify(empresa));

    }

    // Rota não encontrada
    else {

        res.statusCode = 404;

        res.end(JSON.stringify({
            erro: "Rota não encontrada"
        }));

    }

});

// Inicia servidor
servidor.listen(3000, () => {

    console.log("🚀 API rodando!");
    console.log("http://localhost:3000");

});
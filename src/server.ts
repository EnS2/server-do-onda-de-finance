import fastify from "fastify";
import cors from "@fastify/cors";

const app = fastify();

const ADMIN = {
  email: "admin@gmail.com",
  password: "123456",
};

// Criamos uma lista na memória para as transações não sumirem durante o uso
let databaseTransactions = [
  {
    id: "1",
    type: "income",
    title: "Salário",
    amount: 8000,
    date: "05 Abr 2026",
    category: "salario"
  },
  {
    id: "2",
    type: "outcome",
    title: "Aluguel",
    amount: 1200,
    date: "10 Abr 2026",
    category: "payment"
  }
];

app.register(cors, { origin: "*" });

// 1. LOGIN
app.post("/login", async (request, reply) => {
  const { email, password } = request.body as any;
  if (email !== ADMIN.email || password !== ADMIN.password) {
    return reply.status(401).send({ message: "E-mail ou senha incorretos", success: false });
  }
  return {
    success: true,
    user: { id: "usr_001", name: "Admin", email }
  };
});

// 2. GET TRANSAÇÕES
app.get("/transactions", async () => {
  return databaseTransactions;
});

// 3. POST TRANSAÇÃO (O PULO DO GATO PARA A COMPRA)
app.post("/transactions", async (request, reply) => {
  const { title, amount, type, category } = request.body as any;

  const newTransaction = {
    id: Math.random().toString(36).substring(7),
    title,
    amount: Number(amount),
    type, // "income" ou "outcome"
    category,
    date: new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' })
  };

  databaseTransactions.unshift(newTransaction); // Adiciona no início da lista

  return reply.status(201).send({ success: true, transaction: newTransaction });
});

app.listen({ port: 3333, host: "0.0.0.0" }).then(() => {
  console.log("🚀 Onda Finance Server ON: http://localhost:3333");
});
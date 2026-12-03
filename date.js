
// faço a requisição das funções da biblioteca date-fns
const {
  format,
  addDays,
  differenceInDays,
  addWeeks
} = require ("date-fns");

// Data atual
const hoje = new Date();

// Formatação da data atual
const dataFormatada = format(hoje, "dd/MM/yyyy");

console.log("BIBLIOTECA DATE-FNS:")

// Adiciona 7 dias (1 semana)
const proximaSemana = addDays(hoje, 7);

// Adiciona 14 dias (2 semanas)
const duasSemanas = addWeeks(hoje, 2);

// Diferença em dias
const diferenca = differenceInDays(duasSemanas, hoje);

// Resultados no terminal
console.log("Data atual:", dataFormatada);

console.log(
  "Daqui a 7 dias:",
  format(proximaSemana, "dd/MM/yyyy")
);

console.log(
  "Daqui a 2 semanas:",
  format(duasSemanas, "dd/MM/yyyy")
);

console.log("Diferença em dias:", diferenca);

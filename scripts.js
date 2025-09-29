// Exercício 1
const ex1P = document.getElementById("ex1-paragrafo");
document.getElementById("ex1-botao").addEventListener("click", () => {
  ex1P.textContent = "Texto alterado com sucesso!";
});

// Exercício 2
var nome = "Ana";
nome = "Maria";
let idade = 20;
idade = 21;
const pi = 3.14;
//pi = 3.1415; // erro Uncaught TypeError: Assignment to constant variable at scripts.js:13:4

document.getElementById("ex2-resultado").textContent =
  "var: " + nome + "\nlet: " + idade + "\nconst: " + pi;

// Exercício 3
const ex3Input = document.getElementById("ex3-item");
const ex3Lista = document.getElementById("ex3-lista");
document.getElementById("ex3-botao").addEventListener("click", () => {
  if (ex3Input.value.trim() !== "") {
    const li = document.createElement("li");
    li.textContent = ex3Input.value;
    ex3Lista.appendChild(li);
    ex3Input.value = "";
  }
});

// Exercício 4
document.getElementById("ex4-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const idade = Number(document.getElementById("ex4-idade").value);
  const resultado = document.getElementById("ex4-resultado");
  resultado.textContent =
    idade >= 18 ? "Você é maior de idade." : "Você é menor de idade.";
});

// Exercício 5
document.getElementById("ex5-botao").addEventListener("click", () => {
  document.body.style.backgroundColor = "lightblue";
});

// Exercício 6
document.getElementById("ex6-botao").addEventListener("click", () => {
  alert("Botão clicado com sucesso!");
});

// Exercício 7
document.getElementById("ex7-botao").addEventListener("click", () => {
  document.getElementById("ex7-texto").classList.toggle("destaque");
});

// Exercício 8
document.getElementById("ex8-botao").addEventListener("click", () => {
  const numeros = new Set();
  while (numeros.size < 6) {
    numeros.add(Math.floor(Math.random() * 60) + 1);
  }
  document.getElementById("ex8-resultado").textContent =
    "Números: " + Array.from(numeros).join(", ");
});

// Exercício 9
document.getElementById("ex9-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const nome = document.getElementById("ex9-nome").value.trim();
  const email = document.getElementById("ex9-email").value.trim();
  const telefone = document.getElementById("ex9-telefone").value.trim();
  const resultado = document.getElementById("ex9-resultado");

  if (nome && email && telefone) {
    resultado.textContent = `Cadastro realizado com sucesso! Nome: ${nome}, Email: ${email}, Telefone: ${telefone}`;
    resultado.style.color = "green";
  } else {
    resultado.textContent = "Por favor, preencha todos os campos.";
    resultado.style.color = "red";
  }
});
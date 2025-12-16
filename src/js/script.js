// -------------------------------
// Seleciona os elementos principais da interface
// -------------------------------

// Pega a <ul> onde as tarefas serão exibidas
const lista = document.getElementById("ul__tarefa");

// Pega o botão "Adicionar"
const botaoAdd = document.querySelector(".card__tarefa_btn_add");

// Pega o campo de texto onde o usuário digita a tarefa
const input = document.getElementById("inputTarefa");
const inputTelefone = document.getElementById("inputTelefone");
const inputEmail = document.getElementById("inputEmail");

// -------------------------------
// LocalStorage - Função para salvar os dados
// -------------------------------
function salvarNoLocalStorage() {
  const itens = []; // array que vai armazenar todas as tarefas

  // Pega todos os <li> existentes e salva cada um no array "itens"
  document.querySelectorAll("#ul__tarefa li").forEach((li) => {
    const dadosElement = li.querySelector(".dados-tarefa");
    if (dadosElement) {
      itens.push({
        nome: dadosElement.dataset.nome,
        telefone: dadosElement.dataset.telefone,
        email: dadosElement.dataset.email,
        feito: li.classList.contains("checked"), // se a tarefa está marcada como concluída
      });
    }
  });

  // Salva o array como texto dentro do localStorage
  localStorage.setItem("tarefas", JSON.stringify(itens));
}

// -------------------------------
// Função que cria um novo item <li> com o texto digitado
// -------------------------------
function criarItem(nome, telefone, email, feito = false) {
  // Cria o elemento <li> que representa a tarefa
  const li = document.createElement("li");

  // Cria um container para os dados
  const dadosDiv = document.createElement("div");
  dadosDiv.className = "dados-tarefa";

  // Armazena os dados como data attributes para facilitar a recuperação
  dadosDiv.dataset.nome = nome;
  dadosDiv.dataset.telefone = telefone;
  dadosDiv.dataset.email = email;

  // Define o conteúdo HTML com os 3 campos formatados
  dadosDiv.innerHTML = `
    <strong>Nome:</strong> ${nome}<br>
    <strong>Telefone:</strong> ${telefone}<br>
    <strong>Email:</strong> ${email}
  `;

  // Adiciona o container de dados ao <li>
  li.appendChild(dadosDiv);

  // Se o item estava marcado como concluído no localStorage, aplicamos a classe "checked"
  if (feito) {
    li.classList.add("checked");
  }

  // Cria o botão "Deletar" para excluir a tarefa
  const btn = document.createElement("span");
  btn.textContent = "💔"; // texto dentro do botão
  btn.className = "close"; // classe usada no CSS para estilização

  // Coloca o botão dentro do <li>
  li.appendChild(btn);

  // Retorna o <li> pronto para ser colocado na tela
  return li;
}

// -------------------------------
// LocalStorage - Carregar dados salvos ao iniciar
// -------------------------------
function carregarTarefas() {
  // Tenta recuperar os dados salvos
  const tarefasSalvas = JSON.parse(localStorage.getItem("tarefas"));

  // Se não tem nada salvo, simplesmente não faz nada
  if (!tarefasSalvas) return;

  // Para cada tarefa salva, reconstruímos a interface usando criarItem()
  tarefasSalvas.forEach((item) => {
    lista.appendChild(
      criarItem(item.nome, item.telefone, item.email, item.feito)
    );
  });
}

// Executa o carregamento das tarefas ao abrir o app
carregarTarefas();

// -------------------------------
// Evento: clicar no botão "Adicionar"
// -------------------------------
botaoAdd.addEventListener("click", () => {
  // Pega o texto digitado e remove espaços extras
  const nome = input.value.trim();
  const telefone = inputTelefone.value.trim();
  const email = inputEmail.value.trim();

  // Validação: se o usuário não digitou nada
  if (!nome || !telefone || !email) {
    alert("Digite uma tarefa!");
    return; // interrompe a função
  }

  // Cria o <li> com a nova tarefa e adiciona na lista
  lista.appendChild(criarItem(nome, telefone, email));

  // Salva a lista atualizada no localStorage
  salvarNoLocalStorage();

  // Limpa o campo de texto depois de adicionar a tarefa
  input.value = "";
  inputTelefone.value = "";
  inputEmail.value = "";
});

// -------------------------------
// Delegação de eventos na lista inteira
// (para marcar tarefa como feita ou deletar)
// -------------------------------
lista.addEventListener("click", (e) => {
  // -----------------------------------------------------
  // 1️⃣ Se o clique foi no texto da tarefa (<li>)
  // -----------------------------------------------------
  if (e.target.tagName === "LI") {
    // Alterna a classe "checked" (marca/desmarca como concluída)
    e.target.classList.toggle("checked");

    // Salva o novo estado no localStorage
    salvarNoLocalStorage();
  }

  // -----------------------------------------------------
  // 2️⃣ Se o clique foi no botão "Deletar"
  // -----------------------------------------------------
  if (e.target.classList.contains("close")) {
    // Remove o <li> completo da lista
    e.target.parentElement.remove();

    // Salva o resultado no localStorage após excluir
    salvarNoLocalStorage();
  }
});

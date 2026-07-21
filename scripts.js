
// definindo uma constante para guardar o texto de uma nova task
const taskInput = document.getElementById("input-text");

// definindo uma constante para monitorar o click do botao
const addTask = document.getElementById("button-add-task");

//guardando a div que o js precisa criar uma nova task na lista
const listaCompras = document.getElementById("lista-compras");

// const removeTask = document.querySelectorAll(".remove-task");

// Monitorando o evento de clique do botão
addTask.addEventListener("click", () => {

  // guardando o input do texto para ser colocado na nova task.
  const taskText = taskInput.value.trim();

  // Verificar se o campo task esta preenchido com texto
  if (taskText) {

    // criando a div (QUERO CRIAR UMA FUNÇÃO PRA ISSO)
    const taskItem = document.createElement("div");
    taskItem.className = "box-task";
    // criando o input de checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.name = "check";
    // criando o span para colocar o texto da nova task
    const span = document.createElement("span");
    span.textContent = taskText;
    // criando o button
    const button = document.createElement("button");
    button.type = "button";
    button.className = "remove-task";

    // Aqui estou monitorando o botao pra saber se vai ser clicado par ser removido
    button.addEventListener("click", () => {
      const removeTask = button.closest(".box-task");
      
      if (removeTask) {
        removeTask.remove();
        
        // Criando total a div de alerta (QUERO CRIAR UMA FUNÇÃO PRA ISSO)
        const alert = document.getElementById("alert");
        const alertMessage = document.createElement("div");
        alertMessage.className = "box-alert";
        const alertImgAttention = document.createElement("img");
        alertImgAttention.src = "assets/warning-white.svg";        
        const alertSpan = document.createElement("span");
        alertSpan.textContent = "O item foi removido da lista";
        const alertButton = document.createElement("button");
        alertButton.type = "button";
        alertButton.className = "close-alert";
        const alertImgClose = document.createElement("img");
        alertImgClose.src = "assets/delete-small-white.svg";

        alert.appendChild(alertMessage);
        alertMessage.appendChild(alertImgAttention);
        alertMessage.appendChild(alertSpan);
        alertMessage.appendChild(alertButton);
        alertButton.appendChild(alertImgClose);
        
        // Deixando a mensagem visível apenas 1 segundo
        setTimeout(() => {
          alertMessage.remove();
        }, 2000);

        // Monitoramento do botão de excluir caso o usuário clique em excluir na mensagem de alerta
        alertButton.addEventListener("click", () => {
          const removeAlert = alertButton.closest(".close-alert");
          if (removeAlert) {
            alertMessage.remove();
          }
        })

      }
    });

    // criando o icone da imagem do botao
    const iconLixeira = document.createElement("img");
    iconLixeira.src = "assets/lixeira.svg";
    iconLixeira.alt = "remover";

    //adicionando a div
    listaCompras.appendChild(taskItem);

    //adicionando toda a estrutura da div
    taskItem.appendChild(checkbox);
    taskItem.appendChild(span);
    taskItem.appendChild(button);

    // adicionando a img do botao no botao
    button.appendChild(iconLixeira);

    // limpando o taskInput
    taskInput.value = "";

  }
  
});

// TO DO - Quero criar funcoes para trabalhar com funcoes no momento de criar uma task nova no box e no momento de criar o alerta



// Remove itens de taregas da estrutra do html, isso teoricamente em um projeto normal nao existiria
// Isso so esta aqui porque estou fazendo aparecer no html, mas tenho que tirar quando deixar executando certinho mesmo

document.querySelectorAll(".remove-task").forEach((button) => {
  button.addEventListener("click", () => {
    const removeTask = button.closest(".box-task");
    if (removeTask) {
      removeTask.remove();
    }
  });
});








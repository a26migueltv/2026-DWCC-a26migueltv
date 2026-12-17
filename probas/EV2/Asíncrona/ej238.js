const URL_API = 'https://jsonplaceholder.typicode.com/todos';
const lista = document.getElementById('lista');

fetch(`${URL_API}?_limit=10`)
  .then((response) => {
    if (!response.ok) {
      throw new Error(`Erro ${response.status}`);
    }
    return response.json();
  })
  .then((tarefas) => {
    tarefas.forEach((tarefa) => pintarTarefa(tarefa));
  })
  .catch((error) => console.log(error.message));

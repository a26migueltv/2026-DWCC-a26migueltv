const formulario = document.getElementById('formulario');
const inputUserId = document.getElementById('userId');
const mensaxe = document.getElementById('mensaxe');
const resultado = document.getElementById('resultado');

formulario.addEventListener('submit', (evento) => {
  evento.preventDefault();

  const userId = inputUserId.value;

  fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Erro ${response.status}`);
      }

      return response.json();
    })
    .then((posts) => {
      mensaxe.textContent = '';
      crearTaboa(posts);
    })
    .catch((error) => {
      mensaxe.textContent = 'Erro: ' + error.message;
    });
});
function crearTaboa(posts) {
  const taboa = document.createElement('table');

  const filaTitulos = document.createElement('tr');

  ['userId', 'id', 'title', 'body'].forEach((texto) => {
    const th = document.createElement('th');
    th.textContent = texto;
    filaTitulos.append(th);
  });
  taboa.append(filaTitulos);

  posts.forEach((post) => {
    const fila = document.createElement('tr');

    [post.userId, post.id, post.title, post.body].forEach((valor) => {
      const td = document.createElement('td');
      td.textContent = valor;
      fila.append(td);
    });
    taboa.append(fila);
  });
  resultado.textContent = '';
  resultado.append(taboa);
}

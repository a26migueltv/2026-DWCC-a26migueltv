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
  let html = '<table border="1">';
  html += '<tr><th>userId</th><th>id</th><th>title</th><th>body</th></tr>';

  posts.forEach((post) => {
    html += `<tr>
      <td>${post.userId}</td>
      <td>${post.id}</td>
      <td>${post.title}</td>
      <td>${post.body}</td>
    </tr>`;
  });

  html += '</table>';
  resultado.innerHTML = html;
}

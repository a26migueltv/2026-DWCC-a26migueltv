'use strict';
// a api de promesas creo que o saltou e pasou a api fetch

// pag 20 2

function job(data) {
  return new Promise(function (resolve, reject) {
    setTimeout(() => {
      resolve(data);
    }, 3000);
  });
}

// 3a

function job2(data) {
  return new Promise(function (resolve, reject) {
    if (isNaN(data)) {
      reject(new Error('Error'));
    } else if (data % 2 != 0) setTimeout(() => resolve('impar'), 1000);
    else {
      setTimeout(() => reject(new Error('par')), 2000);
    }
  });
}

// 3b o c

new Promise(function (resolve, reject) {
  setTimeout(() => resolve(1), 1000);
})
  .then(function (result) {
    console.log(result);
    return result * 2;
  }) // 1
  .then(function (result) {
    console.log(result);
    return result * 2;
  }) //2
  .then(function (result) {
    console.log(result);
    return result * 2;
  }); // 4

// Ejemplo api fetch:
const promesa = fetch(
  'https://mdn.github.io/learning-area/javascript/apis/fetching-data/can-store/products.json',
);
console.log(promesa);
promesa
  .then((response) => {
    console.log(response);
    console.log(response.ok);
    console.log(response.status);
  })
  .catch((error) => console.log('Erro: ' + error.message));
console.log('Started request…');

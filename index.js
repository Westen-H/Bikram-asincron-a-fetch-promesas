// ---------------------------------------------------------------
//  DOG API
// ---------------------------------------------------------------

// 1. Todas las razas de perro
async function getAllBreeds() {
  const res = await fetch("https://dog.ceo/api/breeds/list/all");
  const data = await res.json();
  // Devuelve un array de strings (razas)
  return Object.keys(data.message);
}

// 2. Imagen random de un perro
async function getRandomDog() {
  const res = await fetch("https://dog.ceo/api/breeds/image/random");
  const data = await res.json();
  // El test espera una URL que contenga "https://images.dog.ceo/breeds" y ".jpg"
  return data.message;
}

// 3. Todas las imágenes de la raza komondor
//    El test llama: getAllImagesByBreed("komondor")
async function getAllImagesByBreed(breed = "komondor") {
  const res = await fetch(`https://dog.ceo/api/breed/${breed}/images`);
  const data = await res.json();
  return data.message;
}

// 4. Todas las imágenes de cualquier raza pasada como argumento
async function getAllImagesByBreed2(breed) {
  const res = await fetch(`https://dog.ceo/api/breed/${breed}/images`);
  const data = await res.json();
  return data.message;
}

// ---------------------------------------------------------------
//  GITHUB API (I)
// ---------------------------------------------------------------

// 5. Perfil de GitHub por username
async function getGitHubUserProfile(username) {
  const res = await fetch(`https://api.github.com/users/${username}`);
  return await res.json();
}

// 6. Retorna {img, name} y pinta en el DOM
async function printGithubUserProfile(username) {
  const user = await getGitHubUserProfile(username);

  const info = {
    img: user.avatar_url,
    name: user.name || user.login,
  };

  // Pintar en el DOM (no se testea, pero lo dejamos hecho)
  const container = document.createElement("div");

  const img = document.createElement("img");
  img.src = info.img;

  const h1 = document.createElement("h1");
  h1.textContent = info.name;

  container.appendChild(img);
  container.appendChild(h1);
  document.body.appendChild(container);

  // Esto es lo que comprueban los tests
  return info;
}

// 7. Tarjeta EXACTA según el test
async function getAndPrintGitHubUserProfile(username) {
  const user = await getGitHubUserProfile(username);

  return `
<section>
    <img src="${user.avatar_url}" alt="${user.name || user.login}">
    <h1>${user.name || user.login}</h1>
    <p>Public repos: ${user.public_repos}</p>
</section>`;
}

// ---------------------------------------------------------------
//  GITHUB API (II) – PROMISE.ALL
// ---------------------------------------------------------------

// 8. fetchGithubUsers compatible con el test
async function fetchGithubUsers(userNames) {
  const promises = userNames.map(async (name) => {
    try {
      const response = await fetch(`https://api.github.com/users/${name}`);
      const user = await response.json();

      return {
        // El test espera que "name" sea exactamente el nombre real
        name: user.name || user.login || "",
        // El test compara user.html_url.toLowerCase() con "https://github.com/${username}"
        html_url: user.html_url ? user.html_url.toLowerCase() : "",
      };
    } catch (error) {
      // En caso de error, devolvemos algo vacío para no romper Promise.all
      return { name: "", html_url: "" };
    }
  });

  return Promise.all(promises);
}

function buscarPokemon() {

    let nome = document.getElementById("nomePokemon").value;
    let resultado = document.getElementById("resultado");

    if(nome === "") {
        resultado.innerHTML = "<p>Digite um Pokémon.</p>";
        return;
    }

    resultado.innerHTML = "<p>Carregando...</p>";

    fetch(`https://pokeapi.co/api/v2/pokemon/${nome.toLowerCase()}`)
        .then(response => {

            if(!response.ok){
                throw new Error("Não encontrado");
            }

            return response.json();
        })

        .then(data => {

            resultado.innerHTML = `
                <h2>${data.name.toUpperCase()}</h2>

                <img src="${data.sprites.front_default}" alt="${data.name}">

                <p><strong>Tipo:</strong> ${data.types[0].type.name}</p>

                <p><strong>Altura:</strong> ${data.height}</p>

                <p><strong>Peso:</strong> ${data.weight}</p>
            `;
        })

        .catch(error => {

            resultado.innerHTML = `
                <p>Pokémon não encontrado.</p>
            `;
        });
}
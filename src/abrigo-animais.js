class AbrigoAnimais {
  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const animaisValidos = ["Rex", "Mimi", "Fofo", "Zero", "Bola", "Bebe", "Loco"];
    const brinquedosValidos = ["RATO", "BOLA", "LASER", "CAIXA", "NOVELO", "SKATE"];

    const favoritos = {
      Rex: ["RATO", "BOLA"],
      Mimi: ["BOLA", "LASER"],
      Fofo: ["BOLA", "RATO", "LASER"],
      Zero: ["RATO", "BOLA"],
      Bola: ["CAIXA", "NOVELO"],
      Bebe: ["LASER", "RATO", "BOLA"],
      Loco: ["SKATE", "RATO"],
    };

    const brinquedosArray1 = brinquedosPessoa1.split(",");
    const brinquedosArray2 = brinquedosPessoa2.split(",");
    const animaisArray = ordemAnimais.split(",");

    function temDuplicado(arr) {
      return new Set(arr).size !== arr.length;
    }

    for (const animal of animaisArray) {
      if (!animaisValidos.includes(animal)) {
        return { erro: "Animal inválido" };
      }
    }
    if (temDuplicado(animaisArray)) {
      return { erro: "Animal inválido" };
    }

    for (const brinquedo of [...brinquedosArray1, ...brinquedosArray2]) {
      if (!brinquedosValidos.includes(brinquedo)) {
        return { erro: "Brinquedo inválido" };
      }
    }
    if (temDuplicado(brinquedosArray1) || temDuplicado(brinquedosArray2)) {
      return { erro: "Brinquedo inválido" };
    }

    function satisfaz(brinquedosArray, favoritosDoAnimal, animal) {
      if (animal === "Loco") {
        return favoritosDoAnimal.every(fav => brinquedosArray.includes(fav));
      }
      let j = 0;
      for (let i = 0; i < brinquedosArray.length; i++) {
        if (brinquedosArray[i] === favoritosDoAnimal[j]) {
          j++;
        }
        if (j === favoritosDoAnimal.length) {
          return true;
        }
      }
      return false;
    }

    const lista = [];
    let adotadosPessoa1 = 0;
    let adotadosPessoa2 = 0;

    for (const animal of animaisArray) {
      const favs = favoritos[animal];

      const p1 = satisfaz(brinquedosArray1, favs, animal);
      const p2 = satisfaz(brinquedosArray2, favs, animal);

      let destino = `${animal} - abrigo`;

      if (p1 && !p2 && adotadosPessoa1 < 3) {
        destino = `${animal} - pessoa 1`;
        adotadosPessoa1++;
      } else if (p2 && !p1 && adotadosPessoa2 < 3) {
        destino = `${animal} - pessoa 2`;
        adotadosPessoa2++;
      } else if (p1 && p2) {
        destino = `${animal} - abrigo`;
      }

      lista.push(destino);
    }
    return { lista: lista.sort(), erro: null };
  }
}

export { AbrigoAnimais as AbrigoAnimais };
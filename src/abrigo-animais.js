class AbrigoAnimais {

  animais = {
    'Rex': { tipo: 'cão', brinquedos: ['RATO', 'BOLA'] },
    'Mimi': { tipo: 'gato', brinquedos: ['BOLA', 'LASER'] },
    'Fofo': { tipo: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER'] },
    'Zero': { tipo: 'gato', brinquedos: ['RATO', 'BOLA'] },
    'Bola': { tipo: 'cão', brinquedos: ['CAIXA', 'NOVELO'] },
    'Bebe': { tipo: 'cão', brinquedos: ['LASER', 'RATO', 'BOLA'] },
    'Loco': { tipo: 'jabuti', brinquedos: ['SKATE', 'RATO'] }
  };

  verificaOrdemBrinquedos(brinquedosPessoa, brinquedosAnimal) {
    let indiceBrinquedoAnimal = 0;
    for (let i = 0; i < brinquedosPessoa.length; i++) {
      const brinquedoAtualPessoa = brinquedosPessoa[i];
      
      if (brinquedoAtualPessoa === brinquedosAnimal[indiceBrinquedoAnimal]) {
        indiceBrinquedoAnimal++;
      }
      if (indiceBrinquedoAnimal === brinquedosAnimal.length) {
        return true;
      }
    }
    return false;
  }

  verificaBrinquedosLoco(brinquedosPessoa, brinquedosLoco) {
    for (let i = 0; i < brinquedosLoco.length; i++) {
      const brinquedoDoLoco = brinquedosLoco[i];
      if (!brinquedosPessoa.includes(brinquedoDoLoco)) {
        return false;
      }
    }
    return true;
  }
  
  temDuplicados(lista) {
      const itensVistos = {};
      for (let i = 0; i < lista.length; i++) {
          const item = lista[i];
          if (itensVistos[item]) {
              return true;
          }
          itensVistos[item] = true;
      }
      return false;
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    let p1Brinquedos;
    if (brinquedosPessoa1) { p1Brinquedos = brinquedosPessoa1.split(','); } else { p1Brinquedos = []; }
    let p2Brinquedos;
    if (brinquedosPessoa2) { p2Brinquedos = brinquedosPessoa2.split(','); } else { p2Brinquedos = []; }
    let animaisParaAdocao;
    if (ordemAnimais) { animaisParaAdocao = ordemAnimais.split(','); } else { animaisParaAdocao = []; }
    if (this.temDuplicados(p1Brinquedos) || this.temDuplicados(p2Brinquedos)) { return { erro: 'Brinquedo inválido' }; }
    if (this.temDuplicados(animaisParaAdocao)) { return { erro: 'Animal inválido' }; }
    for (let i = 0; i < animaisParaAdocao.length; i++) {
        const nomeAnimal = animaisParaAdocao[i];
        if (!this.animais[nomeAnimal]) { return { erro: 'Animal inválido' }; }
    }

    let adocoesPessoa1 = 0;
    let adocoesPessoa2 = 0;
    const resultados = {};

    let p1BrinquedosDeGatoUsados = [];
    let p2BrinquedosDeGatoUsados = [];

    for (let i = 0; i < animaisParaAdocao.length; i++) {
        const nomeAnimal = animaisParaAdocao[i];
        const animal = this.animais[nomeAnimal];
        let p1PodeAdotar = false;
        let p2PodeAdotar = false;

        if (adocoesPessoa1 < 3) {

            let p1BrinquedosDisponiveis = [];

            for (let j = 0; j < p1Brinquedos.length; j++) {
                if (!p1BrinquedosDeGatoUsados.includes(p1Brinquedos[j])) {
                    p1BrinquedosDisponiveis.push(p1Brinquedos[j]);
                }
            }
            
            if (nomeAnimal === 'Loco') {
                if (adocoesPessoa1 > 0 && this.verificaBrinquedosLoco(p1BrinquedosDisponiveis, animal.brinquedos)) {
                    p1PodeAdotar = true;
                }
            } else {
                if (this.verificaOrdemBrinquedos(p1BrinquedosDisponiveis, animal.brinquedos)) {
                    p1PodeAdotar = true;
                }
            }
        }

        if (adocoesPessoa2 < 3) {

            let p2BrinquedosDisponiveis = [];

            for (let j = 0; j < p2Brinquedos.length; j++) {
                if (!p2BrinquedosDeGatoUsados.includes(p2Brinquedos[j])) {
                    p2BrinquedosDisponiveis.push(p2Brinquedos[j]);
                }
            }

            if (nomeAnimal === 'Loco') {
                if (adocoesPessoa2 > 0 && this.verificaBrinquedosLoco(p2BrinquedosDisponiveis, animal.brinquedos)) {
                    p2PodeAdotar = true;
                }
            } else {
                if (this.verificaOrdemBrinquedos(p2BrinquedosDisponiveis, animal.brinquedos)) {
                    p2PodeAdotar = true;
                }
            }
        }
        
        let vencedor = null;

        if (p1PodeAdotar && p2PodeAdotar) {
            resultados[nomeAnimal] = 'abrigo';
        } else if (p1PodeAdotar) {
            resultados[nomeAnimal] = 'pessoa 1';
            adocoesPessoa1++;
            vencedor = 'pessoa 1';
        } else if (p2PodeAdotar) {
            resultados[nomeAnimal] = 'pessoa 2';
            adocoesPessoa2++;
            vencedor = 'pessoa 2';
        } else {
            resultados[nomeAnimal] = 'abrigo';
        }

        if (vencedor === 'pessoa 1' && animal.tipo === 'gato') {
            for (let j = 0; j < animal.brinquedos.length; j++) {
                p1BrinquedosDeGatoUsados.push(animal.brinquedos[j]);
            }
        } else if (vencedor === 'pessoa 2' && animal.tipo === 'gato') {
             for (let j = 0; j < animal.brinquedos.length; j++) {
                p2BrinquedosDeGatoUsados.push(animal.brinquedos[j]);
            }
        }
    }

    const nomesAnimais = Object.keys(resultados);

    for (let i = 0; i < nomesAnimais.length; i++) {
        for (let j = 0; j < (nomesAnimais.length - i - 1); j++) {
            if (nomesAnimais[j] > nomesAnimais[j + 1]) {
                const temp = nomesAnimais[j];
                nomesAnimais[j] = nomesAnimais[j + 1];
                nomesAnimais[j + 1] = temp;
            }
        }
    }
    const listaFinal = [];

    for (let i = 0; i < nomesAnimais.length; i++) {
        const nome = nomesAnimais[i];
        const destino = resultados[nome];
        listaFinal.push(`${nome} - ${destino}`);
    }
    return { lista: listaFinal };
  }
  
}

export { AbrigoAnimais as AbrigoAnimais };
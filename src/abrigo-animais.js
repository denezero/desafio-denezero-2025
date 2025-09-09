class AbrigoAnimais {
  constructor(){
    this.ANIMAIS = {
      Rex: { tipo: 'cao', favoritos: ['RATO', 'BOLA']},
      Mimi: { tipo: 'gato', favoritos: ['BOLA', 'LASER']},
      Fofo: { tipo: 'gato', favoritos: ['BOLA', 'RATO', 'LASER']},
      Zero: { tipo: 'gato', favoritos: ['RATO', 'BOLA']},
      Bola: { tipo: 'cao', favoritos: ['CAIXA', 'NOVELO']},
      Bebe: { tipo: 'cao', favoritos: ['LASER', 'RATO', 'BOLA']},
      Loco: { tipo: 'jabuti', favoritos: ['SKATE', 'RATO'], ignoraOrdemComCompanhia: true}
    };
    this.TODOS_BRINQUEDOS = new Set(
      Object.values(this.ANIMAIS).flatMap(a => a.favoritos)
    );
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const p1List = this._parseLista(brinquedosPessoa1);
    const p2List = this._parseLista(brinquedosPessoa2);
    const ordem = this._parseAnimais(ordemAnimais);


    if(!this._validaAnimais(ordem)) return { erro: 'Animal inválido'};
    if(!this._validaBrinquedos(p1List) || !this._validaBrinquedos(p2List)) {
      return { erro: 'Brinquedo inválido'};
    }

    const p1 = { brinquedos: p1List, adotados: 0, temGato: false, nomes: [] };
    const p2 = { brinquedos: p2List, adotados: 0, temGato: false, nomes: [] };

    const resultado = [];

    for (const nome of ordem){
      const animal = this.ANIMAIS[nome];
      const pode1 = this._podeAdotar(p1, animal, nome);
      const pode2 = this._podeAdotar(p2, animal, nome);

      let destino = 'abrigo';
      if(pode1 && !pode2) destino = 'pessoa 1';
      else if(!pode1 && pode2) destino = 'pessoa 2';

      if(destino === 'pessoa 1'){
        p1.adotados++;
        if(animal.tipo === 'gato') p1.temGato = true;
        p1.nomes.push(nome);
      } else if(destino === 'pessoa 2') {
        p2.adotados++;
        if(animal.tipo === 'gato') p2.temGato = true;
        p2.nomes.push(nome);
      }

      resultado.push({ nome, destino});
    }

    resultado.sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));

    return { lista: resultado.map(r => `${r.nome} - ${r.destino}`) };
  }

  _parseLista(txt) {

    if(typeof txt !== 'string') return [];
    return txt
    .split(',')
    .map(s => s.trim())
    .filter(s => s.length)
    .map(s => s.toUpperCase());
  }

  _parseAnimais(txt){
    if(typeof txt !== 'string') return [];
    return txt
    .split(',')
    .map(s => s.trim())
    .filter(s => s.length);
  }

  _validaAnimais(animais) {
    const conhecidos = new Set(Object.keys(this.ANIMAIS));
    const vistos = new Set();
    for(const a of animais) {
      if (!conhecidos.has(a) || vistos.has(a)) return false;
      vistos.add(a);
    }
    return true;
  }

  _validaBrinquedos(lista){
    const vistos = new Set();
    for(const b of lista) {
      if(!this.TODOS_BRINQUEDOS.has(b) || vistos.has(b)) return false;
      vistos.add(b);
    }
    return true;
  }

  _podeAdotar(pessoa, animal){
    if(pessoa.adotados >= 3) return false;

    if(animal.tipo === 'gato' && pessoa.temGato) return false;

    const fav = animal.favoritos;

    if(animal.ignoraOrdemComCompanhia && pessoa.adotados > 0){
      return this._contemTodos(pessoa.brinquedos, fav);
    }

    return this._eSubsequencia(pessoa.brinquedos, fav);
  }

  _eSubsequencia(lista, alvo){
    let i = 0;
    for (const item of lista){
      if(item === alvo[i]) i++;
      if(i === alvo.length) return true;
    }
    return alvo.length === 0;
  }

  _contemTodos(lista, items){
    const set = new Set(lista);
    return items.every(x => set.has(x));
  }
}

export { AbrigoAnimais as AbrigoAnimais };


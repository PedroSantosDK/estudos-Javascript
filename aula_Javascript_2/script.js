var words = [
  'amor', 'fato', 'viés', 'você', 'mito', 'como', 'caos', 'esmo', 'brio', 'ação',
  'vide', 'sede', 'pois', 'após', 'vida', 'casa', 'medo', 'saga', 'auge', 'ônus',
  'sina', 'vovó', 'ermo', 'mais', 'além', 'pela', 'suma', 'mote', 'tolo', 'urge',
  'idem', 'zelo', 'crer', 'tudo', 'veio', 'apto', 'amar', 'pude', 'ruim', 'área',
  'para', 'rude', 'será', 'doce', 'coxo', 'ater', 'soar', 'cota', 'trás', 'fase',
  'logo', 'ente', 'alma', 'auto', 'deus', 'voga', 'arte', 'onde', 'jugo',
  'pelo', 'sido', 'ante', 'cedo', 'isso', 'rima', 'meio', 'traz', 'numa', 'meta',
  'sela', 'cujo', 'sair', 'noia', 'cela', 'teor', 'asco', 'foco', 'ódio', 'alvo',
  'face', 'nojo', 'alto', 'agir', 'base', 'pose', 'vale', 'ócio', 'todo', 'teve',
  'eita', 'rito', 'irão', 'novo', 'bojo', 'ágil', 'tese', 'nada', 'quer', 'alva',
  'água', 'alta', 'bola', 'nexo', 'hoje', 'orla', 'útil', 'frio', 'peço',
  'mero', 'caso', 'este', 'rege', 'fora', 'joia', 'seio', 'pode', 'azul', 'lume',
  'gama', 'pena', 'algo', 'haja', 'belo', 'tema', 'quão', 'fiel', 'fito', 'nome',
  'nude', 'hera', 'país', 'vibe', 'tipo', 'guia', 'luta', 'evoé', 'virá', 'coça',
  'esse', 'buço', 'dote', 'prol', 'suar', 'poxa', 'qual', 'alfa', 'siso', 'seja',
  'dolo', 'opor', 'tino', 'povo', 'dico', 'real', 'afim', 'nato', 'item',
  'anti', 'tais', 'mera', 'essa', 'leal', 'usar', 'erro', 'post', 'ópio', 'café',
  'lide', 'fuga', 'chão', 'puro', 'rola', 'grau', 'rara', 'raca', 'tabu', 'dois',
  'orar', 'taxa', 'fogo', 'modo', 'lida', 'selo', 'cair', 'bolo', 'hein', 'dado',
  'trem', 'ledo', 'seus', 'sito', 'aval', 'obra', 'sexy', 'gato', 'cume', 'bobo',
  'peão', 'aqui', 'raro', 'quis', 'cena', 'pião', 'gana', 'asno', 'quem',
  'P.S.', 'está', 'fome', 'rogo', 'apor', 'raiz', 'cada', 'leve', 'cara', 'show',
  'juiz', 'flor', 'indo', 'pneu', 'caro', 'apta', 'irmã', 'aula', 'hora', 'rumo',
  'bens', 'fera', 'meça', 'rico', 'deve', 'nego', 'joio', 'raso', 'seco', 'sobe',
  'mora', 'fado', 'moço', 'lema', 'sebe', 'puto', 'Davi', 'rijo', 'feio', 'três',
  'lixo', 'fofo', 'topo', 'coro', 'peça', 'peso', 'falo', 'sapé', 'eixo',
  'rede', 'reto', 'vixe', 'dano', 'pejo', 'tomo', 'ramo', 'ária', 'anel', 'maçã',
  'poli', 'paço', 'rixa', 'bela', 'laço', 'odor', 'halo', 'tido', 'foro', 'ismo',
  'esta', 'liso', 'mole', 'cimo', 'rosa', 'voto', 'mesa', 'xale', 'aura', 'dela',
  'pipa', 'doar', 'fiar', 'sapo', 'xará', 'fixo', 'baia', 'limo', 'boca', 'cais',
  'vovô', 'rato', 'dica', 'sumo', 'xodó', 'bebê', 'vela', 'olho', 'mimo', 'bora',
  'ateu', 'éter', 'fama', 'duro', 'coco', 'leão', 'gado', 'ogro', 'voar', 'hexa',
  'vaga', 'saia', 'semi', 'vara', 'nota', 'look', 'tupi', 'meia', 'acha', 'tato',
  'gafe', 'sofá', 'dose', 'duma', 'ralé', 'dito', 'pesa', 'reza', 'amém', 'cear',
  'foto', 'toda', 'pólo', 'moça', 'agem', 'cepa', 'luxo', 'saiu', 'cego', 'teso',
  'dele', 'grei', 'rota', 'fins', 'fuso', 'bofe', 'cabo', 'pura', 'jiló', 'cito',
  'ceta', 'ilha', 'leia', 'breu', 'cuja', 'foge', 'élan', 'mono', 'ouro', 'luto',
  'muro', 'óleo', 'arar', 'jaez', 'laia', 'cama', 'seta', 'anil', 'sono', 'hino',
  'dona', 'polo', 'nora', 'mané', 'quiz', 'jogo', 'solo', 'vero', 'bocó', 'maço',
  'fala', 'nata', 'leme', 'anca', 'laje', 'ogra', 'Éden', 'fixa', 'sigo', 'cima',
  'time', 'nova', 'unir', 'guri', 'ceia', 'sopé', 'azar', 'orbe', 'cura', 'dali',
  'faço', 'anjo', 'poça', 'raça', 'site', 'idos', 'copa', 'viço', 'jaja', 'rasa',
  'cocô', 'acre', 'roca', 'vêem', 'mana', 'asso', 'digo', 'sujo', 'isto', 'osso',
  'proa', 'taba', 'rack', 'atém', 'raio', 'bago', 'ruço', 'poço', 'vago', 'mapa',
  'mago', 'edil', 'nenê', 'lado', 'sala', 'sabe', 'seca', 'pomo', 'moco', 'boia',
  'leva', 'xepa', 'diva', 'luso', 'pior', 'urbe', 'momo', 'vivo', 'roto', 'rolê',
  'caju', 'coxa', 'peia', 'nela', 'mega', 'veto', 'lira', 'riso', 'cipó', 'dama',
  'domo', 'vaso', 'luna', 'mudo', 'data', 'pede', 'José', 'roça', 'tona', 'pedi',
  'viva', 'gula', 'zoar', 'jabá', 'faia', 'divã', 'oral', 'pera', 'ecrã', 'nerd',
  'cadê', 'boné', 'cola', 'luar', 'onda', 'cina', 'cabe', 'teia', 'colo', 'seda',
  'buxo', 'cite', 'vaca', 'içar', 'azia', 'sopa', 'moda', 'celo', 'cruz', 'hall',
  'musa', 'pane', 'nulo', 'bula', 'pele', 'angu', 'atar', 'adro', 'agro', 'lady',
  'sega', 'iaiá', 'caça', 'toga', 'assa', 'cova', 'maré', 'sois', 'doze', 'beco',
  'sebo', 'hipo', 'dedo', 'açaí', 'gaze', 'mãos', 'ruir', 'papo', 'gera', 'táxi',
  'mano', 'xixi', 'leso', 'pais', 'tatu', 'roxo', 'tara', 'pagã', 'lato', 'baby',
  'frei', 'cria', 'sete', 'ágio', 'maná', 'tapa', 'bala', 'teto', 'pajé', 'ocre',
  'dono', 'naco', 'céus', 'fulo', 'robô', 'link', 'dias', 'veda', 'alho', 'zona',
  'grão', 'veia', 'baço', 'dita', 'pelé', 'mato', 'gene', 'jipe', 'pala', 'lago',
  'rebu', 'mina', 'urso', 'tufo', 'faca', 'miss', 'suja', 'gelo', 'vivi', 'ioiô',
  'arco', 'oito', 'boxe', 'deem', 'baio', 'beta', 'rama', 'cera', 'neve', 'mala',
  'eles', 'órfã', 'bons', 'galã', 'pôde', 'onça', 'tina', 'erva', 'arma', 'duas',
  'lama', 'ator', 'feto', 'homo', 'inda', 'humo', 'inté', 'dada', 'nume', 'safo',
  'babá', 'zero', 'fada', 'czar', 'seis', 'pino', 'eira', 'muda', 'copo', 'galo',
  'silo', 'olmo', 'coar', 'fino', 'tour', 'gaja', 'baía', 'bisa', 'pato', 'eito',
  'cepo', 'suco', 'fria', 'titã', 'gume', 'gajo', 'cuia', 'etc.', 'dons', 'lobo',
  'fole', 'suso', 'loja', 'bote', 'pivô', 'mini', 'deva', 'anão', 'urze', 'jeca',
  'saná', 'boom', 'raia', 'mofo', 'coió', 'duto', 'poro', 'bixa', 'pito', 'bode',
  'gris', 'ajam', 'moto', 'tela', 'égua', 'noro', 'toca', 'juro', 'popa', 'neno',
  'lote', 'fedo', 'liça', 'veem', 'peru', 'cita', 'sege', 'islã', 'leda', 'goto',
  'soma', 'nagô', 'acto', 'filo', 'vate', 'robe', 'doer', 'paul', 'álea', 'suor',
  'orto', 'cone', 'vila', 'bidu', 'feno', 'Att.', 'nega', 'pras', 'coma', 'amem',
  'mata', 'vala', 'play', 'pata', 'leoa', 'veja', 'meme', 'olha', 'cega', 'saci',
  'poda', 'ísis', 'liga', 'velo', 'mico', 'soer', 'lata', 'olor', 'anta', 'fumê',
  'irar', 'muco', 'doxa', 'pico', 'book', 'blog', 'pote', 'saco', 'tear', 'psiu',
  'endo', 'peta', 'lava', 'roda', 'luva', 'foca', 'capô', 'ergo', 'rego', 'ônix',
  'rapé', 'fumo', 'tira', 'tevê', 'gala', 'vezo', 'pego', 'sino', 'menu', 'bizu',
  'baga', 'tava', 'bati', 'chat', 'fuça', 'javé', 'guru', 'B.O.', 'mira', 'mona',
  'fiat', 'gibi', 'boga', 'dura', 'cedê', 'valo', 'isca', 'capa', 'fita', 'tejo',
  'sova', 'fina', 'júri', 'furo', 'tutu', 'vime', 'tupã', 'íris', 'biza', 'caia',
  'demo', 'mofa', 'vice', 'bule', 'ralo', 'odre', 'caco', 'trio', 'sena', 'pisa',
  'nero', 'ruga', 'moca', 'migo', 'lido', 'doca', 'fila', 'alça', 'gral', 'fava',
  'joça', 'pago', 'gole', 'gare', 'bota', 'jato', 'peba', 'muar', 'etos', 'relê',
  'rolo', 'pupa', 'zoom', 'reta', 'vera', 'favo', 'sóis', 'cava', 'poti', 'mola',
  'soja', 'dual', 'Zeus', 'divo', 'poia', 'meus', 'saio', 'moer', 'soez', 'rabi',
  'seto', 'arca', 'funk', 'soro', 'kiwi', 'toma', 'gema', 'self', 'nele', 'unha',
  'noda', 'rodo', 'nave', 'maça', 'puxo', 'fula', 'viga', 'João', 'tiro', 'malê',
  'cebo', 'atro', 'maio', 'deck', 'ansa', 'riba', 'elmo', 'paga', 'aedo', 'melô',
  'bate', 'bege', 'nove', 'duna', 'gira', 'sima', 'gari', 'cana', 'deão', 'rudo',
  'lima', 'piso', 'boas', 'fofa', 'diet', 'zica', 'baal', 'grua', 'soco', 'roer',
  'urna', 'pano', 'nuns', 'abra', 'nano', 'viso', 'juba', 'paca', 'roxa', 'pega',
  'miga', 'bico', 'ável', 'rosé', 'rega', 'fico', 'tico', 'poer', 'maga', 'gota',
  'xote', 'puxa', 'jaça', 'adão', 'faro', 'cora', 'taça', 'levo', 'bufê', 'asar',
  'mula', 'maiô', 'lero', 'luau', 'piti', 'fake', 'doma', 'pira', 'cotó', 'alar',
  'sola', 'roco', 'maís', 'sita', 'néon', 'obus', 'apar', 'réis', 'nona', 'gata',
  'anto', 'lula', 'abre', 'bica', 'gogo', 'dial', 'bobó', 'sabá', 'chef', 'lêem',
  'preá', 'gomo', 'etno', 'napa', 'avós', 'palo', 'rela', 'bole', 'ursa', 'taxo',
  'ruge', 'cubo', 'kilo', 'oiro', 'papa', 'ache', 'loca', 'tamo', 'triz', 'rapa',
  'jacu', 'cash', 'siga', 'romã', 'pila', 'galé', 'urro', 'mate', 'gude', 'cuca',
  'jacá', 'eixe', 'adir', 'fero', 'mica', 'ruar', 'cast', 'siri', 'fubá', 'baba',
  'live', 'godo', 'folk', 'spot', 'toco', 'puma', 'miau', 'neto', 'rubi', 'lais',
  'bato', 'anis', 'fela', 'cocó', 'cães'
];

const dailyWord = words[0];

document.getElementById("resp").innerHTML = dailyWord.toUpperCase();

function slaoq(){
  let ltt0 = document.getElementById("ent0ID").value;
  let ltt1 = document.getElementById("ent1ID").value;
  let ltt2 = document.getElementById("ent2ID").value;
  let ltt3 = document.getElementById("ent3ID").value;

  letter = ltt0 + ltt1 + ltt2 + ltt3;
  
  let letter0 = dailyWord[0];
  let letter1 = dailyWord[1];
  let letter2 = dailyWord[2];
  let letter3 = dailyWord[3];

  if (ltt0 === "" || ltt1 === "" || ltt2 === "" || ltt3 === "")
    {Swal.fire({
      title: "Calma apressadinho(a)",
      icon: "error",
      text: "Preencha todos os campos acima! 😉",
    });
    event.preventDefault();

  } else if (letter == dailyWord){
    document.getElementById("ent0ID").style.backgroundColor = "green";
    document.getElementById("ent1ID").style.backgroundColor = "green";
    document.getElementById("ent2ID").style.backgroundColor = "green";
    document.getElementById("ent3ID").style.backgroundColor = "green";
    Swal.fire({
      title: "Parabéns",
      icon: "success",
      text: "Você venceu 🥳✨!!!",
    });
  } else {
  if (ltt0 === letter0){
    document.getElementById("ent0ID").style.backgroundColor = "green";
  } else if (dailyWord.includes(ltt0)){
    document.getElementById("ent0ID").style.backgroundColor = "orange";
  } else {
    document.getElementById("ent0ID").style.backgroundColor = "gray";
  }

  if (ltt1 === letter1){
    document.getElementById("ent1ID").style.backgroundColor = "green";
  } else if (dailyWord.includes(ltt1)){
    document.getElementById("ent1ID").style.backgroundColor = "orange";
  } else {
    document.getElementById("ent1ID").style.backgroundColor = "gray";
  }

  if (ltt2 === letter2){
    document.getElementById("ent2ID").style.backgroundColor = "green";
  } else if (dailyWord.includes(ltt2)){
    document.getElementById("ent2ID").style.backgroundColor = "orange";
  } else {
    document.getElementById("ent2ID").style.backgroundColor = "gray";
  }

  if (ltt3 === letter3){
    document.getElementById("ent3ID").style.backgroundColor = "green";
  } else if (dailyWord.includes(ltt3)){
    document.getElementById("ent3ID").style.backgroundColor = "orange";
  } else {
    document.getElementById("ent3ID").style.backgroundColor = "gray";
  }
  }

}
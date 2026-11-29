
const fonteTSE =
  "https://divulgacandcontas.tse.jus.br/divulga/#/";

const paginaPlanos =
  "https://mirandarodrigo.com.br/clarificando/planos-candidatos.php?uf=MA";

const fotoPadrao =
  "https://placehold.co/150x190?text=Sem+foto";

const github =
  "https://raw.githubusercontent.com/isoca-hub/voto-consciente/main/";

const arquivoDeputados =
  github + "deputados_federais_MA_2026.json";

const pastaFotosDeputados =
  github + "fotos-deputados/";


const candidatos = [
  {
    nome: "Eduardo Braide",
    numero: "55",
    partido: "PSD",
    cargo: "governador",
    estado: "MA",
    vice: "Elaine Carneiro",
    documento: "proposta-governo-100002545679.pdf",
    tipoDocumento: "Plano de governo estadual",
    propostas: [
      "Assistência social: criar uma Força Estadual de Combate à Pobreza e instituir o 13º pagamento do Maranhão Livre da Fome.",
      "Saúde: implantar o Programa Hospital Novo para construir hospitais regionais e macrorregionais.",
      "Saúde: implantar Espaços TEA regionais para atendimento especializado e apoio às famílias.",
      "Educação: ampliar escolas de tempo integral e a rede IEMA de educação profissional.",
      "Infraestrutura: ampliar serviços de saneamento e ações de melhoria da mobilidade.",
      "Segurança: ampliar o efetivo e modernizar as forças estaduais de segurança."
    ]
  },
  {
    nome: "Felipe Camarão",
    numero: "13",
    partido: "PT",
    cargo: "governador",
    estado: "MA",
    vice: "Ricardo Rodrigues",
    documento: "proposta-governo-100002542556.pdf",
    tipoDocumento: "Plano participativo com 65 compromissos",
    propostas: [
      "Educação: retomar e aprofundar o Escola Digna e ampliar oportunidades de ensino médio e profissional.",
      "Educação profissional: fortalecer a rede IEMA e a relação entre formação e trabalho juvenil.",
      "Segurança: estruturar o programa Mais Segurança com apoio estadual aos municípios.",
      "Alimentação: fortalecer restaurantes populares, cozinhas comunitárias e segurança alimentar.",
      "Desenvolvimento: apoiar pequenos negócios e a economia dos territórios.",
      "Meio ambiente: integrar conservação ambiental, recursos hídricos e produção de alimentos saudáveis.",
      "Gestão: promover participação popular, transparência ativa e acompanhamento público de compromissos."
    ]
  },
  {
    nome: "Orleans Brandão",
    numero: "15",
    partido: "MDB",
    cargo: "governador",
    estado: "MA",
    vice: "Edivaldo Holanda Júnior",
    documento: "proposta-governo-100002543869.pdf",
    tipoDocumento: "Diretrizes para plano de governo 2027–2030",
    propostas: [
      "Segurança: ampliar o efetivo das forças estaduais e integrar órgãos no programa Cinturão da Paz.",
      "Segurança: investir na conectividade das delegacias e na integração de dados.",
      "Saúde: ampliar a oferta regional de serviços e o atendimento especializado.",
      "Educação: ampliar oportunidades de ensino e formação profissional.",
      "Infraestrutura: requalificar rodovias, portos e estruturas de transporte e logística.",
      "Economia: desenvolver políticas de atração de investimentos, inovação e geração de empregos.",
      "Meio ambiente: adotar medidas de sustentabilidade e proteção ambiental."
    ]
  },
  {
    nome: "André Luis",
    numero: "14",
    partido: "MISSÃO",
    cargo: "governador",
    estado: "MA",
    vice: "Prof. Cadu Aguiar",
    documento: "proposta-governo-100002544076.pdf",
    tipoDocumento: "Plano de governo estadual",
    propostas: [
      "Infraestrutura: propor intervenções em logística, mobilidade e conservação de rodovias e estradas vicinais.",
      "Saneamento: ampliar o acesso à água e aos serviços de saneamento.",
      "Meio ambiente: desenvolver ações de proteção ambiental e bem-estar animal.",
      "Economia: estimular industrialização, emprego e renda no Maranhão.",
      "Agricultura: fortalecer agricultura e agroindústria, com apoio técnico e acesso a mercados.",
      "Ciência e tecnologia: apoiar pesquisa, inovação e soluções tecnológicas.",
      "Serviços públicos: estabelecer ações em saúde, segurança pública e educação com indicadores de acompanhamento."
    ]
  },
  {
    nome: "Dimas Cassimiro",
    numero: "29",
    partido: "PCO",
    cargo: "governador",
    estado: "MA",
    vice: "Charlieth Viana",
    documento: "proposta-governo-100002552700.pdf",
    tipoDocumento: "Programa nacional de luta do PCO apresentado na eleição",
    propostas: [
      "Trabalho: defender reposição das perdas salariais e aumento emergencial dos salários.",
      "Jornada: defender redução para 35 horas semanais, sem redução salarial.",
      "Emprego: propor medidas de proteção a trabalhadores demitidos e passe livre para desempregados.",
      "Previdência e direitos: defender revogação de reformas trabalhistas e previdenciárias.",
      "Economia: defender reversão de privatizações e estatização de setores estratégicos.",
      "Educação e saúde: defender ampliação do financiamento público e serviços gratuitos.",
      "Habitação: defender programa de construção de moradias populares."
    ]
  },
  {
    nome: "Reginaldo Lima",
    numero: "21",
    partido: "PCB",
    cargo: "governador",
    estado: "MA",
    vice: "Gato Felix",
    documento: "proposta-governo-100002544073.pdf",
    tipoDocumento: "Programa de governo do PCB para o Maranhão",
    propostas: [
      "Terra: defender reforma agrária e políticas de apoio a trabalhadores rurais.",
      "Economia: reorganizar a produção estadual com maior agregação de valor e desenvolvimento voltado às necessidades sociais.",
      "Trabalho: ampliar direitos e ações voltadas à geração de emprego e renda.",
      "Saúde e educação: ampliar investimentos e acesso a serviços públicos.",
      "Moradia e transporte: defender políticas de habitação digna e transporte público.",
      "Povos tradicionais: defender direitos territoriais de comunidades quilombolas, inclusive em Alcântara.",
      "Gestão: ampliar participação e controle popular sobre políticas públicas."
    ]
  },
  {
    nome: "Saulo Arcangeli",
    numero: "16",
    partido: "PSTU",
    cargo: "governador",
    estado: "MA",
    vice: "Preta Lu",
    documento: "proposta-governo-100002534190.pdf",
    tipoDocumento: "Programa de governo PSTU-MA",
    propostas: [
      "Trabalho e renda: defender ações de combate à pobreza, à fome e à precarização do trabalho.",
      "Meio ambiente: enfrentar a emergência climática e proteger territórios e recursos naturais.",
      "Saneamento: defender universalização do acesso à água, esgoto e manejo de resíduos sólidos.",
      "Saúde: fortalecer o SUS e o atendimento público em todo o Maranhão.",
      "Educação: valorizar profissionais da educação e fortalecer a escola pública.",
      "Habitação e mobilidade: defender moradia digna e transporte público como direito social.",
      "Campo: defender reforma agrária e proteção dos territórios de comunidades tradicionais.",
      "Direitos: propor ações de enfrentamento ao racismo, machismo, LGBTfobia e outras discriminações."
    ]
  },
  {
    nome: "Roberto Rocha",
    numero: "28",
    partido: "PRTB",
    cargo: "governador",
    estado: "MA",
    vice: "Pastor Josias",
    documento: "proposta-governo-100002551399.pdf",
    tipoDocumento: "Plano de governo estadual",
    propostas: [
      "Economia: estruturar uma rede maranhense de Zonas de Processamento de Exportação (ZPEs) e incentivar agregação local de valor.",
      "Infraestrutura: melhorar rodovias, pontes, estradas vicinais e corredores logísticos.",
      "Saneamento: criar programas estaduais de universalização da água e do esgotamento sanitário.",
      "Resíduos: desenvolver políticas de gestão de resíduos sólidos e encerramento de lixões.",
      "Habitação: promover melhorias habitacionais, novas moradias e regularização fundiária.",
      "Saúde: fortalecer polos regionais e fixação de profissionais no interior.",
      "Meio ambiente: integrar proteção ambiental, gestão climática e desenvolvimento produtivo."
    ]
  }
];

const fotosGovernadores = {
  "13": "13-felipe-camarao.jpg",
  "14": "14-andre-luis.jpg",
  "15": "15-orleans-brandao.jpg",
  "16": "16-saulo-arcangeli.jpg",
  "21": "21-reginaldo-lima.jpg",
  "28": "28-roberto-rocha.jpg",
  "29": "29-dimas-cassimiro.jpg",
  "55": "55-eduardo-braide.jpg"
};

candidatos.forEach(candidato => {
  const arquivo = fotosGovernadores[candidato.numero];

  if (arquivo) {
    candidato.foto = github + arquivo;
  }
});

const senadores2026 = [
  {
    nome: "Fufuca",
    numero: "111",
    partido: "PP",
    suplente1: "Fernando Fialho",
    suplente2: "Sargento Barbosa"
  },
  {
    nome: "Weverton Rocha",
    numero: "123",
    partido: "PDT",
    suplente1: "Alderico Campos",
    suplente2: "Renan Waynne"
  },
  {
    nome: "Eliziane Gama",
    numero: "133",
    partido: "PT",
    suplente1: "Lene Rodrigues",
    suplente2: "Patrícia Carlos"
  },
  {
    nome: "Roseana Sarney",
    numero: "151",
    partido: "MDB",
    suplente1: "Valberlene Lopes",
    suplente2: "Carol Pereira"
  },
  {
    nome: "Wilson Leite",
    numero: "160",
    partido: "PSTU",
    suplente1: "Beto Belo",
    suplente2: "Osmar Filho"
  },
  {
    nome: "Raimundo Moreira",
    numero: "212",
    partido: "PCB",
    suplente1: "José JK",
    suplente2: "Hivina Brito"
  },
  {
    nome: "Cidônio Gonçalves",
    numero: "222",
    partido: "PL",
    suplente1: "Coronel Daladier",
    suplente2: "Zé Gabriel"
  },
  {
    nome: "Simplício Araújo",
    numero: "277",
    partido: "DC",
    suplente1: "Não confirmado nesta base",
    suplente2: "Não confirmado nesta base"
  },
  {
    nome: "Lahesio Bonfim",
    numero: "300",
    partido: "NOVO",
    suplente1: "Maurício Rizzi",
    suplente2: "Franciscano Soares"
  },
  {
    nome: "Dr. Hilton Gonçalo",
    numero: "333",
    partido: "MOBILIZA",
    suplente1: "Pastor Porto",
    suplente2: "Fernanda Gonçalo"
  },
  {
    nome: "Enilton Rodrigues",
    numero: "500",
    partido: "PSOL",
    suplente1: "Valdeny Barros",
    suplente2: "Elizabeth Sousa"
  }
];

const fotosSenadores = {
  "111": "111-fufuca.jpg",
  "123": "123-weverton-rocha.jpg",
  "133": "133-eliziane-gama.jpg",
  "151": "151-roseana-sarney.jpg",
  "160": "160-wilson-leite.jpg",
  "212": "212-raimundo-moreira.jpg",
  "222": "222-cidonio-goncalves.jpg",
  "277": "277-simplicio-araujo.jpg",
  "300": "300-lahesio-bonfim.jpg",
  "333": "333-hilton-goncalo.jpg",
  "500": "500-enilton-rodrigues.jpg"
};

senadores2026.forEach(senador => {
  senador.cargo = "senador";
  senador.estado = "MA";
  senador.propostas = [];

  const arquivo = fotosSenadores[senador.numero];

  senador.foto = arquivo
    ? github + arquivo
    : fotoPadrao;

  candidatos.push(senador);
});

const propostasSenadores = {
  "111": {
    propostas: [
      "Saúde pública: defender ações voltadas ao atendimento e às políticas de saúde.",
      "Municipalismo: defender pautas relacionadas às necessidades dos municípios.",
      "Educação: atuar em temas ligados à educação.",
      "Cidadania: defender iniciativas de cidadania e combate ao bullying."
    ],
    fonte: "Agência Senado",
    link: "https://www12.senado.leg.br/noticias/materias/2026/10/04/fufuca-e-lahesio-bonfim-sao-os-novos-senadores-pelo-maranhao"
  },
  "300": {
    propostas: [
      "Gestão pública: defender eficiência administrativa e responsabilidade fiscal.",
      "Administração: defender simplificação do Estado.",
      "Transparência: atuar em pautas de transparência e combate à corrupção.",
      "Serviços públicos: defender pautas de saúde, educação e infraestrutura.",
      "Economia: abordar turismo, agronegócio e agricultura familiar."
    ],
    fonte: "Agência Senado",
    link: "https://www12.senado.leg.br/noticias/materias/2026/10/04/fufuca-e-lahesio-bonfim-sao-os-novos-senadores-pelo-maranhao"
  },
  "333": {
    propostas: [
      "Saúde: articular recursos federais para hospitais regionais de urgência e emergência.",
      "Saneamento: apoiar a construção de banheiros para famílias de baixa renda.",
      "Abastecimento: buscar investimentos em poços e redes de distribuição de água.",
      "Habitação: apoiar iniciativas de moradia popular.",
      "Juventude: defender ações de inclusão produtiva e apoio aos jovens.",
      "Economia: defender iniciativas de geração de empregos e valorização da produção maranhense."
    ],
    fonte: "Site de campanha de Dr. Hilton Gonçalo",
    link: "https://hiltongoncalo333.com.br/"
  }
};

senadores2026.forEach(senador => {
  const dados = propostasSenadores[senador.numero];

  if (dados) {
    senador.propostas = dados.propostas;
    senador.fontePropostas = dados.fonte;
    senador.linkPropostas = dados.link;
  }
});

const lista = document.querySelector(
  ".lista-candidatos"
);

const busca = document.getElementById("buscar");

const botaoBusca = document.getElementById(
  "botao-buscar"
);

const filtroEstado = document.getElementById(
  "estado"
);

const filtroCidade = document.getElementById(
  "cidade"
);

const filtroCargo = document.getElementById(
  "cargo"
);

const mensagem = document.getElementById(
  "mensagem-busca"
);

const areaPropostas = document.getElementById(
  "conteudo-propostas"
);

const secaoPropostas = document.getElementById(
  "propostas"
);

function escapar(valor) {
  return String(valor ?? "").replace(
    /[&<>"']/g,
    caractere => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[caractere]
  );
}

function normalizar(valor) {
  return String(valor ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function nomeDoCargo(cargo) {
  const nomes = {
    governador: "Governador(a)",
    senador: "Senador(a)",
    "deputado-federal": "Deputado(a) federal",
    "deputado-estadual": "Deputado(a) estadual"
  };

  return nomes[cargo] || cargo;
}

function linkSeguro(endereco) {
  try {
    const url = new URL(endereco);

    if (
      url.protocol === "https:" ||
      url.protocol === "http:"
    ) {
      return url.href;
    }
  } catch (erro) {
    return "";
  }

  return "";
}

function mostrarCandidatos(resultados) {
  if (!lista) return;

  lista.innerHTML =
    "<h3>Candidatos disponíveis</h3>";

  if (mensagem) {
    mensagem.textContent = resultados.length
      ? resultados.length + " candidato(s) encontrado(s)."
      : "Nenhum candidato encontrado.";
  }

  resultados.forEach(candidato => {
    const cartao = document.createElement("article");

    cartao.className = "card-candidato";

    cartao.innerHTML = `
      <img
        src="${escapar(candidato.foto || fotoPadrao)}"
        alt="Foto de ${escapar(candidato.nome)}"
        loading="lazy"
      >

      <div class="informacoes">

        <h4>${escapar(candidato.nome)}</h4>

        <p>
          <strong>Número:</strong>
          ${escapar(candidato.numero)}
        </p>

        <p>
          <strong>Partido:</strong>
          ${escapar(candidato.partido)}
        </p>

        <p>
          <strong>Cargo:</strong>
          ${escapar(nomeDoCargo(candidato.cargo))}
        </p>

        <button type="button">
          Ver informações
        </button>

      </div>
    `;

    const imagem = cartao.querySelector("img");

    imagem.onerror = function() {
      this.onerror = null;
      this.src = fotoPadrao;
    };

    cartao.querySelector("button")
      .addEventListener("click", () => {
        mostrarPropostas(candidato);
      });

    lista.appendChild(cartao);
  });
}

function pesquisar() {
  const termo = normalizar(busca?.value);

  const cargo = filtroCargo?.value || "";

  const estado = filtroEstado?.value || "";

  const resultados = candidatos.filter(candidato => {
    const texto = normalizar(
      candidato.nome + " " +
      candidato.numero + " " +
      candidato.partido + " " +
      candidato.cargo + " " +
      nomeDoCargo(candidato.cargo)
    );

    const combinaBusca = texto.includes(termo);

    const combinaCargo =
      !cargo || cargo === candidato.cargo;

    const combinaEstado =
      !estado || estado === candidato.estado;

    return (
      combinaBusca &&
      combinaCargo &&
      combinaEstado
    );
  });

  mostrarCandidatos(resultados);
}

function mostrarPropostas(candidato) {
  if (!areaPropostas) return;

  const cargo = nomeDoCargo(candidato.cargo);

  const propostas = Array.isArray(candidato.propostas)
    ? candidato.propostas
    : [];

  const listaPropostas = propostas.length
    ? `
      <ul class="lista-propostas">
        ${propostas.map(proposta => `
          <li>${escapar(proposta)}</li>
        `).join("")}
      </ul>
    `
    : `
      <p>
        Não há propostas individuais verificadas
        cadastradas neste perfil.
      </p>
    `;

  let dadosExtras = "";

  let conteudo = "";

  // GOVERNADORES
  if (candidato.cargo === "governador") {
    dadosExtras = `
      <p>
        <strong>Vice:</strong>
        ${escapar(candidato.vice)}
      </p>

      <p>
        <strong>Documento:</strong>
        ${escapar(candidato.tipoDocumento)}
      </p>
    `;

    conteudo = `
      <h3>Propostas e diretrizes de campanha</h3>

      <p>
        Resumo informativo do documento apresentado
        para as eleições de 2026.
        As propostas não significam ações já executadas.
      </p>

      ${listaPropostas}

      <p>
        <strong>Documento de referência:</strong>
        ${escapar(candidato.documento)}
      </p>

      <p>
        O PDF correspondente foi fornecido para o
        projeto. Para publicar o documento diretamente,
        é necessário hospedá-lo.
      </p>

      <a
        href="${paginaPlanos}"
        target="_blank"
        rel="noopener noreferrer"
        class="botao"
      >
        Consultar planos de governo
      </a>
    `;
  }

  // SENADORES
  else if (candidato.cargo === "senador") {
    dadosExtras = `
      <p>
        <strong>1º suplente:</strong>
        ${escapar(candidato.suplente1)}
      </p>

      <p>
        <strong>2º suplente:</strong>
        ${escapar(candidato.suplente2)}
      </p>
    `;

    conteudo = `
      <h3>Propostas e informações</h3>

      ${listaPropostas}

      <p>
        Consulte os registros oficiais da candidatura
        para verificar informações atualizadas.
      </p>
    `;
  }

  // DEPUTADOS FEDERAIS
  else if (candidato.cargo === "deputado-federal") {
    conteudo = `
      <h3>Informações oficiais</h3>

      <p>
        Consulte o registro da candidatura,
        os dados declarados e os documentos
        disponíveis no Tribunal Superior Eleitoral.
      </p>

      <p>
        No portal do TSE, selecione Maranhão,
        Eleições 2026 e Deputado Federal.
        Pesquise pelo nome ou número do candidato.
      </p>

      <p>
        <strong>Identificador TSE:</strong>
        ${escapar(candidato.sqCandidato || "Não informado")}
      </p>
    `;
  }

  // OUTROS CARGOS
  else {
    conteudo = `
      <h3>Informações da candidatura</h3>
      ${listaPropostas}
    `;
  }

  areaPropostas.innerHTML = `
    <div class="perfil-completo">

      <div class="perfil-topo">

        <img
          class="foto-perfil"
          src="${escapar(candidato.foto || fotoPadrao)}"
          alt="Foto de ${escapar(candidato.nome)}"
        >

        <div>
          <span class="etiqueta">
            ELEIÇÕES 2026
          </span>

          <h2>${escapar(candidato.nome)}</h2>

          <h3 class="numero-candidato">
            ${escapar(candidato.numero)}
          </h3>

          <p>${escapar(candidato.partido)}</p>
        </div>

      </div>

      <div class="perfil-dados">

        <p>
          <strong>Cargo:</strong>
          ${escapar(cargo)}
        </p>

        <p>
          <strong>Estado:</strong>
          Maranhão
        </p>

        ${dadosExtras}

      </div>

      <div class="perfil-propostas">

        ${conteudo}

        <div class="area-fonte-oficial">

          <h3>Consulta oficial</h3>

          <p>
            Confira os dados da candidatura
            no portal do TSE.
          </p>

          <a
            href="${fonteTSE}"
            target="_blank"
            rel="noopener noreferrer"
            class="botao"
          >
            Consultar candidatura no TSE
          </a>

        </div>

        <div id="fonte-individual"></div>

      </div>

    </div>
  `;

  const imagemPerfil =
    areaPropostas.querySelector(".foto-perfil");

  if (imagemPerfil) {
    imagemPerfil.onerror = function() {
      this.onerror = null;
      this.src = fotoPadrao;
    };
  }

  const nomeFonte = candidato.fontePropostas;

  const enderecoFonte = linkSeguro(
    candidato.linkPropostas
  );

  if (nomeFonte && enderecoFonte) {
    const areaFonte = areaPropostas.querySelector(
      "#fonte-individual"
    );

    const blocoFonte = document.createElement("div");

    blocoFonte.className = "fonte-documentada";

    blocoFonte.style.marginTop = "25px";
    blocoFonte.style.padding = "18px";
    blocoFonte.style.borderRadius = "12px";
    blocoFonte.style.backgroundColor = "#fff4e8";
    blocoFonte.style.border = "1px solid #ffd4aa";

    const tituloFonte = document.createElement("h3");

    tituloFonte.textContent = "Fonte das informações";
    tituloFonte.style.color = "#a64b00";

    const descricaoFonte = document.createElement("p");

    descricaoFonte.textContent = "Fonte: " + nomeFonte;
    descricaoFonte.style.color = "#333";

    const botaoFonte = document.createElement("a");

    botaoFonte.href = enderecoFonte;
    botaoFonte.target = "_blank";
    botaoFonte.rel = "noopener noreferrer";
    botaoFonte.textContent = "Ver fonte das propostas";

    botaoFonte.style.display = "inline-block";
    botaoFonte.style.backgroundColor = "#f57c00";
    botaoFonte.style.color = "#fff";
    botaoFonte.style.padding = "12px 18px";
    botaoFonte.style.borderRadius = "8px";
    botaoFonte.style.textDecoration = "none";
    botaoFonte.style.fontWeight = "bold";
    botaoFonte.style.marginTop = "12px";

    blocoFonte.append(
      tituloFonte,
      descricaoFonte,
      botaoFonte
    );

    areaFonte.appendChild(blocoFonte);
  }

  if (secaoPropostas) {
    secaoPropostas.scrollIntoView({
      behavior: "smooth"
    });
  }
}

function configurarCargos() {
  if (!filtroCargo) return;

  const cargos = [
    {
      valor: "governador",
      nome: "Governador"
    },
    {
      valor: "senador",
      nome: "Senador"
    },
    {
      valor: "deputado-federal",
      nome: "Deputado Federal"
    }
  ];

  cargos.forEach(cargo => {
    const existe = Array.from(
      filtroCargo.options
    ).some(opcao => opcao.value === cargo.valor);

    if (!existe) {
      const opcao = document.createElement("option");

      opcao.value = cargo.valor;
      opcao.textContent = cargo.nome;

      filtroCargo.appendChild(opcao);
    }
  });
}

async function carregarDeputadosFederais() {
  try {
    console.log("Carregando deputados federais...");

    const resposta = await fetch(arquivoDeputados, {
      cache: "no-store"
    });

    if (!resposta.ok) {
      throw new Error(
        "Erro HTTP " + resposta.status
      );
    }

    const deputados = await resposta.json();

    if (!Array.isArray(deputados)) {
      throw new Error(
        "O arquivo JSON não contém uma lista."
      );
    }

    let adicionados = 0;

    deputados.forEach(deputado => {
      if (
        !deputado.nome ||
        !deputado.numero ||
        !deputado.partido ||
        !deputado.sqCandidato
      ) {
        return;
      }

      const identificador = String(
        deputado.sqCandidato
      );

      const jaExiste = candidatos.some(candidato =>
        candidato.cargo === "deputado-federal" &&
        String(candidato.sqCandidato) === identificador
      );

      if (jaExiste) return;

      // FOTO DA PASTA fotos-deputados
      const foto =
        pastaFotosDeputados +
        identificador +
        ".jpg";

      candidatos.push({
        nome: deputado.nome,
        numero: String(deputado.numero),
        partido: deputado.partido,
        cargo: "deputado-federal",
        estado: "MA",
        sqCandidato: identificador,
        foto: foto,
        propostas: [],
        linkOficial: fonteTSE
      });

      adicionados++;
    });

    pesquisar();

    console.log(
      adicionados +
      " deputados federais adicionados!"
    );

    console.log(
      "Total de candidatos: " +
      candidatos.length
    );

  } catch (erro) {
    console.error(
      "Erro ao carregar deputados:",
      erro
    );

    if (mensagem) {
      mensagem.textContent =
        "Não foi possível carregar os deputados. " +
        "Confira o JSON no GitHub.";
    }
  }
}

if (filtroEstado) {
  filtroEstado.value = "MA";
}

if (filtroCidade) {
  filtroCidade.value = "";
  filtroCidade.disabled = true;
}

if (botaoBusca) {
  botaoBusca.addEventListener(
    "click",
    pesquisar
  );
}

if (busca) {
  busca.addEventListener(
    "input",
    pesquisar
  );
}

if (filtroCargo) {
  filtroCargo.addEventListener(
    "change",
    pesquisar
  );
}

if (filtroEstado) {
  filtroEstado.addEventListener(
    "change",
    pesquisar
  );
}

const formulario = document.getElementById(
  "formulario-contato"
);

if (formulario) {
  formulario.addEventListener(
    "submit",
    evento => {
      evento.preventDefault();

      alert(
        "O formulário de contato ainda não está " +
        "conectado a um serviço de envio."
      );
    }
  );
}

configurarCargos();

pesquisar();

carregarDeputadosFederais();

console.log(
  "Voto Consciente 6.3 iniciado com sucesso!"
);

const cabecalho = document.querySelector("header");

let ultimaPosicaoScroll = window.scrollY;

window.addEventListener("scroll", () => {
  const posicaoAtual = window.scrollY;

  if (posicaoAtual <= 10) {
    cabecalho.classList.remove("header-escondido");
  } else if (posicaoAtual > ultimaPosicaoScroll) {
    cabecalho.classList.add("header-escondido");
  } else if (posicaoAtual < ultimaPosicaoScroll) {
    cabecalho.classList.remove("header-escondido");
  }

  ultimaPosicaoScroll = posicaoAtual;
}, { passive: true });
(() => {
  const antigo = document.getElementById("formulario-contato");

  if (!antigo) return;

  const form = antigo.cloneNode(true);
  antigo.replaceWith(form);

  const status = form.querySelector("#status-formulario");
  const botao = form.querySelector('button[type="submit"]');

  form.addEventListener("submit", async evento => {
    evento.preventDefault();

    const dados = new FormData(form);

    botao.disabled = true;
    botao.textContent = "Enviando...";
    status.textContent = "";

    try {
      const resposta = await fetch(
        "https://formspree.io/f/mwlojapq",
        {
          method: "POST",
          body: dados,
          headers: {
            Accept: "application/json"
          }
        }
      );

      if (resposta.ok) {
        status.textContent =
          "Mensagem enviada com sucesso! Obrigado pelo contato.";

        status.style.color = "#15803d";

        form.reset();
      } else {
        status.textContent =
          "Não foi possível enviar a mensagem. Tente novamente.";

        status.style.color = "#dc2626";
      }

    } catch (erro) {
      status.textContent =
        "Erro de conexão. Tente novamente.";

      status.style.color = "#dc2626";

    } finally {
      botao.disabled = false;
      botao.textContent = "Enviar mensagem";
    }
  });
})();
candidatos.push({
  nome: "Cricielle Aguiar Muniz",
  numero: "13333",
  partido: "PT",
  cargo: "deputado-estadual",
  estado: "MA",
  sqCandidato: "100002545269",
  foto: github + "13333-cricielle-muniz.jpg",
  propostas: [
    "Educação: melhorar a infraestrutura escolar, valorizar os professores e ampliar o acesso à tecnologia nas escolas públicas.",
    "Arte e cultura: incentivar atividades artísticas e culturais nas escolas públicas.",
    "Mulheres e família: combater a violência doméstica e promover oportunidades de geração de renda para mães.",
    "Desenvolvimento regional: defender investimentos em saneamento, saúde e infraestrutura nos municípios maranhenses.",
    "Juventude: incentivar a qualificação profissional, o esporte e o protagonismo juvenil.",
    "Transparência: fortalecer a prestação de contas e a participação popular nas decisões públicas."
  ],
  fontePropostas: "Site oficial de campanha de Cricielle Muniz",
  linkPropostas: "https://cricielle.com.br/"
});

pesquisar();

const avisosAcademicos = document.querySelectorAll(".aviso-academico");
const rodapeSite = document.querySelector("footer");

if (avisosAcademicos.length && rodapeSite) {
  const aviso = avisosAcademicos[0];

  avisosAcademicos.forEach((elemento, indice) => {
    if (indice > 0) elemento.remove();
  });

  rodapeSite.before(aviso);
}

(() => {
  const avisos = document.querySelectorAll(".aviso-academico");
  const rodape = document.querySelector("footer");

  if (!avisos.length || !rodape) return;

  const aviso = avisos[avisos.length - 1];

  avisos.forEach(elemento => {
    if (elemento !== aviso) {
      elemento.remove();
    }
  });

  rodape.before(aviso);
})();

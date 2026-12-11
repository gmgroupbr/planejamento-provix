/* =====================================================================
   CONFIGURAÇÃO DO CLIENTE · PROVIX
   Este é o único arquivo que muda de um cliente para outro e entre
   versões. Ao atualizar a plataforma no GitHub, substitua os outros
   arquivos e MANTENHA este (ele guarda a conexão com o banco).
   ===================================================================== */
window.PLATAFORMA = {
  cliente: {
    nome: "Provix",
    curto: "Provix",
    // Linha que aparece abaixo de "Planejamento Estratégico" no topo
    rede: "OKRs, projetos e entregas 2027",
    cidade: "",
    monograma: "P",
    // Logo branco (tela de entrada, sobre o azul) e logo colorido (topo, sobre o branco)
    logo: "assets/logo-provix.svg",
    logoTopo: "assets/logo-provix-cor.svg",
  },

  // Cores da marca Provix: azul-marinho, verde e verde-claro
  cores: { primaria: "#00125B", secundaria: "#019321", destaque: "#8CC63F" },

  // Visão de futuro: faixa no alto do painel
  visao: {
    rotulo: "Visão 2030",
    texto: "Ser reconhecido no Nordeste por fornecer soluções inovadoras e confiáveis ao ecossistema público, conectando indústrias e parceiros estratégicos.",
  },
  // Slogan na faixa do rodapé (a primeira palavra fica em branco, o resto em verde)
  slogan: "Excelência é o que a gente entrega",

  // Frase de abertura (slogan) e frases que se alternam no painel
  abertura: {
    titulo: "Excelência",
    traducao: "é o que a gente entrega",
    fonte: "Acompanhamento do Planejamento Estratégico · 2027",
  },
  // Sem frase do dia na tela de entrada
  fraseDia: { lista: [] },
  frases: [
    { texto: "Ser reconhecido no Nordeste por fornecer soluções inovadoras e confiáveis ao ecossistema público, conectando indústrias e parceiros estratégicos.", autor: "Visão de Futuro 2030 · Provix" },
    { texto: "Impulsionar o desenvolvimento social com soluções práticas e sustentáveis.", autor: "Missão · Provix" },
    { texto: "Confiar e ser confiável · Busca pela excelência · Somos ousados e resilientes · Valorizamos o respeito.", autor: "Valores · Provix" },
    { texto: "Antes de multiplicar o faturamento, consolidar a estrutura que garante lucro, entrega e caixa.", autor: "Imersão Estratégica 2027" },
  ],

  /* Conexão com a nuvem (Firebase). Cole aqui o firebaseConfig do projeto
     da Provix (passo 4 do README). Enquanto estiver null, a plataforma
     funciona em MODO DEMONSTRAÇÃO: os dados ficam só no navegador de quem
     abriu e NÃO são compartilhados. */
  firebase: {
    apiKey: "AIzaSyB48z-rNJ3jgVCNCMldq_JYTD_x6ee7uVA",
    authDomain: "planejamento-provix.firebaseapp.com",
    projectId: "planejamento-provix",
    storageBucket: "planejamento-provix.firebasestorage.app",
    messagingSenderId: "57878575060",
    appId: "1:57878575060:web:6f16b4642dc411d274c841",
  },

  // Modo demonstração (sem Firebase): true abre direto, sem senha.
  semSenha: false,
  // Hospedado no Claude: cada pessoa entra com usuário e senha (Configurações › Usuários e senhas)
  contas: true,
  senhaEquipeSha256: "977a8c2a8e19852ab8a37d2a5df3ab0b2de766ccee4b8f7d8d735afb1390446b",

  // Rodapé da tela de entrada
  desenvolvidoPor: "Desenvolvido por Gomes de Matos Consultoria",

  // Endereço público da plataforma (usado nos links dos e-mails e convites).
  // Ajuste depois de criar o repositório no GitHub.
  // Endereço do Apps Script que envia o e-mail de boas-vindas (criar senha) com a identidade da Provix
  emailBoasVindas: "https://script.google.com/macros/s/AKfycbyy62f9uhIeD0BGfw7-sxHA6g7n-U2j25xYbzTPEhMEl_hY942ytzpzVT0pS-JbXAss/exec",
  urlPublica: "https://gabrielrodalc-netizen.github.io/planejamento-provix/",

  /* E-mails que entram como Administrador mesmo antes de existir cadastro
     (o primeiro acesso carrega o planejamento inicial). Precisam ser os
     mesmos da lista "adminsIniciais" no arquivo firestore.rules. */
  adminsIniciais: ["gabrielrodrigues@gomesdematos.com.br", "tavioalmeida@gomesdematos.com.br"],
};

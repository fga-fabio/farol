// =====================================================================
//  FAROL - CADASTRO DE LINKS
//  Para incluir, remover ou alterar um acesso, edite somente este arquivo.
//  Tipos de secao: 'links' (padrao) ou 'videos'.
//  Item: { titulo, url, nota (opcional) }  |  PDF: { titulo, arquivo, nota }
//  Obs.: os links da area de GESTAO ficam em api/gestao.js (protegidos por senha).
// =====================================================================

window.FAROL_SECOES = [
  {
    id: 'sistemas',
    titulo: 'Sistemas',
    descricao: 'Ferramentas de venda do dia a dia',
    links: [
      { titulo: 'Painel', url: 'https://app2.paineldocorretor.com.br/conta/entrar' },
      { titulo: 'Cotador', url: 'https://cotador-hapon.vercel.app/' },
      { titulo: 'Planium', url: 'https://gndi.planium.io/web/login/entrar' },
      { titulo: 'Calculadora Vencimento / Vigência', url: '/vencimento.html', interno: true },
    ],
  },
  {
    id: 'rede',
    titulo: 'Rede',
    descricao: 'Consulta de rede credenciada',
    links: [
      { titulo: 'Rede Saúde', url: 'https://rede-six.vercel.app/' },
      { titulo: 'Rede Odonto', url: 'https://redecredenciada-odonto.netlify.app/' },
      { titulo: 'Resumo Rede Própria SP', arquivo: '/rede/resumo-rede-propria-sp.pdf', nota: 'PDF · vigência 01/06/2026' },
    ],
  },
  {
    id: 'conhecimento',
    titulo: 'Base do Conhecimento',
    descricao: 'Produtos, treinamento e regras de comercialização',
    links: [
      { titulo: 'Carências', url: '/carencias.html', interno: true, nota: 'Simulador com imagem para WhatsApp e PDF' },
      { titulo: 'NotreDame', url: 'https://central-notredamesaude.netlify.app/' },
      { titulo: 'Treinamento', url: '/treinamento.html', interno: true },
      { titulo: 'Tabela de Preço Original', url: 'https://drive.google.com/drive/folders/1a-AxbjNOXg2mAsg1BflJOWZCKS5W0bpd', nota: 'Pasta no Google Drive' },
      { titulo: 'Condições Gerais', url: 'https://drive.google.com/drive/folders/1rk6GqyPE5gx6os8_O4cprdCuKz4fCh0Y', nota: 'Pasta no Google Drive' },
    ],
  },
  {
    id: 'videos',
    titulo: 'Vídeos',
    descricao: 'Para enviar ao cliente durante o atendimento',
    tipo: 'videos',
    links: [
      { titulo: 'Quem somos', url: 'https://www.youtube.com/watch?v=yhJTiTSEpvI' },
      { titulo: 'Unidades em São Paulo', url: 'https://www.youtube.com/watch?v=MgZPIxRLeM0' },
      { titulo: 'Unidade Barra Funda', url: 'https://www.youtube.com/watch?v=UYX6-VFCmSM' },
      { titulo: 'Gestante', url: 'https://www.youtube.com/watch?v=6IXtODC3nFM' },
      { titulo: 'Parceria Roche', url: 'https://www.youtube.com/watch?v=1irh86lrPlw' },
    ],
  },
];

// =====================================================================
//  FAROL - TABELA DE CARENCIAS
//  Fonte: planilha "TABELA DE CARENCIAS" (Hapvida). Para atualizar um prazo,
//  edite somente este arquivo. A ordem dos valores segue a lista GRUPOS.
// =====================================================================

window.CARENCIAS = {
  grupos: [
    { titulo: 'Urgência e Emergência', desc: 'Pronto-socorro.' },
    { titulo: 'Consultas médicas', desc: 'Consultas em todas as especialidades.' },
    { titulo: 'Exames simples', desc: 'Exceto imunológicos, hormonais e PAC. Raio X simples e eletrocardiograma.' },
    { titulo: 'Exames especiais', desc: 'Cardiológicos simples, oftalmológicos simples, otorrinolaringológicos simples, raio X contrastado, ultrassonografias, mamografia e densitometria óssea (exceto PAC).' },
    { titulo: 'Internações e alta complexidade', desc: 'Internações clínicas ou cirúrgicas, tomografia, ressonância, endoscopia, colonoscopia, medicina nuclear, angiografia, hemodinâmica, radioterapia, quimioterapia e demais procedimentos (exceto CPT).' },
    { titulo: 'Sessões multidisciplinares', desc: 'Psicoterapia, fonoaudiologia, fisioterapia, terapia ocupacional, nutricionista, ABA, BOBATH etc.' },
    { titulo: 'Parto a termo', desc: '' },
    { titulo: 'Doenças ou lesões pré-existentes (CPT)', desc: 'Cobertura parcial temporária. Sem restrição para consultas, internações não cirúrgicas, exames e procedimentos que não sejam de alta complexidade.' },
  ],

  // Tabela padrao (coluna CARENCIAS) - usada na inclusao apos a vigencia
  padrao: ['24 horas', '30 dias', '30 dias', '60 dias', '180 dias', '180 dias', '300 dias', '730 dias'],

  // Sem plano atual (default)
  promocional: ['24 horas', '24 horas', '24 horas', '60 dias', '180 dias', '180 dias', '300 dias', '730 dias'],

  // Hapvida para Hapvida
  hapvidaAte11: 'Migração das carências: mantém as mesmas carências do plano atual.',
  hapvidaAcima12: ['24 horas', '24 horas', '24 horas', '24 horas', '24 horas', '24 horas', '24 horas', '24 horas'],

  // Demais operadoras / congeneres: prazo de internacoes conforme meses de permanencia
  outrasInternacao: { 6: '90 dias', 7: '75 dias', 8: '60 dias', 9: '45 dias', 10: '30 dias', 11: '15 dias', 12: '24 horas' },
  outrasBase: ['24 horas', '24 horas', '24 horas', '24 horas', null, '180 dias', '300 dias', '730 dias'],

  notas: [
    'Os prazos de carências serão contados a partir do início de vigência do benefício.',
    'Redução de carências de Hapvida para Hapvida: é obrigatório que, no início do novo plano, o plano anterior não esteja cancelado há mais de 30 dias.',
    'Confira a idade limite para redução de carência da região e as operadoras participantes.',
    'Para análise de redução de carência, não pode ultrapassar 30 dias do último vencimento pago.',
    'Não é permitida a junção de operadoras. Será considerado o prazo da última operadora.',
    'Toda análise será feita pela área técnica. Após a implantação, confira na nossa central se a sua redução foi aceita.',
  ],
};

/* gerado por modulos/build_cobranca2.py a partir de 1_Sistemas/Cobranca 2 — não editar à mão */
window.MODULOS=window.MODULOS||{};
(()=>{
/* Cobrança 2 · motor do relatório "Recebimentos do mês × meta" (módulo #/cobranca2 da Base Central).
   Entrada: as abas das exportações do CRM de Cobrança (relatório completo + relatório recebido), já sem CPF, telefone e textos livres.
   Saída: MC (parcelas pagas), CEF (dívida Caixa que saiu da carteira), agendado, projeção, meta e a visão por analista.
   As regras foram tiradas da planilha manual do time ("Base de Agendamentos e Recebimento", aba DASH e Por Gestão) e
   conferidas no centavo com a posição de 11/12/2026 (conferir.py faz a mesma conta em Python, sem usar este arquivo).
   Nada de dado aqui: os parâmetros do mês (metas, corte CEF, metas por analista) ficam na Base Central (base.regras, área cobranca2). */
const C2 = (() => {
'use strict';
const COLUNAS = {"crm_carteira":[["card","Card"],["cod_pessoa","Cód. pessoa"],["cliente","Cliente"],["empresa","Empresa"],["obra","Obra"],["venda","Venda"],["venda_no_uau","Venda no UAU"],["vendas_inadimplentes_do_cliente","Vendas inadimplentes do cliente"],["contrato_cef","Contrato CEF"],["projeto","Projeto"],["nivel_na_entrada","Nível na entrada"],["nivel_atual","Nível atual"],["mudanca_de_nivel","Mudança de nível?"],["negociacao","Negociação"],["analista_login","Analista (login)"],["analista","Analista"],["fase","Fase"],["fase_no_funil","Fase no funil"],["na_fase_desde","Na fase desde"],["dias_na_fase","Dias na fase"],["motivo_da_inadimplencia","Motivo da inadimplência"],["grupo_do_motivo","Grupo do motivo"],["valor_metrocasa","Valor Metrocasa"],["valor_cef","Valor CEF"],["origem_cef","Origem CEF"],["base_cef_de","Base CEF de"],["valor_total","Valor total"],["valor_financiado","Valor financiado"],["vencido_no_uau","Vencido no UAU"],["parcelas_vencidas_metrocasa","Parcelas vencidas Metrocasa"],["parcelas_vencidas_cef","Parcelas vencidas CEF"],["a_vencer","A vencer"],["parcelas_a_vencer","Parcelas a vencer"],["valor_a_receber","Valor a receber"],["dias_de_atraso","Dias de atraso"],["aging_metrocasa_dias","Aging Metrocasa (dias)"],["faixa_de_aging","Faixa de aging"],["aging_cef_dias","Aging CEF (dias)"],["faixa_de_aging_cef","Faixa de aging CEF"],["dias_ate_a_honra_b5","Dias até a honra (B5)"],["primeiro_contato_em","Primeiro contato em"],["ultimo_contato_em","Último contato em"],["contatos_nesta_passagem","Contatos nesta passagem"],["passagem_no","Passagem nº"],["na_carteira_desde","Na carteira desde"],["situacao_no_quadro","Situação no quadro"],["agendamentos_em_aberto","Agendamentos em aberto"],["agendado_para_proximo","Agendado para (próximo)"],["valor_agendado_soma","Valor agendado (soma)"],["badge_do_agendamento","Badge do agendamento"]],"crm_agendamentos":[["agendamento","Agendamento"],["card","Card"],["cod_pessoa","Cód. pessoa"],["cliente","Cliente"],["venda","Venda"],["negociacao","Negociação"],["nivel_hoje","Nível (hoje)"],["mc_ou_cef","MC ou CEF"],["analista_login","Analista (login)"],["analista","Analista"],["gestor_responsavel_login","Gestor responsável (login)"],["gestor_responsavel","Gestor responsável"],["agendado_em","Agendado em"],["data_combinada","Data combinada"],["valor_combinado","Valor combinado"],["parcelas","Parcelas"],["valor_das_parcelas_no_dia","Valor das parcelas no dia"],["situacao","Situação"],["incorporacao","Incorporação"],["comprovante_caixa","Comprovante Caixa"],["resultado_definitivo","Resultado definitivo"],["parcelas_pagas_ate_a_data","Parcelas pagas até a data"],["valor_pago_ate_a_data","Valor pago até a data"],["ultima_conferencia_no_uau","Última conferência no UAU"],["encerrado_em","Encerrado em"],["cancelado_em","Cancelado em"],["cancelado_por","Cancelado por"],["motivo_do_cancelamento","Motivo do cancelamento"],["passagem_no","Passagem nº"]],"crm_saidas":[["card","Card"],["cod_pessoa","Cód. pessoa"],["cliente","Cliente"],["venda","Venda"],["negociacao","Negociação"],["passagem_no","Passagem nº"],["entrou_em","Entrou em"],["saiu_em","Saiu em"],["dias_na_carteira","Dias na carteira"],["motivo_da_saida","Motivo da saída"],["detalhe","Detalhe"],["motivo_da_inadimplencia","Motivo da inadimplência"],["grupo_do_motivo","Grupo do motivo"],["nivel_na_entrada","Nível na entrada"],["valor_mc_na_entrada","Valor MC na entrada"],["valor_cef_na_entrada","Valor CEF na entrada"],["total_na_entrada","Total na entrada"],["dias_de_atraso_na_entrada","Dias de atraso na entrada"],["analista_na_entrada","Analista na entrada"],["nivel_na_saida","Nível na saída"],["trajeto_de_nivel","Trajeto de nível"],["valor_mc_na_saida","Valor MC na saída"],["valor_cef_na_saida","Valor CEF na saída"],["total_na_saida","Total na saída"],["dias_de_atraso_na_saida","Dias de atraso na saída"],["analista_na_saida_login","Analista na saída (login)"],["analista_na_saida","Analista na saída"],["fase_na_saida","Fase na saída"],["fase_mais_avancada","Fase mais avançada"],["contatos_na_passagem","Contatos na passagem"],["agendamentos_na_passagem","Agendamentos na passagem"],["agendamentos_cumpridos","Agendamentos cumpridos"]],"crm_produtividade":[["analista_login","Analista (login)"],["analista","Analista"],["gestor","Gestor"],["ativo","Ativo"],["niveis_que_atende","Níveis que atende"],["cards_na_carteira_hoje","Cards na carteira hoje"],["clientes_na_carteira_hoje","Clientes na carteira hoje"],["valor_da_carteira_hoje","Valor da carteira hoje"],["contatos_registrados","Contatos registrados"],["contatos_sem_os_automaticos_de_agendamento","Contatos (sem os automáticos de agendamento)"],["contatos_com_sucesso","Contatos com sucesso"],["tentativas_sem_sucesso","Tentativas sem sucesso"],["contatos_sem_resultado","Contatos sem resultado"],["cards_contatados","Cards contatados"],["clientes_contatados","Clientes contatados"],["via_blip","Via Blip"],["via_e_mail","Via E-mail"],["via_telefonia","Via Telefonia"],["via_corporativo","Via Corporativo"],["via_ezchat","Via Ezchat"],["pendencias_recompra_transferencia_assistida","Pendências: Recompra/Transferência assistida"],["pendencias_acao_judicial","Pendências: Ação judicial"],["pendencias_solicitacao_de_distrato","Pendências: Solicitação de distrato"],["pendencias_seguro","Pendências: Seguro"],["pendencias_validacao_do_gestor","Pendências: Validação do gestor"],["pendencias_retomado_caixa","Pendências: Retomado Caixa"],["pendencias_sem_negociacao","Pendências: Sem negociação"],["pendencias_sem_contato","Pendências: Sem contato"],["primeiros_contatos","Primeiros contatos"],["movimentos_de_fase","Movimentos de fase"],["levou_para_sem_retorno","Levou para Sem retorno"],["levou_para_em_negociacao","Levou para Em negociação"],["levou_para_manutencao","Levou para Manutenção"],["levou_para_aditivo_enviado","Levou para Aditivo Enviado"],["agendamentos_criados","Agendamentos criados"],["cumpridos","Cumpridos"],["descumpriu_pago_em_parte","Descumpriu — pago em parte"],["descumpriu_nada_pago","Descumpriu — nada pago"],["cancelados","Cancelados"],["aguardando_o_dia","Aguardando o dia"],["taxa_de_cumprimento","Taxa de cumprimento"],["valor_combinado","Valor combinado"],["transferencias_recebidas","Transferências recebidas"],["transferencias_cedidas","Transferências cedidas"]],"crm_recebido":[["situacao","Situação"],["card","Card"],["passagem_no","Passagem nº"],["cliente","Cliente"],["venda","Venda"],["negociacao","Negociação"],["empresa","Empresa"],["obra","Obra"],["venda_no","Venda nº"],["tipo","Tipo"],["parcela","Parcela"],["no_geral","Nº geral"],["vencimento","Vencimento"],["data_do_pagamento","Data do pagamento"],["baixa_lancada_em","Baixa lançada em"],["no_do_recebimento","Nº do recebimento"],["venceu","Venceu"],["estava_vencida_no_pagamento","Estava vencida no pagamento"],["cedida_ao_cri","Cedida ao CRI"],["custas","Custas"],["valor_da_parcela","Valor da parcela"],["correcao","Correção"],["juros","Juros"],["multa","Multa"],["desconto","Desconto"],["valor_pago","Valor pago"],["paga_em_parte","Paga em parte"],["saldo_de_outra_parcela","Saldo de outra parcela"]]};                  // {fonte: [[coluna, rótulo], ...]} — gerado por colunas.py, juntado por build_cobranca2.py

/* as cinco abas que o módulo guarda; arq = de qual exportação do CRM vem */
const FONTES = [
  { f: 'crm_carteira', arq: 'completo', aba: 'Carteira atual', nome: 'Carteira atual' },
  { f: 'crm_agendamentos', arq: 'completo', aba: 'Agendamentos', nome: 'Agendamentos' },
  { f: 'crm_saidas', arq: 'completo', aba: 'Saídas da carteira', nome: 'Saídas da carteira' },
  { f: 'crm_produtividade', arq: 'completo', aba: 'Produtividade', nome: 'Produtividade' },
  { f: 'crm_recebido', arq: 'recebido', aba: 'Parcelas recebidas', nome: 'Parcelas recebidas' },
];
const CHAVE = { crm_carteira: 'carteira', crm_agendamentos: 'agendamentos', crm_saidas: 'saidas', crm_produtividade: 'produtividade', crm_recebido: 'recebido' };

/* parâmetros quando nada foi gravado na Base Central. "meses" guarda o que muda todo mês: { 'AAAA-MM': {meta_mc, meta_cef, corte_cef, dias_uteis, analistas} } */
const PADRAO = {
  meta_mc: 4000000, meta_cef: 4000000,
  quebra: 0.30,                                                  // projeção com quebra = recebido + agendado × (1 − quebra)
  feriados: ['2026-12-25', '2027-01-01', '2027-02-15', '2027-02-16', '2027-04-02', '2027-04-21', '2027-05-01', '2027-06-03', '2027-09-07', '2027-10-12', '2027-11-02', '2027-11-15', '2027-11-20', '2027-12-25'],
  so_mc: ['B6', 'B8'],                                           // níveis em que o card só deve à Metrocasa
  nao_paga: ['distrato', 'enviado para a Recompra', 'saiu por regra da carteira (ainda devia)'],   // saídas que não são recebimento CEF
  ag_mc: ['Aguardando o dia'],
  ag_cef: ['Aguardando o dia', 'Aguardando o resultado'],
  descumpriu: ['Descumpriu — nada pago', 'Descumpriu — pago em parte'],
  grupos_cef: [['B1', 'B2', 'B4'], ['B3', 'B5', 'B9']],
  meses: {},
};
const FAIXAS = ['0 a 30', '31 a 60', '61 a 90', '91 a 180', '181 a 360', 'Acima de 360'];
const LIM = [30, 60, 90, 180, 360];
const faixaDe = d => { for (let i = 0; i < LIM.length; i++) if (d <= LIM[i]) return FAIXAS[i]; return FAIXAS[5] };
/* faixa de aging da carteira ("1 a 30 dias", "Mais de 360 dias", "Em dia") → mesma régua do recebido */
const faixaCarteira = s => { s = String(s || ''); if (!s) return 'Sem card na carteira'; if (/^em dia/i.test(s)) return 'Em dia'; if (/^mais/i.test(s)) return FAIXAS[5];
  const n = parseInt(s); return isNaN(n) ? s : faixaDe(n) };

const num = v => { if (v == null || v === '') return 0; const x = Number(String(v).replace(',', '.')); return isFinite(x) ? x : 0 };
const dia = v => { const s = String(v || ''); return /^\d{4}-\d{2}-\d{2}/.test(s) ? s.slice(0, 10) : '' };
const utc = s => Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10));
const dias = (a, b) => Math.round((utc(b) - utc(a)) / 864e5);
const r2 = x => Math.round(x * 100) / 100;
const ultimoDia = ym => { const d = new Date(Date.UTC(+ym.slice(0, 4), +ym.slice(5, 7), 0)); return d.toISOString().slice(0, 10) };
const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const nomeMes = ym => MESES[+ym.slice(5, 7) - 1];

/* regras gravadas + padrão; mes() devolve as do mês da posição */
function regras(gravadas) { const R = JSON.parse(JSON.stringify(PADRAO)); if (gravadas && typeof gravadas === 'object') Object.assign(R, gravadas); R.meses = R.meses || {}; return R }
function mes(R, ym) {
  const m = R.meses[ym] || {};
  return { meta_mc: m.meta_mc ?? R.meta_mc, meta_cef: m.meta_cef ?? R.meta_cef, corte_cef: m.corte_cef || ym + '-01',
    dias_uteis: m.dias_uteis ?? null, analistas: m.analistas || {}, proprio: !!R.meses[ym], corte_definido: !!m.corte_cef };
}
/* dias úteis do dia da posição até o fim do mês (o dia da posição conta, como o NETWORKDAYS da planilha) */
function diasUteis(posDia, feriados) {
  const fim = ultimoDia(posDia.slice(0, 7)); const F = new Set(feriados || []); let n = 0;
  for (let t = utc(posDia); t <= utc(fim); t += 864e5) { const d = new Date(t); const w = d.getUTCDay(); if (w && w < 6 && !F.has(d.toISOString().slice(0, 10))) n++ }
  return n;
}
/* saída num nível só MC (B6/B8): vale o nível da entrada; se a entrada também era só MC, o 1º nível com Caixa do trajeto */
function nivelCaixa(s, soMc) {
  const SO = new Set(soMc); const sai = s.nivel_na_saida || '';
  if (!SO.has(sai)) return sai;
  if (s.nivel_na_entrada && !SO.has(s.nivel_na_entrada)) return s.nivel_na_entrada;
  const t = (String(s.trajeto_de_nivel || '').match(/B\d+/g) || []).find(x => !SO.has(x));
  return t || sai;
}
const ordNivel = (a, b) => (parseInt(a.slice(1)) || 99) - (parseInt(b.slice(1)) || 99) || a.localeCompare(b);

/* D = {carteira, agendamentos, saidas, produtividade, recebido: [objetos com as colunas do banco], posicao: 'AAAA-MM-DD HH:MM'} */
function calcular(D, gravadas) {
  const R = regras(gravadas);
  const pos = String(D.posicao || ''); const gerado = dia(pos); if (!gerado) throw new Error('Sem a data de geração do relatório (aba Sobre).');
  // o mês é o do período exportado (D.mes); gerado depois do fim do mês (ex.: dezembro tirado em 02/01) = posição de fim de mês
  const ym = /^\d{4}-\d{2}$/.test(D.mes || '') ? D.mes : gerado.slice(0, 7); const fimMes = ultimoDia(ym);
  const posDia = gerado > fimMes ? fimMes : gerado; const M = mes(R, ym);
  const SO = new Set(R.so_mc), NAO = new Set(R.nao_paga), AGMC = new Set(R.ag_mc), AGCEF = new Set(R.ag_cef), DESC = new Set(R.descumpriu);
  const car = new Map((D.carteira || []).map(r => [String(r.card), r]));
  const sai = new Map((D.saidas || []).map(r => [String(r.card) + '|' + String(r.passagem_no), r]));
  const gestorDe = new Map((D.produtividade || []).filter(r => r.analista).map(r => [r.analista, r.gestor || '']));
  const SEM = '(sem analista)';
  const A = new Map();                                    // por analista
  const an = nome => { nome = nome || SEM; if (!A.has(nome)) A.set(nome, { analista: nome, rec_mc_cart: 0, rec_mc_saiu: 0, n_parc: 0, rec_cef: 0, n_cef: 0, ag_mc: 0, n_ag_mc: 0, ag_cef: 0, n_ag_cef: 0, desc_mc: 0, n_desc_mc: 0, desc_cef: 0, n_desc_cef: 0 }); return A.get(nome) };

  /* ---- MC: parcelas pagas no mês da posição, pelo valor pago; aging = maior atraso entre as parcelas pagas da mesma venda */
  const parc = (D.recebido || []).filter(r => dia(r.data_do_pagamento).slice(0, 7) === ym).map(r => {
    const venc = dia(r.vencimento), pag = dia(r.data_do_pagamento);
    const naCart = r.situacao === 'Na carteira';
    const dono = naCart ? car.get(String(r.card)) : sai.get(String(r.card) + '|' + String(r.passagem_no));
    return { cliente: r.cliente || '', venda: r.venda || '', card: r.card || '', situacao: r.situacao || '', negociacao: r.negociacao || '',
      venda_k: [r.empresa, r.obra, r.venda_no].join('|'), tipo: r.tipo || '', parcela: r.parcela || '', vencimento: venc, pagamento: pag,
      atraso: venc && pag ? dias(venc, pag) : 0, valor: num(r.valor_pago), valor_parcela: num(r.valor_da_parcela), juros: num(r.juros), multa: num(r.multa),
      correcao: num(r.correcao), desconto: num(r.desconto), cri: r.cedida_ao_cri || '',
      analista: dono ? (naCart ? dono.analista : dono.analista_na_saida) || SEM : SEM };
  });
  const maxV = new Map(); for (const p of parc) maxV.set(p.venda_k, Math.max(maxV.get(p.venda_k) ?? -1e9, p.atraso));
  for (const p of parc) { p.maior_atraso = maxV.get(p.venda_k); p.faixa = faixaDe(p.maior_atraso);
    const a = an(p.analista); a.n_parc++; if (p.situacao === 'Saiu') a.rec_mc_saiu += p.valor; else a.rec_mc_cart += p.valor }

  /* ---- agendamentos do mês (a exportação já vem do período): em aberto = ainda pode entrar */
  const ags = (D.agendamentos || []).map(r => {
    const c = car.get(String(r.card)); const tipo = r.mc_ou_cef || '';
    const sit = r.situacao || '';
    const aberto = (tipo === 'MC' && AGMC.has(sit)) ? 'MC' : (tipo === 'CEF' && AGCEF.has(sit)) ? 'CEF' : (tipo === 'MC + CEF' && AGCEF.has(sit)) ? 'MC + CEF' : '';
    return { cliente: r.cliente || '', venda: r.venda || '', card: r.card || '', tipo, situacao: sit, aberto, descumpriu: DESC.has(sit),
      nivel: r.nivel_hoje || '', analista: r.analista || SEM, gestor: r.gestor_responsavel || '', agendado_em: dia(r.agendado_em), data: dia(r.data_combinada),
      valor: num(r.valor_combinado), parcelas: r.parcelas || '', pago: num(r.valor_pago_ate_a_data), faixa: faixaCarteira(c && c.faixa_de_aging), negociacao: r.negociacao || '' };
  });
  for (const g of ags) { const a = an(g.analista);
    if (g.aberto === 'MC') { a.ag_mc += g.valor; a.n_ag_mc++ } else if (g.aberto === 'CEF') { a.ag_cef += g.valor; a.n_ag_cef++ }
    if (g.descumpriu && g.tipo === 'MC') { a.desc_mc += g.valor; a.n_desc_mc++ } else if (g.descumpriu && g.tipo === 'CEF') { a.desc_cef += g.valor; a.n_desc_cef++ } }

  /* ---- CEF: dívida Caixa que saiu da carteira a partir do corte do mês (maior valor CEF da passagem), menos as saídas que não são pagamento */
  const corte = M.corte_cef;
  const saidas = (D.saidas || []).filter(s => dia(s.saiu_em).slice(0, 7) === ym).map(s => {
    const ent = num(s.valor_cef_na_entrada), sa = num(s.valor_cef_na_saida), maior = Math.max(ent, sa);
    const d = dia(s.saiu_em);
    const fora = !maior ? 'sem valor CEF' : d < corte ? 'antes do corte (' + corte.slice(8, 10) + '/' + corte.slice(5, 7) + ')' : NAO.has(s.motivo_da_saida) ? 'não é pagamento: ' + s.motivo_da_saida : '';
    return { cliente: s.cliente || '', cod_pessoa: s.cod_pessoa || '', venda: s.venda || '', card: s.card || '', saiu_em: d, motivo: s.motivo_da_saida || '',
      nivel_entrada: s.nivel_na_entrada || '', nivel_saida: s.nivel_na_saida || '', trajeto: s.trajeto_de_nivel || '', nivel: nivelCaixa(s, R.so_mc),
      cef_entrada: ent, cef_saida: sa, maior, conta: !fora, fora, analista: s.analista_na_saida || SEM, negociacao: s.negociacao || '' };
  });
  for (const s of saidas) if (s.conta) { const a = an(s.analista); a.rec_cef += s.maior; a.n_cef++ }

  /* ---- MC: totais e aging */
  const soma = (L, k = 'valor') => r2(L.reduce((t, x) => t + x[k], 0));
  const agMC = ags.filter(g => g.aberto === 'MC'), agCEF = ags.filter(g => g.aberto === 'CEF'), agMIX = ags.filter(g => g.aberto === 'MC + CEF');
  const du = M.dias_uteis ?? (gerado > fimMes ? 0 : diasUteis(posDia, R.feriados));
  const bloco = (rec, ag, meta) => { const proj = r2(rec + ag), projQ = r2(rec + ag * (1 - R.quebra));
    return { rec, ag, proj, projQ, meta, falta: r2(meta - projQ), falta_rec: r2(Math.max(0, meta - rec)), meta_dia: du ? r2(Math.max(0, meta - rec) / du) : 0, pct: meta ? rec / meta : 0, pct_proj: meta ? projQ / meta : 0 } };
  const mc = Object.assign(bloco(soma(parc), soma(agMC), M.meta_mc), { n_parc: parc.length, n_vendas: maxV.size, n_cards: new Set(parc.map(p => p.card)).size, n_ag: agMC.length,
    ag_mix: soma(agMIX), n_ag_mix: agMIX.length });
  const faixasAg = [...FAIXAS, 'Em dia', 'Sem card na carteira'];
  mc.aging = faixasAg.map(f => { const P = parc.filter(p => p.faixa === f), G = agMC.filter(g => g.faixa === f);
    return { faixa: f, rec: soma(P), n_parc: P.length, n_vendas: new Set(P.map(p => p.venda_k)).size, ag: soma(G), n_ag: G.length } })
    .filter(x => FAIXAS.includes(x.faixa) || x.n_ag);
  /* ---- CEF: totais e por nível */
  const sc = saidas.filter(s => s.conta);
  const cef = Object.assign(bloco(soma(sc, 'maior'), soma(agCEF), M.meta_cef), { n_saidas: sc.length, n_clientes: new Set(sc.map(s => s.cod_pessoa)).size, n_ag: agCEF.length });
  const niveis = [...new Set([...sc.map(s => s.nivel), ...agCEF.map(g => g.nivel)])].filter(Boolean).sort(ordNivel);
  const linhaNivel = nv => { const S = sc.filter(s => nv.includes(s.nivel)), G = agCEF.filter(g => nv.includes(g.nivel));
    return { rec: soma(S, 'maior'), n_saidas: S.length, n_clientes: new Set(S.map(s => s.cod_pessoa)).size, ag: soma(G), n_ag: G.length } };
  cef.niveis = niveis.map(nv => Object.assign({ nivel: nv, so_mc: SO.has(nv) }, linhaNivel([nv])));
  cef.grupos = R.grupos_cef.map(g => Object.assign({ nome: g.join('-') }, linhaNivel(g)));
  const semGrupo = niveis.filter(nv => !R.grupos_cef.some(g => g.includes(nv)));
  if (semGrupo.length) cef.grupos.push(Object.assign({ nome: semGrupo.join('-'), fora: true }, linhaNivel(semGrupo)));

  /* ---- por analista (MC pelo dono do card: na carteira o de hoje, saiu o da saída; CEF pelo analista na saída; agendado pelo dono do agendamento) */
  const analistas = [...A.values()].map(a => {
    for (const k of ['rec_mc_cart', 'rec_mc_saiu', 'rec_cef', 'ag_mc', 'ag_cef', 'desc_mc', 'desc_cef']) a[k] = r2(a[k]);
    const m = M.analistas[a.analista] || {};
    const rec_mc = r2(a.rec_mc_cart + a.rec_mc_saiu), rec = r2(rec_mc + a.rec_cef), meta_mc = num(m.meta_mc), meta_cef = num(m.meta_cef), meta = meta_mc + meta_cef;
    const proj = r2(rec + a.ag_mc + a.ag_cef), desc = r2(a.desc_mc + a.desc_cef);
    return Object.assign(a, { coord: m.coord || gestorDe.get(a.analista) || '', cargo: m.cargo || '', carteira: m.carteira || '', meta_mc, meta_cef, meta,
      rec_mc, rec, pct: meta ? rec / meta : null, proj, falta: meta ? r2(meta - proj) : null, desc, pct_desc: rec ? desc / rec : null });
  }).sort((x, y) => (x.coord || 'zz').localeCompare(y.coord || 'zz', 'pt-BR') || x.analista.localeCompare(y.analista, 'pt-BR'));
  const total = { meta: M.meta_mc + M.meta_cef, rec: r2(mc.rec + cef.rec), ag: r2(mc.ag + cef.ag), proj: r2(mc.proj + cef.proj), projQ: r2(mc.projQ + cef.projQ) };
  total.falta = r2(total.meta - total.projQ); total.pct = total.meta ? total.rec / total.meta : 0;

  /* ---- provas: as partes somam o todo; se não somar, a tela avisa e a exportação não sai */
  const prova = [
    ['Aging MC soma o recebido MC', r2(soma(mc.aging, 'rec')), r2(mc.rec)],
    ['Níveis CEF somam o recebido CEF', r2(soma(cef.niveis, 'rec')), r2(cef.rec)],
    ['Analistas somam o recebido MC', r2(soma(analistas, 'rec_mc')), r2(mc.rec)],
    ['Analistas somam o recebido CEF', r2(soma(analistas, 'rec_cef')), r2(cef.rec)],
    ['Analistas somam o agendado MC', r2(soma(analistas, 'ag_mc')), r2(mc.ag)],
    ['Analistas somam o agendado CEF', r2(soma(analistas, 'ag_cef')), r2(cef.ag)],
  ].map(([nome, a, b]) => ({ nome, a, b, ok: Math.abs(a - b) < 0.01 }));

  return { posicao: pos, gerado, dia: posDia, ym, mes: nomeMes(ym), M, R, du, mc, cef, total, analistas, parc, ags, saidas, prova, ok: prova.every(p => p.ok),
    linhas: Object.fromEntries(Object.entries(CHAVE).map(([f, k]) => [f, (D[k] || []).length])) };
}

/* resumo por coordenador (para o PDF e para a tela) */
function porCoord(res) {
  const G = new Map();
  for (const a of res.analistas) { const k = a.coord || '(sem coordenador)'; if (!G.has(k)) G.set(k, []); G.get(k).push(a) }
  const s = (L, k) => L.reduce((t, x) => t + (x[k] || 0), 0);
  return [...G.entries()].map(([coord, L]) => ({ coord, analistas: L, n: L.length, meta: s(L, 'meta'), rec_mc: s(L, 'rec_mc'), rec_cef: s(L, 'rec_cef'), rec: s(L, 'rec'),
    ag_mc: s(L, 'ag_mc'), ag_cef: s(L, 'ag_cef'), proj: s(L, 'proj'), desc: s(L, 'desc') }));
}

/* objetos do banco/arquivo a partir de rótulos + linhas (CTX.linhas devolve rotulos e rows) */
function objetos(fonte, rotulos, rows) {
  const mapa = new Map((COLUNAS[fonte] || []).map(([c, r]) => [r, c]));
  const idx = rotulos.map(r => mapa.get(String(r).trim()) || null);
  return rows.map(L => { const o = {}; idx.forEach((c, i) => { if (c && L[i] != null && L[i] !== '') o[c] = String(L[i]) }); return o });
}

return { COLUNAS, FONTES, CHAVE, PADRAO, FAIXAS, regras, mes, diasUteis, nivelCaixa, faixaDe, faixaCarteira, calcular, porCoord, objetos, nomeMes, num, dia };
})();


/* Cobrança 2 · tela do módulo (#/cobranca2). Relatório 1: Recebimentos do mês × meta. Usa só o motor C2 (regras.js) para contar e exportar.
   Abre lendo da Base Central as cinco abas do CRM de Cobrança que o editor subiu. Subir as duas exportações do CRM aqui mesmo
   tira CPF, telefones e textos livres antes de qualquer envio, mostra na hora e grava (quem é editor da área).
   Metas, corte CEF e metas por analista ficam em base.regras (área cobranca2): todo mundo lê, admin da área grava. */
function montaCobranca2(RAIZ, CTX) {
'use strict';
const VERSAO_MOD = '1.0.0', AREA = 'cobranca2';
const $ = s => RAIZ.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = n => Math.round(Number(n || 0)).toLocaleString('pt-BR');
const f2 = n => Number(n || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const pc = (x, d = 0) => x == null || !isFinite(x) ? '—' : (100 * x).toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d }) + '%';
const p2 = n => String(n).padStart(2, '0');
const br = s => s ? s.slice(8, 10) + '/' + s.slice(5, 7) + '/' + s.slice(0, 4) : '';
const brh = s => s ? br(s) + (s.length > 11 ? ' ' + s.slice(11, 16) : '') : '';
const agoraTxt = d => `${p2(d.getDate())}/${p2(d.getMonth() + 1)}/${d.getFullYear()} ${p2(d.getHours())}:${p2(d.getMinutes())}`;
const primeiro = s => String(s || '').split(' ')[0];
const nomeCurto = s => { const p = String(s || '').split(' ').filter(Boolean); return p.length > 2 ? p[0] + ' ' + p[p.length - 1] : p.join(' ') };
const sa = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase();

let D = null, ORIG = null, RES = null, SRV = null, GRAV = null;     // dados, de onde vieram, resultado, regras do servidor (+ gravadas)
let VISTA = 'painel', REL = 'parc';
const F = { q: '', coord: '', analista: '', faixa: '', nivel: '', cef: 'conta', ag: 'aberto' };
const LIM_TELA = 600;

RAIZ.innerHTML = `
<div class="c2 tela">
  <div class="cab">
    <div><h1>Cobrança 2 · Recebimentos do mês</h1>
      <p>Recebido, agendado e meta da carteira Metrocasa + Caixa, pelas exportações do CRM de Cobrança.</p>
      <div class="c2-fonte" id="c2Fonte">Lendo as exportações do CRM gravadas na Base Central…</div></div>
    <div class="acoes">
      <button class="btn" data-a="base" id="c2Base" title="Lê de novo o que está gravado na Base Central">Atualizar</button>
      <button class="btn sec" data-a="subir" title="Subir as duas exportações do CRM de Cobrança">Subir exportações</button>
      <input type="file" id="c2Arq" accept=".xlsx" multiple hidden>
      <button class="btn sec" data-a="pdf" id="c2Pdf" disabled title="Relatório em PDF, A4 paisagem">PDF</button>
      <div class="c2-exp"><button class="btn sec" data-a="menuExp" id="c2ExpBt" disabled aria-haspopup="true">Exportar Excel ▾</button>
        <div class="c2-menu" id="c2Menu" hidden>
          <button data-a="expTela"><b>A relação na tela</b><small id="c2ExpTelaN">com os filtros de agora</small></button>
          <button data-a="expTudo"><b>Relatório completo</b><small>painel, analistas, parcelas, saídas CEF e agendamentos, sem filtro</small></button></div></div>
      <button class="btn ghost" data-a="regras">Metas e regras</button>
    </div>
  </div>

  <div class="painel c2-subir" id="c2Subir" hidden>
    <ol class="c2-passos"><li>No CRM de Cobrança, baixe o <b>relatório completo</b> e o <b>relatório de recebido</b> do mês (período do dia 1 ao último dia).</li>
      <li>Solte os dois arquivos aqui ou clique para escolher.</li></ol>
    <div class="c2-drop" id="c2Drop" data-a="arquivo" tabindex="0" role="button"><b>Soltar os dois arquivos .xlsx aqui</b><span>crm_cobranca_completo_… e crm_cobranca_recebido_…</span></div>
    <p class="mini">Antes de qualquer envio a página tira CPF/CNPJ, telefones, e-mails, descrição do motivo e comentários: ficam o nome do cliente, a venda e os valores.
      Vão para a Base Central só as abas Carteira atual, Agendamentos, Saídas da carteira, Produtividade e Parcelas recebidas. Quem não é editor vê o relatório só neste navegador.</p>
    <div class="msg" id="c2Msg"></div>
  </div>

  <div class="painel c2-regras" id="c2Regras" hidden></div>

  <div id="c2Vazio" class="painel c2-vazio">
    <h2 id="c2VazioT">Lendo a Base Central…</h2>
    <p id="c2VazioP">O relatório sai das exportações do CRM de Cobrança: parcelas pagas (MC), dívida Caixa que saiu da carteira (CEF) e agendamentos em aberto, contra a meta do mês.</p>
    <div class="c2-tres">
      <div><b>1 · Subir</b><span>O editor sobe as duas exportações do CRM. CPF e telefones saem antes do envio.</span></div>
      <div><b>2 · Ler</b><span>Painel do mês, visão por coordenador e analista e a relação de cada parcela, saída e agendamento.</span></div>
      <div><b>3 · Levar</b><span>PDF em uma folha A4 (mais a página dos analistas) e Excel completo.</span></div>
    </div>
  </div>

  <div id="c2Res" hidden>
    <div class="c2-prova" id="c2Prova" hidden></div>
    <div class="c2-abas" role="tablist" id="c2Abas"></div>
    <div id="c2Painel"></div>
    <div id="c2Analistas" hidden></div>
    <div id="c2Relacao" hidden></div>
    <p class="mini meta c2-rod" id="c2Rod"></p>
  </div>
</div>`;

/* ================================================================ entrada */
function aplica(dados, origem) {
  let r;
  try { r = C2.calcular(dados, GRAV) } catch (e) { CTX.toast('<b>Não deu para montar o relatório</b> · ' + esc(e.message), 1); return false }
  D = dados; ORIG = origem; RES = r;
  $('#c2Vazio').hidden = true; $('#c2Res').hidden = false; $('#c2Pdf').disabled = false; $('#c2ExpBt').disabled = false;
  pinta(); return true;
}
const recalcula = () => { if (D) { try { RES = C2.calcular(D, GRAV); pinta() } catch (e) { CTX.toast(esc(e.message), 1) } } };

/* ---- Base Central: as cinco abas gravadas */
let LENDO = false;
const posDoNome = (arq, dataBase) => { const m = /_(\d{4}-\d{2}-\d{2})_(\d{2})h(\d{2})(?:_p(\d{4}-\d{2}))?/.exec(arq || ''); return m ? { pos: `${m[1]} ${m[2]}:${m[3]}`, mes: m[4] || '' } : { pos: dataBase || '', mes: '' } };
async function lerBase() {
  if (LENDO) return; LENDO = true; $('#c2Base').disabled = true;
  const vazio = (t, p) => { if (RES) return; $('#c2VazioT').textContent = t; if (p != null) $('#c2VazioP').innerHTML = p };
  try {
    if (!CTX.linhas) throw new Error('sem_leitura');
    const dados = {}, info = [];
    for (const [i, F_] of C2.FONTES.entries()) {
      const m = await CTX.linhas(F_.f, null, (n, t) => vazio(`Lendo ${F_.nome} (${i + 1} de ${C2.FONTES.length})… ${Math.round(100 * n / Math.max(t, 1))}%`));
      if (!m || !m.carga) { vazio('Ainda não há exportação do CRM gravada na Base Central.', 'Use <b>Subir exportações</b> com o relatório completo e o de recebido do CRM de Cobrança.');
        if (!RES) $('#c2Fonte').textContent = 'Sem exportação gravada.'; return }
      dados[C2.CHAVE[F_.f]] = C2.objetos(F_.f, m.rotulos, m.rows);
      info.push({ f: F_.f, ...posDoNome(m.arquivo, m.data_base), em: m.em, por: m.por });
    }
    const p = info[0]; const difere = info.some(x => x.pos.slice(0, 10) !== p.pos.slice(0, 10));
    dados.posicao = p.pos; dados.mes = p.mes;
    aplica(dados, { como: 'Base Central', pos: p.pos, em: p.em, por: p.por, aviso: difere ? 'As abas gravadas não são todas do mesmo dia: ' + info.map(x => C2.FONTES.find(y => y.f === x.f).nome + ' ' + brh(x.pos)).join(' · ') : '' });
  } catch (e) {
    const msg = String(e && e.message || e);
    const t = /sem_permissao/.test(msg) ? 'Seu acesso ainda não lê a Cobrança 2.' : /sem_login|sem_leitura/.test(msg) ? 'Sem conexão com a Base Central.' : 'Não deu para ler a Base Central.';
    const p = /sem_permissao/.test(msg) ? 'Peça ao Pedro para liberar a Cobrança 2 em Pessoas e acessos. Enquanto isso, "Subir exportações" mostra o relatório só neste navegador.'
      : /sem_login|sem_leitura/.test(msg) ? 'Entre na Base Central com o seu login para ler o que está gravado, ou use "Subir exportações" para ver o relatório só neste navegador.'
      : esc(msg) + '<br>Tente "Atualizar" ou use "Subir exportações" para ver o relatório só neste navegador.';
    if (RES) CTX.toast('<b>' + t + '</b> ' + p, 1); else { vazio(t, p); $('#c2Fonte').textContent = t }
  } finally { LENDO = false; $('#c2Base').disabled = false }
}

/* ---- arquivos do CRM: lê no navegador, guarda só as colunas da lista (sem CPF/telefone) */
function celula(c) {
  const X = window.XLSX; if (!c) return null;
  if (c.t === 'n' && c.z && X.SSF.is_date(c.z)) { const d = X.SSF.parse_date_code(c.v); if (!d) return String(c.v); const s = `${d.y}-${p2(d.m)}-${p2(d.d)}`; return (d.H || d.M) ? `${s} ${p2(d.H)}:${p2(d.M)}` : s }
  if (c.t === 'b') return c.v ? 'SIM' : 'NÃO'; if (c.t === 'e') return null;
  return c.v == null ? null : String(c.v);
}
function aba(wb, nome, fonte) {
  const X = window.XLSX, ws = wb.Sheets[nome]; if (!ws || !ws['!ref']) throw new Error('A aba ' + nome + ' não veio no arquivo.');
  const rg = X.utils.decode_range(ws['!ref']); const head = [];
  for (let c = rg.s.c; c <= rg.e.c; c++) { const x = ws[X.utils.encode_cell({ r: rg.s.r, c })]; head.push(x ? String(x.v).trim() : '') }
  const quer = new Set(C2.COLUNAS[fonte].map(x => x[1]));
  const usa = head.map((h, i) => quer.has(h) ? i : -1).filter(i => i >= 0);
  const falta = C2.COLUNAS[fonte].filter(([, r]) => !head.includes(r)).map(x => x[1]);
  if (falta.length > C2.COLUNAS[fonte].length / 3) throw new Error(`A aba ${nome} não tem as colunas esperadas (faltam ${falta.slice(0, 4).join(', ')}…).`);
  const rotulos = usa.map(i => head[i]), rows = [];
  for (let r = rg.s.r + 1; r <= rg.e.r; r++) {
    const L = usa.map(i => celula(ws[X.utils.encode_cell({ r, c: rg.s.c + i })]));
    if (L.some(v => v != null && v !== '')) rows.push(L);
  }
  return { rotulos, rows, falta };
}
function sobre(wb) {
  const X = window.XLSX, ws = wb.Sheets['Sobre']; if (!ws) return {};
  const L = X.utils.sheet_to_json(ws, { header: 1, raw: false }); const o = {};
  for (const r of L) if (r && r[0]) o[String(r[0]).trim()] = String(r[1] ?? '').trim();
  const g = /(\d{2})\/(\d{2})\/(\d{4})\s+(\d{2}):(\d{2})/.exec(o['Gerado em'] || ''); const p = /(\d{2})\/(\d{2})\/(\d{4})/.exec(o['Período'] || '');
  return { pos: g ? `${g[3]}-${g[2]}-${g[1]} ${g[4]}:${g[5]}` : '', mes: p ? `${p[3]}-${p[2]}` : '', por: o['Gerado por'] || '' };
}
let PEND = null;                                  // o que foi lido do arquivo e ainda pode ser gravado
async function leArquivos(files) {
  const X = window.XLSX; if (!X) { CTX.toast('O leitor de Excel não carregou. Recarregue a página.', 1); return }
  const msg = (t, cls) => { const m = $('#c2Msg'); m.innerHTML = t || ''; m.className = 'msg ' + (cls || '') };
  const W = {};
  for (const f of files) {
    msg('Lendo ' + esc(f.name) + '…');
    const wb = X.read(await f.arrayBuffer(), { type: 'array', cellNF: true, cellDates: false, dense: false });
    if (wb.SheetNames.includes('Carteira atual')) W.completo = { wb, nome: f.name, ...sobre(wb) };
    else if (wb.SheetNames.includes('Parcelas recebidas')) W.recebido = { wb, nome: f.name, ...sobre(wb) };
    else { msg(esc(f.name) + ' não é uma exportação do CRM de Cobrança (não tem a aba Carteira atual nem Parcelas recebidas).', 'err'); return }
  }
  if (!W.completo || !W.recebido) { msg('Falta ' + (W.completo ? 'o relatório de <b>recebido</b>' : 'o relatório <b>completo</b>') + ' do CRM. Solte os dois arquivos juntos.', 'err'); return }
  if (!W.completo.pos) { msg('Não achei a data "Gerado em" na aba Sobre do relatório completo.', 'err'); return }
  if (W.recebido.mes && W.completo.mes && W.recebido.mes !== W.completo.mes) { msg('Os dois relatórios são de meses diferentes (' + W.completo.mes + ' e ' + W.recebido.mes + ').', 'err'); return }
  try {
    const tabs = {}, dados = { posicao: W.completo.pos, mes: W.completo.mes };
    for (const F_ of C2.FONTES) { const t = aba(W[F_.arq].wb, F_.aba, F_.f); tabs[F_.f] = t; dados[C2.CHAVE[F_.f]] = C2.objetos(F_.f, t.rotulos, t.rows) }
    const difDia = W.recebido.pos && W.recebido.pos.slice(0, 10) !== W.completo.pos.slice(0, 10);
    if (!aplica(dados, { como: 'arquivos deste computador', pos: W.completo.pos, arquivos: [W.completo.nome, W.recebido.nome], aviso: difDia ? 'O relatório de recebido é de ' + brh(W.recebido.pos) + ' e o completo de ' + brh(W.completo.pos) + '.' : '' })) return;
    PEND = { tabs, pos: W.completo.pos, mes: W.completo.mes };
    const pode = C2.FONTES.every(F_ => (CTX.fonte(F_.f) || {}).pode);
    if (pode) await grava(false);
    else msg('Lido neste navegador. Para gravar na Base Central (e todo mundo ver), peça o papel de editor da Cobrança 2.', 'err');
  } catch (e) { msg(esc(e.message), 'err') }
}
async function grava(forcar) {
  const msg = (t, cls) => { const m = $('#c2Msg'); m.innerHTML = t || ''; m.className = 'msg ' + (cls || '') };
  if (!PEND) return; const X = window.XLSX;
  const carimbo = PEND.pos.slice(0, 10) + '_' + PEND.pos.slice(11, 13) + 'h' + PEND.pos.slice(14, 16) + (PEND.mes ? '_p' + PEND.mes : '');
  const feitos = [];
  try {
    for (const F_ of C2.FONTES) {
      const t = PEND.tabs[F_.f];
      const wb = X.utils.book_new(); X.utils.book_append_sheet(wb, X.utils.aoa_to_sheet([t.rotulos, ...t.rows]), 'dados');
      const buf = X.write(wb, { type: 'array', bookType: 'xlsx' });
      msg(`Gravando ${esc(F_.nome)} na Base Central…`);
      let r = await CTX.gravaBase(F_.f, { nome: `${F_.f}_${carimbo}.xlsx`, buf, data: PEND.pos.slice(0, 10) }, { forcar, prog: (p, tx) => msg(`${esc(F_.nome)}: ${esc(tx)}… ${Math.round(p)}%`) });
      if (!r.ok && r.motivo === 'queda') {
        if (!confirm(`${F_.nome}: o arquivo novo tem ${fmt(r.n)} linhas e o gravado tem ${fmt(r.ant)}. Gravar mesmo assim?`)) { msg(`Parei em ${esc(F_.nome)}: nada mais foi gravado. O relatório na tela é o dos arquivos.`, 'err'); return }
        r = await CTX.gravaBase(F_.f, { nome: `${F_.f}_${carimbo}.xlsx`, buf, data: PEND.pos.slice(0, 10) }, { forcar: true, prog: () => {} });
      }
      if (!r.ok) { msg(`${esc(F_.nome)} não foi gravada (${r.motivo === 'sem_permissao' ? 'sem permissão' : r.motivo === 'nao_reconhecido' ? 'colunas não reconhecidas' : esc(r.motivo)}). O relatório na tela é o dos arquivos.`, 'err'); return }
      feitos.push(F_.nome + (r.mesmo ? ' (igual à gravada)' : ` (${fmt(r.linhas)} linhas)`));
    }
    PEND = null; ORIG = Object.assign({}, ORIG, { como: 'Base Central', em: null, por: CTX.email });
    msg('<b>Gravado na Base Central</b> · ' + feitos.map(esc).join(' · ') + '. Quem abrir a Cobrança 2 já vê esta posição.', 'ok'); pinta();
  } catch (e) { msg('Não gravou na Base Central (' + esc(e.message) + '). O relatório na tela é o dos arquivos.', 'err') }
}
$('#c2Arq').addEventListener('change', e => { const f = [...e.target.files]; e.target.value = ''; if (f.length) leArquivos(f) });
const drop = $('#c2Drop');
['dragenter', 'dragover'].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.add('on') }));
['dragleave', 'drop'].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.remove('on') }));
drop.addEventListener('drop', e => { const f = [...(e.dataTransfer && e.dataTransfer.files || [])]; if (f.length) leArquivos(f) });

/* ---- regras/metas gravadas */
async function lerRegras() {
  try { SRV = await CTX.rpc('bc_regras_ler', { p_area: AREA }); GRAV = SRV.regras || null }
  catch (e) { SRV = { erro: e.message, pode_editar: false, versao: 0, hist: [] }; GRAV = null }
  recalcula(); if (!$('#c2Regras').hidden) regrasPinta();
}

/* ================================================================ desenho */
function pinta() {
  const r = RES; if (!r) return;
  const quando = ORIG.como === 'Base Central' ? `gravado${ORIG.em ? ' em ' + brh(ORIG.em.replace('T', ' ')) : ''}${ORIG.por ? ' por ' + esc(primeiro(String(ORIG.por).split('@')[0])) : ''}` : esc((ORIG.arquivos || []).join(' + ')) + ' · <b>não gravado</b>';
  $('#c2Fonte').innerHTML = `<span class="chip ${ORIG.como === 'Base Central' ? 'ok' : 'w'}">${ORIG.como === 'Base Central' ? 'Base Central' : 'só neste navegador'}</span> posição do CRM <b>${brh(r.posicao)}</b> · ${r.mes} · ${quando}${ORIG.aviso ? ` <span class="chip w" title="${esc(ORIG.aviso)}">atenção: datas diferentes</span>` : ''}`;
  const pr = $('#c2Prova'); const ruins = r.prova.filter(p => !p.ok);
  const semCorte = !r.M.corte_definido;
  pr.hidden = !ruins.length && !ORIG.aviso && !semCorte;
  pr.innerHTML = (ruins.length ? `<b>As contas não fecham:</b> ${ruins.map(p => `${esc(p.nome)} (${f2(p.a)} × ${f2(p.b)})`).join(' · ')}. A exportação fica bloqueada até corrigir.` : '') + (ORIG.aviso ? `<div>${esc(ORIG.aviso)}</div>` : '')
    + (semCorte ? `<div><b>Corte CEF de ${r.mes} não definido:</b> as saídas contam desde o dia 1, inclusive a virada da rotina da Caixa. Defina o dia em <button class="btn lk sm" data-a="regras">Metas e regras</button>.</div>` : '');
  $('#c2Abas').innerHTML = [['painel', 'Painel do mês'], ['analistas', 'Por analista'], ['relacao', 'Relação']].map(([v, t]) =>
    `<button role="tab" class="${VISTA === v ? 'on' : ''}" aria-selected="${VISTA === v}" data-a="vista" data-v="${v}">${t}</button>`).join('');
  $('#c2Painel').hidden = VISTA !== 'painel'; $('#c2Analistas').hidden = VISTA !== 'analistas'; $('#c2Relacao').hidden = VISTA !== 'relacao';
  if (VISTA === 'painel') painel(); else if (VISTA === 'analistas') analistas(); else relacao();
  $('#c2Rod').textContent = `Cobrança 2 ${VERSAO_MOD} · valores em R$ · MC = parcelas pagas no mês (valor pago) · CEF = maior valor Caixa das saídas da carteira a partir de ${br(r.M.corte_cef)}, sem distrato, recompra e saída por regra · projeção com quebra de ${pc(r.R.quebra)} sobre o agendado`;
  CTX.titulo('Cobrança 2');
}

/* barra de meta: recebido (cheio claro com contorno) + agendado com quebra (tracejado) contra a meta */
function barra(b) {
  const top = Math.max(b.meta, b.rec + b.ag, 1);
  const w = x => Math.max(0, Math.min(100, 100 * x / top)).toFixed(2);
  const agQ = b.projQ - b.rec;
  return `<div class="c2-barra" role="img" aria-label="Recebido ${fmt(b.rec)} de ${fmt(b.meta)}; projeção com quebra ${fmt(b.projQ)}">
    <div class="c2-b-rec" style="width:${w(b.rec)}%"><span>${pc(b.pct)}</span></div><div class="c2-b-ag" style="width:${w(agQ)}%"><span>${b.meta ? pc(b.pct_proj) : ''}</span></div>
    ${b.meta ? `<i class="c2-b-meta" style="left:${w(b.meta)}%"><em>meta ${fmt(b.meta)}</em></i>` : ''}</div>
    <div class="c2-leg"><span class="lr">recebido</span><span class="la">agendado com quebra de ${pc(RES.R.quebra)}</span></div>`;
}
const kpi = (n, rot, ctx, cls = '') => `<div class="c2-kpi ${cls}"><div class="kn num">${n}</div><div class="kr">${rot}</div>${ctx ? `<div class="kc">${ctx}</div>` : ''}</div>`;
function kpis(b, du, nAg) {
  return `<div class="c2-kpis">
    ${kpi(fmt(b.rec), 'Recebido', pc(b.pct) + ' da meta')}
    ${kpi(fmt(b.ag), 'Agendado', fmt(nAg) + ' em aberto')}
    ${kpi(fmt(b.projQ), 'Com quebra', pc(RES.R.quebra) + ' do agendado não entra')}
    ${kpi(fmt(b.meta), 'Meta', RES.M.proprio ? 'do mês' : 'padrão')}
    ${kpi(b.falta > 0 ? fmt(b.falta) : '+' + fmt(-b.falta), b.falta > 0 ? 'Falta' : 'Acima da meta', 'meta − projeção com quebra', b.falta > 0 ? 'crit' : 'bom')}
    ${kpi(fmt(b.meta_dia), 'Por dia útil', `sem agendamento · ${fmt(du)} dias úteis`)}</div>`;
}
function painel() {
  const r = RES, mc = r.mc, cef = r.cef, t = r.total;
  const tot = mc.rec || 1, totC = cef.rec || 1;
  const linhaAg = x => `<td class="n">${fmt(x.ag)}</td><td class="n meta">${fmt(x.n_ag)}</td>`;
  const aging = mc.aging.map(x => { const ext = !C2.FAIXAS.includes(x.faixa);
    return `<tr class="${ext ? 'ref' : 'lk'}" ${ext ? '' : `data-a="irFaixa" data-v="${esc(x.faixa)}" title="Ver as parcelas desta faixa"`}><td class="rot">${esc(x.faixa)}${ext ? ' <small>só agendado</small>' : ''}</td>
      <td class="n">${ext ? '—' : fmt(x.rec)}</td><td class="n meta">${ext ? '' : pc(x.rec / tot)}</td><td class="n">${ext ? '' : fmt(x.n_parc)}</td><td class="n">${ext ? '' : fmt(x.n_vendas)}</td>${linhaAg(x)}<td class="n">${fmt(x.rec + x.ag)}</td></tr>` }).join('');
  const sub = (lbl, L) => { const s = k => L.reduce((a, x) => a + x[k], 0); return { rec: s('rec'), n_parc: s('n_parc'), n_vendas: s('n_vendas'), ag: s('ag'), n_ag: s('n_ag'), lbl } };
  const s1 = sub('Até 90 dias', mc.aging.slice(0, 3)), s2 = sub('Acima de 90 dias', mc.aging.slice(3, 6));
  const subL = s => `<tr class="sub"><td class="rot">${s.lbl}</td><td class="n">${fmt(s.rec)}</td><td class="n meta">${pc(s.rec / tot)}</td><td class="n">${fmt(s.n_parc)}</td><td class="n">${fmt(s.n_vendas)}</td>${linhaAg(s)}<td class="n">${fmt(s.rec + s.ag)}</td></tr>`;
  const niveis = cef.niveis.map(x => `<tr class="lk" data-a="irNivel" data-v="${esc(x.nivel)}" title="Ver as saídas deste nível"><td class="rot">${esc(x.nivel)}${x.so_mc ? ' <small>hoje só MC</small>' : ''}</td>
      <td class="n">${fmt(x.rec)}</td><td class="n meta">${pc(x.rec / totC)}</td><td class="n">${fmt(x.n_clientes)}</td>${linhaAg(x)}<td class="n">${fmt(x.rec + x.ag)}</td></tr>`).join('');
  const grupos = cef.grupos.map(g => `<tr class="sub"><td class="rot">${esc(g.nome)}${g.fora ? ' <small>fora dos grupos</small>' : ''}</td><td class="n">${fmt(g.rec)}</td><td class="n meta">${pc(g.rec / totC)}</td><td class="n">${fmt(g.n_clientes)}</td>${linhaAg(g)}<td class="n">${fmt(g.rec + g.ag)}</td></tr>`).join('');
  const C = C2.porCoord(r);
  const coord = C.map(g => `<tr class="lk" data-a="irCoord" data-v="${esc(g.coord)}"><td class="rot">${esc(nomeCurto(g.coord))} <small>${g.n} analistas</small></td><td class="n">${g.meta ? fmt(g.meta) : '—'}</td><td class="n">${fmt(g.rec_mc)}</td><td class="n">${fmt(g.rec_cef)}</td><td class="n"><b>${fmt(g.rec)}</b></td><td class="n meta">${g.meta ? pc(g.rec / g.meta) : '—'}</td><td class="n">${fmt(g.ag_mc + g.ag_cef)}</td><td class="n">${fmt(g.proj)}</td><td class="n">${g.meta ? fmt(g.meta - g.proj) : '—'}</td></tr>`).join('');
  $('#c2Painel').innerHTML = `
  <div class="c2-total painel">
    <div><span class="kr">Metrocasa + Caixa · ${r.mes}</span><b class="num">${fmt(t.rec)}</b><small>recebido · ${pc(t.pct)} da meta de ${fmt(t.meta)}</small></div>
    <div><span class="kr">Projeção com quebra</span><b class="num">${fmt(t.projQ)}</b><small>agendado ${fmt(t.ag)}</small></div>
    <div><span class="kr">${t.falta > 0 ? 'Falta para a meta' : 'Acima da meta'}</span><b class="num ${t.falta > 0 ? 'crit' : 'bom'}">${fmt(Math.abs(t.falta))}</b><small>${fmt(r.du)} dias úteis até o fim do mês</small></div>
  </div>
  <div class="c2-cols">
    <section class="painel c2-bloco"><h2>Metrocasa <small>parcelas pagas no mês · ${fmt(mc.n_parc)} parcelas de ${fmt(mc.n_vendas)} vendas</small></h2>
      ${kpis(mc, r.du, mc.n_ag)}${barra(mc)}
      <h3>Por faixa de atraso <small>maior atraso entre as parcelas pagas da venda; agendado pela faixa do card hoje</small></h3>
      <table class="t c2-t"><thead><tr><th>Faixa (dias)</th><th class="n">Recebido</th><th class="n">%</th><th class="n">Parcelas</th><th class="n">Vendas</th><th class="n">Agendado</th><th class="n">Qtd</th><th class="n">Rec. + agend.</th></tr></thead>
      <tbody>${aging}${subL(s1)}${subL(s2)}<tr class="tot"><td class="rot">Total</td><td class="n">${fmt(mc.rec)}</td><td class="n">100%</td><td class="n">${fmt(mc.n_parc)}</td><td class="n">${fmt(mc.n_vendas)}</td><td class="n">${fmt(mc.ag)}</td><td class="n">${fmt(mc.n_ag)}</td><td class="n">${fmt(mc.proj)}</td></tr></tbody></table>
      ${mc.n_ag_mix ? `<p class="mini">Fora da conta: ${fmt(mc.n_ag_mix)} agendamentos "MC + CEF" em aberto (${fmt(mc.ag_mix)}).</p>` : ''}
    </section>
    <section class="painel c2-bloco"><h2>Caixa <small>dívida CEF que saiu da carteira desde ${br(r.M.corte_cef)} · ${fmt(cef.n_clientes)} clientes</small></h2>
      ${kpis(cef, r.du, cef.n_ag)}${barra(cef)}
      <h3>Por nível <small>nível na saída; saída em B6/B8 conta no nível Caixa da entrada</small></h3>
      <table class="t c2-t"><thead><tr><th>Nível</th><th class="n">Recebido</th><th class="n">%</th><th class="n">Clientes</th><th class="n">Agendado</th><th class="n">Qtd</th><th class="n">Rec. + agend.</th></tr></thead>
      <tbody>${niveis}${grupos}<tr class="tot"><td class="rot">Total</td><td class="n">${fmt(cef.rec)}</td><td class="n">100%</td><td class="n">${fmt(cef.n_clientes)}</td><td class="n">${fmt(cef.ag)}</td><td class="n">${fmt(cef.n_ag)}</td><td class="n">${fmt(cef.proj)}</td></tr></tbody></table>
    </section>
  </div>
  <section class="painel c2-bloco"><h2>Por coordenador <small>meta da soma dos analistas · clique para ver os analistas</small></h2>
    <table class="t c2-t"><thead><tr><th>Coordenador</th><th class="n">Meta</th><th class="n">Rec. MC</th><th class="n">Rec. CEF</th><th class="n">Recebido</th><th class="n">% meta</th><th class="n">Agendado</th><th class="n">Projeção</th><th class="n">Falta</th></tr></thead>
    <tbody>${coord}</tbody></table></section>`;
}

function analistas() {
  const C = C2.porCoord(RES).filter(g => !F.coord || g.coord === F.coord);
  const linha = a => `<tr class="lk" data-a="irAnalista" data-v="${esc(a.analista)}" title="Ver a relação deste analista"><td class="rot">${esc(a.analista)}<small>${esc([a.cargo, a.carteira].filter(Boolean).join(' · '))}</small></td>
    <td class="n">${a.meta ? fmt(a.meta) : '—'}</td><td class="n">${fmt(a.rec_mc)}<small>${fmt(a.rec_mc_saiu)} saiu</small></td><td class="n">${fmt(a.rec_cef)}<small>${fmt(a.n_cef)} saídas</small></td>
    <td class="n"><b>${fmt(a.rec)}</b></td><td class="n">${pc(a.pct)}</td><td class="n">${fmt(a.ag_mc)}<small>${fmt(a.n_ag_mc)}</small></td><td class="n">${fmt(a.ag_cef)}<small>${fmt(a.n_ag_cef)}</small></td>
    <td class="n">${fmt(a.proj)}</td><td class="n ${a.falta != null && a.falta < 0 ? 'bom' : ''}">${a.falta == null ? '—' : fmt(a.falta)}</td><td class="n">${fmt(a.desc)}<small>${pc(a.pct_desc)} do rec.</small></td></tr>`;
  const sub = g => `<tr class="sub"><td class="rot">${esc(g.coord)} <small>${g.n} analistas</small></td><td class="n">${g.meta ? fmt(g.meta) : '—'}</td><td class="n">${fmt(g.rec_mc)}</td><td class="n">${fmt(g.rec_cef)}</td><td class="n"><b>${fmt(g.rec)}</b></td><td class="n">${g.meta ? pc(g.rec / g.meta) : '—'}</td><td class="n">${fmt(g.ag_mc)}</td><td class="n">${fmt(g.ag_cef)}</td><td class="n">${fmt(g.proj)}</td><td class="n">${g.meta ? fmt(g.meta - g.proj) : '—'}</td><td class="n">${fmt(g.desc)}</td></tr>`;
  const coords = C2.porCoord(RES).map(g => g.coord);
  const semMeta = RES.analistas.filter(a => !a.meta && a.rec).length;
  $('#c2Analistas').innerHTML = `<div class="painel c2-filtros"><label class="campo">Coordenador<select id="c2Coord"><option value="">Todos</option>${coords.map(c => `<option ${c === F.coord ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select></label>
    <span class="mini">MC pelo dono do card (na carteira, o de hoje; se saiu, o da saída) · CEF pelo analista na saída · agendado e descumprido pelo dono do agendamento${semMeta ? ` · ${semMeta} com recebimento e sem meta no mês` : ''}</span></div>
    <div class="painel c2-tab"><table class="t c2-t c2-an"><thead><tr><th>Analista</th><th class="n">Meta</th><th class="n">Rec. MC</th><th class="n">Rec. CEF</th><th class="n">Recebido</th><th class="n">% meta</th><th class="n">Agend. MC</th><th class="n">Agend. CEF</th><th class="n">Projeção</th><th class="n">Falta</th><th class="n">Descumprido</th></tr></thead>
    <tbody>${C.map(g => sub(g) + g.analistas.map(linha).join('')).join('')}</tbody></table></div>`;
  $('#c2Coord').addEventListener('change', e => { F.coord = e.target.value; analistas() });
}

/* ---- relação filtrável: parcelas MC, saídas CEF, agendamentos */
const coordDe = nome => (RES.analistas.find(a => a.analista === nome) || {}).coord || '';
function linhasRel() {
  const q = sa(F.q);
  const base = x => (!q || sa(x.cliente + ' ' + x.venda + ' ' + x.card).includes(q)) && (!F.analista || x.analista === F.analista) && (!F.coord || coordDe(x.analista) === F.coord);
  if (REL === 'parc') return RES.parc.filter(x => base(x) && (!F.faixa || x.faixa === F.faixa)).sort((a, b) => b.pagamento.localeCompare(a.pagamento) || b.valor - a.valor);
  if (REL === 'cef') return RES.saidas.filter(x => base(x) && (F.cef === 'todas' || (F.cef === 'conta' ? x.conta : !x.conta && x.maior)) && (!F.nivel || x.nivel === F.nivel)).sort((a, b) => b.saiu_em.localeCompare(a.saiu_em) || b.maior - a.maior);
  return RES.ags.filter(x => base(x) && (F.ag === 'todos' || (F.ag === 'aberto' ? x.aberto : x.descumpriu)) && (!F.faixa || x.faixa === F.faixa) && (!F.nivel || x.nivel === F.nivel)).sort((a, b) => a.data.localeCompare(b.data) || b.valor - a.valor);
}
function relacao() {
  const L = linhasRel(); const soma = L.reduce((t, x) => t + (REL === 'cef' ? x.maior : x.valor), 0);
  const nomes = [...new Set(RES.analistas.map(a => a.analista))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
  const coords = C2.porCoord(RES).map(g => g.coord);
  const nAb = RES.ags.filter(x => x.aberto).length, nCef = RES.saidas.filter(x => x.conta).length;
  const sel = (id, lista, v, todos) => `<select id="${id}"><option value="">${todos}</option>${lista.map(x => `<option ${x === v ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select>`;
  const niveis = [...new Set((REL === 'cef' ? RES.saidas : RES.ags).map(x => x.nivel).filter(Boolean))].sort();
  const faixas = REL === 'parc' ? C2.FAIXAS : [...C2.FAIXAS, 'Em dia', 'Sem card na carteira'];
  const extra = REL === 'cef' ? `<label class="campo">Nível${sel('c2Niv', niveis, F.nivel, 'Todos')}</label><label class="campo">Mostrar<select id="c2Cef"><option value="conta" ${F.cef === 'conta' ? 'selected' : ''}>Contam como recebido</option><option value="fora" ${F.cef === 'fora' ? 'selected' : ''}>Com valor CEF e fora da conta</option><option value="todas" ${F.cef === 'todas' ? 'selected' : ''}>Todas as saídas do mês</option></select></label>`
    : REL === 'ag' ? `<label class="campo">Faixa${sel('c2Fx', faixas, F.faixa, 'Todas')}</label><label class="campo">Nível${sel('c2Niv', niveis, F.nivel, 'Todos')}</label><label class="campo">Mostrar<select id="c2Ag"><option value="aberto" ${F.ag === 'aberto' ? 'selected' : ''}>Em aberto</option><option value="desc" ${F.ag === 'desc' ? 'selected' : ''}>Descumpridos</option><option value="todos" ${F.ag === 'todos' ? 'selected' : ''}>Todos do mês</option></select></label>`
    : `<label class="campo">Faixa${sel('c2Fx', faixas, F.faixa, 'Todas')}</label>`;
  const cab = { parc: ['Cliente · venda', 'Analista', 'Situação', 'Parcela', 'Vencimento', 'Pagamento', 'Atraso', 'Faixa da venda', 'Valor pago'],
    cef: ['Cliente · venda', 'Analista', 'Saiu em', 'Motivo', 'Nível entrada → saída', 'Nível Caixa', 'CEF entrada', 'CEF saída', 'Conta'],
    ag: ['Cliente · venda', 'Analista', 'Tipo', 'Nível', 'Data combinada', 'Situação', 'Faixa do card', 'Valor combinado', 'Pago até a data'] }[REL];
  const tr = x => REL === 'parc' ? `<td><b>${esc(x.cliente)}</b><small>${esc(x.venda)}</small></td><td>${esc(nomeCurto(x.analista))}</td><td>${esc(x.situacao)}</td><td>${esc(x.tipo)} ${esc(x.parcela)}</td><td class="d">${br(x.vencimento)}</td><td class="d">${br(x.pagamento)}</td><td class="n">${fmt(x.atraso)}</td><td>${esc(x.faixa)}<small>maior ${fmt(x.maior_atraso)} dias</small></td><td class="n"><b>${f2(x.valor)}</b></td>`
    : REL === 'cef' ? `<td><b>${esc(x.cliente)}</b><small>${esc(x.venda)}</small></td><td>${esc(nomeCurto(x.analista))}</td><td class="d">${br(x.saiu_em)}</td><td>${esc(x.motivo)}</td><td>${esc(x.nivel_entrada)} → ${esc(x.nivel_saida)}<small>${esc(x.trajeto)}</small></td><td><b>${esc(x.nivel)}</b></td><td class="n">${f2(x.cef_entrada)}</td><td class="n">${f2(x.cef_saida)}</td><td>${x.conta ? `<span class="chip ok">${f2(x.maior)}</span>` : `<small>${esc(x.fora)}</small>`}</td>`
    : `<td><b>${esc(x.cliente)}</b><small>${esc(x.venda)}</small></td><td>${esc(nomeCurto(x.analista))}</td><td>${esc(x.tipo)}</td><td>${esc(x.nivel)}</td><td class="d">${br(x.data)}</td><td>${esc(x.situacao)}</td><td>${esc(x.faixa)}</td><td class="n"><b>${f2(x.valor)}</b></td><td class="n">${f2(x.pago)}</td>`;
  const filtro = F.q || F.analista || F.coord || F.faixa || F.nivel;
  $('#c2Relacao').innerHTML = `<div class="c2-sub" role="tablist">
      <button class="${REL === 'parc' ? 'on' : ''}" data-a="rel" data-v="parc">Parcelas MC <i>${fmt(RES.parc.length)}</i></button>
      <button class="${REL === 'cef' ? 'on' : ''}" data-a="rel" data-v="cef">Saídas CEF <i>${fmt(nCef)}</i></button>
      <button class="${REL === 'ag' ? 'on' : ''}" data-a="rel" data-v="ag">Agendamentos <i>${fmt(nAb)} em aberto</i></button></div>
    <div class="painel c2-filtros">
      <label class="campo c2-q">Cliente, venda ou card<input id="c2Q" type="search" value="${esc(F.q)}" placeholder="ex.: 0125V" autocomplete="off"></label>
      <label class="campo">Coordenador${sel('c2RCoord', coords, F.coord, 'Todos')}</label>
      <label class="campo">Analista${sel('c2An', nomes, F.analista, 'Todos')}</label>${extra}
      <button class="btn lk" data-a="limpar" ${filtro ? '' : 'hidden'}>Limpar filtros</button></div>
    <div class="c2-conta"><b class="num">${fmt(L.length)}</b> ${REL === 'parc' ? 'parcelas' : REL === 'cef' ? 'saídas' : 'agendamentos'} · <b class="num">${f2(soma)}</b>${filtro ? ' <span class="chip az">filtrado</span>' : ''}${L.length > LIM_TELA ? ` · mostrando as ${fmt(LIM_TELA)} primeiras; o Excel leva todas` : ''}</div>
    <div class="painel c2-tab"><table class="t c2-rel"><thead><tr>${cab.map((h, i) => `<th class="${/Valor|CEF |Atraso|Pago/.test(h) ? 'n' : ''}">${h}</th>`).join('')}</tr></thead>
    <tbody>${L.slice(0, LIM_TELA).map(x => `<tr>${tr(x)}</tr>`).join('') || `<tr><td colspan="${cab.length}" class="vazio">Nada com estes filtros.</td></tr>`}</tbody></table></div>`;
  $('#c2ExpTelaN').textContent = `${fmt(L.length)} linhas de ${REL === 'parc' ? 'parcelas MC' : REL === 'cef' ? 'saídas CEF' : 'agendamentos'}, com os filtros de agora`;
  const on = (id, k, ev = 'change') => { const el = $('#' + id); if (el) el.addEventListener(ev, e => { F[k] = e.target.value; relacao() }) };
  on('c2RCoord', 'coord'); on('c2An', 'analista'); on('c2Fx', 'faixa'); on('c2Niv', 'nivel'); on('c2Cef', 'cef'); on('c2Ag', 'ag');
  let _q; $('#c2Q').addEventListener('input', e => { clearTimeout(_q); _q = setTimeout(() => { F.q = e.target.value; relacao(); const i = $('#c2Q'); i.focus(); i.setSelectionRange(i.value.length, i.value.length) }, 200) });
}
function irRel(rel, f) { Object.assign(F, { q: '', coord: '', analista: '', faixa: '', nivel: '', cef: 'conta', ag: 'aberto' }, f); REL = rel; VISTA = 'relacao'; pinta(); RAIZ.querySelector('#c2Abas').scrollIntoView({ block: 'start', behavior: 'smooth' }) }

/* ================================================================ metas e regras (admin da área grava) */
let RASC = null;
function regrasAbre() { const b = $('#c2Regras'); if (!b.hidden) { b.hidden = true; return } RASC = C2.regras(GRAV); b.hidden = false; regrasPinta(); b.scrollIntoView({ block: 'start', behavior: 'smooth' }) }
function regrasPinta() {
  const box = $('#c2Regras'); const pode = !!(SRV && SRV.pode_editar); const R = RASC || C2.regras(GRAV);
  const ym = RES ? RES.ym : new Date().toISOString().slice(0, 7);
  const m = R.meses[ym] || {}; const an = m.analistas || {};
  const nomes = [...new Set([...Object.keys(an), ...(RES ? RES.analistas.map(a => a.analista).filter(n => n !== '(sem analista)') : [])])].sort((a, b) => a.localeCompare(b, 'pt-BR'));
  const dis = pode ? '' : 'disabled';
  const ant = Object.keys(R.meses).filter(k => k < ym).sort().pop();
  const auto = RES ? C2.diasUteis(RES.dia, R.feriados) : '';
  const inp = (k, v, tipo = 'number', extra = '') => `<input ${dis} data-r="${k}" type="${tipo}" value="${esc(v ?? '')}" ${extra}>`;
  const opt = (L, v) => L.map(x => `<option ${x === (v || '') ? 'selected' : ''} value="${esc(x)}">${esc(x || '—')}</option>`).join('');
  box.innerHTML = `<div class="c2-rg-cab"><h2>Metas e regras · ${C2.nomeMes(ym)} de ${ym.slice(0, 4)}</h2><button class="btn sec sm" data-a="regras">Fechar</button></div>
    <p class="mini">${pode ? 'Você pode editar (admin da Cobrança 2). Toda gravação fica no histórico.' : 'Só leitura: quem grava é o admin da Cobrança 2.'}${SRV && SRV.erro ? ' <span class="chip w">' + esc(SRV.erro) + ' · valendo o padrão</span>' : ''}
      ${SRV && SRV.versao ? ` Versão ${SRV.versao}, gravada${SRV.por ? ' por ' + esc(primeiro(SRV.por.split('@')[0])) : ''}${SRV.em ? ' em ' + brh(SRV.em.replace('T', ' ')) : ''}.` : ' Nada gravado ainda: valem os padrões do código.'}</p>
    <div class="c2-rg-grade">
      <label class="campo">Meta MC do mês${inp('m.meta_mc', m.meta_mc ?? R.meta_mc)}</label>
      <label class="campo">Meta CEF do mês${inp('m.meta_cef', m.meta_cef ?? R.meta_cef)}</label>
      <label class="campo">Corte CEF (saídas a partir de)${inp('m.corte_cef', m.corte_cef || ym + '-01', 'date')}</label>
      <label class="campo">Dias úteis restantes<span class="mini">vazio = conta sozinho (${auto})</span>${inp('m.dias_uteis', m.dias_uteis ?? '', 'number', 'min="0" max="23" placeholder="' + auto + '"')}</label>
      <label class="campo">Quebra sobre o agendado (%)${inp('quebra', Math.round(R.quebra * 1000) / 10, 'number', 'step="0.5" min="0" max="100"')}</label>
    </div>
    <h3>Metas por analista <small>${ant ? `<button class="btn lk sm" data-a="copiaMes" data-v="${ant}" ${dis}>copiar de ${C2.nomeMes(ant)}</button>` : ''}</small></h3>
    <div class="c2-tab"><table class="t c2-t c2-rg-an"><thead><tr><th>Analista</th><th>Coordenador</th><th>Cargo</th><th>Carteira</th><th class="n">Meta MC</th><th class="n">Meta CEF</th></tr></thead><tbody>
    ${nomes.map(n => { const a = an[n] || {}; const k = 'a.' + encodeURIComponent(n);
      return `<tr><td class="rot">${esc(n)}</td><td><input ${dis} data-r="${k}.coord" value="${esc(a.coord || '')}" placeholder="${esc(RES ? (RES.analistas.find(x => x.analista === n) || {}).coord || '' : '')}"></td>
        <td><select ${dis} data-r="${k}.cargo">${opt(['', 'JUNIOR', 'PLENO', 'SENIOR'], a.cargo)}</select></td><td><select ${dis} data-r="${k}.carteira">${opt(['', 'MC', 'PRONTO', 'ROTINA'], a.carteira)}</select></td>
        <td class="n"><input ${dis} data-r="${k}.meta_mc" type="number" value="${esc(a.meta_mc ?? '')}"></td><td class="n"><input ${dis} data-r="${k}.meta_cef" type="number" value="${esc(a.meta_cef ?? '')}"></td></tr>` }).join('')}</tbody></table></div>
    <p class="mini">Coordenador vazio = o gestor da aba Produtividade do CRM. A meta do analista só aparece na visão por analista; o painel usa a meta do mês.</p>
    <div class="c2-rg-grade c2-rg-l">
      <label class="campo">Saídas que não contam como recebimento CEF <span class="mini">uma por linha, como vem no CRM</span><textarea ${dis} data-r="nao_paga" rows="3">${esc(R.nao_paga.join('\n'))}</textarea></label>
      <label class="campo">Feriados (dias úteis) <span class="mini">AAAA-MM-DD, um por linha</span><textarea ${dis} data-r="feriados" rows="3">${esc(R.feriados.join('\n'))}</textarea></label>
    </div>
    ${pode ? `<div class="c2-linha"><label class="campo c2-q">Motivo da mudança<input id="c2Motivo" placeholder="ex.: metas de janeiro"></label><button class="btn" data-a="salvaRegras">Gravar</button><button class="btn ghost" data-a="regras">Cancelar</button></div>` : ''}
    ${SRV && SRV.hist && SRV.hist.length ? `<h3>Histórico</h3><ul class="c2-hist">${SRV.hist.map(h => `<li><b>v${h.versao}</b> ${brh((h.em || '').replace('T', ' '))} · ${esc(primeiro(String(h.por || '').split('@')[0]))}${h.motivo ? ' · ' + esc(h.motivo) : ''}</li>`).join('')}</ul>` : ''}`;
  box.querySelectorAll('[data-r]').forEach(el => el.addEventListener('change', () => regrasLe(el, ym)));
}
function regrasLe(el, ym) {
  const R = RASC; const k = el.dataset.r, v = el.value;
  const nn = x => x === '' || x == null ? null : Number(x);
  const M = R.meses[ym] = R.meses[ym] || {};
  if (k === 'quebra') R.quebra = Math.max(0, Math.min(1, (nn(v) || 0) / 100));
  else if (k === 'nao_paga' || k === 'feriados') R[k] = v.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
  else if (k.startsWith('m.')) { const c = k.slice(2); const x = c === 'corte_cef' ? v || null : nn(v); if (x == null) delete M[c]; else M[c] = x }
  else if (k.startsWith('a.')) { const [, n, c] = k.split('.'); const nome = decodeURIComponent(n); M.analistas = M.analistas || {}; const a = M.analistas[nome] = M.analistas[nome] || {};
    const x = /meta/.test(c) ? nn(v) : v; if (x == null || x === '') delete a[c]; else a[c] = x; if (!Object.keys(a).length) delete M.analistas[nome] }
}
async function regrasGrava() {
  const motivo = ($('#c2Motivo') || {}).value || '';
  try {
    const r = await CTX.rpc('bc_regras_salvar', { p_area: AREA, p_regras: RASC, p_versao: (SRV && SRV.versao) || 0, p_motivo: motivo });
    CTX.toast('<b>Metas e regras gravadas</b>' + (r && r.versao ? ' · versão ' + r.versao : ''));
    $('#c2Regras').hidden = true; await lerRegras();
  } catch (e) { CTX.toast('<b>Não gravou</b> · ' + esc(/conflito/.test(e.message) ? 'outra pessoa gravou antes: feche, abra de novo e refaça.' : e.message), 1) }
}

/* ================================================================ PDF (padrão executivo: vinho, Space Grotesk + Inter, A4 paisagem) */
function pdf() {
  const r = RES; if (!r) return;
  if (!r.ok) { CTX.toast('As contas não fecham: o PDF fica bloqueado.', 1); return }
  const mc = r.mc, cef = r.cef, t = r.total, C = C2.porCoord(r);
  const k = (n, rot, ctx, cls = '') => `<div class="kpi ${cls}"><div class="kn">${n}</div><div class="kc">${ctx}</div><div class="kr">${rot}</div></div>`;
  const vq = (n, b) => `${fmt(n)}<small>${b ? pc(n / b) : ''}</small>`;
  const bloco = (b, nAg) => `<div class="kpis k4">${k(vq(b.rec, b.meta), 'Recebido', 'da meta de ' + fmt(b.meta))}${k(fmt(b.ag), 'Agendado', fmt(nAg) + ' em aberto')}${k(vq(b.projQ, b.meta), 'Projeção com quebra', 'quebra de ' + pc(r.R.quebra) + ' no agendado')}${k(fmt(Math.abs(b.falta)), b.falta > 0 ? 'Falta' : 'Acima da meta', fmt(b.meta_dia) + ' por dia útil', b.falta > 0 ? 'crit' : '')}</div>`;
  const agT = mc.aging.map(x => { const ext = !C2.FAIXAS.includes(x.faixa); return `<tr${ext ? ' class="ref"' : ''}><th class="rot">${esc(x.faixa)}</th><td>${ext ? '—' : vq(x.rec, mc.rec)}</td><td>${ext ? '—' : fmt(x.n_parc)}</td><td>${fmt(x.ag)}</td><td>${fmt(x.n_ag)}</td><td>${fmt(x.rec + x.ag)}</td></tr>` }).join('');
  const nvT = cef.niveis.map(x => `<tr><th class="rot">${esc(x.nivel)}</th><td>${vq(x.rec, cef.rec)}</td><td>${fmt(x.n_clientes)}</td><td>${fmt(x.ag)}</td><td>${fmt(x.n_ag)}</td><td>${fmt(x.rec + x.ag)}</td></tr>`).join('')
    + cef.grupos.map(g => `<tr class="sub"><th class="rot">${esc(g.nome)}</th><td>${vq(g.rec, cef.rec)}</td><td>${fmt(g.n_clientes)}</td><td>${fmt(g.ag)}</td><td>${fmt(g.n_ag)}</td><td>${fmt(g.rec + g.ag)}</td></tr>`).join('');
  const cT = C.map(g => `<tr><th class="rot">${esc(g.coord)}</th><td>${g.n}</td><td>${g.meta ? fmt(g.meta) : '—'}</td><td>${fmt(g.rec_mc)}</td><td>${fmt(g.rec_cef)}</td><td><b>${fmt(g.rec)}</b></td><td>${g.meta ? pc(g.rec / g.meta) : '—'}</td><td>${fmt(g.ag_mc + g.ag_cef)}</td><td>${fmt(g.proj)}</td><td>${g.meta ? fmt(g.meta - g.proj) : '—'}</td><td>${fmt(g.desc)}</td></tr>`).join('');
  const sT = k2 => C.reduce((s, g) => s + g[k2], 0);
  const linCoord = g => `<tr class="sub"><th class="rot">${esc(g.coord)}</th><td></td><td>${g.meta ? fmt(g.meta) : '—'}</td><td>${fmt(g.rec_mc)}</td><td>${fmt(g.rec_cef)}</td><td><b>${fmt(g.rec)}</b></td><td>${g.meta ? pc(g.rec / g.meta) : '—'}</td><td>${fmt(g.ag_mc)}</td><td>${fmt(g.ag_cef)}</td><td>${fmt(g.proj)}</td><td>${g.meta ? fmt(g.meta - g.proj) : '—'}</td><td>${fmt(g.desc)}</td></tr>`;
  const linAn = a => `<tr><th class="rot in">${esc(a.analista)}</th><td>${esc([a.cargo, a.carteira].filter(Boolean).join(' · '))}</td><td>${a.meta ? fmt(a.meta) : '—'}</td><td>${fmt(a.rec_mc)}</td><td>${fmt(a.rec_cef)}</td><td><b>${fmt(a.rec)}</b></td><td>${pc(a.pct)}</td><td>${fmt(a.ag_mc)}</td><td>${fmt(a.ag_cef)}</td><td>${fmt(a.proj)}</td><td>${a.falta == null ? '—' : fmt(a.falta)}</td><td>${fmt(a.desc)}</td></tr>`;
  /* analistas em quantas folhas precisar (34 linhas por folha); coordenador que continua na folha seguinte repete a linha dele */
  const POR = 34, pags = [[]];
  for (const g of C) { let i = 0;
    while (i < g.analistas.length || i === 0) {
      let pg = pags[pags.length - 1]; if (pg.length + 2 > POR) { pags.push([]); pg = pags[pags.length - 1] }
      pg.push(linCoord(g).replace('</th>', i ? ' <small>(continua)</small></th>' : '</th>'));
      while (i < g.analistas.length && pg.length < POR) pg.push(linAn(g.analistas[i++]));
      if (!g.analistas.length) break;
    } }
  const nPag = 1 + pags.length;
  const rod = `Cobrança · Recebimentos de ${r.mes} · posição do CRM ${brh(r.posicao)} · valores em R$`;
  const cabF = (sec, tit) => `<header class="cab"><div class="marca"><img src="assets/logos/metrocasa.png" alt=""><span>OPERAÇÕES — PEDRO AQUINO</span></div><div class="tit"><div class="sec">${sec}</div><h2>${tit}</h2></div></header>`;
  const html = `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><title>METROCASA_COBRANCA_RECEBIMENTOS_${r.dia}</title><style>
  @font-face{font-family:Inter;font-weight:400;src:url(assets/fonts/inter-latin-400-normal.woff2) format('woff2')}
  @font-face{font-family:Inter;font-weight:500;src:url(assets/fonts/inter-latin-500-normal.woff2) format('woff2')}
  @font-face{font-family:Inter;font-weight:600;src:url(assets/fonts/inter-latin-600-normal.woff2) format('woff2')}
  @font-face{font-family:'Space Grotesk';font-weight:600;src:url(assets/fonts/space-grotesk-latin-600-normal.woff2) format('woff2')}
  @font-face{font-family:'Space Grotesk';font-weight:700;src:url(assets/fonts/space-grotesk-latin-700-normal.woff2) format('woff2')}
  :root{--vinho:#5C0A10;--vermelho:#C41420;--rosa:#F8E8E9;--rosa-linha:#EFD2D4;--tinta:#1A1416;--grafite:#6B6065}
  @page{size:A4 landscape;margin:0}*{box-sizing:border-box}html,body{margin:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}
  body{font:400 8pt Inter,sans-serif;color:var(--tinta);font-variant-numeric:tabular-nums;counter-reset:folha}
  .folha{width:297mm;height:210mm;padding:9mm 10mm 8mm;position:relative;overflow:hidden;display:flex;flex-direction:column;page-break-after:always;counter-increment:folha}
  .cab{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:.6mm solid var(--vinho);padding-bottom:2mm;margin-bottom:3mm}
  .marca img{height:8.5mm;display:block}.marca span{font:500 6.5pt Inter;letter-spacing:.12em;color:var(--grafite);display:block;margin-top:1mm}
  .tit{text-align:right}.sec{font:600 6.8pt Inter;letter-spacing:.1em;text-transform:uppercase;color:var(--vermelho)}.tit h2{margin:0;font:700 17pt 'Space Grotesk';letter-spacing:-.02em;color:var(--vinho)}
  .kpis{display:grid;gap:2mm;margin-bottom:2.5mm}.k4{grid-template-columns:repeat(4,1fr)}.k3{grid-template-columns:repeat(3,1fr)}
  .kpi{background:var(--rosa);border-top:.8mm solid var(--vinho);padding:1.6mm 2mm}.kpi.crit{border-top-color:var(--vermelho)}.kpi.crit .kn{color:var(--vermelho)}
  .kn{font:700 15pt 'Space Grotesk';letter-spacing:-.02em;color:var(--vinho);line-height:1.05}.kn small{font-size:.5em;color:var(--grafite);margin-left:1.2mm}
  .big .kn{font-size:19pt}.kc{font-size:6.4pt;color:var(--grafite);margin-top:.6mm}.kr{font:600 6.3pt Inter;letter-spacing:.08em;text-transform:uppercase;color:var(--tinta);margin-top:.6mm}
  .cols2{display:grid;grid-template-columns:1fr 1fr;gap:5mm}
  h3{font:700 9.6pt 'Space Grotesk';color:var(--vinho);margin:1mm 0 1.4mm}h3 span{font:400 6.8pt Inter;color:var(--grafite);margin-left:2mm}
  table{width:100%;border-collapse:collapse}th,td{padding:.75mm 1.2mm;text-align:center}thead th{font:600 6.1pt Inter;letter-spacing:.08em;text-transform:uppercase;color:var(--grafite);border-bottom:.4mm solid var(--vinho)}
  td{border-bottom:.2mm solid var(--rosa-linha)}td small{font-size:.68em;color:var(--grafite);margin-left:1mm}
  th.rot{text-align:left;font:600 7.6pt 'Space Grotesk';white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:62mm;border-bottom:.2mm solid var(--rosa-linha)}th.rot.in{font-weight:500;padding-left:4mm}
  tr.sub td,tr.sub th{background:#FBF1F2;font-weight:600}tr.tot td,tr.tot th{background:var(--rosa);font-weight:700;border-top:.4mm solid var(--vinho)}tr.ref td,tr.ref th{background:#F6F3F4;color:var(--grafite)}
  .den td,.den th{padding:.5mm 1.2mm;font-size:6.6pt}.den th.rot{font-size:6.8pt}
  .nota{font-size:6.6pt;color:var(--grafite);margin-top:auto;padding-top:1.5mm;line-height:1.35}
  .rod{display:flex;justify-content:space-between;font:500 6.5pt Inter;letter-spacing:.06em;text-transform:uppercase;color:var(--grafite);border-top:.3mm solid var(--rosa-linha);padding-top:1.2mm;margin-top:1.5mm}
  .rod .pg::after{content:counter(folha) " / ${nPag}"}
  </style></head><body>
  <section class="folha">${cabF('Cobrança · posição ' + brh(r.posicao), 'Recebimentos de ' + r.mes)}
    <div class="kpis k4 big">${k(vq(t.rec, t.meta), 'Recebido MC + CEF', 'meta de ' + fmt(t.meta))}${k(fmt(t.ag), 'Agendado em aberto', 'MC ' + fmt(mc.ag) + ' · CEF ' + fmt(cef.ag))}${k(vq(t.projQ, t.meta), 'Projeção com quebra', 'quebra de ' + pc(r.R.quebra) + ' no agendado')}${k(fmt(Math.abs(t.falta)), t.falta > 0 ? 'Falta para a meta' : 'Acima da meta', fmt(r.du) + ' dias úteis até o fim do mês', t.falta > 0 ? 'crit' : '')}</div>
    <div class="cols2">
      <div><h3>Metrocasa<span>parcelas pagas no mês · ${fmt(mc.n_parc)} parcelas de ${fmt(mc.n_vendas)} vendas</span></h3>${bloco(mc, mc.n_ag)}
        <table><thead><tr><th style="text-align:left">Faixa (dias)</th><th>Recebido</th><th>Parcelas</th><th>Agendado</th><th>Qtd</th><th>Rec. + agend.</th></tr></thead><tbody>${agT}
        <tr class="tot"><th class="rot">Total</th><td>${fmt(mc.rec)}</td><td>${fmt(mc.n_parc)}</td><td>${fmt(mc.ag)}</td><td>${fmt(mc.n_ag)}</td><td>${fmt(mc.proj)}</td></tr></tbody></table></div>
      <div><h3>Caixa<span>dívida CEF que saiu da carteira desde ${br(r.M.corte_cef)} · ${fmt(cef.n_clientes)} clientes</span></h3>${bloco(cef, cef.n_ag)}
        <table><thead><tr><th style="text-align:left">Nível</th><th>Recebido</th><th>Clientes</th><th>Agendado</th><th>Qtd</th><th>Rec. + agend.</th></tr></thead><tbody>${nvT}
        <tr class="tot"><th class="rot">Total</th><td>${fmt(cef.rec)}</td><td>${fmt(cef.n_clientes)}</td><td>${fmt(cef.ag)}</td><td>${fmt(cef.n_ag)}</td><td>${fmt(cef.proj)}</td></tr></tbody></table></div>
    </div>
    <h3 style="margin-top:2.5mm">Por coordenador<span>meta = soma das metas dos analistas</span></h3>
    <table class="den"><thead><tr><th style="text-align:left">Coordenador</th><th>Analistas</th><th>Meta</th><th>Rec. MC</th><th>Rec. CEF</th><th>Recebido</th><th>% meta</th><th>Agendado</th><th>Projeção</th><th>Falta</th><th>Descumprido</th></tr></thead>
    <tbody>${cT}<tr class="tot"><th class="rot">Total</th><td>${fmt(sT('n'))}</td><td>${fmt(sT('meta'))}</td><td>${fmt(sT('rec_mc'))}</td><td>${fmt(sT('rec_cef'))}</td><td>${fmt(sT('rec'))}</td><td>${sT('meta') ? pc(sT('rec') / sT('meta')) : '—'}</td><td>${fmt(sT('ag_mc') + sT('ag_cef'))}</td><td>${fmt(sT('proj'))}</td><td>${sT('meta') ? fmt(sT('meta') - sT('proj')) : '—'}</td><td>${fmt(sT('desc'))}</td></tr></tbody></table>
    <p class="nota">MC: valor pago das parcelas com pagamento no mês; faixa pelo maior atraso (pagamento − vencimento) entre as parcelas pagas da venda. CEF: maior valor Caixa (entrada ou saída) das vendas que saíram da carteira desde ${br(r.M.corte_cef)}; saída em nível só MC (B6/B8) conta no nível Caixa da entrada; distrato, envio à Recompra e saída por regra com dívida não contam. Agendado: em aberto no CRM (MC aguardando o dia; CEF aguardando o dia ou o resultado). Projeção com quebra = recebido + agendado × ${pc(1 - r.R.quebra)}. Descumprido = agendamentos do mês descumpridos (valor combinado).</p>
    <footer class="rod"><span>${rod}</span><span class="pg"></span></footer></section>
  ${pags.map(L => `<section class="folha">${cabF('Cobrança · posição ' + brh(r.posicao), 'Recebimentos por analista')}
    <table class="den"><thead><tr><th style="text-align:left">Coordenador · analista</th><th>Cargo · carteira</th><th>Meta</th><th>Rec. MC</th><th>Rec. CEF</th><th>Recebido</th><th>% meta</th><th>Agend. MC</th><th>Agend. CEF</th><th>Projeção</th><th>Falta</th><th>Descumprido</th></tr></thead><tbody>${L.join('')}</tbody></table>
    <p class="nota">MC pelo dono do card (na carteira, o analista de hoje; se saiu, o da saída). CEF pelo analista na saída. Agendado e descumprido pelo dono do agendamento. Projeção = recebido + agendado (sem quebra); falta = meta − projeção.</p>
    <footer class="rod"><span>${rod}</span><span class="pg"></span></footer></section>`).join('')}</body></html>`;
  let fr = document.getElementById('c2PdfFrame'); if (fr) fr.remove();
  fr = document.createElement('iframe'); fr.id = 'c2PdfFrame'; fr.title = 'PDF'; fr.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden';
  document.body.appendChild(fr);
  fr.addEventListener('load', () => { const w = fr.contentWindow; (w.document.fonts ? w.document.fonts.ready : Promise.resolve()).then(() => setTimeout(() => { w.focus(); w.print() }, 150)) }, { once: true });
  fr.srcdoc = html;
}

/* ================================================================ Excel (padrão Data & Export: vinho no título, vermelho no que é calculado) */
let _xl = null;
const exceljs = () => window.ExcelJS ? Promise.resolve() : (_xl ||= new Promise((ok, erro) => { const s = document.createElement('script'); s.src = 'https://cdn.jsdelivr.net/npm/exceljs@4.4.0/dist/exceljs.min.js'; s.onload = ok; s.onerror = () => { _xl = null; erro(new Error('O gerador de Excel não carregou (sem internet?).')) }; document.head.appendChild(s) }));
async function exporta(tudo) {
  $('#c2Menu').hidden = true; const r = RES; if (!r) return;
  if (!r.ok) { CTX.toast('As contas não fecham: a exportação fica bloqueada.', 1); return }
  try { await exceljs() } catch (e) { CTX.toast(esc(e.message), 1); return }
  const wb = new ExcelJS.Workbook(); wb.creator = CTX.email || 'Base Central';
  const VINHO = 'FF5C0A10', VERM = 'FFC41420', ROSA = 'FFF8E8E9', MOE = '#,##0.00', INT = '#,##0', PCT = '0.0%';
  const aba = (nome, cols, calc = []) => { const ws = wb.addWorksheet(nome);
    ws.columns = cols.map(([h, w, f]) => ({ header: h, width: w, style: f ? { numFmt: f } : {} }));
    const h = ws.getRow(1); h.font = { bold: true, color: { argb: 'FFFFFFFF' } }; h.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: VINHO } }; h.alignment = { vertical: 'middle', wrapText: true }; h.height = 30;
    ws.views = [{ state: 'frozen', ySplit: 1 }]; ws.autoFilter = { from: { row: 1, column: 1 }, to: { row: 1, column: cols.length } };
    for (const i of calc) ws.getColumn(i).font = { color: { argb: VERM } };
    return ws };
  const destaca = row => { row.font = { bold: true }; row.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: ROSA } } };
  const dt = s => s ? new Date(Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10))) : null;
  const agora = new Date();
  const colsParc = [['Cliente', 34], ['Venda', 26], ['Card', 9], ['Situação', 11], ['Analista', 30], ['Coordenador', 30], ['Negociação', 16], ['Tipo', 8], ['Parcela', 8], ['Vencimento', 12, 'dd/mm/yyyy'], ['Pagamento', 12, 'dd/mm/yyyy'], ['Atraso (dias)', 10, INT], ['Maior atraso da venda', 12, INT], ['Faixa da venda', 14], ['Valor da parcela', 14, MOE], ['Correção', 11, MOE], ['Juros', 11, MOE], ['Multa', 11, MOE], ['Desconto', 11, MOE], ['Valor pago', 14, MOE], ['Cedida ao CRI', 10]];
  const linParc = x => [x.cliente, x.venda, x.card, x.situacao, x.analista, coordDe(x.analista), x.negociacao, x.tipo, x.parcela, dt(x.vencimento), dt(x.pagamento), x.atraso, x.maior_atraso, x.faixa, x.valor_parcela, x.correcao, x.juros, x.multa, x.desconto, x.valor, x.cri];
  const colsCef = [['Cliente', 34], ['Cód. pessoa', 11], ['Venda', 26], ['Card', 9], ['Analista na saída', 30], ['Coordenador', 30], ['Saiu em', 12, 'dd/mm/yyyy'], ['Motivo da saída', 30], ['Nível na entrada', 9], ['Nível na saída', 9], ['Trajeto de nível', 26], ['Nível Caixa', 9], ['CEF na entrada', 13, MOE], ['CEF na saída', 13, MOE], ['Maior CEF', 13, MOE], ['Conta como recebido', 10], ['Por que não conta', 34]];
  const linCef = x => [x.cliente, x.cod_pessoa, x.venda, x.card, x.analista, coordDe(x.analista), dt(x.saiu_em), x.motivo, x.nivel_entrada, x.nivel_saida, x.trajeto, x.nivel, x.cef_entrada, x.cef_saida, x.maior, x.conta ? 'SIM' : 'NÃO', x.fora];
  const colsAg = [['Cliente', 34], ['Venda', 26], ['Card', 9], ['Analista', 30], ['Coordenador', 30], ['Gestor responsável', 26], ['MC ou CEF', 9], ['Nível (hoje)', 9], ['Agendado em', 12, 'dd/mm/yyyy'], ['Data combinada', 12, 'dd/mm/yyyy'], ['Situação', 22], ['Em aberto', 10], ['Descumpriu', 10], ['Faixa do card', 16], ['Parcelas', 12], ['Valor combinado', 14, MOE], ['Pago até a data', 14, MOE]];
  const linAg = x => [x.cliente, x.venda, x.card, x.analista, coordDe(x.analista), x.gestor, x.tipo, x.nivel, dt(x.agendado_em), dt(x.data), x.situacao, x.aberto || '', x.descumpriu ? 'SIM' : '', x.faixa, x.parcelas, x.valor, x.pago];
  let nome, linhas;
  if (!tudo) {
    const L = linhasRel(); const [cols, lin, t] = REL === 'parc' ? [colsParc, linParc, 'Parcelas MC'] : REL === 'cef' ? [colsCef, linCef, 'Saídas CEF'] : [colsAg, linAg, 'Agendamentos'];
    const ws = aba(t, cols, REL === 'parc' ? [12, 13, 14] : REL === 'cef' ? [12, 15, 16, 17] : [12, 13, 14]); for (const x of L) ws.addRow(lin(x));
    if (ws.rowCount - 1 !== L.length) { CTX.toast('A exportação não bateu com a tela; nada foi gerado.', 1); return }
    linhas = L.length; nome = `METROCASA_COBRANCA2_${REL === 'parc' ? 'PARCELAS_MC' : REL === 'cef' ? 'SAIDAS_CEF' : 'AGENDAMENTOS'}`;
    const wr = wb.addWorksheet('Sobre'); wr.columns = [{ width: 26 }, { width: 80 }];
    [['Relação', t], ['Posição do CRM', brh(r.posicao)], ['Filtros', [F.q && 'busca: ' + F.q, F.coord && 'coordenador: ' + F.coord, F.analista && 'analista: ' + F.analista, F.faixa && 'faixa: ' + F.faixa, F.nivel && 'nível: ' + F.nivel, REL === 'cef' && 'mostrar: ' + F.cef, REL === 'ag' && 'mostrar: ' + F.ag].filter(Boolean).join(' · ') || 'nenhum'], ['Linhas', L.length], ['Exportado em', agoraTxt(agora)], ['Exportado por', CTX.email || '—'], ['Versão', 'Cobrança 2 ' + VERSAO_MOD]].forEach(x => wr.addRow(x));
  } else {
    const mc = r.mc, cef = r.cef, t = r.total;
    const wr = wb.addWorksheet('Resumo'); wr.columns = [{ width: 36 }, { width: 18, style: { numFmt: MOE } }, { width: 18, style: { numFmt: MOE } }, { width: 18, style: { numFmt: MOE } }];
    wr.addRow([`Recebimentos de ${r.mes} · Cobrança · Metrocasa`]).font = { bold: true, size: 14, color: { argb: VINHO } };
    [['Posição do CRM (gerado em)', brh(r.posicao)], ['Origem', ORIG.como + (ORIG.arquivos ? ' · ' + ORIG.arquivos.join(' + ') : '')], ['Corte CEF (saídas a partir de)', br(r.M.corte_cef)], ['Quebra sobre o agendado', pc(r.R.quebra)], ['Dias úteis até o fim do mês', r.du], ['Exportado em', agoraTxt(agora)], ['Exportado por', CTX.email || '—'], ['Versão', 'Cobrança 2 ' + VERSAO_MOD]].forEach(x => wr.addRow(x));
    wr.addRow([]); const h = wr.addRow(['Indicador', 'Metrocasa', 'Caixa', 'Total']); h.font = { bold: true, color: { argb: 'FFFFFFFF' } }; h.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: VINHO } };
    [['Recebido', mc.rec, cef.rec, t.rec], ['Agendado em aberto', mc.ag, cef.ag, t.ag], ['Projeção (recebido + agendado)', mc.proj, cef.proj, t.proj], ['Projeção com quebra', mc.projQ, cef.projQ, t.projQ], ['Meta', mc.meta, cef.meta, t.meta], ['Falta (meta − projeção com quebra)', mc.falta, cef.falta, t.falta], ['Meta por dia útil sem agendamento', mc.meta_dia, cef.meta_dia, null]].forEach(x => wr.addRow(x));
    wr.addRow([]); const hp = wr.addRow(['Prova (as partes somam o todo)', 'Soma das partes', 'Total', 'Fecha']); hp.font = { bold: true };
    for (const p of r.prova) wr.addRow([p.nome, p.a, p.b, p.ok ? 'SIM' : 'NÃO']);
    wr.addRow([]); wr.addRow(['Linhas lidas por aba']).font = { bold: true };
    for (const F_ of C2.FONTES) wr.addRow([F_.nome, r.linhas[F_.f]]).getCell(2).numFmt = INT;
    const wa = aba('MC por faixa', [['Faixa (dias)', 22], ['Recebido', 15, MOE], ['% do recebido', 11, PCT], ['Parcelas', 10, INT], ['Vendas', 10, INT], ['Agendado', 15, MOE], ['Qtd agendada', 10, INT], ['Recebido + agendado', 16, MOE]], [3, 8]);
    for (const x of mc.aging) wa.addRow([x.faixa, x.rec, mc.rec ? x.rec / mc.rec : 0, x.n_parc, x.n_vendas, x.ag, x.n_ag, x.rec + x.ag]);
    destaca(wa.addRow(['Total', mc.rec, 1, mc.n_parc, mc.n_vendas, mc.ag, mc.n_ag, mc.proj]));
    const wn = aba('CEF por nível', [['Nível', 16], ['Recebido', 15, MOE], ['% do recebido', 11, PCT], ['Saídas', 10, INT], ['Clientes', 10, INT], ['Agendado', 15, MOE], ['Qtd agendada', 10, INT], ['Recebido + agendado', 16, MOE]], [3, 8]);
    for (const x of cef.niveis) wn.addRow([x.nivel, x.rec, cef.rec ? x.rec / cef.rec : 0, x.n_saidas, x.n_clientes, x.ag, x.n_ag, x.rec + x.ag]);
    for (const g of cef.grupos) { const row = wn.addRow(['Subtotal ' + g.nome, g.rec, cef.rec ? g.rec / cef.rec : 0, g.n_saidas, g.n_clientes, g.ag, g.n_ag, g.rec + g.ag]); row.font = { italic: true } }
    destaca(wn.addRow(['Total', cef.rec, 1, cef.n_saidas, cef.n_clientes, cef.ag, cef.n_ag, cef.proj]));
    const wn2 = aba('Por analista', [['Coordenador', 30], ['Analista', 32], ['Cargo', 9], ['Carteira', 9], ['Meta MC', 13, MOE], ['Meta CEF', 13, MOE], ['Meta', 13, MOE], ['Recebido MC (na carteira)', 14, MOE], ['Recebido MC (saiu)', 14, MOE], ['Recebido MC', 14, MOE], ['Parcelas', 9, INT], ['Recebido CEF', 14, MOE], ['Saídas CEF', 9, INT], ['Recebido total', 14, MOE], ['% da meta', 9, PCT], ['Agendado MC', 14, MOE], ['Qtd MC', 8, INT], ['Agendado CEF', 14, MOE], ['Qtd CEF', 8, INT], ['Projeção', 14, MOE], ['Falta', 14, MOE], ['Descumprido MC', 13, MOE], ['Descumprido CEF', 13, MOE], ['Descumprido ÷ recebido', 10, PCT]], [7, 10, 14, 15, 20, 21, 24]);
    for (const a of r.analistas) wn2.addRow([a.coord, a.analista, a.cargo, a.carteira, a.meta_mc || null, a.meta_cef || null, a.meta || null, a.rec_mc_cart, a.rec_mc_saiu, a.rec_mc, a.n_parc, a.rec_cef, a.n_cef, a.rec, a.pct, a.ag_mc, a.n_ag_mc, a.ag_cef, a.n_ag_cef, a.proj, a.falta, a.desc_mc, a.desc_cef, a.pct_desc]);
    const s = k2 => r.analistas.reduce((x, a) => x + (a[k2] || 0), 0);
    destaca(wn2.addRow(['Total', '', '', '', s('meta_mc'), s('meta_cef'), s('meta'), s('rec_mc_cart'), s('rec_mc_saiu'), s('rec_mc'), s('n_parc'), s('rec_cef'), s('n_cef'), s('rec'), s('meta') ? s('rec') / s('meta') : null, s('ag_mc'), s('n_ag_mc'), s('ag_cef'), s('n_ag_cef'), s('proj'), s('meta') ? s('meta') - s('proj') : null, s('desc_mc'), s('desc_cef'), s('rec') ? s('desc') / s('rec') : null]));
    const wp = aba('Parcelas MC', colsParc, [12, 13, 14]); for (const x of r.parc) wp.addRow(linParc(x));
    const wc = aba('Saídas CEF', colsCef, [12, 15, 16, 17]); for (const x of r.saidas) wc.addRow(linCef(x));
    const wg = aba('Agendamentos', colsAg, [12, 13, 14]); for (const x of r.ags) wg.addRow(linAg(x));
    if (wp.rowCount - 1 !== r.parc.length || wc.rowCount - 1 !== r.saidas.length || wg.rowCount - 1 !== r.ags.length) { CTX.toast('A exportação não bateu com o relatório; nada foi gerado.', 1); return }
    const wd = aba('Regras', [['Item', 34], ['Como é calculado', 120]]);
    [['Recebido MC', 'Soma do "Valor pago" das parcelas com data de pagamento no mês (relatório de recebido do CRM, aba Parcelas recebidas).'],
     ['Faixa de atraso MC', 'Atraso = pagamento − vencimento; a faixa da venda é a do maior atraso entre as parcelas pagas dela no mês. Agendado pela faixa de aging do card na carteira hoje.'],
     ['Recebido CEF', `Maior valor CEF (entrada ou saída) das saídas da carteira a partir de ${br(r.M.corte_cef)}, sem: ${r.R.nao_paga.join(', ')}.`],
     ['Nível Caixa', 'Nível na saída; se a saída foi num nível só MC (' + r.R.so_mc.join(', ') + '), vale o nível da entrada; se a entrada também era só MC, o primeiro nível Caixa do trajeto.'],
     ['Agendado', `Em aberto no CRM: MC = ${r.R.ag_mc.join(' / ')}; CEF = ${r.R.ag_cef.join(' / ')}. "MC + CEF" fica fora da conta.`],
     ['Projeção com quebra', `Recebido + agendado × (1 − ${pc(r.R.quebra)}).`], ['Falta', 'Meta − projeção com quebra (no painel); meta − projeção sem quebra (por analista).'],
     ['Por dia útil', 'Meta − recebido, dividido pelos dias úteis do dia da posição até o fim do mês (sem sábados, domingos e feriados).'],
     ['Por analista', 'MC pelo dono do card (na carteira, o de hoje; se saiu, o da saída); CEF pelo analista na saída; agendado e descumprido pelo dono do agendamento. Coordenador = o das metas do mês ou o gestor da aba Produtividade.'],
     ['Dados pessoais', 'CPF/CNPJ, telefones, e-mails, descrição do motivo e comentários não são guardados nem exportados.']].forEach(x => wd.addRow(x).alignment = { wrapText: true, vertical: 'top' });
    linhas = r.parc.length + r.saidas.length + r.ags.length; nome = 'METROCASA_COBRANCA2_RECEBIMENTOS';
  }
  const buf = await wb.xlsx.writeBuffer();
  const arq = `${nome}_${r.dia}_${p2(agora.getHours())}h${p2(agora.getMinutes())}.xlsx`;
  const url = URL.createObjectURL(new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }));
  const lk = document.createElement('a'); lk.href = url; lk.download = arq; document.body.appendChild(lk); lk.click(); lk.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000);
  CTX.toast(`<b>Excel gerado</b> · ${fmt(linhas)} linhas · ${esc(arq)}`);
}

/* ================================================================ eventos */
RAIZ.addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (!b || !RAIZ.contains(b)) { if (!e.target.closest('.c2-exp')) $('#c2Menu').hidden = true; return }
  const a = b.dataset.a, v = b.dataset.v;
  if (a === 'base') lerBase();
  else if (a === 'subir') { const s = $('#c2Subir'); s.hidden = !s.hidden }
  else if (a === 'arquivo') $('#c2Arq').click();
  else if (a === 'pdf') pdf();
  else if (a === 'menuExp') $('#c2Menu').hidden = !$('#c2Menu').hidden;
  else if (a === 'expTela') { if (VISTA !== 'relacao') { VISTA = 'relacao'; pinta() } exporta(false) }
  else if (a === 'expTudo') exporta(true);
  else if (a === 'regras') regrasAbre();
  else if (a === 'salvaRegras') regrasGrava();
  else if (a === 'copiaMes') { const ym = RES ? RES.ym : ''; if (ym && RASC.meses[v]) { RASC.meses[ym] = Object.assign({}, JSON.parse(JSON.stringify(RASC.meses[v])), { corte_cef: undefined, dias_uteis: undefined }); delete RASC.meses[ym].corte_cef; delete RASC.meses[ym].dias_uteis; regrasPinta() } }
  else if (a === 'vista') { VISTA = v; pinta() }
  else if (a === 'rel') { REL = v; F.faixa = ''; F.nivel = ''; relacao() }
  else if (a === 'limpar') { Object.assign(F, { q: '', coord: '', analista: '', faixa: '', nivel: '' }); relacao() }
  else if (a === 'irFaixa') irRel('parc', { faixa: v });
  else if (a === 'irNivel') irRel('cef', { nivel: v });
  else if (a === 'irCoord') { F.coord = v; VISTA = 'analistas'; pinta() }
  else if (a === 'irAnalista') irRel('parc', { analista: v });
});
$('#c2Drop').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); $('#c2Arq').click() } });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !RAIZ.hidden) $('#c2Menu').hidden = true });

/* para testes: o resultado da última conta */
window.C2_TESTE = () => RES && { posicao: RES.posicao, mc: RES.mc.rec, mc_ag: RES.mc.ag, cef: RES.cef.rec, cef_ag: RES.cef.ag, du: RES.du, ok: RES.ok, prova: RES.prova,
  niveis: Object.fromEntries(RES.cef.niveis.map(x => [x.nivel, Math.round(x.rec * 100) / 100])), aging: Object.fromEntries(RES.mc.aging.map(x => [x.faixa, Math.round(x.rec * 100) / 100])),
  analistas: RES.analistas.map(a => [a.analista, Math.round(a.rec_mc * 100) / 100, Math.round(a.rec_cef * 100) / 100]) };
window.C2_ARQUIVOS = files => leArquivos(files);
CTX.titulo('Cobrança 2');
lerRegras().then(lerBase);
return { ir() {}, aoMostrar() { CTX.titulo('Cobrança 2') }, telas: {} };
}

MODULOS["cobranca2"]={libs:[],css:'mod/cobranca2.css',montar(RAIZ,CTX){return montaCobranca2(RAIZ,CTX)}};
})();

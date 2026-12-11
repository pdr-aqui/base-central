/* gerado por modulos/build_contratos.py a partir de 1_Sistemas/Conferencia Contratos — não editar à mão */
window.MODULOS=window.MODULOS||{};
(()=>{
/* Conferência de Contratos · motor de regras (fonte única: a tela, o Excel e a contagem usam só isto).
   Lê a aba RESUMO da planilha de controle do setor de contratos (Base_<MÊS>_26) e devolve, por venda,
   os erros que hoje são marcados à mão pela cor das células.
   Regras do setor (lista do Godoi) + respostas do Pedro em 11/12/2026. Sem DOM: roda igual em qualquer lugar. */
const CC = (() => {
'use strict';

/* ---------------------------------------------------------------- colunas */
const ci = l => { let n = 0; for (const ch of l) n = n * 26 + ch.charCodeAt(0) - 64; return n - 1; };
const sa = s => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().replace(/\s+/g, ' ').trim();

/* cada coluna usada, com um pedaço do título que ela tem de ter (sem acento, maiúsculo). Se a planilha mudar de layout, a conferência para. */
const COL = {
  B: 'EMPREEND', G: 'CLIENTE', J: 'PROCESSO', K: 'ESTAGIO', O: 'EXPORTACAO UAU', P: 'RET', Q: 'DATA DE CONTRATO ANAPRO', R: 'DATA DE CONTRATO UAU',
  S: 'STATUS EXP', U: 'RENDA', V: 'ESCRITURA UAU', W: 'FINALID', X: 'PLANO INDEX', Y: 'MANUTENCAO', AA: 'TIPOLOGIA', AE: 'STATUS A REPASSAR',
  AW: 'GODOI CHECK', BH: 'VENDEDOR', BI: 'GERENTE', BJ: 'GESTOR', BO: 'INADIMPLENCIA UAU', BP: 'ENTRADA RECEBER UAU', BR: 'CARTA DE CREDITO RECEBER UAU',
  BT: 'DESCONTO RECEBER UAU', BZ: 'VLRVENDA', CA: 'VLRVENDA UAU', CB: 'GARANTIDO', CC: 'GARANTIDO UAU', CD: 'PRE-CHAVES', CE: 'PRE-CHAVES UAU',
  CF: 'POS-CHAVES', CG: 'POS-CHAVES UAU', CJ: 'FINANC. CEF', CK: 'FINANC. CEF UAU'
};
/* colunas que só a base atual da Base Central traz (a aba RESUMO colada vai até CK). Sem elas, as regras que dependem delas não rodam */
const COL_OPC = { DJ: 'CHAVE EOV', FP: 'DATA DA VALIDACAO' };
const ANALISTAS = ['AX', 'AY', 'AZ', 'BA', 'BB', 'BC', 'BD', 'BE', 'BF', 'BG']; // uma coluna por analista; o título é o nome
/* a mesma aba na Base Central: "Base de vendas · base atual" (bruto.t_vendas, sincronizada a cada 15 min). Coluna do banco de
   cada letra usada; o banco liga a coluna pelo título, então a letra não importa lá. O título volta junto e passa pela mesma conferência de layout. */
const BC_COL = {
  B: 'empreendimento', G: 'cliente', J: 'processo', K: 'estagio', O: 'exportacao_uau', P: 'ret_ate_3_200', Q: 'data_de_contrato_anapro',
  R: 'data_de_contrato_uau', S: 'status_exp', U: 'renda_cliente_his_1_4_863_his_2_9_726', V: 'escritura_uau_verde_cef_demand_fut_azul_direto',
  W: 'finalid_uau', X: 'plano_index', Y: 'manutencao', AA: 'tipologia', AE: 'status_a_repassar', AW: 'godoi_check',
  AX: 'patrick', AY: 'davi', AZ: 'jessica', BA: 'luiz', BB: 'miller', BC: 'sthefani', BD: 'gislene', BE: 'flavia', BF: 'godoi', BG: 'thalita',
  BH: 'vendedor_a_parceiro_a', BI: 'gerente', BJ: 'gestor', BO: 'inadimplencia_uau', BP: 'entrada_receber_uau', BR: 'carta_de_credito_receber_uau',
  BT: 'desconto_receber_uau', BZ: 'vlrvenda', CA: 'vlrvenda_uau', CB: 'garantido', CC: 'garantido_uau', CD: 'pre_chaves', CE: 'pre_chaves_uau',
  CF: 'pro_soluto_pos_chaves', CG: 'pos_chaves_uau', CJ: 'financ_cef', CK: 'financ_cef_uau',
  DJ: 'chave_eov_empresa_obra_venda', FP: 'data_da_validacao'
};
/* na base atual a coluna B (EMPREENDIMENTO) vem vazia: o nome da venda é EMPREEND + BLOCO-UNIDADE (+ " NR" quando CAT. USO = NR),
   como a RESUMO mostra; conferido igual nas 728 linhas de 11/12/2026 */
const BC_EXTRA = ['empreend', 'bloco', 'unidade', 'cat_uso'];

/* ---------------------------------------------------------------- parâmetros */
/* 11/12/2026, Godoi (coordenador): a conferência começa só quando a venda chega a SV - VALIDADO CEF ou SV - VALIDADO DIRETO/NR */
const ESTAGIOS = ['VENDA - SV - VALIDADO CEF (SV)', 'VENDA - SV - VALIDADO DIRETO/NR (SV)'];
const RENDA_RET1 = 3200, VGV_RET1 = 204787.23, FIN_RET1 = 154000;
/* o que a finalidade (W) e a escritura (V) do UAU têm de dizer para cada status a repassar (AE) */
const DEPARA = {
  'R. FUTURO':   { fin: ['VENDA APROVADA - REPASSE FUTURO'], esc: 'REPASSE FUTURO' },
  'R. IMEDIATO': { fin: ['VENDA APROVADA', 'VENDA APROVADA - RECOMPRA'], esc: 'A REPASSAR' },
  'V. DIRETA':   { fin: ['VENDA APROVADA'], esc: 'VENDA DIRETA' },
  'V. A VISTA':  { fin: ['VENDA APROVADA'], esc: 'VENDA DIRETA' }
};
const PARES = [['BZ', 'CA', 'Valor de venda'], ['CB', 'CC', 'Garantido'], ['CD', 'CE', 'Pré-chaves'], ['CF', 'CG', 'Pós-chaves'], ['CJ', 'CK', 'Financ. CEF']];
const A_RECEBER = [['BO', 'inadimplência'], ['BP', 'entrada'], ['BR', 'carta de crédito'], ['BT', 'desconto']];

/* tipos de erro, na ordem da lista do setor. modo: auto (a tela acha), manual (só abrindo o processo), aviso (não é erro) */
const TIPOS = [
  ['FINALIDADE', 'auto', 'Finalidade UAU', 'Ajustar a finalidade da venda no UAU conforme o status a repassar (AE).'],
  ['DATA EXP - SEM VA', 'auto', 'Sem subir aprovada UAU', 'Subir a venda aprovada no UAU com escritura, plano IDX e finalidade.'],
  ['RET', 'auto', 'Código tributário', 'Conferir a renda (coluna U) e ajustar no UAU para RET 1 ou RET 4.'],
  ['ESCRITURA', 'auto', 'Escritura UAU', 'Ajustar a escritura da venda no UAU conforme o status a repassar (AE).'],
  ['RENDA', 'auto', 'Renda na planilha', 'Digitar a renda como número, sem "R$" e com a pontuação certa (ex.: 3.200,00).'],
  ['RET 1 - VGV', 'auto', 'Acima de R$ 204.787,23', 'Requer manutenção e reenvio do contrato completo.'],
  ['RET 1 - FINANC CEF', 'auto', 'Acima de R$ 154.000,00', 'Requer manutenção e reenvio do contrato completo.'],
  ['SEM MANUT', 'auto', 'Sem manutenção no UAU', 'Depois de atualizar CLIENTES, FLUXO e 118, fazer a manutenção no UAU para os valores baterem com o Anapro.'],
  ['BAIXA NÃO SOLICITADA', 'auto', 'Comprovante não enviado no grupo do financeiro', 'Ver se foi pontuado no grupo de baixas do financeiro; se não, enviar o comprovante e solicitar a baixa.'],
  ['CADEIA DA VENDA', 'auto', 'Gerente repetindo na coluna de corretor', 'No Anapro, editar o fluxo da venda (2ª página) e corrigir corretor/parceiro.'],
  ['CONTRATO FALSO', 'auto', 'Data do contrato diferente da data no UAU', 'Requer reenvio do contrato completo.'],
  ['CONTRATO MÊS ANTERIOR', 'auto', 'Data de contrato de mês anterior à validação', 'Pedir distrato e subir o cliente novamente no UAU: não se valida venda com data de contrato de mês anterior.'],
  ['PREENCHIMENTO', 'auto', 'Preenchimento na planilha', 'Preencher na planilha de controle: exportação UAU (data), plano IDX e manutenção, conforme o processo do Anapro.'],
  ['FORMS', 'manual', 'Formulário × processo', 'Conferir as colunas AD a AS (data de validade e de início do SICAQ, comissão parceria, renda) contra o processo do Anapro.'],
  ['CONTRATO', 'manual', 'Preenchimento cadastral e data de contrato', 'Abrir o processo: datas de parcela, valores, fluxo desatualizado, preenchimento cadastral.'],
  ['UAU A ATUALIZAR', 'aviso', 'Venda validada sem chave EOV ou sem finalidade no UAU', 'Não é erro: a venda ainda não está no UAU (sem chave EOV na coluna DJ) ou não foi atualizada. Lembrar o analista de subir a venda.']
];
/* como cada regra é conferida, em linguagem corrente (tela "Regras" e aba Regras do Excel) */
const DESCR = {
  'FINALIDADE': 'A finalidade no UAU (W) não é a que o status a repassar (AE) pede. W vazia não conta: sem chave EOV (DJ) ou com o UAU ainda não atualizado ela vem vazia.',
  'DATA EXP - SEM VA': 'A exportação UAU (O) tem data, mas a finalidade no UAU (W) está vazia. "OK" na coluna O não conta como exportada: só a data. Sem chave EOV (DJ) a finalidade sempre vem vazia, então a venda vira aviso UAU A ATUALIZAR.',
  'RET': 'A coluna RET (P) está ERRADO e a venda tem chave EOV (DJ). Sem a chave EOV o RET sempre vem ERRADO e não conta. O esperado sai da renda (U): até R$ 3.200,00 é RET 1; acima, RET 4.',
  'ESCRITURA': 'A escritura no UAU (V) não é a que o status a repassar (AE) pede. V vazia não conta.',
  'RENDA': 'A renda (U) está como texto, com "R$" ou com a pontuação errada, em vez de número.',
  'RET 1 - VGV': 'Renda (U) até R$ 3.200,00, tipologia Studio, 1D ou 1D+Office (2D não entra) e valor de venda Anapro (BZ) ou UAU (CA) acima de R$ 204.787,23.',
  'RET 1 - FINANC CEF': 'Renda (U) até R$ 3.200,00, tipologia Studio, 1D ou 1D+Office (2D não entra) e financiamento CEF Anapro (CJ) ou UAU (CK) acima de R$ 154.000,00.',
  'SEM MANUT': 'Algum valor do Anapro diferente do UAU, ao centavo: valor de venda (BZ×CA), garantido (CB×CC), pré-chaves (CD×CE), pós-chaves (CF×CG), financ. CEF (CJ×CK). Só compara quando o UAU já tem o valor.',
  'BAIXA NÃO SOLICITADA': 'Há valor a receber no UAU (inadimplência BO, entrada BP, carta de crédito BR ou desconto BT; é o que pinta a coluna A de salmão) e a manutenção (Y) não está como BAIXA SOLICITADA.',
  'CADEIA DA VENDA': 'O gerente (BI) aparece também na coluna de corretor/parceiro (BH). "(G)" e acentos são ignorados.',
  'CONTRATO FALSO': 'A data do contrato no Anapro (Q) é diferente da data no UAU (R). Só confere quando as duas têm data.',
  'CONTRATO MÊS ANTERIOR': 'A data de contrato no UAU (R) ou no Anapro (Q) é de um mês anterior ao da validação (FP, data da validação; vazia, o mês da conferência). Não se valida venda com data de mês anterior: distrato e subir o cliente de novo no UAU.',
  'PREENCHIMENTO': 'A venda já está no UAU (R com data), mas a exportação (O) não tem a data, ou o plano IDX (X) ou a manutenção (Y) estão vazios. Se O, X e Y batem com o processo, só abrindo o processo.',
  'FORMS': 'Só abrindo o processo no Anapro: data de validade e de início do SICAQ, comissão parceria, renda (colunas AD a AS).',
  'CONTRATO': 'Só abrindo o processo: datas de parcela, valores, fluxo desatualizado, preenchimento cadastral, data de contrato.',
  'UAU A ATUALIZAR': 'Aviso, não é erro: venda sem chave EOV (DJ), ou com status a repassar, sem finalidade no UAU e sem data de exportação. Sem a chave EOV, RET, finalidade e escritura do UAU não vêm para a planilha e não são conferidos. Lembrete para subir a venda.'
};
const TIPO = Object.fromEntries(TIPOS.map(([c, modo, motivo, ajuste], i) => [c, { c, modo, motivo, ajuste, ordem: i }]));

/* ---------------------------------------------------------------- leitura de valores */
const VAZIO = new Set(['', '-', '--', '---']);
const vazio = s => VAZIO.has(String(s ?? '').trim());
/* número pt-BR ("189.500,40", "R$ 3.200", "0,00"). Célula numérica do Excel vem pronta em .n */
function numero(cel) {
  if (!cel) return null;
  if (typeof cel.n === 'number') return cel.n;
  const t = String(cel.t ?? '').replace(/R\$/g, '').replace(/\s/g, '');
  if (!t || VAZIO.has(t)) return null;
  if (/^-?\d{1,3}(\.\d{3})*(,\d+)?$/.test(t) || /^-?\d+(,\d+)?$/.test(t)) return Number(t.replace(/\./g, '').replace(',', '.'));
  return null;
}
const cent = n => n == null ? null : Math.round(n * 100);   // compara em centavos: exato, sem erro de ponto flutuante
const DATA = /^(\d{2})\/(\d{2})\/(\d{4})$/;
const ehData = s => DATA.test(String(s ?? '').trim());
/* mês (ano*12+mês) de uma data dd/mm/aaaa, com ou sem hora depois; null se não for data */
const mesDe = s => { const m = /^(\d{2})\/(\d{2})\/(\d{4})/.exec(String(s ?? '').trim()); return m ? +m[3] * 12 + +m[2] : null };
const reais = n => n == null ? '—' : 'R$ ' + n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
/* renda bem digitada = número. No Excel, célula de texto é erro; colado/CSV, vale o formato que a coluna mostra (9.999,99) */
function rendaTextoErrado(cel) {
  const t = String(cel?.t ?? '').trim();
  if (!t) return false;
  if (cel.tipo === 'n') return false;
  if (cel.tipo === 's') return true;
  return !/^\d{1,3}(\.\d{3})*,\d{2}$/.test(t);
}
const normativo = tip => { const t = sa(tip); return !/\b2D\b/.test(t) && (/STUDIO/.test(t) || /\b1D\b/.test(t)); };
const semG = s => sa(s).replace(/\(G\)/g, '').trim();

/* linhas da Base Central ({cols, rotulos, rows}, como bc_linhas devolve) → a mesma grade da aba colada, cada valor na sua letra */
function gradeBase(m) {
  const letra = Object.fromEntries(Object.entries(BC_COL).map(([l, c]) => [c, l]));
  const cols = m.cols || [], ix = c => cols.indexOf(c);
  const pos = cols.map(c => letra[c] ? ci(letra[c]) : (BC_EXTRA.includes(c) ? -1 : (() => { throw new Error('Coluna inesperada da base de vendas: ' + c) })()));
  const larg = Math.max(...Object.keys(BC_COL).map(ci)) + 1, iB = ci('B');
  const txt = v => v == null ? '' : String(v).trim();
  const linha = (vals, cab) => {
    const r = Array.from({ length: larg }, () => ({ t: '' }));
    pos.forEach((k, j) => { if (k >= 0) r[k] = { t: vals[j] == null ? '' : String(vals[j]) } });
    if (!cab && !r[iB].t.trim()) {
      const e = txt(vals[ix('empreend')]), b = txt(vals[ix('bloco')]), u = txt(vals[ix('unidade')]);
      if (e && e !== '---') r[iB] = { t: [e, b && u ? b + '-' + u : (b || u), sa(vals[ix('cat_uso')]) === 'NR' ? 'NR' : ''].filter(Boolean).join(' ') };
    }
    return r;
  };
  return [linha(m.rotulos || [], true)].concat((m.rows || []).map(v => linha(v, false)));
}
/* ---------------------------------------------------------------- grade → linhas
   grade = lista de linhas; cada célula {t: texto como aparece, n?: número do Excel, tipo?: 's'|'n'|'d'} */
function cabecalho(grade) {
  for (let i = 0; i < Math.min(grade.length, 15); i++) {
    const r = grade[i] || [];
    if (sa(r[ci('O')]?.t).includes('EXPORTACAO UAU') && sa(r[ci('W')]?.t).includes('FINALID')) return i;
  }
  return -1;
}
function confereLayout(head) {
  const erros = [];
  for (const [l, txt] of Object.entries(COL)) {
    const h = sa(head[ci(l)]?.t);
    if (!h.includes(txt)) erros.push(`${l}: esperado "${txt}", veio "${head[ci(l)]?.t ?? '(vazia)'}"`);
  }
  for (const [l, txt] of Object.entries(COL_OPC)) {   // opcional: só reclama se a coluna veio com outro título
    const h = sa(head[ci(l)]?.t);
    if (h && !h.includes(txt)) erros.push(`${l}: esperado "${txt}", veio "${head[ci(l)]?.t}"`);
  }
  return erros;
}
function ler(grade) {
  const ih = cabecalho(grade);
  if (ih < 0) throw new Error('Não achei a linha de títulos da aba RESUMO (coluna O "EXPORTAÇÃO UAU" e W "FINALID. UAU"). Copie a aba inteira, com os títulos.');
  const head = grade[ih];
  const layout = confereLayout(head);
  if (layout.length) throw new Error('A planilha mudou de layout; a conferência não roda sem as colunas no lugar:\n' + layout.join('\n'));
  const tem = Object.fromEntries(Object.keys(COL_OPC).map(l => [l, !!sa(head[ci(l)]?.t)]));
  const nomeAnalista = Object.fromEntries(ANALISTAS.map(l => [l, String(head[ci(l)]?.t ?? '').trim()]));
  const linhas = [];
  for (let i = ih + 1; i < grade.length; i++) {
    const r = grade[i] || [];
    const c = l => r[ci(l)] || { t: '' };
    const t = l => String(c(l).t ?? '').trim();
    if (!t('B') && !t('G') && !t('J')) continue;
    linhas.push({
      linha: i - ih + 1, // número da linha na planilha (título na linha 1)
      c, t,
      venda: t('B'), cliente: t('G'), processo: t('J'), estagio: t('K'),
      consultor: vazio(t('BH')) ? '' : t('BH'), gerente: vazio(t('BI')) ? '' : t('BI'), gestor: vazio(t('BJ')) ? '' : t('BJ'),
      analistas: ANALISTAS.filter(l => !vazio(t(l)) && nomeAnalista[l]).map(l => nomeAnalista[l]),
      eov: tem.DJ ? t('DJ') : null,          // null = a planilha não trouxe a coluna (aba colada)
      validacao: tem.FP ? t('FP') : null
    });
  }
  return { linhas, titulos: ih + 1, lidas: grade.length - ih - 1 };
}

/* ---------------------------------------------------------------- regras */
const EST = new Set(ESTAGIOS.map(sa));
const noEscopo = L => EST.has(sa(L.estagio));

function conferir(L) {
  const A = [], t = L.t, c = L.c;
  const add = (tipo, coluna, encontrado, esperado, extra) => A.push({ tipo, coluna, encontrado, esperado, ajuste: extra || TIPO[tipo].ajuste, modo: TIPO[tipo].modo });
  const ae = sa(t('AE')), w = t('W'), v = t('V'), o = t('O');
  const dp = DEPARA[ae];
  const semEov = L.eov !== null && vazio(L.eov);   // sem chave EOV (DJ): RET vem ERRADO e V/W vêm vazias (Godoi, 11/12)

  // FINALIDADE · W (finalidade UAU) diferente do AE (status a repassar). W vazia = aguardando assinatura ou UAU não atualizado (não é erro)
  if (dp && w && !dp.fin.map(sa).includes(sa(w))) add('FINALIDADE', 'W × AE', `W: ${w}`, `${dp.fin.join(' ou ')} (AE: ${t('AE')})`);
  // DATA EXP - SEM VA · O (exportação UAU) com data e W vazia
  if (!semEov && ehData(o) && !w) add('DATA EXP - SEM VA', 'O × W', `O: ${o} · W vazia`, 'Finalidade preenchida no UAU');
  // RET · P = ERRADO; o esperado sai da renda (até 3.200 = RET 1)
  if (!semEov && sa(t('P')) === 'ERRADO') { const r = numero(c('U')); add('RET', 'P', `ERRADO · renda ${reais(r)}`, r == null ? 'RET 1 ou RET 4 (renda não lida)' : r <= RENDA_RET1 ? 'RET 1 (renda até R$ 3.200,00)' : 'RET 4 (renda acima de R$ 3.200,00)'); }
  // ESCRITURA · V (escritura UAU) diferente do AE
  if (dp && v && sa(v) !== sa(dp.esc)) add('ESCRITURA', 'V × AE', `V: ${v}`, `${dp.esc} (AE: ${t('AE')})`);
  // RENDA · U com "$", pontuação errada ou texto
  if (rendaTextoErrado(c('U'))) add('RENDA', 'U', `"${t('U')}"`, 'número, ex.: 3.200,00');
  // RET 1 · normativo (só Studio, 1D e 1D+Office)
  const renda = numero(c('U'));
  if (renda != null && renda > 0 && renda <= RENDA_RET1 && normativo(t('AA'))) {
    const vgv = ['BZ', 'CA'].filter(l => (numero(c(l)) ?? 0) > VGV_RET1);
    if (vgv.length) add('RET 1 - VGV', vgv.join(' / '), `renda ${reais(renda)} · ${t('AA')} · ` + vgv.map(l => `${l === 'BZ' ? 'Anapro' : 'UAU'} ${reais(numero(c(l)))}`).join(' · '), `até ${reais(VGV_RET1)}`);
    const fin = ['CJ', 'CK'].filter(l => (numero(c(l)) ?? 0) > FIN_RET1);
    if (fin.length) add('RET 1 - FINANC CEF', fin.join(' / '), `renda ${reais(renda)} · ${t('AA')} · ` + fin.map(l => `${l === 'CJ' ? 'Anapro' : 'UAU'} ${reais(numero(c(l)))}`).join(' · '), `até ${reais(FIN_RET1)}`);
  }
  // SEM MANUT · BZ a CK: Anapro × UAU diferentes (exato, ao centavo), quando o UAU já tem o valor
  const dif = PARES.filter(([a, b]) => !vazio(t(b)) && cent(numero(c(a))) !== cent(numero(c(b))));
  if (dif.length) add('SEM MANUT', dif.map(([a, b]) => a + '×' + b).join(', '), dif.map(([a, b, n]) => `${n}: Anapro ${reais(numero(c(a)))} × UAU ${reais(numero(c(b)))}`).join(' · '), 'Anapro = UAU');
  // BAIXA NÃO SOLICITADA · valor a receber no UAU (coluna A em salmão) e manutenção (Y) sem BAIXA SOLICITADA
  const rec = A_RECEBER.filter(([l]) => (numero(c(l)) ?? 0) > 0);
  if (rec.length && sa(t('Y')) !== 'BAIXA SOLICITADA') add('BAIXA NÃO SOLICITADA', 'A (' + rec.map(x => x[0]).join(', ') + ') × Y', rec.map(([l, n]) => `${n} a receber ${reais(numero(c(l)))}`).join(' · ') + ` · Y: ${t('Y') || 'vazia'}`, 'BAIXA SOLICITADA na coluna Y');
  // CADEIA DA VENDA · o gerente (BI) repetido na coluna de corretor/parceiro (BH)
  if (L.consultor && L.gerente && semG(L.consultor) === semG(L.gerente)) add('CADEIA DA VENDA', 'BH × BI', `corretor: ${L.consultor} · gerente: ${L.gerente}`, 'corretor/parceiro diferente do gerente');
  // CONTRATO FALSO · data do contrato (Q, Anapro) diferente da data no UAU (R)
  if (ehData(t('Q')) && ehData(t('R')) && t('Q') !== t('R')) add('CONTRATO FALSO', 'Q × R', `Anapro ${t('Q')} × UAU ${t('R')} (S: ${t('S') || '—'})`, 'mesma data');
  // CONTRATO MÊS ANTERIOR · data de contrato (R UAU ou Q Anapro) de mês anterior ao da validação (FP; vazia = mês da conferência)
  const mesVal = mesDe(L.validacao) ?? (() => { const d = new Date(); return d.getFullYear() * 12 + d.getMonth() + 1 })();
  const ant = [['R', 'UAU'], ['Q', 'Anapro']].filter(([l]) => mesDe(t(l)) != null && mesDe(t(l)) < mesVal);
  if (ant.length) add('CONTRATO MÊS ANTERIOR', ant.map(x => x[0]).join(' / ') + ' × FP', ant.map(([l, n]) => `${n} ${t(l)}`).join(' · ') + ` · validação ${L.validacao ? L.validacao.slice(0, 10) : 'sem data (mês atual)'}`, 'data de contrato no mês da validação');
  // PREENCHIMENTO · venda já no UAU (R com data) com O ainda "OK", X ou Y vazias
  if (ehData(t('R'))) {
    const p = [];
    if (!ehData(o)) p.push(`O: ${o || 'vazia'} (esperado: data da exportação)`);
    if (vazio(t('X'))) p.push('X (plano IDX) vazia');
    if (vazio(t('Y'))) p.push('Y (manutenção) vazia');
    if (p.length) add('PREENCHIMENTO', 'O / X / Y', p.join(' · '), 'O com a data da exportação; X e Y preenchidas');
  }
  // aviso: validada, sem finalidade no UAU e sem exportação (lembrete, não conta como erro)
  if (semEov) add('UAU A ATUALIZAR', 'DJ', `sem chave EOV · RET (P): ${t('P') || 'vazio'} · finalidade e escritura vazias`, 'venda no UAU, com chave EOV na planilha');
  else if (dp && !w && !ehData(o)) add('UAU A ATUALIZAR', 'W', `W vazia · O: ${o || 'vazia'}`, 'venda subida no UAU');
  if (t('AE') && !dp) A.push({ tipo: 'UAU A ATUALIZAR', coluna: 'AE', encontrado: `status a repassar não previsto: ${t('AE')}`, esperado: Object.keys(DEPARA).join(', '), ajuste: 'Avisar a Operações para incluir este status na regra.', modo: 'aviso' });
  // checagens manuais: aparecem para toda venda do escopo
  add('FORMS', 'AD a AS', 'conferir no processo', '');
  add('CONTRATO', 'processo', 'conferir no processo', '');
  return A;
}

/* tudo de uma vez: linhas lidas → vendas do escopo com seus achados */
function rodar(grade) {
  const { linhas, lidas } = ler(grade);
  const vendas = linhas.filter(noEscopo).map(L => ({ ...L, achados: conferir(L) }));
  const conta = {};
  for (const tp of TIPOS) conta[tp[0]] = 0;
  for (const V of vendas) for (const tp of new Set(V.achados.map(a => a.tipo))) conta[tp]++;
  return { lidas, linhas: linhas.length, vendas, conta };
}

/* ---------------------------------------------------------------- texto → grade (colado do Google Sheets ou CSV) */
function grade(texto) {
  const t = String(texto).replace(/^﻿/, '');
  const l1 = t.slice(0, t.search(/\r?\n|$/));
  const sep = (l1.match(/\t/g) || []).length ? '\t' : (l1.match(/;/g) || []).length > (l1.match(/,/g) || []).length ? ';' : ',';
  const L = []; let row = [], f = '', q = false, abriu = false;
  for (let i = 0; i < t.length; i++) {
    const ch = t[i];
    if (q) { if (ch === '"') { if (t[i + 1] === '"') { f += '"'; i++ } else q = false } else f += ch; continue }
    if (ch === '"' && f === '' && !abriu) { q = true; abriu = true; continue }
    if (ch === sep) { row.push({ t: f }); f = ''; abriu = false; continue }
    if (ch === '\n' || ch === '\r') { if (ch === '\r' && t[i + 1] === '\n') i++; row.push({ t: f }); L.push(row); row = []; f = ''; abriu = false; continue }
    f += ch;
  }
  if (f !== '' || row.length) { row.push({ t: f }); L.push(row) }
  return L;
}

return { DESCR, COL, BC_COL, BC_COLS: Object.values(BC_COL).concat(BC_EXTRA), gradeBase, ESTAGIOS, DEPARA, PARES, TIPOS, TIPO, RENDA_RET1, VGV_RET1, FIN_RET1, ler, conferir, rodar, grade, numero, sa, ci, noEscopo, reais };
})();


/* Conferência de Contratos · tela do módulo (#/contratos). Usa só o motor CC (regras.js) para contar e exportar.
   Abre lendo a aba RESUMO da própria Base Central ("Base de vendas · base atual", sincronizada a cada 15 min; 11/12/2026, pedido do Pedro).
   Colar ou subir outra planilha continua como alternativa. Nada é gravado: a conferência fica só nesta página. */
function montaContratos(RAIZ, CTX) {
'use strict';
const VERSAO_MOD = '1.2.0';
const $ = s => RAIZ.querySelector(s), $$ = s => [...RAIZ.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = n => Number(n || 0).toLocaleString('pt-BR');
const p2 = n => String(n).padStart(2, '0');
const agoraTxt = d => `${p2(d.getDate())}/${p2(d.getMonth() + 1)}/${d.getFullYear()} ${p2(d.getHours())}:${p2(d.getMinutes())}`;
const MODOS = { auto: 'Erros', manual: 'Checagem manual', aviso: 'Avisos' };
const MODO_TXT = { auto: 'Automático', manual: 'Manual (processo)', aviso: 'Aviso' };

let RES = null, FONTE = null;            // resultado do motor e de onde veio
const F = { q: '', tipo: '', consultor: '', analista: '', estagio: '', modo: 'auto' };

RAIZ.innerHTML = `
<div class="cc tela">
  <div class="cab">
    <div><h1>Conferência de Contratos</h1>
      <p>Parâmetros de cada venda na planilha de controle (UAU × Anapro × formulário): o erro, onde está e o que fazer.</p>
      <div class="cc-fonte" id="ccFonte">Lendo a base de vendas da Base Central…</div></div>
    <div class="acoes">
      <button class="btn" data-a="base" id="ccBase" title="Lê de novo a base de vendas da Base Central (sincronizada a cada 15 min)">Atualizar</button>
      <button class="btn sec" data-a="colar" title="Conferir outra planilha: colar a aba RESUMO ou subir CSV/Excel">Outra planilha</button>
      <input type="file" id="ccArq" accept=".csv,.tsv,.txt,.xlsx,.xls" hidden>
      <div class="cc-exp"><button class="btn sec" data-a="menuExp" id="ccExpBt" disabled aria-haspopup="true">Exportar Excel ▾</button>
        <div class="cc-menu" id="ccMenu" hidden>
          <button data-a="expTela"><b>O que está na tela</b><small id="ccExpTelaN">com os filtros de agora</small></button>
          <button data-a="expTudo"><b>Conferência completa</b><small>todos os erros, checagens manuais, avisos e vendas, sem filtro</small></button></div></div>
      <button class="btn ghost" data-a="regras">Regras</button>
    </div>
  </div>

  <div class="painel cc-colar" id="ccColar" hidden>
    <ol class="cc-passos"><li>Na planilha <b>Base_&lt;mês&gt;_26</b>, abra a aba <b>RESUMO</b>.</li><li>Clique em qualquer célula, <kbd>Ctrl</kbd>+<kbd>A</kbd> e <kbd>Ctrl</kbd>+<kbd>C</kbd> (com a linha de títulos).</li><li>Cole aqui embaixo com <kbd>Ctrl</kbd>+<kbd>V</kbd>.</li></ol>
    <textarea id="ccTxt" placeholder="Cole aqui a aba RESUMO inteira…" spellcheck="false"></textarea>
    <div class="cc-linha"><button class="btn" data-a="conferirColado">Conferir</button><button class="btn sec" data-a="arquivo">Subir CSV ou Excel</button><button class="btn ghost" data-a="fechaColar">Cancelar</button>
      <span class="mini meta">Só para conferir outra planilha (outro mês, por exemplo). A do mês já vem da Base Central. Nada é gravado.</span></div>
  </div>

  <div class="painel cc-regras" id="ccRegras" hidden></div>

  <div id="ccVazio" class="painel cc-vazio">
    <h2 id="ccVazioT">Lendo a base de vendas…</h2>
    <p id="ccVazioP">A aba RESUMO da planilha de controle já está na Base Central (base atual, sincronizada a cada 15 minutos). A tela confere venda por venda o que hoje é achado pela cor das células.</p>
    <div class="cc-tres">
      <div><b>1 · Abre sozinha</b><span>Lê a base atual da Base Central. "Atualizar" lê de novo; a base se atualiza a cada 15 minutos.</span></div>
      <div><b>2 · Filtrar</b><span>Por venda, consultor, analista, estágio ou tipo de erro. Cada linha diz a coluna, o encontrado e o que fazer.</span></div>
      <div><b>3 · Exportar</b><span>O Excel sai com o que está na tela ou com a conferência completa.</span></div>
    </div>
    <div class="cc-est"><span class="mini">Confere só as vendas em</span> ${CC.ESTAGIOS.map(e => `<span class="chip">${esc(e)}</span>`).join('')}</div>
  </div>

  <div id="ccRes" hidden>
    <div class="cc-tipos" id="ccTipos" role="group" aria-label="Filtrar por tipo de erro"></div>
    <div class="painel cc-filtros">
      <label class="campo cc-q">Venda, unidade ou cliente<input id="ccQ" type="search" placeholder="ex.: GUILHERMINA 1-0219" autocomplete="off"></label>
      <label class="campo">Consultor<select id="ccCons"></select></label>
      <label class="campo">Analista<select id="ccAna"></select></label>
      <label class="campo">Estágio<select id="ccEst"></select></label>
      <div class="cc-modos" role="tablist" aria-label="O que mostrar" id="ccModos"></div>
      <button class="btn lk" data-a="limpar" id="ccLimpar" hidden>Limpar filtros</button>
    </div>
    <div class="cc-conta" id="ccConta"></div>
    <div class="painel cc-tab"><table class="t"><thead><tr>
      <th class="n">Linha</th><th>Venda</th><th>Consultor · gerente</th><th>Analista</th><th>Erro · coluna</th><th>Encontrado → esperado</th><th>O que fazer</th>
    </tr></thead><tbody id="ccCorpo"></tbody></table></div>
    <p class="mini meta cc-rod" id="ccRod"></p>
  </div>
</div>`;

/* ---------------------------------------------------------------- entrada */
function carrega(grade, como, quando) {
  let r;
  try { r = CC.rodar(grade) } catch (e) { CTX.toast('<b>Não deu para conferir</b> · ' + esc(e.message).replace(/\n/g, '<br>'), 1); return false }
  if (!r.vendas.length) { CTX.toast(`Li ${fmt(r.linhas)} linhas, mas nenhuma venda nos estágios conferidos. Confira se colou a aba RESUMO.`, 1); return false }
  RES = r; FONTE = { como, quando: quando || new Date() };
  Object.assign(F, { q: '', tipo: '', consultor: '', analista: '', estagio: '', modo: 'auto' });
  $('#ccQ').value = '';
  $('#ccVazio').hidden = true; $('#ccRes').hidden = false; $('#ccColar').hidden = true; $('#ccExpBt').disabled = false;
  opcoes(); pinta();
  const nErr = r.vendas.filter(V => V.achados.some(a => a.modo === 'auto')).length;
  CTX.toast(`<b>Conferido</b> · ${fmt(r.vendas.length)} vendas · ${fmt(nErr)} com erro`);
  return true;
}
/* a aba RESUMO que a Base Central já tem: "Base de vendas · base atual" */
let LENDO = false;
const dataBC = s => { const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(s || ''); return m ? new Date(+m[1], m[2] - 1, +m[3], +m[4], +m[5]) : null };
async function lerBase() {
  if (LENDO) return; LENDO = true; $('#ccBase').disabled = true;
  const vazio = (t, p) => { if (RES) return; $('#ccVazioT').textContent = t; if (p != null) $('#ccVazioP').innerHTML = p };
  if (!RES) $('#ccFonte').textContent = 'Lendo a base de vendas da Base Central…';
  try {
    if (!CTX.linhas) throw new Error('sem_leitura');
    const m = await CTX.linhas('vendas', CC.BC_COLS, (n, t) => vazio(`Lendo a base de vendas… ${Math.round(100 * n / Math.max(t, 1))}%`));
    if (!m) { vazio('A base de vendas ainda não tem carga na Base Central.', 'Use "Outra planilha" para colar a aba RESUMO.'); if (!RES) $('#ccFonte').textContent = 'Base de vendas sem carga.'; return }
    carrega(CC.gradeBase(m), 'base de vendas da Base Central (base atual), atualizada', dataBC(m.em));
  } catch (e) {
    const msg = String(e && e.message || e);
    const t = /sem_permissao/.test(msg) ? 'Seu acesso ainda não lê a base de vendas.' : 'Não deu para ler a base de vendas.';
    const p = /sem_permissao/.test(msg) ? 'Peça ao Pedro para liberar a Conferência de Contratos em Pessoas e acessos. Enquanto isso, "Outra planilha" confere a aba RESUMO colada.'
      : esc(msg) + '<br>Tente "Atualizar" ou use "Outra planilha" para colar a aba RESUMO.';
    if (RES) CTX.toast('<b>' + t + '</b> ' + p, 1); else { vazio(t, p); $('#ccFonte').textContent = t }
  } finally { LENDO = false; $('#ccBase').disabled = false }
}
function leTexto(txt, como) { if (!String(txt).trim()) { CTX.toast('Cole a aba RESUMO antes de conferir.', 1); return false } return carrega(CC.grade(txt), como) }
/* Excel: célula de número vem com o número (n) e o tipo (renda como texto é erro); data vira dd/mm/aaaa */
function leExcel(buf, nome) {
  const X = window.XLSX; if (!X) { CTX.toast('O leitor de Excel não carregou. Recarregue a página.', 1); return }
  const wb = X.read(buf, { type: 'array', cellNF: true, cellDates: false });
  const aba = wb.SheetNames.find(n => CC.sa(n) === 'RESUMO') || wb.SheetNames[0];
  const ws = wb.Sheets[aba]; if (!ws || !ws['!ref']) { CTX.toast('A aba ' + esc(aba) + ' está vazia.', 1); return }
  const rg = X.utils.decode_range(ws['!ref']), G = [];
  for (let r = 0; r <= rg.e.r; r++) {
    const L = [];
    for (let c = 0; c <= rg.e.c; c++) {
      const x = ws[X.utils.encode_cell({ r, c })];
      if (!x) { L.push({ t: '' }); continue }
      if (x.t === 'n' && x.z && X.SSF.is_date(x.z)) { const d = X.SSF.parse_date_code(x.v); L.push({ t: d ? `${p2(d.d)}/${p2(d.m)}/${d.y}` : String(x.v), tipo: 'd' }); continue }
      if (x.t === 'n') { L.push({ t: x.w ?? String(x.v), n: x.v, tipo: 'n' }); continue }
      if (x.t === 'b') { L.push({ t: x.v ? 'VERDADEIRO' : 'FALSO', tipo: 'b' }); continue }
      L.push({ t: x.w ?? String(x.v ?? ''), tipo: x.t === 'e' ? 'e' : 's' });
    }
    G.push(L);
  }
  carrega(G, `arquivo ${nome} · aba ${aba}`);
}
$('#ccArq').addEventListener('change', async e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return;
  const buf = await f.arrayBuffer();
  if (/\.(xlsx|xls)$/i.test(f.name)) leExcel(buf, f.name);
  else { let t; try { t = new TextDecoder('utf-8', { fatal: true }).decode(buf) } catch (x) { t = new TextDecoder('windows-1252').decode(buf) } leTexto(t, 'arquivo ' + f.name) }
});

/* ---------------------------------------------------------------- filtros */
const achadosDe = V => V.achados.map(a => ({ ...a, V }));
const todos = () => RES ? RES.vendas.flatMap(achadosDe) : [];
function filtrados() {
  const q = CC.sa(F.q);
  return todos().filter(a => (!F.modo || a.modo === F.modo) && (!F.tipo || a.tipo === F.tipo)
    && (!F.consultor || a.V.consultor === F.consultor) && (!F.analista || a.V.analistas.includes(F.analista))
    && (!F.estagio || a.V.estagio === F.estagio)
    && (!q || CC.sa(a.V.venda + ' ' + a.V.cliente + ' ' + a.V.consultor + ' ' + a.V.gerente).includes(q)));
}
function opcoes() {
  const uniq = arr => [...new Set(arr.filter(Boolean))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
  const sel = (id, lista, todosTxt) => { $(id).innerHTML = `<option value="">${todosTxt}</option>` + lista.map(x => `<option>${esc(x)}</option>`).join('') };
  sel('#ccCons', uniq(RES.vendas.map(V => V.consultor)), 'Todos');
  sel('#ccAna', uniq(RES.vendas.flatMap(V => V.analistas)), 'Todos');
  sel('#ccEst', uniq(RES.vendas.map(V => V.estagio)), 'Os ' + CC.ESTAGIOS.length + ' estágios');
}
function pinta() {
  // tipos: quantas vendas têm cada um, já com os outros filtros (menos o tipo)
  const semTipo = (() => { const g = F.tipo; F.tipo = ''; const L = filtrados(); F.tipo = g; return L })();
  const porTipo = {}; for (const a of semTipo) (porTipo[a.tipo] ||= new Set()).add(a.V);
  const T = CC.TIPOS.filter(([c, modo]) => modo === F.modo);
  $('#ccTipos').innerHTML = T.map(([c, , motivo]) => { const n = porTipo[c]?.size || 0;
    return `<button class="cc-tp${F.tipo === c ? ' on' : ''}${n ? '' : ' zero'}" data-a="tipo" data-v="${esc(c)}" aria-pressed="${F.tipo === c}" title="${esc(CC.DESCR[c])}"><b class="num">${fmt(n)}</b><span>${esc(c)}</span><small>${esc(motivo)}</small></button>` }).join('');
  $('#ccModos').innerHTML = Object.entries(MODOS).map(([m, nome]) => { const n = new Set(todos().filter(a => a.modo === m).map(a => a.V)).size;
    return `<button role="tab" class="${F.modo === m ? 'on' : ''}" aria-selected="${F.modo === m}" data-a="modo" data-v="${m}">${nome} <i>${fmt(n)}</i></button>` }).join('');
  const L = filtrados();
  const vendas = new Set(L.map(a => a.V));
  const filtro = F.q || F.tipo || F.consultor || F.analista || F.estagio;
  $('#ccLimpar').hidden = !filtro;
  const total = RES.vendas.length;
  $('#ccConta').innerHTML = F.modo === 'auto'
    ? `<b class="num">${fmt(L.length)}</b> ${L.length === 1 ? 'erro' : 'erros'} em <b class="num">${fmt(vendas.size)}</b> de ${fmt(total)} vendas conferidas${filtro ? ' <span class="chip az">filtrado</span>' : ''}`
    : F.modo === 'manual' ? `<b class="num">${fmt(vendas.size)}</b> ${vendas.size === 1 ? 'venda' : 'vendas'} para abrir o processo: estas regras não dá para checar pela planilha`
    : `<b class="num">${fmt(L.length)}</b> ${L.length === 1 ? 'aviso' : 'avisos'}: não contam como erro`;
  $('#ccExpTelaN').textContent = `${fmt(L.length)} linhas, com os filtros de agora`;
  const ordem = (a, b) => a.V.linha - b.V.linha || CC.TIPO[a.tipo].ordem - CC.TIPO[b.tipo].ordem;
  let ant = null;
  $('#ccCorpo').innerHTML = L.sort(ordem).map(a => { const nova = a.V !== ant; ant = a.V; const V = a.V;
    return `<tr class="${nova ? 'nv' : 'mesma'}">
      <td class="n meta">${nova ? V.linha : ''}</td>
      <td class="cc-venda">${nova ? `<b>${esc(V.venda)}</b><small>${esc(V.cliente)}</small>${/^https?:\/\//.test(V.processo) ? `<a href="${esc(V.processo)}" target="_blank" rel="noopener" title="Abrir o processo no Anapro">processo ↗</a>` : ''}` : ''}</td>
      <td>${nova ? `${esc(V.consultor || '—')}<small>${esc(V.gerente)}</small>` : ''}</td>
      <td>${nova ? esc(V.analistas.join(', ') || '—') : ''}</td>
      <td class="cc-err"><span class="chip ${a.modo === 'auto' ? 'r' : a.modo === 'manual' ? 'w' : 'az'}">${esc(a.tipo)}</span><small class="mono">${esc(a.coluna)}</small></td>
      <td class="cc-enc">${esc(a.encontrado)}${a.esperado ? `<small>→ ${esc(a.esperado)}</small>` : ''}</td><td class="cc-faz">${esc(a.ajuste)}</td></tr>` }).join('')
    || `<tr><td colspan="7" class="vazio">${F.modo === 'auto' && !filtro ? 'Nenhum erro nas vendas conferidas.' : 'Nada com estes filtros.'}</td></tr>`;
  $('#ccFonte').innerHTML = `<span class="chip ok">conferido</span> ${esc(FONTE.como)} · ${agoraTxt(FONTE.quando)} · ${fmt(RES.linhas)} linhas na planilha, <b>${fmt(total)}</b> nos ${CC.ESTAGIOS.length} estágios conferidos`;
  $('#ccRod').textContent = `Conferência de Contratos ${VERSAO_MOD} · contagem = vendas com o erro (uma venda pode ter mais de um) · nada é gravado no banco`;
  CTX.titulo('Conferência de Contratos');
}

/* ---------------------------------------------------------------- regras (transparência) */
function regras() {
  const box = $('#ccRegras');
  if (!box.hidden) { box.hidden = true; return }
  const dp = Object.entries(CC.DEPARA).map(([ae, x]) => `<tr><td><b>${esc(ae)}</b></td><td>${x.fin.map(esc).join(' ou ')}</td><td>${esc(x.esc)}</td></tr>`).join('');
  box.innerHTML = `<div class="cc-rg-cab"><h2>Como cada erro é achado</h2><button class="btn sec sm" data-a="regras">Fechar</button></div>
    <p class="mini">Vale só para as vendas em: ${CC.ESTAGIOS.map(esc).join(' · ')}. A contagem é por venda.</p>
    <table class="t"><thead><tr><th>Erro</th><th>Tipo</th><th>Quando aparece</th><th>O que fazer</th></tr></thead><tbody>
    ${CC.TIPOS.map(([c, modo, , aj]) => `<tr><td class="nw"><b>${esc(c)}</b></td><td class="nw">${MODO_TXT[modo]}</td><td>${esc(CC.DESCR[c])}</td><td>${esc(aj)}</td></tr>`).join('')}</tbody></table>
    <h3>Finalidade e escritura esperadas para cada status a repassar (AE)</h3>
    <table class="t cc-dp"><thead><tr><th>Status a repassar (AE)</th><th>Finalidade UAU (W)</th><th>Escritura UAU (V)</th></tr></thead><tbody>${dp}</tbody></table>
    <p class="mini meta">Normativo RET 1: renda até ${CC.reais(CC.RENDA_RET1)}, VGV até ${CC.reais(CC.VGV_RET1)}, financiamento CEF até ${CC.reais(CC.FIN_RET1)}; só Studio, 1D e 1D+Office. Regras do setor de contratos, revistas com o Pedro em 11/12/2026.</p>`;
  box.hidden = false; box.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ---------------------------------------------------------------- Excel (padrão Data & Export: vinho no título, vermelho no que é calculado) */
let _xl = null;
const exceljs = () => window.ExcelJS ? Promise.resolve() : (_xl ||= new Promise((ok, erro) => { const s = document.createElement('script'); s.src = 'https://cdn.jsdelivr.net/npm/exceljs@4.4.0/dist/exceljs.min.js'; s.onload = ok; s.onerror = () => { _xl = null; erro(new Error('não carregou o gerador de Excel')) }; document.head.appendChild(s) }));
async function exporta(tudo) {
  $('#ccMenu').hidden = true;
  if (!RES) return;
  try { await exceljs() } catch (e) { CTX.toast(esc(e.message), 1); return }
  const L = (tudo ? todos() : filtrados()).sort((a, b) => a.V.linha - b.V.linha || CC.TIPO[a.tipo].ordem - CC.TIPO[b.tipo].ordem);
  const esperado = tudo ? RES.vendas.reduce((s, V) => s + V.achados.length, 0) : filtrados().length;
  if (L.length !== esperado) { CTX.toast('A exportação não bateu com a tela; nada foi gerado.', 1); return }
  const wb = new ExcelJS.Workbook(); wb.creator = CTX.email || 'Base Central';
  const VINHO = 'FF5C0A10', VERM = 'FFC41420';
  const cab = (ws, cols, calc = []) => {
    ws.columns = cols.map(([h, w]) => ({ header: h, width: w }));
    const r = ws.getRow(1); r.font = { bold: true, color: { argb: 'FFFFFFFF' }, name: 'Calibri' }; r.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: VINHO } }; r.alignment = { vertical: 'middle', wrapText: true }; r.height = 30;
    ws.views = [{ state: 'frozen', ySplit: 1 }];
    ws.autoFilter = { from: { row: 1, column: 1 }, to: { row: 1, column: cols.length } };
    for (const i of calc) ws.getColumn(i).font = { color: { argb: VERM } };
  };
  const agora = new Date();
  const filtroTxt = tudo ? 'nenhum (conferência completa)' : [F.modo && 'mostrando: ' + MODOS[F.modo], F.tipo && 'erro: ' + F.tipo, F.consultor && 'consultor: ' + F.consultor, F.analista && 'analista: ' + F.analista, F.estagio && 'estágio: ' + F.estagio, F.q && 'busca: ' + F.q].filter(Boolean).join(' · ');
  // Resumo
  const wr = wb.addWorksheet('Resumo');
  wr.columns = [{ width: 34 }, { width: 16 }, { width: 70 }];
  wr.addRow(['Conferência de Contratos · Metrocasa']).font = { bold: true, size: 14, color: { argb: VINHO } };
  [['Base', 'Planilha de controle do setor de contratos, aba RESUMO (' + FONTE.como + ')'], ['Posição da planilha', agoraTxt(FONTE.quando)], ['Exportado em', agoraTxt(agora)],
   ['Exportado por', CTX.email || '—'], ['Filtros', filtroTxt || 'nenhum'], ['Linhas da planilha', RES.linhas], ['Vendas conferidas (' + CC.ESTAGIOS.length + ' estágios)', RES.vendas.length],
   ['Linhas exportadas na aba Erros', L.length], ['Versão', 'Conferência de Contratos ' + VERSAO_MOD]].forEach(r => wr.addRow(r));
  wr.addRow([]);
  const h = wr.addRow(['Erro', 'Vendas', 'Motivo']); h.font = { bold: true, color: { argb: 'FFFFFFFF' } }; h.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: VINHO } };
  const base = tudo ? RES.vendas.flatMap(achadosDe) : L;
  for (const [c, modo, motivo] of CC.TIPOS) { const n = new Set(base.filter(a => a.tipo === c).map(a => a.V)).size; wr.addRow([c + (modo === 'auto' ? '' : modo === 'manual' ? ' (manual)' : ' (aviso)'), n, motivo]) }
  // Erros
  const we = wb.addWorksheet('Erros');
  cab(we, [['Linha', 8], ['Venda', 40], ['Cliente', 34], ['Processo', 16], ['Estágio', 30], ['Consultor/parceiro', 22], ['Gerente', 18], ['Gestor', 16], ['Analista', 18], ['Erro', 22], ['Tipo', 14], ['Coluna', 14], ['Encontrado', 60], ['Esperado', 36], ['O que fazer', 60]], [10, 11, 14, 15]);
  for (const a of L) { const V = a.V, id = (V.processo.match(/idProcesso=(\d+)/) || [])[1];
    const r = we.addRow([V.linha, V.venda, V.cliente, id || V.processo, V.estagio, V.consultor, V.gerente, V.gestor, V.analistas.join(', '), a.tipo, MODO_TXT[a.modo], a.coluna, a.encontrado, a.esperado, a.ajuste]);
    if (id) r.getCell(4).value = { text: id, hyperlink: V.processo };
    r.getCell(4).numFmt = '@' }
  // Vendas (todas as conferidas, com os erros de cada uma)
  if (tudo) {
    const wv = wb.addWorksheet('Vendas');
    cab(wv, [['Linha', 8], ['Venda', 40], ['Cliente', 34], ['Estágio', 30], ['Consultor/parceiro', 22], ['Gerente', 18], ['Analista', 18], ['Erros', 8], ['Quais erros', 60], ['Avisos', 30]], [8, 9, 10]);
    for (const V of RES.vendas) { const e = [...new Set(V.achados.filter(a => a.modo === 'auto').map(a => a.tipo))];
      wv.addRow([V.linha, V.venda, V.cliente, V.estagio, V.consultor, V.gerente, V.analistas.join(', '), e.length, e.join(' · '), [...new Set(V.achados.filter(a => a.modo === 'aviso').map(a => a.tipo))].join(' · ')]) }
  }
  // Regras (dicionário)
  const wg = wb.addWorksheet('Regras');
  cab(wg, [['Erro', 22], ['Tipo', 16], ['Quando aparece', 90], ['O que fazer', 70]]);
  for (const [c, modo, , aj] of CC.TIPOS) wg.addRow([c, MODO_TXT[modo], CC.DESCR[c], aj]).alignment = { wrapText: true, vertical: 'top' };
  wg.addRow([]); wg.addRow(['Vendas conferidas', '', CC.ESTAGIOS.join(' · ')]);
  for (const [ae, x] of Object.entries(CC.DEPARA)) wg.addRow(['AE: ' + ae, '', 'Finalidade (W): ' + x.fin.join(' ou ') + ' · Escritura (V): ' + x.esc]);
  const buf = await wb.xlsx.writeBuffer();
  const nome = `METROCASA_CONFERENCIA_CONTRATOS_${agora.getFullYear()}-${p2(agora.getMonth() + 1)}-${p2(agora.getDate())}_${p2(agora.getHours())}h${p2(agora.getMinutes())}${tudo ? '_completa' : ''}.xlsx`;
  const url = URL.createObjectURL(new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }));
  const lk = document.createElement('a'); lk.href = url; lk.download = nome; document.body.appendChild(lk); lk.click(); lk.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000);
  CTX.toast(`<b>Excel gerado</b> · ${fmt(L.length)} linhas · ${esc(nome)}`);
}

/* ---------------------------------------------------------------- eventos */
RAIZ.addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (!b || !RAIZ.contains(b)) { if (!e.target.closest('.cc-exp')) $('#ccMenu').hidden = true; return }
  const a = b.dataset.a;
  if (a === 'base') lerBase();
  else if (a === 'colar') { $('#ccColar').hidden = !$('#ccColar').hidden; if (!$('#ccColar').hidden) $('#ccTxt').focus() }
  else if (a === 'fechaColar') $('#ccColar').hidden = true;
  else if (a === 'conferirColado') { if (leTexto($('#ccTxt').value, 'aba RESUMO colada')) $('#ccTxt').value = '' }
  else if (a === 'arquivo') $('#ccArq').click();
  else if (a === 'menuExp') $('#ccMenu').hidden = !$('#ccMenu').hidden;
  else if (a === 'expTela') exporta(false);
  else if (a === 'expTudo') exporta(true);
  else if (a === 'regras') regras();
  else if (a === 'tipo') { F.tipo = F.tipo === b.dataset.v ? '' : b.dataset.v; pinta() }
  else if (a === 'modo') { F.modo = b.dataset.v; F.tipo = ''; pinta() }
  else if (a === 'limpar') { Object.assign(F, { q: '', tipo: '', consultor: '', analista: '', estagio: '' }); $('#ccQ').value = ''; $('#ccCons').value = $('#ccAna').value = $('#ccEst').value = ''; pinta() }
});
$('#ccTxt').addEventListener('paste', () => setTimeout(() => { const t = $('#ccTxt').value; if (t.length > 2000) leTexto(t, 'aba RESUMO colada') && ($('#ccTxt').value = '') }, 30));
let _q; $('#ccQ').addEventListener('input', e => { clearTimeout(_q); _q = setTimeout(() => { F.q = e.target.value; pinta() }, 120) });
$('#ccCons').addEventListener('change', e => { F.consultor = e.target.value; pinta() });
$('#ccAna').addEventListener('change', e => { F.analista = e.target.value; pinta() });
$('#ccEst').addEventListener('change', e => { F.estagio = e.target.value; pinta() });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !RAIZ.hidden) { $('#ccMenu').hidden = true } });

CTX.titulo('Conferência de Contratos');
/* para testes: window.CC_TESTE devolve a contagem e as linhas por tipo da última conferência */
window.CC_TESTE = () => RES && { lidas: RES.linhas, escopo: RES.vendas.length, conta: RES.conta,
  tipos: Object.fromEntries(CC.TIPOS.map(([c]) => [c, RES.vendas.filter(V => V.achados.some(a => a.tipo === c)).map(V => V.linha)])) };
window.CC_CARREGA = (txt, como) => leTexto(txt, como || 'teste');
lerBase();
return { ir() {}, aoMostrar() { CTX.titulo('Conferência de Contratos') }, telas: {} };
}

MODULOS["contratos"]={libs:[],css:'mod/contratos.css',montar(RAIZ,CTX){return montaContratos(RAIZ,CTX)}};
})();

/* gerado por modulos/build_umc.py a partir de 1_Sistemas/Sistema UMC/site — não editar à mão */
window.MODULOS=window.MODULOS||{};
(()=>{
/* Sistema UMC · fase 1 (Onboarding) · módulo #/umc da Base Central.
   Especificação da UMC de 01/12/2026 (Jenniffer Diniz). Fonte única desta tela; o gerador é Base Central/modulos/build_umc.py.
   Nenhum dado no código: tudo vem das funções public.umc_* (schema umc), que conferem o perfil no banco.
   O CPF nunca chega como chave: a pessoa é identificada pelo id (uuid) da ETV no Supabase. */
function montaUMC(RAIZ, CTX) {
'use strict';
const VERSAO_MOD = '1.1.0';

/* ------------------------------------------------------------------ utilidades */
const $ = s => RAIZ.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const p2 = n => String(n).padStart(2, '0');
const iso = d => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
const HOJE = () => iso(new Date());
const br = s => s ? `${s.slice(8, 10)}/${s.slice(5, 7)}/${s.slice(0, 4)}` : '—';
const brc = s => s ? `${s.slice(8, 10)}/${s.slice(5, 7)}` : '—';
const brh = s => { if (!s) return '—'; const d = new Date(s); return `${p2(d.getDate())}/${p2(d.getMonth() + 1)} ${p2(d.getHours())}:${p2(d.getMinutes())}` };
const hm = s => { if (!s) return ''; const d = new Date(s); return `${p2(d.getHours())}:${p2(d.getMinutes())}` };
const dt = s => new Date(s + 'T12:00:00');
const addDias = (s, n) => { const d = dt(s); d.setDate(d.getDate() + n); return iso(d) };
const diasEntre = (a, b) => Math.round((dt(b) - dt(a)) / 864e5);
const DOW = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
const DOWC = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
const dow = s => DOW[dt(s).getDay()];
const pct = (a, b) => b ? Math.round(100 * a / b) + '%' : '—';
const pc1 = (a, b) => b ? (100 * a / b).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + '%' : '—';
const n1 = n => n == null || isNaN(n) ? '—' : Number(n).toLocaleString('pt-BR', { maximumFractionDigits: 1 });
const sa = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase();
const nomeCurto = s => { const p = String(s || '').split(' ').filter(Boolean); return p.length > 2 ? p[0] + ' ' + p[p.length - 1] : p.join(' ') };
const primeiro = s => String(s || '').split(/[\s@.]/)[0];
const cap = s => String(s || '').toLowerCase().replace(/(^|\s)\S/g, c => c.toUpperCase());

const PERFIS = { gestao: 'Gestão', coord: 'Coordenação', tr_onb: 'Treinador(a) Onboarding', tr_aca: 'Treinador(a) Metro Academy',
  as_onb: 'Assistente Onboarding', as_aca: 'Assistente Metro Academy', dp: 'DP', rh: 'RH' };
const AREAS = { onb: 'Onboarding', jor: 'Jornada do Campeão', aca: 'Metro Academy', peg: 'PEG' };
const PRES = { presente: ['Presente', 'P', 'ok'], atraso: ['Atraso', 'A', 'w'], ausente: ['Ausente', 'F', 'r'], justificado: ['Justificado', 'J', 'az'] };
const APT = { destaque: ['Destaque', 'ok'], observacao: ['Observação', ''], leve: ['Leve', 'az'], medio: ['Médio', 'w'], critico: ['Crítico', 'r'] };
const CNPJ = { pendente: 'Pendente', solicitado: 'Solicitado', ok: 'OK' };
const STM = { em_curso: 'Em curso', concluido: 'Concluído', desistencia: 'Desistência', desligamento: 'Desligamento' };
const STT = { planejada: 'Planejada', em_curso: 'Em curso', encerrada: 'Encerrada', cancelada: 'Cancelada' };
const TAB = { usuarios: 'Usuário', regras: 'Regra', turmas: 'Turma', matriculas: 'Matrícula', prestadores: 'Cadastro', documentacao: 'Documentação',
  sensivel: 'Dado sensível', presencas: 'Presença', provas: 'Prova', dinamicas: 'Dinâmica', avaliacoes: 'Avaliação', apontamentos: 'Apontamento', relatorios: 'Relatório' };
const ERROS = [
  ['sem_permissao', 'Seu perfil não pode fazer isso.'],
  ['motivo_obrigatorio', 'Escreva o motivo: ele vai para o histórico.'],
  ['sem_login_supabase', 'Esse e-mail ainda não tem login. Crie o usuário no Supabase (Authentication › Add user) e tente de novo.'],
  ['fora_da_turma', 'A pessoa não está nesta turma.'], ['dia_fora_da_turma', 'O dia está fora do período da turma.'],
  ['turma_nao_encontrada', 'Turma não encontrada.'], ['nota_avaliacao_1_a_5', 'As notas da avaliação vão de 1 a 5.'],
  ['nao_tira_o_proprio_acesso', 'Você não pode tirar o seu próprio acesso de Gestão.'],
  ['turmas_codigo_key', 'Já existe uma turma com esse código.'], ['turmas_codigo_check', 'Código da turma fora do padrão T-DD.MM.AA-INICIAIS.'],
  ['presencas_check', 'Ausência e justificativa precisam de motivo.'], ['provas_nota_check', 'A nota da prova vai de 0 a 30.']];
const msgErro = e => { const m = String(e && e.message || e); for (const [k, v] of ERROS) if (m.includes(k)) return v; return m };
const R = (fn, args) => CTX.rpc(fn, args || {});
const falha = e => CTX.toast('<b>Não deu.</b> ' + esc(msgErro(e)), true);
const ok = h => CTX.toast(h);

/* ------------------------------------------------------------------ estado */
let EU = null, TURMAS = [], T = null, TSEL = null, DIA = null, VISTA = '', SUB = 'presenca', PREST = null;
let BUF = {};                 // alterações ainda não salvas: BUF[tipo][chave] = item
const FP = { q: '', dir: '', etapa: '', ac: '' };
const RG = (k, d) => EU && EU.regras && EU.regras[k] != null ? EU.regras[k] : d;
const pode = a => !!(EU && EU.pode && EU.pode[a]);
const LOGO = new URL('mod/umc-img/umc.png', document.baseURI).href;

RAIZ.innerHTML = `
<div class="umc tela">
  <div class="cab">
    <div><h1 id="uTit">Sistema UMC</h1><p id="uSub">Universidade Metrocasa · Onboarding</p></div>
    <div class="acoes"><span class="fresco" id="uEtv" hidden></span><button class="btn sec" data-a="atualizar" title="Lê de novo do banco (a Estrutura/ETV sincroniza de hora em hora)">Atualizar dados</button></div>
  </div>
  <nav class="umc-abas" id="uAbas"></nav>
  <div id="uCorpo"><div class="esqueleto"></div></div>
</div>
<div class="umc-modal" id="uModal" hidden><div class="umc-modal-box" role="dialog" aria-modal="true"></div></div>`;

/* ------------------------------------------------------------------ carga */
async function inicia() {
  try { EU = await R('umc_eu') }
  catch (e) {
    $('#uAbas').innerHTML = '';
    $('#uCorpo').innerHTML = /sem_permissao/.test(e.message)
      ? `<div class="painel vazio"><b>Você ainda não tem perfil no Sistema UMC.</b><br>Peça à Gestão da UMC para incluir o seu e-mail em Administração › Usuários.</div>`
      : `<div class="painel vazio">Não deu para abrir: ${esc(msgErro(e))}<br><br><button class="btn" data-a="atualizar">Tentar de novo</button></div>`;
    return;
  }
  if (EU.troca_senha) return trocaSenha();
  $('#uSub').textContent = `Universidade Metrocasa · ${PERFIS[EU.perfil] || EU.perfil} · ${primeiro(EU.nome)}`;
  if (EU.etv_em) { const e = $('#uEtv'); e.hidden = false; e.textContent = 'Estrutura ' + brh(EU.etv_em); e.title = 'Última sincronização da Estrutura (ETV) com o banco' }
  await carregaTurmas();
  mostra(CTX.vista() || VISTA);
}
async function carregaTurmas(manter) {
  TURMAS = await R('umc_turmas', { p_programa: 'onb' });
  const salvo = Number(localStorage.getItem('umc_turma')) || null;
  if (!TURMAS.some(t => t.id === TSEL)) TSEL = null;
  if (!TSEL) TSEL = (TURMAS.find(t => t.id === salvo) || TURMAS.find(t => t.status === 'em_curso') || TURMAS[0] || {}).id || null;
  if (TSEL && (!manter || !T || T.turma.id !== TSEL)) { try { await carregaTurma(TSEL) } catch (e) { T = null; TSEL = null; falha(e) } }
  else if (!TSEL) T = null;
}
async function carregaTurma(id) {
  T = await R('umc_turma', { p_turma: id });
  TSEL = id; localStorage.setItem('umc_turma', id);
  const ds = diasTurma(T.turma);
  if (!DIA || !ds.includes(DIA)) DIA = ds.includes(HOJE()) ? HOJE() : (ds.filter(d => d <= HOJE()).pop() || ds[0]);
}
const diasTurma = t => { const L = []; for (let d = t.data_inicio; d <= t.data_fim; d = addDias(d, 1)) { const w = dt(d).getDay(); if (w > 0 && w < 6) L.push(d) } return L };
const ativos = () => T ? T.alunos.filter(a => a.status === 'em_curso' || a.status === 'concluido') : [];
const temBuf = () => Object.values(BUF).some(o => Object.keys(o || {}).length);

/* ------------------------------------------------------------------ cálculos por pessoa (fonte única da tela, do relatório e do Excel) */
function met(a) {
  const P = a.pres || {}, ch = Object.keys(P), pres = ch.filter(d => P[d].s === 'presente' || P[d].s === 'atraso').length;
  const nota = a.prova && a.prova.nota != null ? Number(a.prova.nota) : null, min = Number(RG('prova_min', 21));
  const din = a.din || {}, ag = (din.ag_qui || 0) + (din.ag_sex || 0);
  const nv = a.aval && a.aval.notas ? Object.values(a.aval.notas).map(Number).filter(n => n > 0) : [];
  return { ch: ch.length, pres, pp: ch.length ? pres / ch.length : null, nota, aprov: nota == null ? null : nota >= min,
    destaque: nota != null && nota >= Number(RG('prova_destaque', 30)), ag, conv: din.conversas ? ag / din.conversas : null,
    media: nv.length ? nv.reduce((x, y) => x + y, 0) / nv.length : null, doc: a.doc || {},
    faltas: ch.filter(d => P[d].s === 'ausente' || P[d].s === 'justificado').length };
}
/* classificação provisória da seção 12 (limites na tabela de regras) */
function classif(a, m) {
  const M = []; let nv = 0; const s = (n, t) => { M.push(t); nv = Math.max(nv, n) };
  if (a.status === 'desistencia' || a.status === 'desligamento') s(3, STM[a.status]);
  if (m.pp != null && m.ch >= 2 && m.pp < Number(RG('presenca_critica', 0.6))) s(3, 'presença ' + pct(m.pres, m.ch));
  if (m.aprov === false) s(3, 'reprovado na prova');
  const d = m.doc, cd = Number(RG('cnpj_parado_dias', 7));
  if (d.cnpj_status && d.cnpj_status !== 'ok' && d.cnpj_desde && diasEntre(d.cnpj_desde, HOJE()) >= cd) s(3, `CNPJ parado há ${diasEntre(d.cnpj_desde, HOJE())} dias`);
  if ((a.apont || []).some(x => x.tipo === 'critico')) s(3, 'apontamento crítico');
  if (m.aprov && m.nota < Number(RG('prova_media', 24))) s(2, 'nota ' + n1(m.nota));
  if (m.media != null && m.media < Number(RG('avaliacao_media', 3.5))) s(2, 'avaliação ' + n1(m.media));
  if (T && d.documentos !== 'ok' && diasEntre(T.turma.data_inicio, HOJE()) >= Number(RG('doc_pendente_dias', 3))) s(2, 'documentação pendente');
  if ((a.apont || []).some(x => x.tipo === 'medio')) s(2, 'apontamento médio');
  if (m.faltas === 1) s(1, '1 falta');
  if ((a.apont || []).some(x => x.tipo === 'leve')) s(1, 'apontamento leve');
  return { nv, M, rot: ['Sem alerta', 'Leve', 'Médio', 'Crítico'][nv], cls: ['ok', 'az', 'w', 'r'][nv] };
}
const diaN = d => T ? diasTurma(T.turma).indexOf(d) + 1 : 0;
const tema = n => (RG('semana_onb', {}) || {})[String(n)] || '';
const criterios = () => RG('criterios_onb', []) || [];

/* ------------------------------------------------------------------ navegação */
const ABAS = () => [['painel', 'Painel', pode('onb')], ['turmas', 'Turmas', true], ['lancar', 'Lançamentos do dia', pode('onb')],
  ['prest', 'Prestadores', true], ['rel', 'Relatórios', pode('relatorio') || pode('exportar')], ['adm', 'Administração', pode('admin')]].filter(a => a[2]);
const TIT = { painel: 'Painel do Onboarding', turmas: 'Turmas', lancar: 'Lançamentos do dia', prest: 'Prestadores', rel: 'Relatórios', adm: 'Administração' };
function mostra(v) {
  if (!EU || EU.troca_senha) return;
  const L = ABAS(); if (!L.some(a => a[0] === v)) v = L[0][0];
  VISTA = v;
  $('#uAbas').innerHTML = L.map(([c, n]) => `<a href="#/umc/${c}" class="${c === v ? 'on' : ''}">${n}</a>`).join('');
  $('#uTit').textContent = TIT[v];
  CTX.titulo(TIT[v]);
  pinta();
}
function pinta() {
  const f = { painel: vPainel, turmas: vTurmas, lancar: vLancar, prest: vPrest, rel: vRel, adm: vAdm }[VISTA];
  try { $('#uCorpo').innerHTML = f() } catch (e) { console.error(e); $('#uCorpo').innerHTML = `<div class="painel vazio">Erro ao montar a tela: ${esc(e.message)}</div>` }
  if (VISTA === 'prest' && !PREST) carregaPrest();
  if (VISTA === 'adm' && !ADM) carregaAdm();
}

/* ------------------------------------------------------------------ peças */
const chip = (t, c, tt) => `<span class="chip ${c || ''}"${tt ? ` title="${esc(tt)}"` : ''}>${esc(t)}</span>`;
const quem = a => `<button class="umc-nome" data-a="ficha" data-k="${a.k}"><b>${esc(cap(nomeCurto(a.nome)))}</b><small>${esc(a.apelido || '—')} · ${esc(a.diretor || '—')}</small></button>`;
const selTurma = (rot = 'Turma') => TURMAS.length ? `<label class="campo umc-sel">${rot}<select data-f="turma">${TURMAS.map(t => `<option value="${t.id}"${t.id === TSEL ? ' selected' : ''}>${esc(t.codigo)} · ${STT[t.status]}</option>`).join('')}</select></label>` : '';
const selDia = () => `<div class="umc-dias" role="group" aria-label="Dia">${diasTurma(T.turma).map((d, i) =>
  `<button data-a="dia" data-d="${d}" class="${d === DIA ? 'on' : ''}${d === HOJE() ? ' hoje' : ''}"><b>${DOWC[dt(d).getDay()]}</b><small>${brc(d)}</small></button>`).join('')}</div>`;
const quad = (a, dias) => `<span class="umc-sq">${dias.map(d => { const p = (a.pres || {})[d]; return `<i class="${p ? PRES[p.s][2] : ''}" title="${esc(DOW[dt(d).getDay()] + ' ' + brc(d) + ': ' + (p ? PRES[p.s][0] + (p.motivo ? ' · ' + p.motivo : '') : 'sem chamada'))}"></i>` }).join('')}</span>`;
const docChip = (st, tipo) => st === 'ok' ? chip('OK', 'ok') : st === 'solicitado' ? chip('Solicitado', 'w') : chip('Pendente', tipo === 'conta' ? 'w' : 'r');
const semTurma = () => `<div class="painel vazio"><b>Nenhuma turma de Onboarding ainda.</b><br>${pode('turma') ? 'Crie a primeira turma em Turmas.' : 'Quando a UMC criar uma turma, ela aparece aqui.'}${pode('turma') ? '<br><br><button class="btn" data-a="novaTurma">+ Nova turma</button>' : ''}</div>`;
const kpi = (n, rot, sub, cls) => `<div class="umc-k ${cls || ''}"><div class="num">${n}</div><b>${rot}</b>${sub ? `<small>${sub}</small>` : ''}</div>`;
const barra = (rot, v, max, txt, cls) => `<div class="umc-bar ${cls || ''}"><span>${esc(rot)}</span><i><u style="width:${max ? Math.min(100, 100 * v / max) : 0}%"></u></i><b>${txt}</b></div>`;
const faseTurma = t => { if (t.status !== 'em_curso') return STT[t.status]; const ds = diasTurma(t); const i = ds.indexOf(HOJE());
  return i >= 0 ? `Dia ${i + 1} de ${ds.length} · ${tema(i + 1)}` : HOJE() < t.data_inicio ? 'Começa ' + brc(t.data_inicio) : 'Semana concluída' };

/* ================================================================== PAINEL (9.1) */
function vPainel() {
  if (!T) return semTurma();
  const A = ativos(), ds = diasTurma(T.turma), ms = A.map(a => [a, met(a)]);
  const ch = ms.reduce((s, [, m]) => s + m.ch, 0), pr = ms.reduce((s, [, m]) => s + m.pres, 0);
  const cnpj = A.filter(a => a.doc && a.doc.cnpj_status === 'ok').length, conta = A.filter(a => a.doc && a.doc.conta_status === 'ok').length;
  const cn = ms.filter(([, m]) => m.nota != null), aprov = cn.filter(([, m]) => m.aprov).length;
  const mediaNota = cn.length ? cn.reduce((s, [, m]) => s + m.nota, 0) / cn.length : null;
  const cls = ms.map(([a, m]) => classif(a, m)), crit = cls.filter(c => c.nv === 3).length;
  const lib = A.filter(a => a.doc && a.doc.liberado).length;
  const porDia = ds.map(d => { const c = A.filter(a => (a.pres || {})[d]).length, p = A.filter(a => { const x = (a.pres || {})[d]; return x && (x.s === 'presente' || x.s === 'atraso') }).length; return [d, c, p] });
  const crit7 = criterios().map(c => { const v = A.map(a => a.aval && a.aval.notas && Number(a.aval.notas[c])).filter(n => n > 0); return [c, v.length ? v.reduce((x, y) => x + y, 0) / v.length : null, v.length] });
  const cont = (k, v) => A.filter(a => (a.doc || {})[k] === v || (!a.doc && v === 'pendente')).length;
  return `
  <div class="umc-filtro">${selTurma()}<span class="mini">${esc(faseTurma(T.turma))} · ${br(T.turma.data_inicio)} a ${br(T.turma.data_fim)} · ${esc((T.turma.treinadores || []).join(', ') || 'sem treinador')}</span></div>
  <div class="umc-kpis">
    ${kpi(A.length, 'Em treinamento', T.alunos.length > A.length ? `${T.alunos.length - A.length} ${T.alunos.length - A.length === 1 ? 'saiu' : 'saíram'}` : 'convocados na turma')}
    ${kpi(pct(pr, ch), 'Presença', `${pr} de ${ch} chamadas`)}
    ${kpi(`${cnpj}/${A.length}`, 'CNPJ regularizado', `${pct(cnpj, A.length)} · conta ok ${conta}`)}
    ${kpi(cn.length ? pct(aprov, cn.length) : '—', 'Aprovação na prova', cn.length ? `média ${n1(mediaNota)} · ${cn.length} com nota` : 'sem prova lançada')}
    ${kpi(`${lib}/${A.length}`, 'Liberados', 'documentação completa')}
    ${kpi(crit, 'Críticos', 'pela classificação da UMC', crit ? 'r' : '')}
  </div>
  <div class="umc-grid3">
    <div class="painel"><h3>Presença por dia</h3><p class="mini">convocados × presentes (presente + atraso)</p>
      ${porDia.map(([d, c, p]) => barra(`${DOWC[dt(d).getDay()]} ${brc(d)}`, p, A.length, c ? `${p}/${A.length}` : 'sem chamada', c ? '' : 'vz')).join('')}</div>
    <div class="painel"><h3>CNPJ e conta</h3><p class="mini">situação para a liberação</p>
      ${barra('CNPJ ok', cont('cnpj_status', 'ok'), A.length, String(cont('cnpj_status', 'ok')), 'ok')}
      ${barra('CNPJ solicitado', cont('cnpj_status', 'solicitado'), A.length, String(cont('cnpj_status', 'solicitado')), 'w')}
      ${barra('CNPJ pendente', cont('cnpj_status', 'pendente'), A.length, String(cont('cnpj_status', 'pendente')), 'r')}
      ${barra('Conta ok', cont('conta_status', 'ok'), A.length, String(cont('conta_status', 'ok')), 'ok')}
      ${barra('Conta pendente', cont('conta_status', 'pendente'), A.length, String(cont('conta_status', 'pendente')), 'w')}</div>
    <div class="painel"><h3>Avaliação do treinador</h3><p class="mini">média de 1 a 5 por critério</p>
      ${crit7.map(([c, v, n]) => barra(c, v || 0, 5, v == null ? '—' : n1(v), v != null && v < Number(RG('avaliacao_media', 3.5)) ? 'w' : '')).join('')}</div>
  </div>
  <h2 class="sec">Alunos <small>${A.length} em treinamento · clique no nome para abrir a ficha</small></h2>
  <div class="painel umc-tab"><table class="t resp"><thead><tr><th>Prestador</th><th>Presença seg–sex</th><th>CNPJ</th><th>Conta</th>${pode('notas') ? '<th class="n">Prova</th><th class="n">Agend.</th><th class="n">Avaliação</th>' : ''}<th>Situação</th></tr></thead><tbody>
  ${T.alunos.map(a => { const m = met(a), c = classif(a, m); return `<tr class="${a.status === 'em_curso' || a.status === 'concluido' ? '' : 'umc-fora'}">
    <td data-r="Prestador">${quem(a)}</td><td data-r="Presença">${quad(a, ds)} <small class="mini">${pct(m.pres, m.ch)}</small></td>
    <td data-r="CNPJ">${docChip(m.doc.cnpj_status || 'pendente')}</td><td data-r="Conta">${docChip(m.doc.conta_status || 'pendente', 'conta')}</td>
    ${pode('notas') ? `<td class="n" data-r="Prova">${m.nota == null ? '—' : chip(n1(m.nota), m.destaque ? 'mc' : m.aprov ? 'ok' : 'r')}</td><td class="n" data-r="Agend.">${a.din ? m.ag : '—'}</td><td class="n" data-r="Avaliação">${n1(m.media)}</td>` : ''}
    <td data-r="Situação">${a.status !== 'em_curso' ? chip(STM[a.status], a.status === 'concluido' ? 'ok' : 'r') + ' ' : ''}${chip(c.rot, c.cls, c.M.join(' · '))}</td></tr>` }).join('') || '<tr><td colspan="8" class="vazio">Ninguém na turma ainda. Inclua pessoas em Turmas.</td></tr>'}
  </tbody></table></div>`;
}

/* ================================================================== TURMAS (9.2) + consulta DP/RH (8.4) */
function vTurmas() {
  const cards = TURMAS.map(t => `<button class="umc-card${t.id === TSEL ? ' on' : ''}" data-a="turmaAbre" data-id="${t.id}">
    <div class="umc-card-t"><b>${esc(t.codigo)}</b>${chip(STT[t.status], t.status === 'em_curso' ? 'az' : t.status === 'encerrada' ? 'ok' : t.status === 'cancelada' ? 'r' : '')}</div>
    <small>${br(t.data_inicio)} a ${br(t.data_fim)} · ${esc((t.treinadores || []).join(', ') || 'sem treinador')}</small>
    <small class="umc-fase">${esc(faseTurma(t))}</small>
    <div class="umc-funil">${[['Inscritos', t.ativos], ['Presença 4+', t.presenca4], ['CNPJ ok', t.cnpj_ok], ['Aprovados', t.aprovados], ['Liberados', t.liberados]]
      .map(([r, v]) => `<span><b>${v}</b>${r}</span>`).join('')}</div></button>`).join('');
  return `
  <div class="umc-filtro"><p class="mini" style="margin:0">Código da turma: T-DD.MM.AA + iniciais dos treinadores (ex.: T-30.11.26-PD). Clique numa turma para ver o detalhe.</p>
    <div class="acoes">${pode('turma') ? '<button class="btn" data-a="novaTurma">+ Nova turma</button>' : ''}</div></div>
  ${TURMAS.length ? `<div class="umc-cards">${cards}</div>` : semTurma()}
  ${T ? detalheTurma() : ''}`;
}
function detalheTurma() {
  const t = T.turma, A = ativos(), ds = diasTurma(t);
  const dirs = {}; for (const a of A) { const k = a.diretor || '—'; const m = met(a); const o = dirs[k] || (dirs[k] = { n: 0, ch: 0, pr: 0, notas: [], lib: 0 });
    o.n++; o.ch += m.ch; o.pr += m.pres; if (m.nota != null) o.notas.push(m.nota); if (a.doc && a.doc.liberado) o.lib++ }
  const obs = T.alunos.flatMap(a => (a.apont || []).map(x => [a, x])).sort((x, y) => (y[1].dia + y[1].id).localeCompare(x[1].dia + x[1].id));
  return `
  <h2 class="sec">${esc(t.codigo)} <small>${br(t.data_inicio)} a ${br(t.data_fim)} · ${esc((t.treinadores || []).join(', '))}${t.sala ? ' · ' + esc(t.sala) : ''}</small></h2>
  <div class="umc-filtro"><span class="mini">${A.length} em treinamento · ${T.alunos.length - A.length} fora (desistência, desligamento)</span>
    <div class="acoes">
      ${pode('turma') ? '<button class="btn" data-a="incluir">+ Incluir pessoas</button>' : ''}
      ${pode('exportar') ? '<button class="btn sec" data-a="expTurma">Exportar Excel (DP/RH)</button>' : ''}
      ${pode('turma') ? `<button class="btn ghost" data-a="statusTurma">${t.status === 'em_curso' ? 'Encerrar turma' : 'Mudar status da turma'}</button>` : ''}</div></div>
  <div class="umc-grid2">
    <div class="painel"><h3>Por diretoria</h3><table class="t"><thead><tr><th>Diretoria</th><th class="n">Alunos</th><th class="n">Presença</th><th class="n">Nota média</th><th class="n">Liberados</th></tr></thead><tbody>
      ${Object.entries(dirs).sort((a, b) => b[1].n - a[1].n).map(([d, o]) => `<tr><td>${esc(d)}</td><td class="n">${o.n}</td><td class="n">${pct(o.pr, o.ch)}</td>
      <td class="n">${pode('notas') && o.notas.length ? n1(o.notas.reduce((x, y) => x + y, 0) / o.notas.length) : '—'}</td><td class="n">${o.lib}</td></tr>`).join('') || '<tr><td colspan="5" class="vazio">—</td></tr>'}</tbody></table></div>
    <div class="painel"><h3>Presença por dia</h3>${ds.map(d => { const c = A.filter(a => (a.pres || {})[d]).length; const p = A.filter(a => { const x = (a.pres || {})[d]; return x && x.s !== 'ausente' && x.s !== 'justificado' }).length;
      return barra(`${DOWC[dt(d).getDay()]} ${brc(d)} · ${tema(diaN(d))}`, p, A.length, c ? `${p}/${A.length}` : 'sem chamada', c ? '' : 'vz') }).join('')}</div>
  </div>
  <h2 class="sec">Alunos</h2>
  <div class="painel umc-tab"><table class="t resp"><thead><tr><th>Prestador</th><th>ID</th><th>Gestão (na entrada)</th><th>Entrada</th><th>Presença</th><th>Documentação</th><th>Status</th>${pode('status') ? '<th></th>' : ''}</tr></thead><tbody>
  ${T.alunos.map(a => { const m = met(a); return `<tr class="${a.status === 'em_curso' || a.status === 'concluido' ? '' : 'umc-fora'}"><td data-r="Prestador">${quem(a)}</td><td data-r="ID" class="mono">${esc(a.id || '—')}</td>
    <td data-r="Gestão">${esc(a.superintendente || '—')} › ${esc(a.gerente || '—')}</td><td data-r="Entrada" class="nw">${br(a.data_entrada)}</td>
    <td data-r="Presença">${quad(a, ds)}</td><td data-r="Documentação">${a.doc && a.doc.liberado ? chip('Liberado ' + brc(a.doc.data_liberacao), 'ok') : chip('Pendente', 'w', a.doc && a.doc.pendencia || '')}</td>
    <td data-r="Status">${chip(STM[a.status], a.status === 'em_curso' ? 'az' : a.status === 'concluido' ? 'ok' : 'r')}</td>
    ${pode('status') ? `<td><button class="btn lk" data-a="statusAluno" data-k="${a.k}">Mudar</button></td>` : ''}</tr>` }).join('') || '<tr><td colspan="8" class="vazio">Ninguém na turma ainda.</td></tr>'}
  </tbody></table></div>
  ${pode('notas') ? `<h2 class="sec">Observações da semana <small>${obs.length}</small></h2><div class="painel">${obs.length ? obs.map(([a, x]) =>
    `<div class="umc-apt">${chip(APT[x.tipo][0], APT[x.tipo][1])}<div><b>${esc(cap(nomeCurto(a.nome)))}</b> <small class="mini">${esc(a.apelido || '')} · ${brc(x.dia)} · ${esc(primeiro(x.por))}</small><p>${esc(x.texto)}</p></div></div>`).join('') : '<div class="vazio">Nenhum apontamento ainda.</div>'}</div>` : ''}`;
}

/* ================================================================== LANÇAMENTOS DO DIA (9.3) */
const SUBS = [['presenca', 'Presença', 'presenca'], ['apont', 'Apontamentos', 'apontar'], ['doc', 'Documentação', 'doc'], ['prova', 'Prova', 'prova'],
  ['dinamica', 'Dinâmica', 'prova'], ['avaliacao', 'Avaliação', 'avaliar']];
function vLancar() {
  if (!T) return semTurma();
  const n = Object.values(BUF).reduce((s, o) => s + Object.keys(o || {}).length, 0);
  const sub = SUBS.find(s => s[0] === SUB) || SUBS[0];
  const corpo = { presenca: lPresenca, apont: lApont, doc: lDoc, prova: lProva, dinamica: lDin, avaliacao: lAval }[sub[0]]();
  return `
  <div class="umc-filtro">${selTurma()}${selDia()}</div>
  <p class="mini umc-diatema"><b>${esc(cap(dow(DIA)))}, ${br(DIA)}</b> · Dia ${diaN(DIA)} de ${diasTurma(T.turma).length} · ${esc(tema(diaN(DIA)))}${DIA !== HOJE() ? ' · <span class="umc-outro">não é hoje</span>' : ''}</p>
  <nav class="umc-sub">${SUBS.map(([c, r, p]) => `<button data-a="sub" data-s="${c}" class="${c === SUB ? 'on' : ''}">${r}${Object.keys(BUF[c] || {}).length ? ` <i>${Object.keys(BUF[c]).length}</i>` : ''}${pode(p) ? '' : ' <small>só leitura</small>'}</button>`).join('')}</nav>
  ${pode(sub[2]) ? '' : '<div class="aviso az">Seu perfil só consulta esta parte.</div>'}
  ${corpo}
  <div class="umc-salvar"${n ? '' : ' hidden'}><span><b>${n}</b> alteraç${n === 1 ? 'ão' : 'ões'} sem salvar</span><button class="btn ghost" data-a="descartar">Descartar</button><button class="btn" data-a="salvar">Salvar</button></div>`;
}
const desab = p => pode(p) ? '' : ' disabled';
const atual = (tipo, a, base) => (BUF[tipo] || {})[tipo === 'presenca' ? a.k + '|' + DIA : a.k] || base;
function lPresenca() {
  const A = T.alunos, ds = diasTurma(T.turma);
  const lanc = A.filter(a => atual('presenca', a, (a.pres || {})[DIA])).length;
  return `<div class="umc-filtro"><span class="mini">${lanc} de ${A.length} com chamada neste dia · ausência e justificativa pedem o motivo confirmado com o gerente</span>
    <div class="acoes">${pode('presenca') ? '<button class="btn sec" data-a="todosPresentes">Marcar os sem chamada como presentes</button>' : ''}</div></div>
  <div class="umc-chamada">${A.map(a => { const v = atual('presenca', a, (a.pres || {})[DIA]) || {}, fora = !(a.status === 'em_curso' || a.status === 'concluido');
    return `<div class="umc-ch${fora ? ' umc-fora' : ''}" data-k="${a.k}">
      <div class="quem">${quem(a)}${fora ? chip(STM[a.status], 'r') : ''}</div>
      <div class="umc-bts">${Object.entries(PRES).map(([s, [r, , c]]) => `<button class="${v.s === s ? 'on ' + c : ''}" data-a="pres" data-s="${s}"${desab('presenca')}>${r}</button>`).join('')}</div>
      <div class="umc-ext">${v.s === 'atraso' ? `<label>Minutos<input type="number" min="0" class="umc-in umc-min" data-f="pmin" value="${v.min ?? ''}"${desab('presenca')}></label>` : ''}
        ${v.s === 'ausente' || v.s === 'justificado' || v.s === 'atraso' ? `<input class="umc-in umc-mot${(v.s === 'ausente' || v.s === 'justificado') && !String(v.motivo || '').trim() ? ' falta' : ''}" data-f="pmot" placeholder="Motivo${v.s === 'atraso' ? ' (opcional)' : ' (obrigatório)'}" value="${esc(v.motivo || '')}"${desab('presenca')}>
        <label class="umc-cb"><input type="checkbox" data-f="pconf"${v.conf ? ' checked' : ''}${desab('presenca')}> confirmado com o gerente</label>` : ''}</div>
      <div class="umc-semana">${quad(a, ds)}</div></div>` }).join('') || '<div class="painel vazio">Ninguém na turma.</div>'}</div>`;
}
function lApont() {
  const L = T.alunos.flatMap(a => (a.apont || []).filter(x => x.dia === DIA).map(x => [a, x]));
  return `${pode('apontar') ? `<div class="painel umc-form-apt">
      <label class="campo">Prestador<select id="uAptK">${T.alunos.map(a => `<option value="${a.k}">${esc(cap(nomeCurto(a.nome)))} · ${esc(a.apelido || '')}</option>`).join('')}</select></label>
      <label class="campo">Tipo<select id="uAptT">${Object.entries(APT).map(([c, [r]]) => `<option value="${c}">${r}</option>`).join('')}</select></label>
      <label class="campo umc-largo">Apontamento<input id="uAptX" placeholder="O que aconteceu (vai para o relatório diário)"></label>
      <button class="btn" data-a="apontar">Registrar</button></div>` : ''}
  <h2 class="sec">Apontamentos de ${esc(dow(DIA))}, ${brc(DIA)} <small>${L.length}</small></h2>
  <div class="painel">${L.length ? L.map(([a, x]) => `<div class="umc-apt">${chip(APT[x.tipo][0], APT[x.tipo][1])}<div><b>${esc(cap(nomeCurto(a.nome)))}</b> <small class="mini">${esc(a.apelido || '')} · ${esc(a.diretor || '')} · por ${esc(primeiro(x.por))} ${hm(x.em)}</small><p>${esc(x.texto)}</p></div>
    ${pode('apontar') ? `<button class="btn lk" data-a="aptRemover" data-id="${x.id}">Remover</button>` : ''}</div>`).join('') : '<div class="vazio">Nenhum apontamento neste dia.</div>'}</div>`;
}
const sel = (f, v, op, p) => `<select class="umc-in" data-f="${f}"${desab(p)}>${Object.entries(op).map(([c, r]) => `<option value="${c}"${c === v ? ' selected' : ''}>${r}</option>`).join('')}</select>`;
const cb = (f, v, p) => `<input type="checkbox" data-f="${f}"${v ? ' checked' : ''}${desab(p)}>`;
function lDoc() {
  return `<div class="painel umc-tab"><table class="t resp umc-grade"><thead><tr><th>Prestador</th><th>CNPJ</th><th>Conta</th><th>Documentos</th><th>Termo</th><th>Equip.</th><th>Avaria</th><th>Pendência</th><th>Liberação</th></tr></thead><tbody>
  ${T.alunos.map(a => { const d = atual('doc', a, a.doc || {}); const lib = d.cnpj_status === 'ok' && d.conta_status === 'ok' && d.documentos === 'ok' && d.termo && d.equipamento && !d.avaria;
    return `<tr data-k="${a.k}" class="${a.status === 'em_curso' || a.status === 'concluido' ? '' : 'umc-fora'}"><td data-r="Prestador">${quem(a)}</td>
    <td data-r="CNPJ">${sel('cnpj_status', d.cnpj_status || 'pendente', CNPJ, 'doc')}${d.cnpj_status !== 'ok' && d.cnpj_desde ? `<small class="mini">há ${diasEntre(d.cnpj_desde, HOJE())} d</small>` : ''}</td>
    <td data-r="Conta">${sel('conta_status', d.conta_status || 'pendente', { pendente: 'Pendente', ok: 'OK' }, 'doc')}</td>
    <td data-r="Documentos">${sel('documentos', d.documentos || 'pendente', { pendente: 'Pendente', ok: 'OK' }, 'doc')}</td>
    <td data-r="Termo">${cb('termo', d.termo, 'doc')}</td><td data-r="Equip.">${cb('equipamento', d.equipamento, 'doc')}</td><td data-r="Avaria">${cb('avaria', d.avaria, 'doc')}</td>
    <td data-r="Pendência"><input class="umc-in" data-f="pendencia" value="${esc(d.pendencia || '')}"${desab('doc')}></td>
    <td data-r="Liberação">${lib ? chip(a.doc && a.doc.liberado ? 'Liberado ' + brc(a.doc.data_liberacao) : 'Libera ao salvar', 'ok') : chip('Não liberado', 'w')}</td></tr>` }).join('')}
  </tbody></table></div><p class="mini">Liberado quando CNPJ, conta, documentos, termo e equipamento estão concluídos e sem avaria (regra fixa da UMC). Tirar a liberação de alguém pede motivo.</p>`;
}
function lProva() {
  const min = Number(RG('prova_min', 21));
  const rk = T.alunos.map(a => [a, atual('prova', a, a.prova || {})]).filter(([, p]) => p.nota != null && p.nota !== '').sort((x, y) => y[1].nota - x[1].nota).map(([a]) => a.k);
  return `<div class="painel umc-tab"><table class="t resp umc-grade"><thead><tr><th>Prestador</th><th>Nota (0 a 30)</th><th>Data</th><th>Resultado</th><th class="n">Ranking</th></tr></thead><tbody>
  ${T.alunos.map(a => { const p = atual('prova', a, a.prova || {}); const n = p.nota === '' || p.nota == null ? null : Number(p.nota);
    return `<tr data-k="${a.k}"><td data-r="Prestador">${quem(a)}</td><td data-r="Nota"><input type="number" min="0" max="30" step="0.5" class="umc-in umc-num" data-f="nota" value="${n ?? ''}"${desab('prova')}></td>
    <td data-r="Data"><input type="date" class="umc-in" data-f="data" value="${p.data || ''}"${desab('prova')}></td>
    <td data-r="Resultado">${n == null ? '—' : n >= Number(RG('prova_destaque', 30)) ? chip('Destaque', 'mc') : n >= min ? chip('Aprovado', 'ok') : chip('Reprovado', 'r')}</td>
    <td class="n" data-r="Ranking">${rk.includes(a.k) ? rk.indexOf(a.k) + 1 + 'º' : '—'}</td></tr>` }).join('')}</tbody></table></div>
  <p class="mini">Aprovado a partir de ${min}; ${RG('prova_destaque', 30)} = destaque (nota mínima em Administração › Regras).</p>`;
}
function lDin() {
  return `<div class="painel umc-tab"><table class="t resp umc-grade"><thead><tr><th>Prestador</th><th>Leads</th><th>Conversas</th><th>Agend. quinta</th><th>Agend. sexta</th><th class="n">Total</th><th class="n">Conversão</th><th>Concluída</th><th>Observação</th></tr></thead><tbody>
  ${T.alunos.map(a => { const d = atual('dinamica', a, a.din || {}); const tot = (Number(d.ag_qui) || 0) + (Number(d.ag_sex) || 0);
    const num = f => `<input type="number" min="0" class="umc-in umc-num" data-f="${f}" value="${d[f] ?? ''}"${desab('prova')}>`;
    return `<tr data-k="${a.k}"><td data-r="Prestador">${quem(a)}</td><td data-r="Leads">${num('leads')}</td><td data-r="Conversas">${num('conversas')}</td>
    <td data-r="Quinta">${num('ag_qui')}</td><td data-r="Sexta">${num('ag_sex')}</td><td class="n" data-r="Total"><b>${tot}</b></td>
    <td class="n" data-r="Conversão">${Number(d.conversas) ? pct(tot, Number(d.conversas)) : '—'}</td><td data-r="Concluída">${cb('concluida', d.concluida, 'prova')}</td>
    <td data-r="Observação"><input class="umc-in" data-f="obs" value="${esc(d.obs || '')}"${desab('prova')}></td></tr>` }).join('')}</tbody></table></div>
  <p class="mini">Total = agendamentos de quinta + sexta; conversão = agendamentos ÷ conversas.</p>`;
}
function lAval() {
  const C = criterios();
  return `<div class="painel umc-tab"><table class="t resp umc-grade umc-aval"><thead><tr><th>Prestador</th>${C.map(c => `<th title="${esc(c)}">${esc(c)}</th>`).join('')}<th class="n">Média</th><th>Comentários</th></tr></thead><tbody>
  ${T.alunos.map(a => { const v = atual('avaliacao', a, a.aval ? { notas: a.aval.notas || {}, fortes: a.aval.pontos_fortes, desenv: a.aval.pontos_desenv, obs: a.aval.obs } : { notas: {} });
    const ns = C.map(c => Number(v.notas[c])).filter(n => n > 0);
    return `<tr data-k="${a.k}"><td data-r="Prestador">${quem(a)}</td>${C.map(c => `<td data-r="${esc(c)}"><select class="umc-in umc-nota" data-f="crit" data-c="${esc(c)}"${desab('avaliar')}><option value="">–</option>${[1, 2, 3, 4, 5].map(n => `<option${Number(v.notas[c]) === n ? ' selected' : ''}>${n}</option>`).join('')}</select></td>`).join('')}
    <td class="n" data-r="Média"><b>${ns.length ? n1(ns.reduce((x, y) => x + y, 0) / ns.length) : '—'}</b></td>
    <td data-r="Comentários"><details${v.fortes || v.desenv || v.obs ? '' : ''}><summary>${v.fortes || v.desenv || v.obs ? 'ver' : 'escrever'}</summary>
      <label class="campo">Pontos fortes<textarea class="umc-in" data-f="fortes"${desab('avaliar')}>${esc(v.fortes || '')}</textarea></label>
      <label class="campo">Pontos de desenvolvimento<textarea class="umc-in" data-f="desenv"${desab('avaliar')}>${esc(v.desenv || '')}</textarea></label>
      <label class="campo">Observação<textarea class="umc-in" data-f="obs"${desab('avaliar')}>${esc(v.obs || '')}</textarea></label></details></td></tr>` }).join('')}</tbody></table></div>
  <p class="mini">${C.length} critérios de 1 a 5, média simples (critérios em Administração › Regras). Alimenta o relatório individual.</p>`;
}
/* edição: grava no buffer e repinta só o necessário */
function aluno(k) { return T.alunos.find(a => a.k === k) }
function bufPres(k) { const a = aluno(k), ch = k + '|' + DIA; BUF.presenca = BUF.presenca || {};
  const b = (a.pres || {})[DIA]; return BUF.presenca[ch] || (BUF.presenca[ch] = { k, dia: DIA, s: b && b.s, min: b && b.min, motivo: b && b.motivo || '', conf: !!(b && b.conf) }) }
function bufDe(tipo, k) { const a = aluno(k); BUF[tipo] = BUF[tipo] || {}; if (BUF[tipo][k]) return BUF[tipo][k];
  if (tipo === 'doc') { const d = a.doc || {}; return BUF.doc[k] = { k, cnpj_status: d.cnpj_status || 'pendente', conta_status: d.conta_status || 'pendente', documentos: d.documentos || 'pendente',
    termo: !!d.termo, equipamento: !!d.equipamento, avaria: !!d.avaria, pendencia: d.pendencia || '', cnpj_desde: d.cnpj_desde } }
  if (tipo === 'prova') { const p = a.prova || {}; return BUF.prova[k] = { k, nota: p.nota ?? '', data: p.data || DIA } }
  if (tipo === 'dinamica') { const d = a.din || {}; return BUF.dinamica[k] = { k, leads: d.leads ?? '', conversas: d.conversas ?? '', ag_qui: d.ag_qui ?? '', ag_sex: d.ag_sex ?? '', concluida: !!d.concluida, obs: d.obs || '' } }
  if (tipo === 'avaliacao') { const v = a.aval || {}; return BUF.avaliacao[k] = { k, notas: { ...(v.notas || {}) }, fortes: v.pontos_fortes || '', desenv: v.pontos_desenv || '', obs: v.obs || '' } }
}
async function salvar() {
  const tipos = Object.keys(BUF).filter(t => Object.keys(BUF[t]).length);
  // presença: ausência e justificativa exigem motivo
  const semMot = Object.values(BUF.presenca || {}).filter(p => (p.s === 'ausente' || p.s === 'justificado') && !String(p.motivo || '').trim());
  if (semMot.length) return CTX.toast(`<b>Falta o motivo</b> de ${semMot.length} ausência${semMot.length > 1 ? 's' : ''}. Pergunte ao gerente e escreva.`, true);
  const semStatus = Object.values(BUF.presenca || {}).filter(p => !p.s);
  if (semStatus.length) return CTX.toast('Escolha Presente, Atraso, Ausente ou Justificado para cada pessoa alterada.', true);
  const prvRuim = Object.values(BUF.prova || {}).filter(p => p.nota !== '' && (Number(p.nota) < 0 || Number(p.nota) > 30));
  if (prvRuim.length) return CTX.toast('A nota da prova vai de 0 a 30.', true);
  let motivo = null;
  const tiraLib = Object.values(BUF.doc || {}).filter(d => { const a = aluno(d.k); return a.doc && a.doc.liberado && !(d.cnpj_status === 'ok' && d.conta_status === 'ok' && d.documentos === 'ok' && d.termo && d.equipamento && !d.avaria) });
  if (tiraLib.length) { motivo = await pedeMotivo('Tirar a liberação', `${tiraLib.length} pessoa${tiraLib.length > 1 ? 's deixam' : ' deixa'} de estar liberada${tiraLib.length > 1 ? 's' : ''}. Por quê?`); if (motivo == null) return }
  const b = $('[data-a="salvar"]'); if (b) { b.disabled = true; b.textContent = 'Salvando…' }
  try {
    for (const t of tipos) {
      const itens = Object.values(BUF[t]).map(x => {
        if (t === 'presenca') return { k: x.k, dia: x.dia, s: x.s, min: x.s === 'atraso' ? x.min : null, motivo: x.motivo, conf: x.conf };
        if (t === 'prova') return { k: x.k, nota: x.nota === '' ? null : Number(x.nota), data: x.data || null };
        if (t === 'avaliacao') { const n = {}; for (const [c, v] of Object.entries(x.notas)) if (Number(v) > 0) n[c] = Number(v); return { k: x.k, notas: n, fortes: x.fortes, desenv: x.desenv, obs: x.obs } }
        return x });
      await R('umc_lancar', { p_turma: T.turma.id, p_tipo: t, p_itens: itens, p_motivo: motivo });
      delete BUF[t];
    }
    ok('<b>Salvo.</b> Ficou no histórico de cada pessoa.');
    await recarrega();
  } catch (e) { falha(e); pinta() }
}

/* ================================================================== PRESTADORES (8.1, 8.2, 8.3) */
async function carregaPrest() {
  try { PREST = await R('umc_prestadores') } catch (e) { PREST = []; falha(e) }
  if (VISTA === 'prest') pinta();
}
function etapa(p) {
  if (p.status_geral === 'desligado' || p.data_saida) return ['Desligado ou parado', 'r', 'parado'];
  if (!p.turma) return ['Sem turma na UMC', '', 'sem'];
  if (p.status_turma === 'desistencia' || p.status_turma === 'desligamento') return ['Parou no onboarding', 'r', 'parado'];
  if (p.liberado) return ['Liberado ' + brc(p.data_liberacao), 'ok', 'lib'];
  if (p.status_turma === 'em_curso' && diasEntre(p.turma_inicio, HOJE()) <= 6) return ['Onboarding', 'az', 'onb'];
  return ['Aguardando liberação', 'w', 'aguarda'];
}
function filtraPrest() {
  const q = sa(FP.q).trim();
  return (PREST || []).filter(p => (!q || sa(p.nome + ' ' + (p.apelido || '') + ' ' + (p.id || '')).includes(q)) && (!FP.dir || p.diretor === FP.dir) && (!FP.etapa || etapa(p)[2] === FP.etapa) && (!FP.ac || acCod(p) === FP.ac || (FP.ac === 'repos' && p.ac_repos > 0)));
}
/* Metro Academy (só leitura do módulo Academy): onde a pessoa está na trilha N1–N4 */
const acCod = p => p.ac_total == null ? 'sem' : !p.ac_nivel ? 'completa' : p.ac_nivel;
function acHtml(p) {
  if (p.ac_total == null) return '<span class="mini">sem aula</span>';
  const cert = (p.ac_cert || []).length ? ` <small class="mini">certificado ${esc(p.ac_cert.join(', '))}</small>` : '';
  if (!p.ac_nivel) return chip('Trilha completa', 'ok') + cert;
  const n = (p.ac_niveis || {})[p.ac_nivel] || { feitas: 0, total: 0 };
  return chip(`${p.ac_nivel} · ${n.feitas}/${n.total} aulas`, n.feitas ? 'az' : '', p.ac_ultima ? 'última presença ' + br(p.ac_ultima) : '')
    + (p.ac_repos ? ' ' + chip(p.ac_repos + (p.ac_repos === 1 ? ' reposição' : ' reposições'), 'w') : '') + cert;
}
const acTexto = p => p.ac_total == null ? 'Sem aula' : !p.ac_nivel ? 'Trilha completa' : `${p.ac_nivel} · ${((p.ac_niveis || {})[p.ac_nivel] || {}).feitas || 0}/${((p.ac_niveis || {})[p.ac_nivel] || {}).total || 0} aulas`;
function vPrest() {
  if (!PREST) return '<div class="esqueleto"></div>';
  const L = filtraPrest(), dirs = [...new Set(PREST.map(p => p.diretor).filter(Boolean))].sort();
  const cont = {}; for (const p of PREST) { const e = etapa(p)[2]; cont[e] = (cont[e] || 0) + 1 }
  const ET = [['', 'Todos', PREST.length], ['onb', 'Onboarding', cont.onb || 0], ['aguarda', 'Aguardando liberação', cont.aguarda || 0], ['lib', 'Liberados', cont.lib || 0],
    ['sem', 'Sem turma na UMC', cont.sem || 0], ['parado', 'Parados ou desistentes', cont.parado || 0]];
  return `
  <div class="umc-filtro"><label class="campo umc-busca">Buscar<input id="uQ" placeholder="Nome, apelido ou ID" value="${esc(FP.q)}"></label>
    <label class="campo">Diretoria<select data-f="fdir"><option value="">Todas</option>${dirs.map(d => `<option${d === FP.dir ? ' selected' : ''}>${esc(d)}</option>`).join('')}</select></label>
    <label class="campo">Metro Academy<select data-f="fac">${[['', 'Todos'], ['sem', 'Sem aula'], ['N1', 'Em N1'], ['N2', 'Em N2'], ['N3', 'Em N3'], ['N4', 'Em N4'], ['completa', 'Trilha completa'], ['repos', 'Com reposição aberta']]
      .map(([c, r]) => `<option value="${c}"${c === FP.ac ? ' selected' : ''}>${r}${c ? ' · ' + (c === 'repos' ? PREST.filter(p => p.ac_repos > 0).length : PREST.filter(p => acCod(p) === c).length) : ''}</option>`).join('')}</select></label>
    <div class="acoes">${pode('exportar') ? '<button class="btn sec" data-a="expPrest">Exportar Excel</button>' : ''}</div></div>
  <div class="chips umc-etapas">${ET.map(([c, r, n]) => `<button class="chip${FP.etapa === c ? ' mc' : ''}" data-a="etapa" data-e="${c}">${r} · ${n}</button>`).join('')}</div>
  <div class="painel umc-tab"><table class="t resp"><thead><tr><th>Prestador</th><th>ID</th><th>Gestão</th><th class="n">Dias de casa</th><th>Turma</th><th>Presença</th>${pode('notas') ? '<th class="n">Prova</th>' : ''}<th>Etapa</th><th>Metro Academy</th><th>Situação ETV</th></tr></thead><tbody>
  ${L.slice(0, 400).map(p => { const e = etapa(p); return `<tr><td data-r="Prestador">${quem(p)}</td><td data-r="ID" class="mono">${esc(p.id || '—')}</td>
    <td data-r="Gestão">${esc(p.superintendente || '—')} › ${esc(p.gerente || '—')}</td><td class="n" data-r="Dias de casa">${p.data_entrada ? diasEntre(p.data_entrada, p.data_saida || HOJE()) : '—'}</td>
    <td data-r="Turma" class="mono">${esc(p.turma || '—')}</td><td data-r="Presença">${p.turma ? esc(p.presenca) : '—'}</td>
    ${pode('notas') ? `<td class="n" data-r="Prova">${p.prova == null ? '—' : n1(p.prova)}</td>` : ''}<td data-r="Etapa">${chip(e[0], e[1])}</td><td data-r="Metro Academy">${acHtml(p)}</td><td data-r="Situação ETV" class="mini">${esc(p.situacao || '—')}</td></tr>` }).join('')
    || '<tr><td colspan="10" class="vazio">Nada com esse filtro. <button class="btn lk" data-a="limpaFiltro">Limpar filtros</button></td></tr>'}
  </tbody></table>${L.length > 400 ? `<p class="mini">Mostrando 400 de ${L.length}. Use a busca para achar os outros.</p>` : ''}</div>`;
}

/* ficha (perfil 360 da fase 1) */
let FICHA = null, FABA = 'resumo';
async function abreFicha(k) {
  modal('<div class="esqueleto"></div>', true);
  try { FICHA = await R('umc_ficha', { p_k: k }); FABA = 'resumo'; pintaFicha() } catch (e) { fechaModal(); falha(e) }
}
function pintaFicha() {
  const F = FICHA, p = F.pessoa, c = F.cad || {}, d = F.doc || {}, onb = F.turmas.find(t => t.programa === 'onb');
  const abas = [['resumo', 'Resumo'], ['onb', 'Onboarding'], ['doc', 'Documentação'], ['aca', 'Metro Academy'], ...(F.apont ? [['apont', 'Apontamentos']] : []), ['hist', 'Histórico']];
  const AC = F.academy || {}, ACR = AC.resumo;
  const passo = (r, st, sub) => `<li class="${st}"><b>${r}</b><small>${sub || ''}</small></li>`;
  const corpo = {
    resumo: () => { const m = onb ? (() => { const ch = Object.keys(onb.pres || {}), pr = ch.filter(x => ['presente', 'atraso'].includes(onb.pres[x].s)).length; return { ch: ch.length, pr } })() : null;
      const av = onb && onb.aval && onb.aval.notas ? Object.values(onb.aval.notas).map(Number) : [];
      return `<ol class="umc-trilha">
        ${passo('Onboarding', onb ? (onb.status === 'em_curso' ? 'atual' : onb.status === 'concluido' ? 'feito' : 'parou') : '', onb ? onb.codigo + ' · ' + STM[onb.status] : 'sem turma')}
        ${passo('Liberação', d.liberado ? 'feito' : onb ? 'atual' : '', d.liberado ? br(d.data_liberacao) : 'pendente')}
        ${passo('Jornada 7–60', '', 'fase 3')}${passo('Metro Academy N1–N4', !ACR ? '' : !ACR.nivel_atual ? 'feito' : 'atual', !ACR ? 'sem aula' : !ACR.nivel_atual ? 'trilha completa' : `${ACR.nivel_atual} · ${(ACR.niveis[ACR.nivel_atual] || {}).feitas || 0}/${(ACR.niveis[ACR.nivel_atual] || {}).total || 0} aulas`)}${passo('PEG', '', 'gestores · fase 3')}</ol>
      <div class="umc-kpis umc-kpis-p">${kpi(m && m.ch ? pct(m.pr, m.ch) : '—', 'Presença', m ? `${m.pr} de ${m.ch}` : '')}
        ${F.apont ? kpi(onb && onb.prova && onb.prova.nota != null ? n1(onb.prova.nota) : '—', 'Prova', 'de 0 a 30') : ''}
        ${F.apont ? kpi(av.length ? n1(av.reduce((x, y) => x + y, 0) / av.length) : '—', 'Avaliação', 'média de 1 a 5') : ''}
        ${F.apont ? kpi(onb && onb.din ? (onb.din.ag_qui || 0) + (onb.din.ag_sex || 0) : '—', 'Agendamentos', 'dinâmica') : ''}</div>
      ${F.apont && F.apont.length ? `<h3>Últimos apontamentos</h3>${F.apont.slice(0, 3).map(aptHtml).join('')}` : ''}` },
    onb: () => F.turmas.length ? F.turmas.map(t => `<div class="bloco"><h4>${esc(t.codigo)} ${chip(STM[t.status], t.status === 'em_curso' ? 'az' : t.status === 'concluido' ? 'ok' : 'r')}</h4>
      <p class="mini">${br(t.data_inicio)} a ${br(t.data_fim)} · ${esc((t.treinadores || []).join(', '))} · gestão na entrada: ${esc(t.diretor || '—')} › ${esc(t.gerente || '—')}</p>
      <div class="umc-pres-l">${Object.entries(t.pres || {}).sort().map(([dd, x]) => `<span>${chip(DOWC[dt(dd).getDay()] + ' ' + brc(dd) + ' · ' + PRES[x.s][0], PRES[x.s][2], x.motivo || '')}</span>`).join('') || '<span class="mini">sem chamada</span>'}</div>
      ${t.prova ? `<p><b>Prova:</b> ${n1(t.prova.nota)} (${br(t.prova.data)})</p>` : ''}
      ${t.din ? `<p><b>Dinâmica:</b> ${t.din.leads ?? '—'} leads · ${t.din.conversas ?? '—'} conversas · ${(t.din.ag_qui || 0) + (t.din.ag_sex || 0)} agendamentos${t.din.obs ? ' · ' + esc(t.din.obs) : ''}</p>` : ''}
      ${t.aval ? `<div class="umc-crit">${Object.entries(t.aval.notas || {}).map(([k, v]) => barra(k, v, 5, String(v))).join('')}</div>
        ${t.aval.pontos_fortes ? `<p><b>Pontos fortes:</b> ${esc(t.aval.pontos_fortes)}</p>` : ''}${t.aval.pontos_desenv ? `<p><b>Desenvolvimento:</b> ${esc(t.aval.pontos_desenv)}</p>` : ''}${t.aval.obs ? `<p><b>Observação:</b> ${esc(t.aval.obs)}</p>` : ''}` : ''}</div>`).join('') : '<div class="vazio">Ainda não passou por turma da UMC.</div>',
    doc: () => `<dl class="umc-dl"><dt>CPF</dt><dd class="mono">${esc(p.cpf)}${pode('sensivel') ? ` <button class="btn lk" data-a="sensivel">Ver CPF e dados bancários</button>` : ''}</dd>
      <dt>E-mail</dt><dd>${esc(c.email || '—')}</dd><dt>Telefone</dt><dd>${esc(c.telefone || '—')}</dd><dt>Nascimento</dt><dd>${br(c.nascimento)}${c.nascimento ? ` (${Math.floor(diasEntre(c.nascimento, HOJE()) / 365.25)} anos)` : ''}</dd>
      <dt>Naturalidade</dt><dd>${esc(c.naturalidade || '—')}</dd><dt>CNPJ</dt><dd>${docChip(d.cnpj_status || 'pendente')}</dd><dt>Conta</dt><dd>${docChip(d.conta_status || 'pendente', 'conta')}</dd>
      <dt>Documentos</dt><dd>${docChip(d.documentos || 'pendente')}</dd><dt>Termo · equipamento</dt><dd>${d.termo ? 'termo ok' : 'termo pendente'} · ${d.equipamento ? 'equipamento ok' : 'equipamento pendente'}${d.avaria ? ' · <b>com avaria</b>' : ''}</dd>
      <dt>Liberação</dt><dd>${d.liberado ? chip('Liberado ' + br(d.data_liberacao), 'ok') : chip('Não liberado', 'w')}${d.pendencia ? ' · ' + esc(d.pendencia) : ''}</dd>
      <dt>Observação</dt><dd>${esc(c.obs || '—')}</dd><dt>Status na UMC</dt><dd>${c.status_geral === 'desligado' ? chip('Desligado', 'r', c.motivo_status || '') : chip('Ativo', 'ok')}</dd></dl>`,
    apont: () => (F.apont || []).length ? F.apont.map(aptHtml).join('') : '<div class="vazio">Nenhum apontamento.</div>',
    aca: () => fichaAcademy(AC),
    hist: () => F.historico.length ? `<table class="t umc-hist"><thead><tr><th>Quando</th><th>Quem</th><th>O quê</th><th>Mudou</th></tr></thead><tbody>${F.historico.map(h => `<tr><td class="nw">${brh(h.quando)}</td><td>${esc(primeiro(h.quem))}</td>
      <td>${esc(TAB[h.tabela] || h.tabela)} · ${h.acao === 'insert' ? 'criou' : h.acao === 'update' ? 'alterou' : 'removeu'}</td><td>${difHtml(h)}${h.motivo ? `<div class="umc-mot-h">Motivo: ${esc(h.motivo)}</div>` : ''}</td></tr>`).join('')}</tbody></table>` : '<div class="vazio">Sem alterações registradas.</div>'
  }[FABA]();
  modalConteudo(`<div class="umc-ficha">
    <div class="umc-ficha-cab"><div><h2>${esc(cap(p.nome))}</h2><p class="mini">${esc(p.apelido || '—')} · <span class="mono">${esc(p.id || 'sem ID')}</span> · ${esc(p.funcao || '')}</p>
      <p class="mini">${esc(p.diretor || '—')} › ${esc(p.superintendente || '—')} › ${esc(p.gerente || '—')} · entrada ${br(p.data_entrada)}${p.data_entrada ? ` (${diasEntre(p.data_entrada, p.data_saida || HOJE())} dias de casa)` : ''}${p.data_saida ? ' · saída ' + br(p.data_saida) : ''} · ${esc(p.situacao || '')}</p></div>
      <div class="acoes">${pode('cadastro') ? '<button class="btn sec sm" data-a="editarCad">Editar cadastro</button>' : ''}<button class="btn ghost sm" data-a="fechar" aria-label="Fechar">✕</button></div></div>
    <nav class="umc-sub">${abas.map(([c, r]) => `<button data-a="fAba" data-s="${c}" class="${c === FABA ? 'on' : ''}">${r}</button>`).join('')}</nav>
    <div class="umc-ficha-corpo">${corpo}</div></div>`);
}
/* aba Metro Academy da ficha: lê o módulo Academy, não altera nada lá */
const PRES_AC = { 'Presente': 'ok', 'Falta': 'r', 'Em mesa': 'w', 'Justificada / afastado': 'az', 'Pendente': '', 'Desligado': 'r', 'Não se aplica': '' };
function fichaAcademy(AC) {
  const R0 = AC.resumo;
  if (!R0) return '<div class="vazio">Ainda não foi convocado para nenhuma aula do Metro Academy.</div>';
  const nv = Object.keys(R0.niveis || {}).sort();
  const porNivel = n => (AC.aulas || []).filter(a => a.nivel === n);
  return `<p class="mini">Lido do Metro Academy (módulo Academy da Base Central). Para lançar chamada, prova ou certificado, use o Academy.</p>
    <div class="umc-crit">${nv.map(n => { const x = R0.niveis[n]; return barra(`${n}${x.cert ? ' · certificado ' + brc(x.cert) : ''}`, x.feitas, x.total, `${x.feitas}/${x.total}`, x.cert ? 'ok' : x.feitas ? '' : 'vz') }).join('')}</div>
    ${(AC.reposicoes || []).length ? `<div class="aviso w">Reposição aberta: ${AC.reposicoes.map(r => esc(r.aula) + (r.data_programada ? ' (agendada ' + brc(r.data_programada) + ')' : '')).join(', ')}</div>` : ''}
    ${nv.map(n => `<div class="bloco"><h4>${n}</h4><div class="umc-pres-l">${porNivel(n).map(a => chip(`A${a.numero} · ${a.titulo}`, a.feita ? 'ok' : '', a.feita ? `feita ${br(a.feita)}${a.criterio === 'equivalencia' ? ' (registrada como já feita)' : ''}` : 'pendente')).join('')}</div></div>`).join('')}
    ${AC.provas && AC.provas.length ? `<h3>Provas</h3>${AC.provas.map(r => `<p>${esc(r.nivel)} · ${br(r.data)} · ${r.resultado === 'aprovado' ? chip('Aprovado', 'ok') : chip('Reprovado', 'r')}${r.nota != null ? ' · nota ' + n1(r.nota) : ''}</p>`).join('')}` : ''}
    <h3>Aulas convocadas <small class="mini">${(AC.sessoes || []).length}</small></h3>
    ${(AC.sessoes || []).length ? `<table class="t umc-hist"><thead><tr><th>Data</th><th>Aula</th><th>Turma</th><th>Presença</th></tr></thead><tbody>${AC.sessoes.map(s => `<tr><td class="nw">${br(s.data)}</td>
      <td>${esc(s.aula)} · ${esc(s.titulo)}${s.reposicao ? ' ' + chip('reposição', 'w') : ''}</td><td>${esc(s.turma)}${s.treinador ? ' · ' + esc(s.treinador) : ''}</td>
      <td>${chip(s.presenca, PRES_AC[s.presenca] || '', s.motivo || '')}</td></tr>`).join('')}</tbody></table>` : '<div class="vazio">Nenhuma convocação.</div>'}`;
}
const aptHtml = x => `<div class="umc-apt">${chip(APT[x.tipo][0], APT[x.tipo][1])}<div><small class="mini">${br(x.dia)} · ${esc(x.turma || '')} · ${esc(primeiro(x.por))}</small><p>${esc(x.texto)}</p></div></div>`;
function difHtml(h) {
  const a = h.antes || {}, d = h.depois || {}, ks = [...new Set([...Object.keys(a), ...Object.keys(d)])].filter(k => !['turma_id', 'id', 'criado_em', 'criado_por'].includes(k));
  const v = x => x == null ? '—' : typeof x === 'object' ? Object.entries(x).map(([k, y]) => `${k}: ${y}`).join(', ') : x === true ? 'sim' : x === false ? 'não' : String(x);
  if (h.acao === 'insert') return `<span class="mini">${ks.filter(k => d[k] != null && d[k] !== false && d[k] !== '').map(k => `${esc(k)}: ${esc(v(d[k]))}`).join(' · ')}</span>`;
  return ks.map(k => `<div class="mini"><b>${esc(k)}</b>: ${esc(v(a[k]))} → ${esc(v(d[k]))}</div>`).join('');
}
async function editarCad() {
  const p = FICHA.pessoa, c = FICHA.cad || {};
  modalConteudo(`<form class="umc-form" id="uCad"><div class="umc-ficha-cab"><div><h2>Editar cadastro</h2><p class="mini">${esc(cap(p.nome))} · ${esc(p.apelido || '')}</p></div><button type="button" class="btn ghost sm" data-a="voltaFicha">✕</button></div>
    <div class="aviso az">Nome, apelido e gestão vêm da Estrutura (ETV) e não se editam aqui. CPF e dados bancários: só Gestão e DP.</div>
    <div class="umc-campos"><label class="campo">E-mail<input name="email" type="email" value="${esc(c.email || '')}"></label>
    <label class="campo">Telefone<input name="telefone" value="${esc(c.telefone || '')}"></label>
    <label class="campo">Nascimento<input name="nascimento" type="date" value="${c.nascimento || ''}"></label>
    <label class="campo">Naturalidade<input name="naturalidade" value="${esc(c.naturalidade || '')}"></label>
    <label class="campo umc-largo">Observação<textarea name="obs">${esc(c.obs || '')}</textarea></label>
    ${pode('status') ? `<label class="campo">Status na UMC<select name="status_geral"><option value="ativo"${c.status_geral !== 'desligado' ? ' selected' : ''}>Ativo</option><option value="desligado"${c.status_geral === 'desligado' ? ' selected' : ''}>Desligado</option></select></label>` : ''}
    <label class="campo umc-largo">Motivo <small>(obrigatório para mudar o status; vai para o histórico)</small><input name="motivo"></label></div>
    <div class="acoes"><button type="button" class="btn ghost" data-a="voltaFicha">Cancelar</button><button class="btn">Salvar</button></div></form>`);
  $('#uCad').onsubmit = async ev => { ev.preventDefault(); const f = new FormData(ev.target), dados = {};
    for (const k of ['email', 'telefone', 'nascimento', 'naturalidade', 'obs', 'status_geral']) if (f.has(k)) dados[k] = f.get(k);
    try { await R('umc_cadastro_salvar', { p_k: p.k, p_dados: dados, p_motivo: f.get('motivo') || null }); ok('<b>Cadastro salvo.</b>'); await abreFicha(p.k); if (PREST) carregaPrest() } catch (e) { falha(e) } };
}
async function sensivel() {
  const p = FICHA.pessoa;
  try { const s = await R('umc_sensivel', { p_k: p.k });
    const cpf = s.cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
    modalConteudo(`<form class="umc-form" id="uSens"><div class="umc-ficha-cab"><div><h2>CPF e dados bancários</h2><p class="mini">${esc(cap(p.nome))} · esta consulta ficou registrada</p></div><button type="button" class="btn ghost sm" data-a="voltaFicha">✕</button></div>
      <div class="umc-campos"><label class="campo">CPF<input value="${cpf}" readonly class="mono"></label>
      <label class="campo">CNPJ<input name="cnpj" value="${esc(s.cnpj || '')}" class="mono"></label>
      <label class="campo">Banco<input name="banco" value="${esc(s.banco || '')}"></label>
      <label class="campo">Agência<input name="agencia" value="${esc(s.agencia || '')}" class="mono"></label>
      <label class="campo">Conta<input name="conta" value="${esc(s.conta || '')}" class="mono"></label>
      <label class="campo umc-largo">Motivo da alteração (opcional)<input name="motivo"></label></div>
      <p class="mini">${s.alterado_em ? `Última alteração ${brh(s.alterado_em)} por ${esc(primeiro(s.alterado_por))}.` : 'Ainda sem dado bancário gravado.'} O histórico registra que mudou, nunca o valor.</p>
      <div class="acoes"><button type="button" class="btn ghost" data-a="voltaFicha">Voltar</button><button class="btn">Salvar</button></div></form>`);
    $('#uSens').onsubmit = async ev => { ev.preventDefault(); const f = new FormData(ev.target);
      try { await R('umc_sensivel_salvar', { p_k: p.k, p_dados: { cnpj: f.get('cnpj'), banco: f.get('banco'), agencia: f.get('agencia'), conta: f.get('conta') }, p_motivo: f.get('motivo') || null });
        ok('<b>Dados sensíveis salvos.</b>'); await abreFicha(p.k) } catch (e) { falha(e) } };
  } catch (e) { falha(e) }
}

/* ================================================================== RELATÓRIOS (11.1, opção A + diário em PDF) */
function vRel() {
  const R0 = T && (T.relatorios || []).find(r => r.dia === DIA && r.tipo === 'diario_onb');
  const prazo = RG('diario_prazo', '18:00');
  const atrasado = !R0 || !R0.enviado_em ? DIA < HOJE() || (DIA === HOJE() && new Date().toTimeString().slice(0, 5) > prazo) : false;
  return `${pode('relatorio') && T ? `
  <h2 class="sec" style="margin-top:0">Relatório diário do Onboarding <small>entrega até ${esc(prazo)} (máximo 18h30), validado pela coordenação</small></h2>
  <div class="umc-filtro">${selTurma()}${selDia()}</div>
  <div class="umc-filtro"><div class="chips">${R0 && R0.enviado_em ? chip('Enviado ' + brh(R0.enviado_em) + ' por ' + primeiro(R0.enviado_por), 'ok') : chip(atrasado ? 'Pendente · passou do prazo' : 'Pendente', atrasado ? 'r' : 'w')}
    ${R0 && R0.validado_em ? chip('Validado ' + brh(R0.validado_em) + ' por ' + primeiro(R0.validado_por), 'ok') : chip('Sem validação', '')}</div>
    <div class="acoes"><button class="btn" data-a="pdfDiario">Imprimir / PDF</button><button class="btn sec" data-a="zapDiario">Copiar resumo (WhatsApp)</button>
      <button class="btn sec" data-a="xlsDiario">Excel do dia</button><button class="btn sec" data-a="enviado">Marcar como enviado</button>
      ${pode('validar') ? '<button class="btn sec" data-a="validado">Validar</button>' : ''}</div></div>
  <iframe class="umc-prev" title="Prévia do relatório diário" srcdoc="${esc(htmlDiario(DIA))}"></iframe>` : pode('relatorio') ? semTurma() : ''}
  ${pode('exportar') ? `<h2 class="sec">Exportação DP / RH <small>cadastro, documentação, liberação e status por turma${pode('sensivel') ? ' · inclui CPF e dados bancários (fica registrado)' : ' · sem CPF completo'}</small></h2>
  <div class="painel umc-filtro">${selTurma('Turma para exportar')}<button class="btn" data-a="expTurma">Exportar Excel</button></div>` : ''}`;
}
/* fonte única do diário: prévia, PDF, Excel e WhatsApp */
function dadosDia(d) {
  const A = ativos(), pr = (a, ...s) => { const x = (a.pres || {})[d]; return x && s.includes(x.s) };
  const dirs = {}; for (const a of A) dirs[a.diretor || '—'] = (dirs[a.diretor || '—'] || 0) + 1;
  return { A, d, n: diaN(d), tot: diasTurma(T.turma).length, tema: tema(diaN(d)), dirs,
    presentes: A.filter(a => pr(a, 'presente', 'atraso')), atrasos: A.filter(a => pr(a, 'atraso')),
    ausentes: A.filter(a => pr(a, 'ausente', 'justificado')), semCham: A.filter(a => !(a.pres || {})[d]),
    apont: T.alunos.flatMap(a => (a.apont || []).filter(x => x.dia === d).map(x => [a, x])),
    cnpj: A.filter(a => !a.doc || a.doc.cnpj_status !== 'ok'), conta: A.filter(a => !a.doc || a.doc.conta_status !== 'ok'),
    rel: (T.relatorios || []).find(r => r.dia === d && r.tipo === 'diario_onb') };
}
function htmlDiario(d) {
  const D = dadosDia(d), t = T.turma, prox = D.n < D.tot ? `${cap(dow(diasTurma(t)[D.n]))}: ${tema(D.n + 1)}` : 'Fim da semana de onboarding';
  const linhaAus = a => { const x = a.pres[d]; return `<tr><td><b>${esc(cap(a.nome))}</b></td><td><b>${esc(a.apelido || '')}</b></td><td>${esc(a.diretor || '—')} · ${esc(cap(primeiro(a.gerente)))}</td>
    <td>${x.s === 'atraso' ? `Atraso${x.min ? ` (${x.min} min)` : ''}` : PRES[x.s][0]}</td><td>${esc(x.motivo || '—')}${x.conf ? '' : ' <span class="red">· a confirmar</span>'}</td></tr>` };
  const L = [...D.ausentes, ...D.atrasos];
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Relatório diário · ${esc(t.codigo)} · ${br(d)}</title>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
<style>@page{size:A4;margin:0}body{margin:0;background:#E9E8E5;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.r{font-family:Montserrat,"Space Grotesk",Arial,sans-serif;color:#111114;width:794px;min-height:1123px;margin:0 auto;background:#fff;box-sizing:border-box;position:relative;padding-bottom:70px}
@media print{body{background:#fff}.r{margin:0}}
.band{height:10px;background:#E30613}.top{display:flex;align-items:center;gap:24px;padding:22px 48px 0}.top img{height:40px}.top span{font:700 10px Montserrat,sans-serif;letter-spacing:4.5px}
.in{padding:30px 48px 0}.eb{font:700 11px Montserrat,sans-serif;letter-spacing:4px;color:#E30613;text-transform:uppercase}
h1{font:900 34px Montserrat,sans-serif;letter-spacing:-.8px;margin:6px 0 4px}h2{font:800 17px Montserrat,sans-serif;margin:26px 0 2px}.red{color:#E30613}
.sub{font-size:11.5px;color:#7A7A82}.tiny{font-size:9.5px;color:#8A8A92;line-height:1.45}
.k{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;margin-top:24px}.k div>div{font:900 40px Montserrat,sans-serif;line-height:1}.k b{font-size:11.5px;display:block;margin-top:8px}
table{border-collapse:collapse;width:100%;font-size:10.5px;margin-top:8px}th{background:#111114;color:#fff;text-align:left;font-weight:700;padding:8px 10px;font-size:10px}
td{padding:7px 10px;border-bottom:1px solid #E6E6EA;vertical-align:top}tr:nth-child(even) td{background:#F5F5F7}.vz{color:#8A8A92;font-size:11px;padding:8px 0}
.fim{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-top:8px;font-size:11px}.fim div{border:1px solid #E6E6EA;padding:12px 14px}
.rod{position:absolute;left:48px;right:48px;bottom:24px;display:flex;justify-content:space-between;font-size:9.5px;color:#8A8A92;border-top:1px solid #E6E6EA;padding-top:8px}</style></head>
<body><div class="r"><div class="band"></div><div class="top"><img src="${LOGO}" alt="UMC"><span>UNIVERSIDADE METROCASA</span></div><div class="in">
<div class="eb">Relatório do dia · ${esc(dow(d))}, ${brc(d)}</div><h1>Onboarding <span class="red">hoje</span></h1>
<div class="sub">Turma ${esc(t.codigo)}${(t.treinadores || []).length ? ', de ' + esc(t.treinadores.join(' e ')) : ''} · Dia ${D.n} de ${D.tot}${D.tema ? ' · ' + esc(D.tema) : ''}${D.rel && D.rel.enviado_em ? ' · enviado às ' + hm(D.rel.enviado_em) : ''}</div>
<div class="k"><div><div class="red">${D.A.length}</div><b>Convocados</b><span class="tiny">${Object.entries(D.dirs).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${v} ${esc(cap(k))}`).join(' · ')}</span></div>
<div><div>${D.presentes.length}</div><b>Presentes</b><span class="tiny">${pc1(D.presentes.length, D.A.length)} · ${D.atrasos.length} com atraso${D.semCham.length ? ` · ${D.semCham.length} sem chamada` : ''}</span></div>
<div><div style="color:#8E0A12">${D.ausentes.length}</div><b>Ausências</b><span class="tiny">${D.ausentes.filter(a => a.pres[d].s === 'justificado').length} justificada${D.ausentes.filter(a => a.pres[d].s === 'justificado').length === 1 ? '' : 's'} · ${D.ausentes.filter(a => a.pres[d].s === 'ausente').length} sem justificativa</span></div>
<div><div>${D.cnpj.length}</div><b>CNPJ pendentes</b><span class="tiny">conta bancária: ${D.conta.length} pendente${D.conta.length === 1 ? '' : 's'}</span></div></div>
<h2>Ausências e <span class="red">atrasos</span></h2><div class="sub">Motivo confirmado com o gerente</div>
${L.length ? `<table><thead><tr><th>Prestador</th><th>Apelido</th><th>Diretoria · gerente</th><th>Situação</th><th>Motivo registrado</th></tr></thead><tbody>${L.map(linhaAus).join('')}</tbody></table>` : '<div class="vz">Nenhuma ausência ou atraso.</div>'}
<h2>Apontamentos <span class="red">do dia</span></h2>
${D.apont.length ? `<table><thead><tr><th style="width:90px">Tipo</th><th>Prestador</th><th>Apontamento</th><th>Por</th></tr></thead><tbody>${D.apont.map(([a, x]) => `<tr><td><b${x.tipo === 'destaque' ? ' class="red"' : x.tipo === 'medio' || x.tipo === 'critico' ? ' style="color:#8E0A12"' : ''}>${APT[x.tipo][0]}</b></td><td>${esc(cap(nomeCurto(a.nome)))} · ${esc(a.apelido || '')}</td><td>${esc(x.texto)}</td><td>${esc(cap(primeiro(x.por)))}</td></tr>`).join('')}</tbody></table>` : '<div class="vz">Nenhum apontamento.</div>'}
<h2>Para <span class="red">amanhã</span></h2>
<div class="fim"><div><b>Próximo passo</b><br>${esc(prox)}${D.ausentes.filter(a => !a.pres[d].conf).length ? `<br>Confirmar ${D.ausentes.filter(a => !a.pres[d].conf).length} ausência(s) com os gerentes.` : ''}</div>
<div><b>Pendências de documentação</b><br>${D.cnpj.length} CNPJ e ${D.conta.length} conta${D.conta.length === 1 ? '' : 's'} bancária${D.conta.length === 1 ? '' : 's'} em aberto${D.cnpj.length ? ': ' + D.cnpj.slice(0, 12).map(a => esc(a.apelido || primeiro(a.nome))).join(', ') + (D.cnpj.length > 12 ? '…' : '') : ''}.</div></div>
</div><div class="rod"><span>Jackson Dantas · Superintendência de Treinamento</span><span>Sistema UMC · gerado ${brh(new Date().toISOString())}</span></div></div></body></html>`;
}
function zapDiario() {
  const D = dadosDia(DIA), t = T.turma;
  const linhas = [`*Onboarding · ${t.codigo} · ${dow(DIA)} ${brc(DIA)}* (dia ${D.n} de ${D.tot}${D.tema ? ' · ' + D.tema : ''})`,
    `Convocados: ${D.A.length} · Presentes: ${D.presentes.length} (${pc1(D.presentes.length, D.A.length)}) · Atrasos: ${D.atrasos.length} · Ausências: ${D.ausentes.length}`];
  if (D.ausentes.length) linhas.push('', '*Ausências*', ...D.ausentes.map(a => `• ${a.apelido || cap(primeiro(a.nome))} (${cap(primeiro(a.gerente))}): ${a.pres[DIA].motivo || '—'}`));
  if (D.atrasos.length) linhas.push('', '*Atrasos*', ...D.atrasos.map(a => `• ${a.apelido || cap(primeiro(a.nome))}${a.pres[DIA].min ? ` (${a.pres[DIA].min} min)` : ''}`));
  linhas.push('', `Pendências: ${D.cnpj.length} CNPJ · ${D.conta.length} conta bancária`);
  return linhas.join('\n');
}
function imprimeDiario() {
  const w = window.open('', '_blank'); if (!w) return CTX.toast('O navegador bloqueou a janela do relatório. Libere pop-ups para este site.', true);
  w.document.open(); w.document.write(htmlDiario(DIA).replace('</body>', '<script>window.onload=()=>setTimeout(()=>window.print(),400)<\/script></body>')); w.document.close();
}

/* ------------------------------------------------------------------ Excel (Data & Export: Leia-me + base, nome padrão, conferência de linhas) */
function baixaXlsx(nome, leia, abas) {
  if (typeof XLSX === 'undefined') return CTX.toast('A biblioteca do Excel não carregou. Recarregue a página.', true);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(leia.map(l => [l])), 'Leia-me');
  for (const [n, rows, esperado] of abas) {
    if (esperado != null && rows.length !== esperado) return CTX.toast(`O arquivo não foi gerado: ${n} tem ${rows.length} linhas e deveria ter ${esperado}.`, true);
    const ws = XLSX.utils.json_to_sheet(rows.length ? rows : [{ '(sem linhas)': '' }]);
    ws['!cols'] = Object.keys(rows[0] || { a: 1 }).map(k => ({ wch: Math.min(40, Math.max(10, k.length + 2)) }));
    XLSX.utils.book_append_sheet(wb, ws, n.slice(0, 31));
  }
  XLSX.writeFile(wb, nome, { compression: true });
  ok(`<b>Excel gerado:</b> ${esc(nome)}`);
}
const leiaMe = (titulo, linhas) => [`METROCASA · SISTEMA UMC · ${titulo}`, `Gerado em ${brh(new Date().toISOString())} por ${EU.email}`, '', ...linhas, '',
  'Fonte: banco do Sistema UMC (Base Central) + Estrutura/ETV sincronizada de hora em hora.', 'Toda alteração fica no histórico do sistema; este arquivo é uma cópia do momento.'];
const dataArq = () => HOJE();
function xlsDiario() {
  const D = dadosDia(DIA), rows = D.A.map(a => { const x = (a.pres || {})[DIA]; return {
    'ID': a.id || '', 'Nome': a.nome, 'Apelido': a.apelido || '', 'Diretor': a.diretor || '', 'Superintendente': a.superintendente || '', 'Gerente': a.gerente || '',
    'Presença no dia': x ? PRES[x.s][0] : 'Sem chamada', 'Minutos de atraso': x && x.min || '', 'Motivo': x && x.motivo || '', 'Confirmado com o gerente': x ? (x.conf ? 'Sim' : 'Não') : '',
    'Apontamentos do dia': (a.apont || []).filter(p => p.dia === DIA).map(p => APT[p.tipo][0] + ': ' + p.texto).join(' | '),
    'CNPJ': CNPJ[(a.doc || {}).cnpj_status || 'pendente'], 'Conta': (a.doc || {}).conta_status === 'ok' ? 'OK' : 'Pendente', 'Liberado': (a.doc || {}).liberado ? 'Sim' : 'Não' } });
  baixaXlsx(`METROCASA_UMC_DIARIO_${T.turma.codigo}_${DIA}.xlsx`, leiaMe('RELATÓRIO DIÁRIO DO ONBOARDING (dados)', [`Turma ${T.turma.codigo} · ${dow(DIA)} ${br(DIA)} · dia ${D.n} de ${D.tot}`,
    `Convocados ${D.A.length} · presentes ${D.presentes.length} · atrasos ${D.atrasos.length} · ausências ${D.ausentes.length} · sem chamada ${D.semCham.length}`,
    'Presente e Atraso contam como presença. Uma linha por pessoa em treinamento.']), [['Dia', rows, D.A.length]]);
}
async function expTurma() {
  const id = TSEL; const t = TURMAS.find(x => x.id === id); if (!t) return;
  // o banco devolve as chaves fora de ordem (jsonb): a ordem das colunas é esta
  const COLS = ['Turma', 'ID', 'Nome', 'Apelido', 'CPF', 'Diretor', 'Superintendente', 'Gerente', 'Situação ETV', 'Entrada', 'Status na turma', 'E-mail', 'Telefone',
    'Presenças', 'Dias com chamada', 'CNPJ', 'Conta', 'Documentos', 'Termo', 'Equipamento', 'Avaria', 'Pendência', 'Liberado', 'Data da liberação',
    'CNPJ número', 'Banco', 'Agência', 'Conta número'];
  const sim = v => v === true ? 'Sim' : v === false ? 'Não' : v;
  try { const brutas = await R('umc_exportar_turma', { p_turma: id });
    const rows = brutas.map(r => { const o = {}; for (const c of COLS) if (c in r) o[c] = c === 'Status na turma' ? STM[r[c]] || r[c] : c === 'CNPJ' ? CNPJ[r[c]] || r[c] : sim(r[c]) ?? ''; return o });
    baixaXlsx(`METROCASA_UMC_TURMA_${t.codigo}_${dataArq()}.xlsx`, leiaMe('EXPORTAÇÃO DP / RH', [`Turma ${t.codigo} · ${br(t.data_inicio)} a ${br(t.data_fim)}`,
      pode('sensivel') ? 'Contém CPF e dados bancários completos: guarde em local restrito. A exportação ficou registrada.' : 'CPF mascarado (só Gestão e DP veem o completo).',
      'Liberado = CNPJ, conta, documentos, termo e equipamento concluídos e sem avaria.']), [['Turma', rows, t.inscritos]]);
  } catch (e) { falha(e) }
}
function expPrest() {
  const L = filtraPrest(), rows = L.map(p => ({ 'ID': p.id || '', 'Nome': p.nome, 'Apelido': p.apelido || '', 'Função': p.funcao || '', 'Situação ETV': p.situacao || '',
    'Diretor': p.diretor || '', 'Superintendente': p.superintendente || '', 'Gerente': p.gerente || '', 'Entrada': p.data_entrada || '', 'Saída': p.data_saida || '',
    'Turma': p.turma || '', 'Status na turma': p.status_turma ? STM[p.status_turma] : '', 'Presença': p.turma ? p.presenca : '',
    ...(pode('notas') ? { 'Prova': p.prova ?? '' } : {}), 'Etapa': etapa(p)[0], 'Liberado': p.liberado ? 'Sim' : 'Não', 'Data da liberação': p.data_liberacao || '',
    'Metro Academy': acTexto(p), 'Aulas feitas (N1–N4)': p.ac_total == null ? '' : `${p.ac_feitas}/${p.ac_total}`, 'Certificados': (p.ac_cert || []).join(', '),
    'Reposições abertas': p.ac_repos || '', 'Última presença no Academy': p.ac_ultima || '' }));
  baixaXlsx(`METROCASA_UMC_PRESTADORES_${dataArq()}.xlsx`, leiaMe('PRESTADORES', [`${rows.length} pessoas com o filtro da tela${FP.q ? ` (busca "${FP.q}")` : ''}${FP.dir ? ` · diretoria ${FP.dir}` : ''}.`, 'Sem CPF e sem dados bancários.']), [['Prestadores', rows, L.length]]);
}

/* ================================================================== ADMINISTRAÇÃO (11.2) */
let ADM = null;
async function carregaAdm() { try { ADM = await R('umc_usuarios') } catch (e) { ADM = []; falha(e) } if (VISTA === 'adm') pinta() }
function vAdm() {
  if (!ADM) return '<div class="esqueleto"></div>';
  const RG0 = EU.regras || {};
  return `<h2 class="sec" style="margin-top:0">Usuários <small>${ADM.filter(u => u.ativo).length} ativos · só entra quem está aqui</small></h2>
  <div class="umc-filtro"><p class="mini" style="margin:0">Para incluir alguém: o Pedro cria o login no Supabase (Authentication › Add user, senha padrão) e você inclui o e-mail aqui. No primeiro acesso a pessoa troca a senha.</p>
    <div class="acoes"><button class="btn" data-a="usuario">+ Incluir usuário</button></div></div>
  <div class="painel umc-tab"><table class="t resp"><thead><tr><th>Pessoa</th><th>Perfil</th><th>Áreas</th><th>Situação</th><th>Último acesso</th><th></th></tr></thead><tbody>
  ${ADM.map((u, i) => `<tr class="${u.ativo ? '' : 'umc-fora'}"><td data-r="Pessoa"><b>${esc(u.nome)}</b><br><small class="mini">${esc(u.email)}</small></td><td data-r="Perfil">${esc(PERFIS[u.perfil] || u.perfil)}</td>
    <td data-r="Áreas">${(u.areas || []).map(a => chip(AREAS[a] || a)).join(' ') || '—'}</td><td data-r="Situação">${u.ativo ? chip('Ativo', 'ok') : chip('Desativado', 'r')}${u.troca_senha ? ' ' + chip('troca a senha no próximo acesso', 'w') : ''}</td>
    <td data-r="Último acesso" class="nw">${brh(u.ultimo_acesso)}</td><td><button class="btn lk" data-a="usuario" data-i="${i}">Editar</button></td></tr>`).join('')}</tbody></table></div>
  <h2 class="sec">Regras <small>valem sem programação; mudar pede motivo</small></h2>
  <div class="painel umc-tab"><table class="t resp"><thead><tr><th>Regra</th><th>Valor</th><th></th></tr></thead><tbody>
  ${Object.entries(RG0).sort().map(([k, v]) => `<tr><td data-r="Regra"><b>${esc(k)}</b><br><small class="mini">${esc((REGRA_DESC[k] || ''))}</small></td><td data-r="Valor" class="mono">${esc(typeof v === 'object' ? JSON.stringify(v) : String(v))}</td>
    <td><button class="btn lk" data-a="regra" data-c="${esc(k)}">Alterar</button></td></tr>`).join('')}</tbody></table></div>
  <h2 class="sec">Permissões <small>matriz fixa da especificação (seção 3), aplicada no banco</small></h2>
  <div class="painel umc-tab"><table class="t resp umc-matriz"><thead><tr><th>Ação</th>${Object.values(PERFIS).map(p => `<th>${esc(p)}</th>`).join('')}</tr></thead><tbody>
  ${MATRIZ.map(([r, ps]) => `<tr><td>${esc(r)}</td>${Object.keys(PERFIS).map(p => `<td class="c">${ps.includes(p) ? '●' : '—'}</td>`).join('')}</tr>`).join('')}</tbody></table>
  <p class="mini">Treinadores e assistentes editam só a área deles. CPF completo e dados bancários: só Gestão e DP.</p></div>`;
}
const REGRA_DESC = { prova_min: 'Nota mínima de aprovação (0 a 30)', prova_destaque: 'Nota de destaque', criterios_onb: 'Critérios da avaliação do treinador (lista)',
  semana_onb: 'Tema de cada dia (1 = segunda)', diario_prazo: 'Prazo do relatório diário', presenca_critica: 'Presença abaixo disto = crítico (0,6 = 60%)',
  prova_media: 'Nota abaixo disto = médio', avaliacao_media: 'Avaliação abaixo disto = médio', cnpj_parado_dias: 'CNPJ pendente há mais dias = crítico',
  doc_pendente_dias: 'Documentação pendente há mais dias = médio' };
const MATRIZ = [['Consultar prestadores e turmas', Object.keys(PERFIS)], ['Telas do Onboarding', ['gestao', 'coord', 'tr_onb', 'as_onb']],
  ['Criar turma e incluir pessoas', ['gestao', 'coord', 'tr_onb', 'tr_aca', 'as_onb', 'as_aca']], ['Editar cadastro (contato)', ['gestao', 'coord', 'tr_onb', 'tr_aca', 'as_onb', 'as_aca']],
  ['Documentação e liberação', ['gestao', 'coord', 'as_onb', 'as_aca']], ['Mudar status e desligar (com motivo)', ['gestao', 'coord', 'as_onb', 'as_aca']],
  ['Lançar presença', ['gestao', 'coord', 'tr_onb', 'tr_aca', 'as_onb', 'as_aca']], ['Prova e dinâmica do onboarding', ['gestao', 'coord', 'tr_onb', 'as_onb']],
  ['Avaliar alunos', ['gestao', 'coord', 'tr_onb', 'tr_aca']], ['Apontamentos; ver notas e avaliações', ['gestao', 'coord', 'tr_onb', 'tr_aca', 'as_onb', 'as_aca']],
  ['Ver CPF e dados bancários completos', ['gestao', 'dp']], ['Gerar relatórios', ['gestao', 'coord', 'tr_onb', 'tr_aca', 'as_onb', 'as_aca']],
  ['Validar relatório', ['gestao', 'coord']], ['Exportar Excel', ['gestao', 'coord', 'dp', 'rh']], ['Usuários e regras', ['gestao']]];
function formUsuario(i) {
  const u = i == null ? { nome: '', email: '', perfil: 'as_onb', areas: ['onb'], ativo: true, troca_senha: true } : ADM[i];
  modal(`<form class="umc-form" id="uUsr"><div class="umc-ficha-cab"><div><h2>${i == null ? 'Incluir usuário' : 'Editar usuário'}</h2></div><button type="button" class="btn ghost sm" data-a="fechar">✕</button></div>
    <div class="umc-campos"><label class="campo">Nome<input name="nome" required value="${esc(u.nome)}"></label>
    <label class="campo">E-mail (o mesmo do login)<input name="email" type="email" required value="${esc(u.email)}"${i == null ? '' : ' readonly'}></label>
    <label class="campo">Perfil<select name="perfil">${Object.entries(PERFIS).map(([c, r]) => `<option value="${c}"${c === u.perfil ? ' selected' : ''}>${r}</option>`).join('')}</select></label>
    <fieldset class="campo umc-largo"><legend>Áreas</legend>${Object.entries(AREAS).map(([c, r]) => `<label class="umc-cb"><input type="checkbox" name="areas" value="${c}"${(u.areas || []).includes(c) ? ' checked' : ''}> ${r}</label>`).join('')}</fieldset>
    <label class="umc-cb"><input type="checkbox" name="ativo"${u.ativo ? ' checked' : ''}> Ativo</label>
    <label class="umc-cb"><input type="checkbox" name="troca"${u.troca_senha ? ' checked' : ''}> Trocar a senha no próximo acesso</label></div>
    <div class="acoes"><button type="button" class="btn ghost" data-a="fechar">Cancelar</button><button class="btn">Salvar</button></div></form>`);
  $('#uUsr').onsubmit = async ev => { ev.preventDefault(); const f = new FormData(ev.target);
    try { await R('umc_usuario_salvar', { p_email: f.get('email'), p_nome: f.get('nome'), p_perfil: f.get('perfil'), p_areas: f.getAll('areas'), p_ativo: f.has('ativo'), p_troca: f.has('troca') });
      fechaModal(); ok('<b>Usuário salvo.</b>'); ADM = null; carregaAdm() } catch (e) { falha(e) } };
}
async function formRegra(k) {
  const v = EU.regras[k];
  modal(`<form class="umc-form" id="uRg"><div class="umc-ficha-cab"><div><h2>Regra: ${esc(k)}</h2><p class="mini">${esc(REGRA_DESC[k] || '')}</p></div><button type="button" class="btn ghost sm" data-a="fechar">✕</button></div>
    <label class="campo">Valor (número, texto entre aspas ou lista em JSON)<textarea name="v" class="mono" rows="5">${esc(JSON.stringify(v, null, 1))}</textarea></label>
    <label class="campo">Motivo (vai para o histórico)<input name="m" required></label>
    <div class="acoes"><button type="button" class="btn ghost" data-a="fechar">Cancelar</button><button class="btn">Salvar</button></div></form>`);
  $('#uRg').onsubmit = async ev => { ev.preventDefault(); const f = new FormData(ev.target); let val;
    try { val = JSON.parse(f.get('v')) } catch (e) { return CTX.toast('O valor não está num formato válido (use número, "texto" ou [lista]).', true) }
    try { await R('umc_regra_salvar', { p_chave: k, p_valor: val, p_motivo: f.get('m') }); fechaModal(); ok('<b>Regra salva.</b>'); EU = await R('umc_eu'); pinta() } catch (e) { falha(e) } };
}

/* ================================================================== turma: criar, incluir, status */
function proxSegunda() { const d = new Date(); const w = d.getDay(); d.setDate(d.getDate() + (w === 1 ? 0 : (8 - w) % 7)); return iso(d) }
function novaTurma() {
  const ini = proxSegunda();
  modal(`<form class="umc-form" id="uNT"><div class="umc-ficha-cab"><div><h2>Nova turma de Onboarding</h2><p class="mini">Segunda a sexta. O código sai sozinho: T-DD.MM.AA + iniciais dos treinadores.</p></div><button type="button" class="btn ghost sm" data-a="fechar">✕</button></div>
    <div class="umc-campos"><label class="campo">Início (segunda)<input name="ini" type="date" required value="${ini}"></label>
    <label class="campo">Fim<input name="fim" type="date" required value="${addDias(ini, 4)}"></label>
    <label class="campo umc-largo">Treinadores (separe com vírgula)<input name="tr" placeholder="Ex.: Pedro, Diniz"></label>
    <label class="campo">Iniciais<input name="ini2" placeholder="PD" maxlength="6"></label>
    <label class="campo">Sala<input name="sala"></label></div>
    <p class="umc-cod">Código: <b class="mono" id="uCod">—</b></p>
    <div class="acoes"><button type="button" class="btn ghost" data-a="fechar">Cancelar</button><button class="btn">Criar turma</button></div></form>`);
  const f = $('#uNT'), cod = () => { const d = f.ini.value, ii = (f.ini2.value || f.tr.value.split(',').map(s => s.trim()[0] || '').join('')).toUpperCase().replace(/[^A-Z]/g, '');
    $('#uCod').textContent = d && ii ? `T-${d.slice(8, 10)}.${d.slice(5, 7)}.${d.slice(2, 4)}-${ii}` : '—'; return $('#uCod').textContent };
  f.oninput = e => { if (e.target.name === 'ini' && f.ini.value) f.fim.value = addDias(f.ini.value, 4); cod() };
  f.onsubmit = async ev => { ev.preventDefault(); const c = cod(); if (c === '—') return CTX.toast('Escreva os treinadores ou as iniciais.', true);
    try { const id = await R('umc_turma_salvar', { p_id: null, p_dados: { codigo: c, programa: 'onb', data_inicio: f.ini.value, data_fim: f.fim.value,
        treinadores: f.tr.value.split(',').map(s => s.trim()).filter(Boolean), sala: f.sala.value } });
      fechaModal(); ok(`<b>Turma ${esc(c)} criada.</b> Agora inclua as pessoas.`); TSEL = id; await carregaTurmas(); await carregaTurma(id); if (VISTA !== 'turmas') location.hash = '#/umc/turmas'; else pinta(); incluir() } catch (e) { falha(e) } };
}
let CAND = [];
async function incluir(busca) {
  if (!busca) modal('<div class="esqueleto"></div>');
  try { CAND = await R('umc_candidatos', { p_turma: T.turma.id, p_busca: busca || null }) } catch (e) { fechaModal(); return falha(e) }
  const marcados = new Set([...RAIZ.querySelectorAll('#uCand input:checked')].map(i => i.value));
  modalConteudo(`<div class="umc-form"><div class="umc-ficha-cab"><div><h2>Incluir pessoas em ${esc(T.turma.codigo)}</h2><p class="mini">${busca ? `Busca por "${esc(busca)}"` : 'Entradas na Estrutura (ETV) de 3 semanas antes até o fim da turma, ainda sem turma aqui.'} A gestão de hoje fica gravada na matrícula.</p></div><button type="button" class="btn ghost sm" data-a="fechar">✕</button></div>
    <label class="campo">Buscar outra pessoa (nome, apelido ou ID)<input id="uCandQ" value="${esc(busca || '')}" placeholder="Enter para buscar"></label>
    <div id="uCand" class="umc-cand">${CAND.map(c => `<label class="umc-cand-l"><input type="checkbox" value="${c.k}"${marcados.has(c.k) || (!busca && !c.outra_turma) ? ' checked' : ''}>
      <span><b>${esc(cap(c.nome))}</b> <small class="mini">${esc(c.apelido || '—')} · ${esc(c.id || 'sem ID')} · entrada ${br(c.data_entrada)} · ${esc(c.diretor || '—')} › ${esc(c.gerente || '—')} · ${esc(c.situacao || '')}</small>
      ${c.outra_turma ? chip('já em ' + c.outra_turma, 'w') : ''}${c.data_saida ? chip('saiu ' + br(c.data_saida), 'r') : ''}</span></label>`).join('') || '<div class="vazio">Ninguém encontrado. Busque pelo nome.</div>'}</div>
    <div class="acoes"><button type="button" class="btn ghost" data-a="fechar">Cancelar</button><button class="btn" data-a="matricular">Incluir marcados</button></div></div>`);
  const q = $('#uCandQ'); q.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); incluir(q.value.trim()) } };
}
async function matricular() {
  const ks = [...RAIZ.querySelectorAll('#uCand input:checked')].map(i => i.value);
  if (!ks.length) return CTX.toast('Marque ao menos uma pessoa.', true);
  try { const n = await R('umc_matricular', { p_turma: T.turma.id, p_ks: ks }); fechaModal(); ok(`<b>${n} pessoa${n === 1 ? '' : 's'} incluída${n === 1 ? '' : 's'}</b> em ${esc(T.turma.codigo)}.`); await recarrega() } catch (e) { falha(e) }
}
function statusAluno(k) {
  const a = aluno(k);
  modal(`<form class="umc-form" id="uSt"><div class="umc-ficha-cab"><div><h2>Status na turma</h2><p class="mini">${esc(cap(a.nome))} · ${esc(a.apelido || '')} · ${esc(T.turma.codigo)}</p></div><button type="button" class="btn ghost sm" data-a="fechar">✕</button></div>
    <label class="campo">Status<select name="s">${Object.entries(STM).map(([c, r]) => `<option value="${c}"${c === a.status ? ' selected' : ''}>${r}</option>`).join('')}</select></label>
    <label class="campo">Motivo (obrigatório, vai para o histórico)<input name="m" required></label>
    <p class="mini">Ninguém é apagado: quem sai fica como desistência ou desligamento, com o histórico.</p>
    <div class="acoes"><button type="button" class="btn ghost" data-a="fechar">Cancelar</button><button class="btn">Salvar</button></div></form>`);
  $('#uSt').onsubmit = async ev => { ev.preventDefault(); const f = new FormData(ev.target);
    try { await R('umc_matricula_status', { p_turma: T.turma.id, p_k: k, p_status: f.get('s'), p_motivo: f.get('m') }); fechaModal(); ok('<b>Status salvo.</b>'); await recarrega() } catch (e) { falha(e) } };
}
function statusTurma() {
  const t = T.turma;
  modal(`<form class="umc-form" id="uStT"><div class="umc-ficha-cab"><div><h2>Status da turma ${esc(t.codigo)}</h2></div><button type="button" class="btn ghost sm" data-a="fechar">✕</button></div>
    <label class="campo">Status<select name="s">${Object.entries(STT).map(([c, r]) => `<option value="${c}"${c === (t.status === 'em_curso' ? 'encerrada' : t.status) ? ' selected' : ''}>${r}</option>`).join('')}</select></label>
    <label class="campo">Motivo (obrigatório)<input name="m" required></label>
    <div class="acoes"><button type="button" class="btn ghost" data-a="fechar">Cancelar</button><button class="btn">Salvar</button></div></form>`);
  $('#uStT').onsubmit = async ev => { ev.preventDefault(); const f = new FormData(ev.target);
    try { await R('umc_turma_salvar', { p_id: t.id, p_dados: { status: f.get('s') }, p_motivo: f.get('m') }); fechaModal(); ok('<b>Turma atualizada.</b>'); await recarrega() } catch (e) { falha(e) } };
}

/* ------------------------------------------------------------------ modal */
let MOD_FICHA = false;
function modal(html, ficha) { MOD_FICHA = !!ficha; const m = $('#uModal'); m.hidden = false; m.classList.toggle('gaveta', !!ficha); m.firstElementChild.innerHTML = html }
function modalConteudo(html) { $('#uModal').firstElementChild.innerHTML = html }
function fechaModal() { $('#uModal').hidden = true; $('#uModal').firstElementChild.innerHTML = ''; FICHA = null }
function pedeMotivo(tit, txt) {
  return new Promise(res => {
    modal(`<form class="umc-form" id="uMot"><div class="umc-ficha-cab"><div><h2>${esc(tit)}</h2><p class="mini">${esc(txt)}</p></div></div>
      <label class="campo">Motivo (vai para o histórico)<input name="m" required autofocus></label>
      <div class="acoes"><button type="button" class="btn ghost" id="uMotC">Cancelar</button><button class="btn">Continuar</button></div></form>`);
    $('#uMot').onsubmit = ev => { ev.preventDefault(); const m = new FormData(ev.target).get('m'); fechaModal(); res(m) };
    $('#uMotC').onclick = () => { fechaModal(); res(null) };
  });
}

/* ------------------------------------------------------------------ primeiro acesso: troca de senha */
function trocaSenha() {
  $('#uAbas').innerHTML = '';
  $('#uCorpo').innerHTML = `<div class="umc-senha painel"><img src="${LOGO}" alt="UMC"><h2>Crie sua senha</h2><p class="mini">Primeiro acesso de <b>${esc(EU.email)}</b> ao Sistema UMC.</p>
    <form id="uSenha"><label class="campo">Nova senha<input name="a" type="password" autocomplete="new-password" required></label>
    <label class="campo">Repita a nova senha<input name="b" type="password" autocomplete="new-password" required></label>
    <div class="chips"><span class="chip">8+ caracteres</span><span class="chip">letra e número</span><span class="chip">diferente da padrão</span></div>
    <button class="btn">Salvar e entrar</button></form></div>`;
  $('#uSenha').onsubmit = async ev => { ev.preventDefault(); const f = new FormData(ev.target), a = f.get('a'), b = f.get('b');
    if (a !== b) return CTX.toast('As duas senhas não são iguais.', true);
    if (a.length < 8 || !/[A-Za-z]/.test(a) || !/[0-9]/.test(a)) return CTX.toast('A senha precisa de 8+ caracteres, com letra e número.', true);
    const bt = ev.target.querySelector('button'); bt.disabled = true; bt.textContent = 'Salvando…';
    try {
      const tk = await CTX.token();
      const r = await fetch(SB.url + '/auth/v1/user', { method: 'PUT', headers: { 'Content-Type': 'application/json', apikey: SB.key, Authorization: 'Bearer ' + tk }, body: JSON.stringify({ password: a }) });
      if (!r.ok) { const j = await r.json().catch(() => ({})); throw new Error(/same|different/i.test(j.msg || j.message || j.error_description || '') ? 'A nova senha tem de ser diferente da padrão.' : (j.msg || j.message || 'HTTP ' + r.status)) }
      await R('umc_senha_trocada'); EU.troca_senha = false; ok('<b>Senha criada.</b> Use a nova senha nos próximos acessos.'); inicia();
    } catch (e) { bt.disabled = false; bt.textContent = 'Salvar e entrar'; falha(e) } };
}

/* ------------------------------------------------------------------ recarregar */
async function recarrega() {
  try { await carregaTurmas(true); if (TSEL) await carregaTurma(TSEL); PREST = null } catch (e) { falha(e) }
  pinta();
}

/* ------------------------------------------------------------------ eventos */
RAIZ.addEventListener('click', async e => {
  const b = e.target.closest('[data-a]'); if (!b || !RAIZ.contains(b)) return;
  const a = b.dataset.a, k = b.dataset.k;
  if (a === 'atualizar') { if (temBuf() && !confirm('Há alterações sem salvar. Atualizar descarta essas alterações. Continuar?')) return; BUF = {}; PREST = null; ADM = null; EU ? (EU = await R('umc_eu').catch(x => (falha(x), EU)), recarrega()) : inicia(); return }
  if (a === 'ficha') return abreFicha(k);
  if (a === 'fechar') return fechaModal();
  if (a === 'fAba') { FABA = b.dataset.s; return pintaFicha() }
  if (a === 'voltaFicha') return abreFicha(FICHA.pessoa.k);
  if (a === 'editarCad') return editarCad();
  if (a === 'sensivel') return sensivel();
  if (a === 'dia') { DIA = b.dataset.d; return pinta() }
  if (a === 'sub') { SUB = b.dataset.s; return pinta() }
  if (a === 'turmaAbre') { if (temBuf() && !confirm('Há alterações sem salvar nesta turma. Trocar descarta. Continuar?')) return; BUF = {};
    try { await carregaTurma(Number(b.dataset.id)) } catch (x) { return falha(x) } return pinta() }
  if (a === 'novaTurma') return novaTurma();
  if (a === 'incluir') return incluir();
  if (a === 'matricular') return matricular();
  if (a === 'statusAluno') return statusAluno(k);
  if (a === 'statusTurma') return statusTurma();
  if (a === 'expTurma') return expTurma();
  if (a === 'expPrest') return expPrest();
  if (a === 'etapa') { FP.etapa = b.dataset.e; return pinta() }
  if (a === 'limpaFiltro') { FP.q = FP.dir = FP.etapa = FP.ac = ''; return pinta() }
  if (a === 'pres') { const r = b.closest('[data-k]'); const x = bufPres(r.dataset.k); x.s = b.dataset.s; return pinta() }
  if (a === 'todosPresentes') { for (const al of T.alunos) if ((al.status === 'em_curso' || al.status === 'concluido') && !(al.pres || {})[DIA] && !(BUF.presenca || {})[al.k + '|' + DIA]) bufPres(al.k).s = 'presente'; return pinta() }
  if (a === 'descartar') { BUF = {}; return pinta() }
  if (a === 'salvar') return salvar();
  if (a === 'apontar') { const x = $('#uAptX').value.trim(); if (!x) return CTX.toast('Escreva o apontamento.', true);
    try { await R('umc_apontar', { p_turma: T.turma.id, p_k: $('#uAptK').value, p_tipo: $('#uAptT').value, p_texto: x, p_dia: DIA }); ok('<b>Apontamento registrado.</b>'); await recarrega() } catch (er) { falha(er) } return }
  if (a === 'aptRemover') { const m = await pedeMotivo('Remover apontamento', 'O apontamento sai do relatório, mas fica no histórico.'); if (m == null) return;
    try { await R('umc_apontamento_remover', { p_id: Number(b.dataset.id), p_motivo: m }); ok('<b>Removido.</b>'); await recarrega() } catch (er) { falha(er) } return }
  if (a === 'pdfDiario') return imprimeDiario();
  if (a === 'zapDiario') { const t = zapDiario(); try { await navigator.clipboard.writeText(t); ok('<b>Resumo copiado.</b> Cole no grupo dos gerentes.') } catch (x) { modal(`<div class="umc-form"><h2>Resumo do dia</h2><textarea class="umc-in" rows="14" readonly>${esc(t)}</textarea><div class="acoes"><button class="btn" data-a="fechar">Fechar</button></div></div>`) } return }
  if (a === 'xlsDiario') return xlsDiario();
  if (a === 'enviado' || a === 'validado') { try { await R('umc_relatorio_marcar', { p_turma: T.turma.id, p_dia: DIA, p_acao: a }); ok(a === 'enviado' ? '<b>Marcado como enviado.</b>' : '<b>Relatório validado.</b>'); await recarrega() } catch (er) { falha(er) } return }
  if (a === 'usuario') return formUsuario(b.dataset.i == null ? null : Number(b.dataset.i));
  if (a === 'regra') return formRegra(b.dataset.c);
});
RAIZ.addEventListener('change', async e => {
  const el = e.target, f = el.dataset && el.dataset.f; if (!f) return;
  if (f === 'turma') { if (temBuf() && !confirm('Há alterações sem salvar nesta turma. Trocar descarta. Continuar?')) { el.value = TSEL; return } BUF = {};
    try { await carregaTurma(Number(el.value)) } catch (x) { return falha(x) } return pinta() }
  if (f === 'fdir') { FP.dir = el.value; return pinta() }
  if (f === 'fac') { FP.ac = el.value; return pinta() }
  const r = el.closest('[data-k]'); if (!r) return; const k = r.dataset.k;
  if (f === 'pconf') { bufPres(k).conf = el.checked; return pinta() }
  if (VISTA !== 'lancar') return;
  // campos digitados já foram guardados pelo evento "input"; repintar aqui tiraria o foco do próximo campo
  if (el.tagName !== 'SELECT' && el.type !== 'checkbox') return;
  const tipo = SUB === 'doc' ? 'doc' : SUB === 'prova' ? 'prova' : SUB === 'dinamica' ? 'dinamica' : SUB === 'avaliacao' ? 'avaliacao' : null; if (!tipo) return;
  const x = bufDe(tipo, k);
  if (f === 'crit') { x.notas[el.dataset.c] = el.value ? Number(el.value) : null }
  else x[f] = el.type === 'checkbox' ? el.checked : el.value;
  pinta();
});
RAIZ.addEventListener('input', e => {
  const el = e.target;
  if (el.id === 'uQ') { clearTimeout(RAIZ._q); RAIZ._q = setTimeout(() => { FP.q = el.value; pinta(); const q = $('#uQ'); if (q) { q.focus(); q.setSelectionRange(q.value.length, q.value.length) } }, 200); return }
  const f = el.dataset && el.dataset.f; if (!f) return; const r = el.closest('[data-k]'); if (!r) return; const k = r.dataset.k;
  // campos de texto e número: guarda sem repintar (para não perder o foco); o contador é atualizado no fim
  if (f === 'pmot') bufPres(k).motivo = el.value;
  else if (f === 'pmin') bufPres(k).min = el.value === '' ? null : Number(el.value);
  else if (VISTA === 'lancar' && ['pendencia', 'nota', 'data', 'leads', 'conversas', 'ag_qui', 'ag_sex', 'obs', 'fortes', 'desenv'].includes(f)) {
    const tipo = SUB === 'doc' ? 'doc' : SUB === 'prova' ? 'prova' : SUB === 'dinamica' ? 'dinamica' : 'avaliacao'; bufDe(tipo, k)[f] = el.value }
  else return;
  el.classList.toggle('falta', f === 'pmot' && !el.value.trim() && ['ausente', 'justificado'].includes(bufPres(k).s));
  const n = Object.values(BUF).reduce((s, o) => s + Object.keys(o || {}).length, 0), bar = $('.umc-salvar');
  if (bar) { bar.hidden = !n; bar.querySelector('span').innerHTML = `<b>${n}</b> alteraç${n === 1 ? 'ão' : 'ões'} sem salvar` }
});
RAIZ.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#uModal').hidden) fechaModal() });
$('#uModal').addEventListener('click', e => { if (e.target.id === 'uModal') fechaModal() });
window.addEventListener('beforeunload', e => { if (temBuf()) { e.preventDefault(); e.returnValue = '' } });

/* para testes */
window.UMC_TESTE = () => ({ versao: VERSAO_MOD, eu: EU && { perfil: EU.perfil, pode: EU.pode }, turma: T && T.turma.codigo, alunos: T && T.alunos.length, dia: DIA, vista: VISTA, buf: BUF,
  diario: T && (() => { const D = dadosDia(DIA); return { convocados: D.A.length, presentes: D.presentes.length, atrasos: D.atrasos.length, ausentes: D.ausentes.length, sem: D.semCham.length, apont: D.apont.length } })() });

CTX.titulo('Sistema UMC');
inicia();
return { ir(v) { if (EU) mostra(v) }, aoMostrar() { if (VISTA) CTX.titulo(TIT[VISTA]) },
  telas: { painel: ['Painel do Onboarding'], turmas: ['Turmas'], lancar: ['Lançamentos do dia'], prest: ['Prestadores'], rel: ['Relatórios'], adm: ['Administração'] } };
}

MODULOS["umc"]={libs:[],css:'mod/umc.css',montar(RAIZ,CTX){return montaUMC(RAIZ,CTX)}};
})();

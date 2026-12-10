/* gerado por modulos/build_recompras.py a partir de 2_Relatorios/Recompras/template.html — não editar à mão */
window.MODULOS=window.MODULOS||{};
MODULOS.recompras={libs:['https://cdnjs.cloudflare.com/ajax/libs/PapaParse/5.4.1/papaparse.min.js'],css:'mod/recompras.css',
montar(RAIZ,CTX){
RAIZ.innerHTML="\n<div class=\"rc-app\">\n  <div id=\"sstat\" hidden></div>\n  \n  <div>\n    <div class=\"cab rc-cab\"><div><h1 id=\"ptitle\">Visão geral</h1><p id=\"psub\"></p></div><div class=\"tact\">\n        <div class=\"search\"><span data-i=\"search\"></span><input id=\"gq\" placeholder=\"Buscar unidade ou cliente\" autocomplete=\"off\" aria-label=\"Buscar unidade ou cliente\"><kbd>/</kbd><div class=\"gres\" id=\"gres\"></div></div>\n        <div class=\"chip\" id=\"sync\"><i></i><span id=\"synctxt\">carregando…</span></div>\n        \n        \n      </div></div>\n<nav class=\"rc-tabs\" aria-label=\"Telas do Recompras\">\n      \n      <button class=\"ni on\" data-v=\"fluxo\"><span data-i=\"chart\"></span>Visão geral</button>\n      <button class=\"ni\" data-v=\"unid\"><span data-i=\"units\"></span>Unidades<span class=\"cnt\" id=\"n-unid\"></span></button>\n      <button class=\"ni\" data-v=\"ret\"><span data-i=\"clock\"></span>Aguardando retirada<span class=\"cnt red\" id=\"n-ret\"></span></button>\n      <button class=\"ni\" data-v=\"reg\"><span data-i=\"calendar\"></span>Previsão de liberação<span class=\"cnt\" id=\"n-reg\"></span></button>\n      <button class=\"ni\" data-v=\"sla\"><span data-i=\"layers\"></span>SLA da esteira<span class=\"cnt\" id=\"n-sla\"></span></button>\n      <span class=\"sep\" title=\"Relatórios\"></span>\n      <button class=\"ni\" data-v=\"export\"><span data-i=\"download\"></span>Exportar<span class=\"cnt\" id=\"n-exp\"></span></button>\n      <span class=\"sep\" title=\"Configuração\"></span>\n      <button class=\"ni\" data-v=\"fontes\"><span data-i=\"db\"></span>Fontes de dados</button>\n      <button class=\"ni\" data-v=\"regras\"><span data-i=\"sliders\"></span>Regras do cálculo</button>\n    </nav>\n    <div class=\"rc-main\">\n      <div class=\"phead\"><img src=\"data:image/png;base64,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\" alt=\"\"><b id=\"prt\"></b><span>Operações — Pedro Aquino · <span id=\"prd\"></span></span></div>\n\n      <section class=\"view on\" id=\"v-fluxo\">\n        <div class=\"kpis\" id=\"kpis\"></div>\n        <div class=\"card\">\n          <div class=\"ch\"><div><h3>Fluxo de caixa projetado<span class=\"unit\" id=\"fxunit\" hidden></span></h3><p>Clique em qualquer valor para ver as unidades que o compõem.</p></div>\n            <div class=\"act\"><div class=\"legend\"><span class=\"lg\"><i style=\"background:#fff;border:1px solid var(--rc-line)\"></i>Realizado</span><span class=\"lg\"><i style=\"background:var(--rc-amarelo)\"></i>Mês atual</span><span class=\"lg\"><i style=\"background:var(--rc-line)\"></i>Projeção</span><span class=\"lg\"><i style=\"background:var(--rc-vermelho)\"></i>Atrasada</span></div>\n              <button class=\"btn sec sm\" onclick=\"REC.exporta('fluxo','xlsx',this)\"><span data-i=\"sheet\"></span>Excel</button><button class=\"btn sm\" onclick=\"REC.imprime('fluxo')\" title=\"Fluxo + relação das unidades\"><span data-i=\"print\"></span>Gerar PDF</button></div></div>\n          <div id=\"fwrap\"><table id=\"fluxo\"></table></div>\n          <div class=\"note\" id=\"fluxonote\"></div>\n        </div>\n        <div class=\"grid2\">\n          <div class=\"card\"><div class=\"ch\"><div><h3>Saldo do mês e acumulado</h3><p>Barras: saldo do mês · linha pontilhada: acumulado</p></div></div><div class=\"cb\" id=\"chart\"></div></div>\n          <div class=\"card\"><div class=\"ch\"><div><h3>Macro fases</h3><p>Estoque → Esteira → venda nova no 118 (CEF, À vista, Direto)</p></div></div><div class=\"tw\"><table id=\"fases\"></table></div></div>\n        </div>\n      </section>\n\n      <section class=\"view\" id=\"v-unid\">\n        <div class=\"card\">\n          <div class=\"toolbar\">\n            <div class=\"fld\"><span data-i=\"search\"></span><input id=\"fq\" placeholder=\"Filtrar por unidade ou cliente\"></div>\n            <div class=\"fld\"><select id=\"ft\" aria-label=\"Tipo\"><option value=\"\">Todos os tipos</option></select></div>\n            <div class=\"fld\"><select id=\"fr\" aria-label=\"Recebimento\"><option value=\"\">Todo recebimento</option><option>Retirada (movfin)</option><option>Retirada (ajuste manual)</option><option>Previsão do registro</option><option>Previsão do registro vencida</option><option>Projeção venda + dias</option><option>Projeção atrasada</option><option>Mês da venda</option><option>Sem recebimento</option></select></div>\n            <button class=\"btn ghost sm\" id=\"flimpa\" onclick=\"REC.limpaFiltros()\">Limpar filtros</button>\n            <div class=\"cnt\" id=\"ucnt\"></div>\n            <button class=\"btn sec sm\" onclick=\"REC.exporta('unid','xlsx',this,{filtrado:true})\"><span data-i=\"sheet\"></span>Exportar seleção</button>\n          </div>\n          <div class=\"tw\"><table id=\"unid\"></table></div>\n        </div>\n      </section>\n\n      <section class=\"view\" id=\"v-reg\">\n        <div class=\"card\"><div class=\"toolbar\"><div class=\"seg\" id=\"regf\"><button class=\"on\" data-f=\"ag\">Aguardando liberação</button><button data-f=\"sem\">Sem previsão</button><button data-f=\"ven\">Previsão vencida</button><button data-f=\"all\">Todas com minuta</button></div><div class=\"cnt\" id=\"regcnt\"></div></div>\n          <div class=\"rgl\" id=\"regl\"></div><div class=\"note\" id=\"regnote\"></div></div>\n      </section>\n\n      <section class=\"view\" id=\"v-ret\">\n        <div class=\"grid2 eq\">\n          <div class=\"card\"><div class=\"ch\"><div><h3>Por fase no movfin</h3><p>Onde cada venda CEF sem retirada está parada</p></div></div><div class=\"tw\"><table id=\"retfase\"></table></div></div>\n          <div class=\"card\"><div class=\"ch\"><div><h3>Por mês projetado</h3><p id=\"retmesp\"></p></div></div><div class=\"tw\"><table id=\"retmes\"></table></div></div>\n        </div>\n        <div class=\"card\"><div class=\"ch\"><div><h3>Unidades CEF aguardando retirada</h3><p>Ordenadas pela data da venda</p></div><div class=\"act\"><button class=\"btn sec sm\" onclick=\"REC.exporta('ret','xlsx',this)\"><span data-i=\"sheet\"></span>Excel</button><button class=\"btn ghost sm\" onclick=\"REC.imprime('ret')\"><span data-i=\"print\"></span>PDF</button></div></div><div class=\"tw\"><table id=\"retlist\"></table></div></div>\n      </section>\n\n      <section class=\"view\" id=\"v-sla\">\n        <div class=\"card\"><div class=\"ch\"><div><h3>Média de dias por etapa</h3><p id=\"slap\"></p></div></div><div class=\"cb\"><div class=\"etb\" id=\"slam\"></div></div></div>\n        <div class=\"card\"><div class=\"toolbar\"><div class=\"seg\" id=\"slaf\"><button class=\"on\" data-f=\"ag\">CEF sem retirada</button><button data-f=\"sla\">Com SLA</button><button data-f=\"atr\">Atrasadas</button></div><div class=\"cnt\" id=\"slacnt\"></div></div>\n          <div class=\"tw\" id=\"slaw\"><table id=\"slat\"></table></div><div class=\"note\">Dias em cada etapa da esteira de repasse, pelos relatórios de SLA (fases). A célula com contorno é a etapa atual. \"Parado em\" usa a síntese atual; sem SLA, usa a data do último status no movfin.</div></div>\n      </section>\n\n      <section class=\"view\" id=\"v-export\">\n        <div class=\"reps\" id=\"reps\"></div>\n        <div class=\"card hist\"><div class=\"ch\"><div><h3>Arquivos gerados</h3><p>Os últimos 15 arquivos ficam guardados neste navegador para baixar de novo.</p></div><div class=\"act\"><button class=\"btn ghost sm\" onclick=\"REC.limpaHist()\">Limpar histórico</button></div></div><div class=\"tw\" id=\"histw\"></div></div>\n      </section>\n\n      <section class=\"view\" id=\"v-fontes\">\n        <div class=\"card\" id=\"dbcard\"></div>\n        <div class=\"card\"><div class=\"ch\"><div><h3>Fontes conectadas</h3><p>Só as linhas das unidades de recompra são guardadas no painel.</p></div>\n          <div class=\"act\"><button class=\"btn sec sm\" id=\"bsv\" onclick=\"REC.atualizaSV(true)\"><span data-i=\"refresh\"></span>Atualizar planilha atual + histórico</button><button class=\"btn ghost sm\" onclick=\"REC.limpa()\">Voltar à fotografia do build</button></div></div>\n          <div class=\"cb\"><div class=\"drop\" id=\"drop\" role=\"button\" tabindex=\"0\" style=\"margin:0 0 4px\"><div class=\"di\" data-i=\"upload\"></div><b>Arraste os relatórios de SLA ou a previsão de liberação (.xlsx)</b><small style=\"display:block\">O 118 e o movfin vêm da <a href=\"https://pdr-aqui.github.io/base-central/\" target=\"_blank\" rel=\"noopener\">Base Central</a>.</small> ou clique para escolher<small>O arquivo é lido neste navegador e só as linhas das recompras são guardadas (no banco, quando conectado). O tipo é reconhecido pelo cabeçalho.</small><input type=\"file\" id=\"file\" accept=\".xlsx,.xls\" multiple hidden></div>\n            <div class=\"dst\" id=\"dst\" style=\"margin-bottom:12px\"></div>\n            <div class=\"srcs\" id=\"srcs\" style=\"margin-top:14px\"></div>\n          </div></div>\n      </section>\n\n      <section class=\"view\" id=\"v-regras\">\n        <div class=\"card\"><div class=\"ch\"><div><h3>Parâmetros</h3><p>As mudanças recalculam o painel na hora e ficam salvas neste navegador.</p></div></div>\n          <div class=\"cb\"><div class=\"cfg\">\n            <div><b>Projeção CEF sem Data Retirada</b><small>Dias somados à data da venda</small></div><div><input class=\"inp\" type=\"number\" id=\"cdias\" min=\"0\" max=\"365\"></div>\n            <div><b>Projeção que já passou</b><small>Mês em que o valor entra no fluxo</small></div><div><select class=\"inp\" id=\"catr\"><option value=\"proximo\">Mês seguinte ao atual</option><option value=\"atual\">Mês atual</option><option value=\"original\">Mês original (já vencido)</option></select></div>\n            <div><b>BASE GERAL RECOMPRAS ao vivo</b><small>Link do CSV publicado da aba (opcional). Sem link, usa a fotografia do build.</small></div><div><input class=\"inp\" type=\"text\" id=\"cbase\" placeholder=\"https://docs.google.com/…/pub?…output=csv\"></div>\n          </div></div></div>\n        <div class=\"card\"><div class=\"ch\"><div><h3>Como o cálculo é feito</h3><p>Regras aplicadas a cada unidade e a cada linha do fluxo</p></div></div><div class=\"cb\"><ol class=\"regras\" id=\"regras\"></ol></div></div>\n      </section>\n    </div>\n  </div>\n</div>\n<div id=\"modal\" onclick=\"if(event.target===this)REC.fecha()\"><div class=\"box\" role=\"dialog\" aria-modal=\"true\"><div class=\"hd\"><button class=\"ib\" id=\"mback\" onclick=\"REC.volta()\" aria-label=\"Voltar\"><span data-i=\"back\"></span></button><div><h2 id=\"mt\"></h2><div class=\"sub\" id=\"ms\"></div></div><button class=\"ib x\" onclick=\"REC.fecha()\" aria-label=\"Fechar\"><span data-i=\"x\"></span></button></div><div class=\"bd\" id=\"mb\"></div></div></div>\n\n<div id=\"print\"></div>\n";
{const pr=RAIZ.querySelector('#print');if(pr){const v=document.getElementById('print');if(v)v.remove();document.body.appendChild(pr)}}
const REC=window.REC={};

'use strict';
const ICON=(()=>{const P={
  cycle:'<path d="M4 12a8 8 0 0 1 13.7-5.7L20 8"/><path d="M20 3v5h-5"/><path d="M20 12a8 8 0 0 1-13.7 5.7L4 16"/><path d="M4 21v-5h5"/>',
  chart:'<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>',
  units:'<path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/><path d="M16 9h2a2 2 0 0 1 2 2v10"/><path d="M8 7h4M8 11h4M8 15h4"/><path d="M2 21h20"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  download:'<path d="M12 3v12"/><path d="M7 10l5 5 5-5"/><path d="M5 21h14"/>',
  db:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  sliders:'<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
  menu:'<path d="M4 6h16M4 12h16M4 18h16"/>', x:'<path d="M6 6l12 12M18 6L6 18"/>', back:'<path d="M15 18l-6-6 6-6"/>', next:'<path d="M9 6l6 6-6 6"/>',
  upload:'<path d="M12 21V9"/><path d="M7 14l5-5 5 5"/><path d="M5 3h14"/>',
  refresh:'<path d="M20 11a8 8 0 0 0-14.9-3.9L4 9"/><path d="M4 4v5h5"/><path d="M4 13a8 8 0 0 0 14.9 3.9L20 15"/><path d="M20 20v-5h-5"/>',
  check:'<path d="M5 12l5 5 9-10"/>', alert:'<path d="M12 3l10 18H2z"/><path d="M12 10v4M12 17.5v.5"/>', info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
  sheet:'<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/><path d="M8 13h8M8 17h8M12 13v4"/>',
  print:'<path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M6 14h12v7H6z"/>',
  trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"/>',
  coins:'<circle cx="9" cy="9" r="6"/><path d="M15.4 9.6A6 6 0 1 1 9.6 15.4"/>',
  box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',
  tag:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
  ok:'<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',
  layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  pack:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 4v16"/>'};
  const o={};for(const k in P)o[k]=`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${P[k]}</svg>`;return o})();
RAIZ.querySelectorAll('[data-i]').forEach(e=>e.insertAdjacentHTML('afterbegin',ICON[e.dataset.i]||''));
const SNAP={"vazio":true,"gerado":"","aj":[],"base":{"rows":[],"em":""},"t118":{"rows":[],"em":""},"mov":{"rows":[],"em":""},"atual":{"rows":[],"em":""},"hist":{"rows":[],"em":""},"slaf":{"rows":[],"em":""},"slas":{"rows":[],"em":""},"prev":{"rows":[],"em":""},"sug":{"map":{},"em":""},"est":{"map":{},"em":""}};
let URL_ATUAL=/*URL_ATUAL*/'';
let URL_HIST=/*URL_HIST*/'';
const MESES=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
const TIPOS=['ESTOQUE','ESTEIRA','CEF','À VISTA','DIRETO'];
const PREMISSA=[.5,.3,.2];

/* ---------- utilidades ---------- */
const $=s=>RAIZ.querySelector(s)||document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function nk(s){return String(s??'').toUpperCase().normalize('NFKD').replace(/[^A-Z0-9]/g,'')}
const ALIAS={FREGUESIADOOI:'FREGUESIADOO'};
function ek(e){e=String(e??'').split(/ - ?VENDAS/)[0].replace('RESIDENCIAL METROCASA -','');const k=nk(e);return ALIAS[k]||k}
function toks(s){return String(s??'').toUpperCase().normalize('NFKD').replace(/[^A-Z ]/g,'').split(/\s+/).filter(Boolean)}
function same(a,b){const A=toks(a),B=toks(b);if(!A.length||!B.length)return false;return A[0].slice(0,4)===B[0].slice(0,4)&&A[A.length-1].slice(0,4)===B[B.length-1].slice(0,4)}
function num(x){if(x==null)return 0;if(typeof x==='number')return x;let s=String(x).trim().replace('R$','').replace(/\s/g,'');if(!s||s==='-')return 0;const neg=/^[-(]/.test(s);s=s.replace(/[-()]/g,'');if(s.includes(','))s=s.replace(/\./g,'').replace(',','.');else if(/^\d{1,3}(\.\d{3})+$/.test(s))s=s.replace(/\./g,'');const v=parseFloat(s);return isNaN(v)?0:(neg?-v:v)}
function iso(x){if(x==null||x==='')return '';if(x instanceof Date){if(isNaN(x)||x.getFullYear()<2000)return '';return new Date(x.getTime()-x.getTimezoneOffset()*6e4).toISOString().slice(0,10)}
  if(typeof x==='number'){const d=new Date(Math.round((x-25569)*864e5));return d.getUTCFullYear()<2000?'':d.toISOString().slice(0,10)}
  const s=String(x).trim();let m=s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/);if(m)return +m[3]<2000?'':`${m[3]}-${m[2].padStart(2,'0')}-${m[1].padStart(2,'0')}`;
  m=s.match(/^(\d{4})-(\d{2})-(\d{2})/);if(m)return +m[1]<2000?'':`${m[1]}-${m[2]}-${m[3]}`;return ''}
const mesDe=d=>d?d.slice(0,7):'';
/* linhas do 118 e do movfin -> campos do painel (as mesmas regras servem ao arquivo e à Base Central) */
const map118=x=>({k:ek(x.Empreendimento)+nk(x.Unid),cli:String(x.Cliente||''),dv:iso(x.Data_Ven),st:String(x.StatusVenda||''),fn:String(x.Finalidade||''),tv:String(x.TipoVenda||''),av:String(x.VendaAVista||''),vgv:num(x.VlrVenda),ent:num(x.Entrada),entr:num(x.EntradaRecebida),fin:num(x.VlrFinanciamento),crm:String(x.Obra_Ven||'')+String(x.Num_Ven||'')});
const mapMov=x=>({k:ek(x.Empreendimento)+nk(x.Unidade),crm:String(x.Numero_Contrato_CRM||''),nome:String(x.Nome||''),fase:String(x.Fase||''),stt:String(x.Status||''),ret:iso(x.DataRetirada),fin:num(x.ValorFinanciamento),dvn:iso(x.DataVendaNova),dstat:dth(x.DataStatus),dmin:iso(x.DataMinuta),dass:iso(x.DataAssinatura),dreg:iso(x.DataEntregueRegistro)});
/* Base Central (09/12/2026): o 118 e o movfin ativos, só as linhas das unidades de recompra (ordem igual a public.rec_bc) */
const BC_URL='';
const BC118=['Empreendimento','Unid','Cliente','Data_Ven','StatusVenda','Finalidade','TipoVenda','VendaAVista','VlrVenda','Entrada','EntradaRecebida','VlrFinanciamento','Obra_Ven','Num_Ven'];
const BCMOV=['Empreendimento','Unidade','Numero_Contrato_CRM','Nome','Fase','Status','DataRetirada','ValorFinanciamento','DataVendaNova','DataStatus','DataMinuta','DataAssinatura','DataEntregueRegistro'];
async function leBC(){const K=keys();const r=await rpc('rec_bc',{p_keys:[...K]});
  const obj=(cols,a)=>Object.fromEntries(cols.map((c,i)=>[c,a[i]??'']));
  const vira=(f,cols,mapa)=>f?{rows:f.rows.map(a=>mapa(obj(cols,a))).filter(x=>K.has(x.k)),em:f.em,origem:`Base Central · ${f.arquivo||''} (carga ${f.carga})`}:null;
  const t=vira(r.t118,BC118,map118),m=vira(r.mov,BCMOV,mapMov);if(t)SRC.t118=t;if(m)SRC.mov=m;
  // SLA de fases e de sínteses (10/12/2026): linhas com o cabeçalho original, na ordem do arquivo; as colunas novas (extras) vão ao fim
  const sla=f=>{if(!f||!f.carga)return null;const C=f.cols||[];const H=C.map(c=>c[1]);
    const L=(f.rows||[]).map(o=>{const x=Object.fromEntries(C.map(([c,rt])=>[rt,o[c]??'']));if(o.extras)for(const[k,v]of Object.entries(o.extras)){if(!H.includes(k))H.push(k);x[k]=v??''}return x});
    return {rows:slaRows(L,H),em:f.em,origem:`Base Central · ${f.arquivo||''} (carga ${f.carga})`}};
  const sf=sla(r.slaf),ss=sla(r.slas);if(sf)SRC.slaf=sf;if(ss)SRC.slas=ss;
  return {t118:!!t,mov:!!m,slaf:!!sf,slas:!!ss}}
function dth(x){if(x==null||x==='')return '';if(x instanceof Date){if(isNaN(x)||x.getFullYear()<2000)return '';const p=n=>String(n).padStart(2,'0');return `${x.getFullYear()}-${p(x.getMonth()+1)}-${p(x.getDate())}T${p(x.getHours())}:${p(x.getMinutes())}`}
  if(typeof x==='number'){return dth(new Date(Math.round((x-25569)*864e5)+new Date().getTimezoneOffset()*6e4))}
  const s=String(x).trim();let m=s.match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/);if(m)return +m[1]<2000?'':`${m[1]}-${m[2]}-${m[3]}T${m[4]}:${m[5]}`;
  m=s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s+(\d{1,2}):(\d{2}))?/);if(m)return +m[3]<2000?'':`${m[3]}-${m[2].padStart(2,'0')}-${m[1].padStart(2,'0')}T${(m[4]||'00').padStart(2,'0')}:${m[5]||'00'}`;
  const d=iso(s);return d?d+'T00:00':''}
const etapaNome=c=>String(c).replace(/\s*\(Data-Hora-Minuto\)\s*/,'').replace(/_/g,' ').replace(/^SINTESE\s+/i,'').trim();
function slaRows(rows,H){const K=keys();return rows.map(x=>({k:ek(x[H[1]])+nk(x[H[3]]),crm:String(x[H[0]]||''),nome:String(x[H[4]]||''),fase:String(x[H[14]]||''),sint:String(x[H[15]]||''),dst:dth(x[H[13]]),
  ev:H.slice(16).map(c=>[etapaNome(c),dth(x[c])]).filter(e=>e[1])})).filter(x=>K.has(x.k))}
const UP=s=>String(s||'').toUpperCase().normalize('NFKD').replace(/[^A-Z ]/g,'').replace(/\s+/g,' ').trim();
const MACRO=[['Entrevista',/^(VENDA NOVA|ENTREVISTA)/],['Reavaliar',/^REAVALIAR/],['FGTS',/^FGTS/],['Subir',/^SUBIR/],['CEHOP',/^NA CEHOP/],['Conforme',/^CONFORME/],['Assinado',/^ASSINADO/],['Registro',/^REGISTRADO/],['Negociação',/^(NEGOCIA|DEMANDA FUTURA|DISTRATO)/]];
const macroDe=n=>{const u=UP(n);for(const[m,re]of MACRO)if(re.test(u))return m;return /^FINALIZADO/.test(u)?'Finalizado':'Outros'};
const tms=d=>new Date(d.length===10?d+'T00:00':d).getTime();
function segmentos(ev,fim){const e=ev.filter(x=>x[1]).slice().sort((a,b)=>a[1]<b[1]?-1:1);const out=[];
  e.forEach((x,i)=>{const fin=/^FINALIZADO|^FINALIZ/.test(UP(x[0]));const ate=i<e.length-1?tms(e[i+1][1]):(fin?tms(x[1]):fim);out.push({nome:x[0],ini:x[1],dias:Math.max(0,(ate-tms(x[1]))/864e5),atual:i===e.length-1&&!fin})});return out}
function addMes(m,n){let[y,mm]=m.split('-').map(Number);mm+=n;while(mm>12){mm-=12;y++}while(mm<1){mm+=12;y--}return `${y}-${String(mm).padStart(2,'0')}`}
function addDias(d,n){const t=new Date(d+'T12:00:00');t.setDate(t.getDate()+n);return t.toISOString().slice(0,10)}
const fmtM=m=>m?`${MESES[+m.slice(5)-1]}/${m.slice(2,4)}`:'sem data';
const fmtD=d=>d?`${d.slice(8)}/${d.slice(5,7)}/${d.slice(0,4)}`:'';
function n0(v){v=Math.round(v||0);return v.toLocaleString('pt-BR')}
function mi(v){const a=Math.abs(v);return a>=1e6?(v/1e6).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2})+' mi':a>=1e3?(v/1e3).toLocaleString('pt-BR',{maximumFractionDigits:0})+' mil':n0(v)}
const pct=(a,b)=>b?Math.round(a/b*100)+'%':'0%';
function cls(v){return Math.round(v)===0?'z':v<0?'neg':''}
function toast(t,tipo='ok',ms){if(typeof tipo==='number')tipo='ok';CTX.toast(String(t).replace(/<\/b>(?!\s)/,'</b> '),tipo==='err')}
function hoje(){return new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10)}

/* ---------- configuração ---------- */
const CFG=Object.assign({dias:45,atraso:'proximo',urlBase:''},(()=>{try{return JSON.parse(localStorage.getItem('rec_cfg')||'{}')}catch(e){return {}}})());
function salvaCfg(){try{localStorage.setItem('rec_cfg',JSON.stringify(CFG))}catch(e){}}

/* ---------- IndexedDB ---------- */
const IDB={db:null,open(){return new Promise(r=>{try{const q=indexedDB.open('recompras',1);q.onupgradeneeded=()=>q.result.createObjectStore('k');q.onsuccess=()=>{this.db=q.result;r()};q.onerror=()=>r()}catch(e){r()}})},
  get(k){return new Promise(r=>{try{const q=this.db.transaction('k').objectStore('k').get(k);q.onsuccess=()=>r(q.result);q.onerror=()=>r(null)}catch(e){r(null)}})},
  set(k,v){return new Promise(r=>{try{const t=this.db.transaction('k','readwrite');t.objectStore('k').put(v,k);t.oncomplete=()=>r();t.onerror=()=>r()}catch(e){r()}})},
  del(k){return new Promise(r=>{try{const t=this.db.transaction('k','readwrite');t.objectStore('k').delete(k);t.oncomplete=()=>r();t.onerror=()=>r()}catch(e){r()}})}};

/* ---------- fontes ---------- */
const SRC={};
/* ---------- banco (Supabase · schema recompras) ---------- */
const SB={url:'https://jspfqktrbimrarimpzgh.supabase.co',key:'sb_publishable_v5q-FJsZbsufq31dqi3zlA_ddzJQ_f-'};
const FONTES_DB=['base','t118','mov','atual','hist','slaf','slas','prev','sug','est'];
let SES=null,DBI=null;
const ONLINE=!!(SNAP&&SNAP.vazio);   // versão distribuída: sem dados no arquivo, tudo vem do banco
const podeEnviar=()=>DBI&&DBI.eu?['admin','editor'].includes(DBI.eu.papel):!ONLINE;
const podePrev=()=>!!(DBI&&DBI.eu&&['admin','editor','registro'].includes(DBI.eu.papel));
const sbH=t=>({'Content-Type':'application/json',apikey:SB.key,...(t?{Authorization:'Bearer '+t}:{})});
async function sbCall(url,opt){const r=await fetch(url,opt);const tx=await r.text();let j=null;try{j=tx?JSON.parse(tx):null}catch(e){}
  if(!r.ok){const m=(j&&(j.message||j.error_description||j.msg||j.error))||('HTTP '+r.status);const e=new Error(m);e.status=r.status;throw e}return j}
function sesSalva(){}
async function sbEntrar(){throw new Error('O login é o da Base Central.')}
async function sbRenova(){}
async function rpc(fn,args={}){return CTX.rpc(fn,args)}
function aplicaBanco(d){DBI=d;
  for(const k of FONTES_DB){const f=d.fontes[k];if(!f||!f.dados)continue;const v={...f.dados,origem:'banco · '+(f.por||'')+' · '+f.em};if(k==='sug'||k==='est')SNAP[k]=v;else SRC[k]=v}
  const vazio=!Object.keys(d.fontes||{}).length&&!(d.ajustes||[]).length;if(vazio)return;   // banco ainda sem carga: segue com a fotografia
  SNAP.aj=(d.ajustes||[]).map(a=>({ch:a.ch,campo:a.campo,valor:a.valor,obs:a.obs,por:a.por,em:a.em}));AJL=[]}
async function lerBanco(){aplicaBanco(await rpc('rec_ler'));
  try{await leBC()}catch(e){toast('<b>Não foi possível ler as bases da Base Central (118, movfin e SLA)</b>'+esc(msgErro(e))+(SRC.t118.rows.length?' Mostrando a última cópia guardada no painel.':''),'err',9000)}try{const c=await rpc('rec_config');if(c.url_atual)URL_ATUAL=c.url_atual;if(c.url_hist)URL_HIST=c.url_hist}catch(e){}}
const msgErro=e=>/sem_login_supabase/.test(e.message)?'Esse e-mail ainda não tem login no Supabase. Crie em Authentication → Users → Add user.':/nao_pode_rebaixar/.test(e.message)?'Você não pode tirar o seu próprio acesso de admin.':/sem_permissao/.test(e.message)?'Seu login não tem acesso ao painel de recompras.':/somente_leitura/.test(e.message)?'Seu acesso é só de leitura.':/Invalid login|invalid_grant/i.test(e.message)?'E-mail ou senha incorretos.':/Failed to fetch|NetworkError/i.test(e.message)?'Sem conexão com o banco.':e.message;
async function entraBanco(){const em=$('#dbe').value.trim(),se=$('#dbs').value;if(!em||!se){toast('<b>Informe e-mail e senha</b>','info');return}
  $('#dbgo').disabled=true;try{await sbEntrar(em,se);await lerBanco();tudo();toast('<b>Conectado ao banco</b>As bases e os ajustes agora vêm do Supabase.')}
  catch(e){SES=null;sesSalva();toast('<b>Não foi possível entrar</b>'+esc(msgErro(e)),'err')}finally{const b=$('#dbgo');if(b)b.disabled=false}}
function mostraGate(msg){RAIZ.innerHTML=`<div class="painel vazio">${esc(msg||'Seu login ainda não tem acesso ao Recompras. Peça a um administrador.')}</div>`}
async function entraGate(){const em=$('#gte').value.trim(),se=$('#gts').value;if(!em||!se){$('#gtm').textContent='Informe e-mail e senha.';return}
  $('#gtgo').disabled=true;$('#gtm').textContent='';
  try{await sbEntrar(em,se);await rpc('rec_ler');location.reload()}
  catch(e){SES=null;sesSalva();$('#gtm').textContent=msgErro(e);$('#gtgo').disabled=false}}
async function acessos(){try{const L=await rpc('rec_usuarios');if(ATUAL)fecha();
  abre('Acessos ao painel',`${L.length} pessoas liberadas`,`<div style="padding:4px 6px"><table class="mlist"><thead><tr><th class="l">E-mail</th><th class="l">Papel</th><th>Ativo</th><th>Último acesso</th></tr></thead><tbody>${L.map(x=>`<tr><td class="l"><b>${esc(x.email)}</b></td><td class="l">${esc(x.papel)}</td><td>${x.ativo?'sim':'<span class="neg">bloqueado</span>'}</td><td>${esc(x.ultimo_acesso||'—')}</td></tr>`).join('')}</tbody></table>
    <div class="dbf" style="margin-top:16px"><input class="inp" id="ace" type="email" placeholder="e-mail da pessoa"><select class="inp" id="acp" style="flex:0 1 230px"><option value="leitor">leitor · só consulta e PDF</option><option value="registro">registro · só atualiza a previsão de liberação</option><option value="editor">editor · sobe bases e ajustes</option><option value="admin">admin · também libera acessos</option></select><button class="btn sm" onclick="REC.salvaAcesso(true)">Liberar</button><button class="btn ghost sm" onclick="REC.salvaAcesso(false)">Bloquear</button></div>
    <div class="note">A pessoa precisa ter login no Supabase (painel do Supabase → Authentication → Users → Add user). Aqui você escolhe o que ela pode fazer no painel de recompras. Para mudar o papel de alguém, informe o e-mail de novo com o papel novo.</div></div>`)}
  catch(e){toast('<b>Não foi possível listar os acessos</b>'+esc(msgErro(e)),'err')}}
async function salvaAcesso(at){const em=$('#ace').value.trim(),pa=$('#acp').value;if(!em){toast('<b>Informe o e-mail</b>','info');return}
  try{await rpc('rec_usuario_salvar',{p_email:em,p_papel:pa,p_ativo:at});toast(at?`<b>Acesso liberado</b>${esc(em)} · ${pa}`:`<b>Acesso bloqueado</b>${esc(em)}`);await acessos()}
  catch(e){toast('<b>Não foi possível salvar</b>'+esc(msgErro(e)),'err')}}
async function saiBanco(){CTX.sair()}
async function recarregaBanco(){try{sync(true,'lendo o banco…');await lerBanco();tudo();toast('<b>Banco recarregado</b>','info')}catch(e){sync(false,'');toast('<b>Erro ao ler o banco</b>'+esc(msgErro(e)),'err')}}
async function gravaFonte(k,v){if(!SES)return;try{const d=k==='sug'||k==='est'?{map:v.map,em:v.em}:{rows:v.rows,em:v.em};await rpc('rec_gravar_fonte',{p_id:k,p_dados:d,p_origem:v.origem||''});
    if(DBI)DBI.fontes[k]={dados:d,origem:v.origem,em:agoraBR(),por:SES.email}}
  catch(e){toast('<b>Base não foi gravada no banco</b>'+esc(NOMES[k]?NOMES[k][0]:k)+' · '+esc(msgErro(e)),'err')}}
async function enviaTudoBanco(){if(!SES)return;if(!confirm('Gravar no banco todas as bases que estão no painel agora? Elas substituem as que estão lá.'))return;
  sync(true,'gravando no banco…');let n=0;for(const k of FONTES_DB){const v=k==='sug'||k==='est'?SNAP[k]:SRC[k];if(!v||(v.origem||'').startsWith('Base Central'))continue;await gravaFonte(k,{...v,origem:v.origem||'fotografia do build'});n++}
  const loc=(SNAP.aj||[]).concat(AJL);const ja=new Set(((DBI&&DBI.ajustes)||[]).map(a=>nk(a.ch)+'|'+a.campo));
  for(const a of loc)if(!ja.has(nk(a.ch)+'|'+a.campo))await rpc('rec_ajuste_salvar',{p_ch:a.ch,p_campo:a.campo,p_valor:a.valor,p_obs:a.obs||''});
  await lerBanco();tudo();toast(`<b>Bases gravadas no banco</b>${n} bases e ${SNAP.aj.length} ajustes manuais.`)}
function exportaBases(){const wb=XLSX.utils.book_new();
  const plano=rows=>(rows||[]).map(o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,v&&typeof v==='object'?JSON.stringify(v).slice(0,32000):v])));
  const add=(n,rows)=>{const a=plano(rows);const ws=a.length?XLSX.utils.json_to_sheet(a):XLSX.utils.aoa_to_sheet([['(vazio)']]);XLSX.utils.book_append_sheet(wb,ws,n.slice(0,31))};
  add('FONTES',Object.keys(NOMES).map(k=>({base:NOMES[k][0],linhas:SRC[k].rows.length,origem:SRC[k].origem,atualizado:SRC[k].em}))
    .concat([['sug','VGV sugerido'],['est','Planilha de estoque']].map(([k,n])=>({base:n,linhas:Object.keys((SNAP[k]||{}).map||{}).length,origem:(SNAP[k]||{}).origem||'fotografia do build',atualizado:(SNAP[k]||{}).em||''}))));
  add('BASE GERAL',SRC.base.rows);add('118',SRC.t118.rows);add('MOVFIN',SRC.mov.rows);add('PLANILHA ATUAL',SRC.atual.rows);add('HISTORICO SV',SRC.hist.rows);
  add('SLA FASES',SRC.slaf.rows);add('SLA SINTESE',SRC.slas.rows);add('PREVISAO REGISTRO',SRC.prev.rows);
  add('VGV SUGERIDO',Object.entries((SNAP.sug||{}).map||{}).map(([k,v])=>({chave:k,vgv_sugerido:v})));
  add('ESTOQUE',Object.entries((SNAP.est||{}).map||{}).map(([k,v])=>({chave:k,...v})));
  add('AJUSTES MANUAIS',(SNAP.aj||[]).concat(AJL));add('PREVISAO LIBERACAO',U.filter(u=>u.tipo==='CEF'&&u.dmin).map(u=>({unidade:u.ch,cliente:u.cli,data_minuta:u.dmin,data_assinatura:u.dass,entregue_registro:u.dreg,fase:u.fase,status:u.stt,retirada:u.ret,previsao_liberacao:u.prevLib||'',obs:u.prevSt||'',informado_por:u.prevPor||'',em:u.prevEm||''})));
  const out=XLSX.write(wb,{bookType:'xlsx',type:'array'});const nm='Recompras_bases_'+new Date().toISOString().slice(0,10)+'.xlsx';
  baixa(new Blob([out],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}),nm);toast('<b>Bases exportadas</b>'+nm)}
function rBanco(){const c=$('#dbcard');if(!c)return;let em='';try{em=localStorage.getItem('rec_email')||''}catch(e){}
  if(!SES||!DBI){c.innerHTML=`<div class="ch"><div><h3>Banco de dados</h3><p>Entre com o mesmo login do Acompanhamento Comercial. Conectado, as bases e os ajustes ficam no Supabase e valem para todos que usam o painel.</p></div><div class="act"><button class="btn ghost sm" onclick="REC.exportaBases()"><span data-i="download"></span>Exportar todas as bases</button></div></div>
    <div class="cb"><div class="dbf"><input class="inp" id="dbe" type="email" placeholder="e-mail" autocomplete="username" value="${esc(em)}"><input class="inp" id="dbs" type="password" placeholder="senha" autocomplete="current-password" onkeydown="if(event.key==='Enter')REC.entraBanco()"><button class="btn sm" id="dbgo" onclick="REC.entraBanco()">Entrar</button></div>
    <div class="note">Sem login o painel usa a fotografia gravada neste arquivo (${esc(SNAP.gerado||'')}) e o que foi enviado neste navegador.</div></div>`;return}
  const env=(DBI.envios||[]).slice(0,8).map(e=>`${esc(e.em)} · ${esc((NOMES[e.fonte]||[e.fonte])[0])} · ${n0(e.linhas||0)} linhas · ${esc(e.por||'')}`).join('<br>');
  c.innerHTML=`<div class="ch"><div><h3>Banco de dados <span class="pill live" style="margin-left:6px">conectado</span></h3><p>${esc(DBI.eu.email)} · ${esc(DBI.eu.papel)} · ${Object.keys(DBI.fontes).length} bases e ${(DBI.ajustes||[]).length} ajustes no Supabase. ${podeEnviar()?'Arquivos enviados aqui e ajustes informados na ficha são gravados no banco e valem para todos.':'Seu acesso é de leitura: você vê o painel e gera PDF; quem sobe as bases é editor ou admin.'}</p></div>
    <div class="act"><button class="btn ghost sm" onclick="REC.exportaBases()"><span data-i="download"></span>Exportar todas as bases</button><button class="btn ghost sm" onclick="REC.recarregaBanco()"><span data-i="refresh"></span>Recarregar</button>${DBI.eu.papel==='admin'?'<button class="btn ghost sm" onclick="REC.acessos()">Acessos</button>':''}${DBI.eu.papel==='admin'&&!ONLINE?'<button class="btn sec sm" onclick="REC.enviaTudoBanco()"><span data-i="upload"></span>Gravar bases atuais no banco</button>':''}<button class="btn ghost sm" onclick="REC.saiBanco()">Sair</button></div></div>
    <div class="cb"><div class="note" style="margin-top:0">${env?'<b>Últimos envios</b><br>'+env:'Nenhum envio ainda. Use "Gravar bases atuais no banco" para a primeira carga.'}</div></div>`}
const NOMES={base:['BASE GERAL RECOMPRAS','cadastro das 218 unidades, custas e data da recompra'],t118:['Relatório 118','venda nova: cliente, data, tipo, VGV, entrada, financiamento'],mov:['Movimentação financeira','fase do repasse e Data Retirada'],atual:['Planilha atual (SV)','pré-vendas → Esteira'],hist:['Histórico SV','venda validada que ainda não aparece no 118'],slaf:['SLA · fases','data em que cada processo entrou em cada fase da esteira de repasse'],slas:['SLA · sínteses','data em que cada processo entrou em cada síntese (detalhe da fase)'],prev:['Previsão de liberação (registro)','data prevista de liberação informada pelo time de registro, para quem está no cartório']};
function keys(){return new Set(SRC.base.rows.map(u=>nk(u.ch)))}

function svRows(rows,cliNames,estNames){
  if(!rows.length)return [];
  const H=Object.keys(rows[0]);const c=(...ns)=>H.find(h=>ns.some(n=>nk(h)===nk(n)));
  const cE=c('EMPREENDIM'),cB=c('BLOCO'),cU=c('UNIDADE'),cC=c(...cliNames),cS=c(...estNames),cD=c('DATA DE CONTRATO ANAPRO'),cT=c('TIPOVENDA-CEF-DIRETO-VISTA'),cV=c('VLRVENDA'),cN=c('ENTRADA'),cF=c('FINANC. CEF');
  if(!cE||!cU||!cC)throw new Error('colunas não encontradas');
  const K=keys(),out=[];
  for(const x of rows){const k=ek(x[cE])+nk((x[cB]||'')+(x[cU]||''));if(!K.has(k))continue;
    out.push({k,cli:x[cC]||'',est:x[cS]||'',dc:iso(x[cD]),tv:x[cT]||'',vgv:num(x[cV]),ent:num(x[cN]),fin:num(x[cF])})}
  return out}
async function csv(url){const r=await fetch(url,{cache:'no-store'});if(!r.ok)throw new Error('HTTP '+r.status);const t=await r.text();if(/^\s*<!DOCTYPE|<html/i.test(t.slice(0,200)))throw new Error('resposta não é CSV');return Papa.parse(t,{header:true,skipEmptyLines:true}).data}

async function atualizaSV(hist){
  if(!URL_ATUAL){toast('<b>Planilha atual</b>link não disponível (entre no banco).','info');return}
  const b=$('#bsv');if(b)b.disabled=true;sync(true,'atualizando planilha atual…');
  try{const a=svRows(await csv(URL_ATUAL),['CLIENTE'],['ESTAGIOS','ESTAGIO']);SRC.atual={rows:a,em:agoraBR(),origem:'CSV publicado (ao vivo)'};await IDB.set('atual',SRC.atual)}
  catch(e){toast('<b>Planilha atual</b>não atualizou ('+esc(e.message)+'). Mantida a última versão.','err')}
  if(hist){sync(true,'atualizando histórico (≈38 MB)…');
    try{const h=svRows(await csv(URL_HIST),['CLIENTES'],['ESTÁGIO DE CONTRATO']);SRC.hist={rows:h,em:agoraBR(),origem:'CSV publicado (ao vivo)'};await IDB.set('hist',SRC.hist)}
    catch(e){toast('<b>Histórico</b>não atualizou ('+esc(e.message)+'). Mantida a última versão.','err')}}
  if(b)b.disabled=false;tudo();}
async function atualizaBase(){
  if(!CFG.urlBase)return;
  try{const rows=await csv(CFG.urlBase);const H=Object.keys(rows[0]||{});
    const c=n=>H.find(h=>nk(h)===nk(n));const cC=c('CHAVE PRODUTO'),cA=c('CLIENTE ANTIGO'),cT=c('PREVISÃO TOTAL CUSTAS'),cD=c('data assinatura'),cS=c('STATUS ATUAL'),cR=H[1];
    if(!cC||!cA||!cT)throw new Error('cabeçalho diferente do esperado');
    const vg={};(SNAP.base.rows.length?SNAP.base:SRC.base).rows.forEach(u=>vg[nk(u.ch)+'|'+nk(u.ant)]=u.vgvs);
    const out=rows.filter(x=>(x[cC]||'').trim()).map(x=>({ch:x[cC].trim(),ant:(x[cA]||'').trim(),tp:x[cR]||'',st:x[cS]||'',custo:num(x[cT]),drec:iso(x[cD]),vgvs:vg[nk(x[cC])+'|'+nk(x[cA])]||0}));
    SRC.base={rows:out,em:agoraBR(),origem:'CSV publicado (ao vivo)'};}
  catch(e){toast('<b>BASE GERAL</b>não carregou do link ('+esc(e.message)+'). Usando a fotografia.','err')}}
const agoraBR=()=>new Date().toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'});

async function leXlsx(file){
  if(!podeEnviar()){toast('<b>Sem permissão para enviar</b>'+(ONLINE&&!DBI?'Entre com seu login.':'Seu acesso é só de leitura.'),'info');return}
  if(!window.XLSX){toast('<b>Aguarde um instante</b>O leitor de Excel ainda está carregando.','info');return}
  sync(true,'lendo '+file.name+'…');dropState('busy',`Lendo <b>${esc(file.name)}</b> · ${(file.size/1048576).toLocaleString('pt-BR',{maximumFractionDigits:1})} MB`);await new Promise(r=>setTimeout(r,60));
  try{const wb=XLSX.read(await file.arrayBuffer(),{cellDates:true,dense:true});let feito=false;const K=keys();
    for(const sn of wb.SheetNames){const ws=wb.Sheets[sn];const rows=XLSX.utils.sheet_to_json(ws,{defval:''});if(!rows.length)continue;const H=Object.keys(rows[0]);
      const HN0=H.map(h=>nk(h)),ehSla=HN0.includes('FASE')&&HN0.includes('SINTESE')&&(HN0.includes('ENTREVISTA')||HN0.some(h=>h.startsWith('SINTESENEGOCIA')));
      if(ONLINE&&((H.includes('Obra_Ven')&&H.includes('Num_Ven'))||(H.includes('Numero_Contrato_CRM')&&H.includes('DataRetirada'))||ehSla)){
        toast(`<b>${ehSla?'O SLA agora vem':'O 118 e o movfin agora vêm'} da Base Central</b>Publique o arquivo lá (<a href="${BC_URL}#/carga">abrir a Base Central</a>) e recarregue este painel.`,'info',9000);dropState('','');feito=true;break}
      if(H.includes('Obra_Ven')&&H.includes('Num_Ven')){
        const out=rows.map(map118).filter(x=>K.has(x.k));
        SRC.t118={rows:out,em:agoraBR(),origem:'upload: '+file.name};await IDB.set('t118',SRC.t118);gravaFonte('t118',SRC.t118);toast(`<b>118 atualizado</b>${n0(rows.length)} linhas lidas, ${n0(out.length)} das unidades de recompra.`);dropState('ok',`<b>118</b> atualizado com ${esc(file.name)} · ${n0(out.length)} linhas das unidades`);feito=true;break}
      const HN=H.map(h=>nk(h));
      const cpv=H.find(h=>nk(h).startsWith('PREVISAODELIBERA')),cun=H.find(h=>nk(h)==='UNIDADE');
      if(cpv&&cun){const cst=H.find(h=>nk(h)==='STATUS');const out=rows.map(x=>({k:nk(x[cun]),ch:String(x[cun]||''),dt:iso(x[cpv]),st:cst?String(x[cst]||''):''})).filter(x=>x.dt&&K.has(x.k));
        SRC.prev={rows:out,em:agoraBR(),origem:'upload: '+file.name};await IDB.set('prev',SRC.prev);gravaFonte('prev',SRC.prev);if(SES&&DBI){for(const x of out)await rpc('rec_previsao_salvar',{p_ch:x.ch,p_data:x.dt,p_obs:x.st||''});await lerBanco();tudo()}toast(`<b>Previsão de liberação atualizada</b>${n0(out.length)} unidades com data do registro.`);dropState('ok',`<b>Previsão de liberação</b> atualizada com ${esc(file.name)} · ${n0(out.length)} unidades`);feito=true;break}
      if(HN.includes('FASE')&&HN.includes('SINTESE')&&(HN.includes('ENTREVISTA')||HN.some(h=>h.startsWith('SINTESENEGOCIA')))){
        const fz=HN.includes('ENTREVISTA'),kk=fz?'slaf':'slas';const out=slaRows(rows,H).filter(x=>K.has(x.k));
        SRC[kk]={rows:out,em:agoraBR(),origem:'upload: '+file.name};await IDB.set(kk,SRC[kk]);gravaFonte(kk,SRC[kk]);toast(`<b>SLA ${fz?'fases':'sínteses'} atualizado</b>${n0(rows.length)} processos lidos, ${n0(out.length)} das unidades de recompra.`);dropState('ok',`<b>SLA ${fz?'fases':'sínteses'}</b> atualizado com ${esc(file.name)} · ${n0(out.length)} processos das unidades`);feito=true;break}
      if(H.includes('Numero_Contrato_CRM')&&H.includes('DataRetirada')){
        const out=rows.map(mapMov).filter(x=>K.has(x.k));
        SRC.mov={rows:out,em:agoraBR(),origem:'upload: '+file.name};await IDB.set('mov',SRC.mov);gravaFonte('mov',SRC.mov);toast(`<b>Movfin atualizado</b>${n0(rows.length)} linhas lidas, ${n0(out.length)} das unidades de recompra.`);dropState('ok',`<b>Movfin</b> atualizado com ${esc(file.name)} · ${n0(out.length)} linhas das unidades`);feito=true;break}}
    if(!feito){toast('<b>'+esc(file.name)+'</b>não parece ser o 118, o movfin nem um relatório de SLA (cabeçalho não reconhecido).','err',7000);dropState('err','Arquivo não reconhecido: '+esc(file.name))}}
  catch(e){toast('<b>Erro ao ler '+esc(file.name)+'</b>'+esc(e.message),'err',7000);dropState('err','Erro ao ler '+esc(file.name))}
  tudo();}
async function limpa(){for(const k of ['t118','mov','atual','hist','slaf','slas','prev'])await IDB.del(k);for(const k of Object.keys(NOMES))SRC[k]={...SNAP[k],origem:'fotografia do build'};if(SES&&DBI)await lerBanco();tudo();dropState('','');toast(DBI?'<b>Envios locais apagados</b>O painel segue lendo o banco.':'<b>Fotografia restaurada</b>Dados do build de '+SNAP.gerado+'.','info')}

/* ---------- motor ---------- */
const FIN_ATIVA=/VENDAAPROVADA|REPASSEFUTURO|TRANSFERENCIAASSISTIDA|RECOMPRA|PROCESSORETOMADA/;
let U=[],F=null,REF='',AJL=[];
function resolve(){
  const by=(rows)=>{const m=new Map();for(const r of rows){if(!m.has(r.k))m.set(r.k,[]);m.get(r.k).push(r)}return m};
  const T=by(SRC.t118.rows),M=by(SRC.mov.rows),A=by(SRC.atual.rows),H=by(SRC.hist.rows),SF=by(SRC.slaf.rows),SS=by(SRC.slas.rows);
  const AJ=new Map();(SNAP.aj||[]).concat(AJL).forEach(a=>AJ.set(nk(a.ch)+'|'+a.campo,a));const AGORA=Date.now();const PV=DBI&&DBI.previsoes?new Map(DBI.previsoes.filter(x=>x.data).map(x=>[nk(x.ch),{k:nk(x.ch),dt:x.data,st:x.obs||'',por:x.por,em:x.em}])):new Map(((SRC.prev||{}).rows||[]).map(x=>[x.k,x]));
  const HOJE=hoje();REF=mesDe(HOJE);
  U=SRC.base.rows.map((b,i)=>{
    const K=nk(b.ch),old=b.ant,u={i,ch:b.ch,ant:b.ant,st:b.st,custo:b.custo,drec:b.drec||HOJE,drecSem:!b.drec,dvalBase:b.dval||'',dstat:'',fonte:'—',tipo:'ESTOQUE',cli:'',dv:'',vgv:0,ent:0,fin:0,fase:'',sint:'',stt:'',ret:'',crm:'',est:'',fn:''};
    const t=(T.get(K)||[]);
    const q=t.filter(x=>['Normal','Quitado'].includes(x.st)&&FIN_ATIVA.test(nk(x.fn))&&!same(x.cli,old)).sort((a,b)=>a.dv<b.dv?-1:1).pop();
    const mov=(cli,crm)=>{const ms=M.get(K)||[];return (crm&&ms.find(x=>x.crm===crm))||ms.filter(x=>same(x.nome,cli)).pop()};
    if(q){Object.assign(u,{fonte:'118',cli:q.cli,dv:q.dv,vgv:q.vgv,ent:q.ent,fin:q.fin,crm:q.crm,fn:q.fn,tipo:(/^SIM/i.test(q.av)||(q.vgv>0&&q.entr!=null&&Math.abs(q.entr-q.vgv)<1))?'À VISTA':(nk(q.tv)==='DIRETO'?'DIRETO':'CEF'),entr:q.entr,avPor:/^SIM/i.test(q.av)?'VendaAVista = SIM no 118':(q.vgv>0&&q.entr!=null&&Math.abs(q.entr-q.vgv)<1)?'entrada recebida = valor da venda':''});
      const mv=mov(q.cli,q.crm);if(mv)Object.assign(u,{fase:mv.fase,sint:sintDe(mv),stt:mv.stt,ret:mv.ret,dstat:mv.dstat||'',dmin:mv.dmin||'',dass:mv.dass||'',dreg:mv.dreg||''})}
    else{
      const a=(A.get(K)||[]).filter(x=>!same(x.cli,old)&&!/OUTRA UNIDADE|DESISTENCIA/.test(x.est)).pop();
      const h=(H.get(K)||[]).filter(x=>!same(x.cli,old)&&/^VENDA - SV - VALIDADO/.test(x.est)&&!t.some(y=>same(y.cli,x.cli))).sort((a,b)=>a.dc<b.dc?-1:1).pop();
      if(a)Object.assign(u,{fonte:'planilha atual',tipo:'ESTEIRA',cli:a.cli,dv:a.dc,vgv:a.vgv,ent:0,fin:0,entProp:a.ent,finProp:a.fin,est:a.est});
      else if(h){Object.assign(u,{fonte:'histórico',cli:h.cli,dv:h.dc,vgv:h.vgv,ent:h.ent,fin:h.fin,est:h.est,tipo:/VISTA/.test(nk(h.tv))?'À VISTA':(/DIRETO/.test(nk(h.tv))?'DIRETO':'CEF')});
        const mv=mov(h.cli,'');if(mv)Object.assign(u,{fase:mv.fase,sint:sintDe(mv),stt:mv.stt,ret:mv.ret,dstat:mv.dstat||'',dmin:mv.dmin||'',dass:mv.dass||'',dreg:mv.dreg||''})}
      else{const SG=(SNAP.sug||{}).map||{},ES=(SNAP.est||{}).map||{},e=ES[K];if(e)u.estoqueSt=e.st;
        if(SG[K]){u.vgv=SG[K];u.vgvRef='VGV sugerido (lista)'}
        else if(e&&e.tab>0){u.vgv=e.tab;u.vgvRef='preço de tabela (planilha de estoque)'}
        else if(b.vgvs){u.vgv=b.vgvs;u.vgvRef='VGV sugerido (RELATORIO RECOMPRAS)'}
        else{const ult=t.slice().sort((a,b)=>a.dv<b.dv?-1:1).pop();if(ult){u.vgv=ult.vgv;u.vgvRef='último valor de venda no 118'}}}}
    // ajustes manuais de valores e tipo (informados pelo Pedro; prevalecem sobre o 118)
    {const nv=v=>+String(v).replace(/\./g,'').replace(',','.')||0,obs=[];
      const aT=AJ.get(K+'|tipo');if(aT&&isVend(u)){u.tipo=TIPOS.find(t=>nk(t)===nk(aT.valor))||u.tipo;u.avPor='';obs.push(aT.obs)}
      const aV=AJ.get(K+'|vgv');if(aV&&isVend(u)){u.vgv=nv(aV.valor);obs.push(aV.obs)}
      const aE=AJ.get(K+'|entrada');if(aE&&isVend(u)){u.ent=nv(aE.valor);obs.push(aE.obs);if(u.tipo==='À VISTA'&&u.avPor&&/entrada recebida/.test(u.avPor)&&Math.abs(u.ent-u.vgv)>=1){u.tipo=nk((q&&q.tv)||'')==='DIRETO'?'DIRETO':'CEF';u.avPor=''}}
      const aF=AJ.get(K+'|financiamento');if(aF&&isVend(u)){u.fin=nv(aF.valor);obs.push(aF.obs)}
      if(obs.length)u.valAj=obs.filter(Boolean).join(' · ')||'ajuste manual'}
    u.ps=['CEF','DIRETO','À VISTA'].includes(u.tipo)?Math.max(0,u.vgv-u.ent-u.fin):0;
    // ajuste manual da Data Retirada (dado que a equipe não lançou no sistema)
    const aj=AJ.get(K+'|retirada');if(aj&&u.tipo==='CEF'){u.retSis=u.ret;u.ret=aj.valor;u.retAj=aj.obs||'ajuste manual'}
    const pv=PV.get(K);if(pv&&pv.dt&&u.tipo==='CEF'&&!u.ret){u.prevLib=pv.dt;u.prevSt=pv.st;u.prevPor=pv.por||'';u.prevEm=pv.em||''}
    // SLA: processo nos relatórios de fases e sínteses (contrato do 118 ou unidade + nome)
    const pega=(m)=>{const xs=m.get(K)||[];return (u.crm&&xs.find(x=>x.crm===u.crm))||xs.filter(x=>u.cli&&same(x.nome,u.cli)).pop()};
    const sf=u.cli?pega(SF):null,ss=u.cli?pega(SS):null;
    if(sf||ss){const sg=segmentos(sf?sf.ev:[],AGORA),sgs=segmentos(ss?ss.ev:[],AGORA);const et={};sg.forEach(x=>{const m=macroDe(x.nome);if(m!=='Finalizado')et[m]=(et[m]||0)+x.dias});
      sgs.forEach(x=>x.sint=1);const at=sg.find(x=>x.atual),ats=sgs.find(x=>x.atual),mx=sgs.concat(sg).filter(x=>!/^FINALIZ/.test(UP(x.nome))).sort((a,b)=>b.dias-a.dias)[0];
      const faseEm=d=>{let f='';sg.forEach(x=>{if(x.ini<=d)f=macroDe(x.nome)});return f};
      u.sla={et,seg:sg,segs:sgs,total:sg.length?(sg.reduce((s,x)=>s+x.dias,0)):0,ini:sg.length?sg[0].ini:'',fase:(sf||ss).fase,sint:(sf||ss).sint,
        atual:at?{nome:macroDe(at.nome),det:at.nome,dias:at.dias}:null,atualS:ats?{nome:ats.nome,dias:ats.dias}:null,maior:mx?{nome:mx.nome,dias:mx.dias,fase:mx.sint?(faseEm(mx.ini)||macroDe(mx.nome)):macroDe(mx.nome)}:null}}
    // onde está parado agora
    if(u.sla&&u.sla.atual){const a=u.sla.atual,s2=u.sla.atualS;u.parDias=Math.max(a.dias,s2?s2.dias:0);u.parado=`${a.nome}${s2?' · '+s2.nome.toLowerCase():''}`}
    else if(u.dstat&&u.fase&&!/FINALIZADO|VENDA DIRETA/.test(UP(u.fase))){u.parDias=(AGORA-tms(u.dstat))/864e5;u.parado=`${u.fase.toLowerCase()} (movfin)`}
    {const sv=(A.get(K)||[]).filter(x=>u.cli&&same(x.cli,u.cli)).pop()||(H.get(K)||[]).filter(x=>u.cli&&same(x.cli,u.cli)).sort((a,b)=>a.dc<b.dc?-1:1).pop();u.estSV=u.tipo==='ESTEIRA'?u.est:u.tipo==='ESTOQUE'?'':(sv?sv.est:'');u.estSrc=sv?((A.get(K)||[]).includes(sv)?'planilha atual':'histórico'):''}
    u.parTxt=u.parado?`${Math.round(u.parDias)} d · ${u.parado}`:'';
    // data de validação: BASE GERAL; se for mais de 30 dias anterior à venda (validação antiga), SLA venda nova; senão a data da venda
    if(u.dv){const vn=u.sla&&u.sla.seg.find(x=>/^VENDA NOVA/.test(UP(x.nome)));
      if(u.dvalBase&&tms(u.dvalBase)>=tms(u.dv)-30*864e5){u.dval=u.dvalBase;u.dvalSrc='BASE GERAL'}
      else if(vn){u.dval=vn.ini.slice(0,10);u.dvalSrc='SLA (venda nova)'}
      else{u.dval=u.dv;u.dvalSrc='data da venda (sem validação)'}}
    // recebimento do financiamento
    u.mrec='';u.rec='Sem recebimento';
    if(u.tipo==='CEF'){
      if(u.ret){u.mrec=mesDe(u.ret);u.rec=u.retAj?'Retirada (ajuste manual)':'Retirada (movfin)'}
      else if(u.prevLib){u.mrec=mesDe(u.prevLib);u.rec='Previsão do registro';if(u.prevLib<HOJE){u.atrasada=true;u.diasAtraso=Math.round((tms(HOJE)-tms(u.prevLib))/864e5);u.rec='Previsão do registro vencida';u.motivo='previsão do registro ('+fmtD(u.prevLib)+') passou sem retirada';if(CFG.atraso==='proximo')u.mrec=addMes(REF,1);else if(CFG.atraso==='atual')u.mrec=REF}}
      else if(u.dv){u.proj=addDias(u.dval||u.dv,CFG.dias);u.mrec=mesDe(u.proj);u.rec='Projeção venda + dias';
        if(u.proj<HOJE){u.atrasada=true;u.diasAtraso=Math.round((tms(HOJE)-tms(u.proj))/864e5);u.rec='Projeção atrasada';
          u.motivo=u.sla&&u.sla.maior?`maior parada: ${u.sla.maior.fase}${UP(u.sla.maior.nome)!==UP(u.sla.maior.fase)?' · '+u.sla.maior.nome.toLowerCase():''}, ${Math.round(u.sla.maior.dias)} dias`+(u.sla.atual?`; hoje em ${u.sla.atual.nome} há ${Math.round(u.parDias)} dias`:'')
            :u.parado?`parado em ${u.parado} há ${Math.round(u.parDias)} dias`:'sem processo de repasse no movfin';if(CFG.atraso==='proximo')u.mrec=addMes(REF,1);else if(CFG.atraso==='atual')u.mrec=REF}}}
    else if(u.tipo==='DIRETO'||u.tipo==='À VISTA'){u.mrec=mesDe(u.dval||u.dv);u.rec='Mês da validação da venda'}
    return u});
}
const LINHAS=[
  {id:'desp',nm:'Despesas de recompra',sub:'previsão total custas (coluna I) · mês da recompra (BASE GERAL)'},
  {id:'ent',nm:'Entrada',sub:'CEF: mês da venda · à vista/direto: mês da validação'},
  {id:'ret',nm:'Recebimento CEF · retirada',sub:'financiamento · mês da Data Retirada (movfin)'},
  {id:'reg',nm:'Recebimento CEF · previsão do registro',sub:'no cartório: data prevista pelo time de registro'},
  {id:'proj',nm:'Recebimento CEF · projeção no prazo',sub:'sem retirada: venda + DIAS dias ainda não chegou'},
  {id:'atr',nm:'Recebimento CEF · projeção atrasada',sub:'sem retirada e venda + DIAS dias já passou',cl:'atr'},
  {id:'vgv',nm:'Projeção VGV estoque + esteira',sub:'50% · 30% · 20% nos 3 meses seguintes'},
];
function fluxo(){
  const C={};LINHAS.concat([{id:'ps'}]).forEach(l=>C[l.id]={});
  const add=(l,m,u,v,extra)=>{if(!v)return;m=m||'';(C[l][m]=C[l][m]||[]).push({u,v,extra})};
  let ee=[];
  for(const u of U){
    add('desp',mesDe(u.drec),u,-u.custo);
    if(isVend(u))add('ent',u.tipo==='CEF'?mesDe(u.dv):u.mrec,u,u.ent);   // esteira (pré-venda) entra só na projeção de VGV
    if(u.tipo==='CEF')add(u.ret?'ret':u.prevLib?'reg':(u.atrasada?'atr':'proj'),u.mrec,u,u.fin);
    if(u.ps)add('ps',mesDe(u.dv),u,u.ps);
    if(u.tipo==='ESTOQUE'||u.tipo==='ESTEIRA')ee.push(u);}
  PREMISSA.forEach((p,i)=>ee.forEach(u=>add('vgv',addMes(REF,i+1),u,u.vgv*p,(p*100)+'% do VGV')));
  const ms=new Set();Object.values(C).forEach(o=>Object.keys(o).forEach(m=>m&&ms.add(m)));
  let lo=[...ms].sort()[0]||REF,hi=addMes(REF,3);[...ms].forEach(m=>{if(m>hi)hi=m});
  const meses=[];for(let m=lo;m<=hi;m=addMes(m,1))meses.push(m);
  const semData=Object.values(C).some(o=>o['']);
  F={C,meses,semData};}
const soma=a=>(a||[]).reduce((s,x)=>s+x.v,0);

/* ---------- render ---------- */
const PAGES={fluxo:['Visão geral','Fluxo de caixa projetado das recompras'],unid:['Unidades','Cada recompra com a venda nova, o repasse e o custo'],ret:['Aguardando retirada','Vendas CEF sem Data Retirada no movfin'],reg:['Previsão de liberação','Unidades com minuta: o registro informa quando o financiamento deve ser liberado'],sla:['SLA da esteira','Quanto tempo cada caso ficou em cada etapa do repasse'],
  export:['Exportar relatórios','Excel, CSV ou PDF gerados com os dados atuais do painel'],fontes:['Fontes de dados','De onde vem cada informação e quando foi atualizada'],regras:['Regras do cálculo','Parâmetros e lógica aplicada a cada linha do fluxo']};
const isVend=u=>['CEF','DIRETO','À VISTA'].includes(u.tipo);
const agRet=()=>U.filter(u=>u.tipo==='CEF'&&!u.ret);
const atrasoTxt=()=>CFG.atraso==='proximo'?'no mês seguinte ao atual':CFG.atraso==='atual'?'no mês atual':'no mês original';
function render(){resolve();fluxo();rKpis();rFluxo();rChart();rFases();rUnid();rRet();rReg();rSla();rFontes();rBanco();rExport();rNav();}
function rNav(){$('#n-unid').textContent=U.length;{const L=regLista();$('#n-reg').textContent=L.sem.length+L.ven.length||'';$('#n-reg').title=L.sem.length+' sem previsão · '+L.ven.length+' vencidas'}const a=agRet().filter(u=>u.atrasada).length;$('#n-ret').textContent=a||'';$('#n-ret').style.display=a?'':'none';$('#n-ret').title=a+' projeções atrasadas';
  $('#n-sla').textContent=U.filter(u=>u.sla).length;
  $('#n-exp').textContent=HX.length||'';$('#n-exp').style.display=HX.length?'':'none';}
function rKpis(){
  const n=U.length,c=t=>U.filter(u=>u.tipo===t),vend=U.filter(isVend),est=c('ESTOQUE'),ste=c('ESTEIRA');
  const desp=U.reduce((s,u)=>s+u.custo,0);
  let receb=0;for(const id of ['ent','ret'])for(const[m,a]of Object.entries(F.C[id]))if(m&&m<=REF)receb+=soma(a);
  const ag=agRet(),atr=ag.filter(u=>u.atrasada);
  const k=(ic,cl,l,v,c,on)=>`<button class="kpi ${cl}" onclick="${on}"><div class="kt"><span class="ic">${ICON[ic]}</span><span class="lbl">${l}</span></div><span class="go">${ICON.next}</span><div class="v">${v}</div><div class="c">${c}</div></button>`;
  $('#kpis').innerHTML=
    k('cycle','','Recompradas',n0(n),'custo previsto '+mi(desp),"lista('Todas as unidades',U)")+
    k('ok','ok','Revendidas',n0(vend.length),pct(vend.length,n)+' · VGV '+mi(vend.reduce((s,u)=>s+u.vgv,0)),"lista('Revendidas',U.filter(isVend))")+
    k('tag','am','Esteira',n0(ste.length),pct(ste.length,n)+' · VGV '+mi(ste.reduce((s,u)=>s+u.vgv,0)),"lista('Esteira',U.filter(u=>u.tipo==='ESTEIRA'))")+
    k('box','gr','Estoque',n0(est.length),pct(est.length,n)+' · VGV '+mi(est.reduce((s,u)=>s+u.vgv,0)),"lista('Estoque',U.filter(u=>u.tipo==='ESTOQUE'))")+
    k('coins','ok','Recebido',mi(receb),'até '+fmtM(REF)+' · '+pct(receb,desp)+' do custo',"go('fluxo')")+
    k('clock','crit','Sem retirada',n0(ag.length),mi(ag.reduce((s,u)=>s+u.fin,0))+' · '+atr.length+' atrasadas',"go('ret')");
}
function fluxoCols(){return F.meses.concat(F.semData?['']:[])}
const salM=m=>LINHAS.reduce((s,l)=>s+soma(F.C[l.id][m]),0);
const totL=id=>Object.values(F.C[id]).reduce((s,a)=>s+soma(a),0);
let FXM=0;
const FXF=[v=>n0(v),v=>n0(v/1e3),v=>{const x=v/1e6;return Math.round(x*10)===0?'0':x.toLocaleString('pt-BR',{minimumFractionDigits:1,maximumFractionDigits:1})}];
function rFluxo(){ajustaFluxo()}
function ajustaFluxo(){const w=$('#fwrap');if(!w||!w.offsetWidth){desenhaFluxo(FXM);return}
  if(innerWidth<640){FXM=1;desenhaFluxo(1);return}
  for(FXM=0;FXM<3;FXM++){desenhaFluxo(FXM);if(![...$('#fluxo').querySelectorAll('td,thead tr:last-child th,th[rowspan]')].some(td=>td.scrollWidth>td.clientWidth+1))break}
  if(FXM>2)FXM=2;}
function desenhaFluxo(mode){const fx=FXF[mode];
  const{C}=F,cols=fluxoCols();
  const real=cols.filter(m=>m&&m<REF).length,proj=cols.filter(m=>m>REF).length,cur=cols.includes(REF)?1:0,sd=cols.includes('')?1:0;
  const th=m=>`<th class="${m===''?'':m===REF?'cur':m>REF?'proj':''}" title="${fmtM(m)}">${mode&&m?`${MESES[+m.slice(5)-1]}<span class="yy">${m.slice(0,4)}</span>`:fmtM(m)}</th>`;
  let h=`<colgroup><col class="cn">${cols.map(()=>'<col>').join('')}<col class="ct"></colgroup><thead><tr><th class="nm l" rowspan="2">Linha</th>${real?`<th class="g-real" colspan="${real}"><span>Realizado</span></th>`:''}${cur?`<th class="g-cur" title="Mês atual">${mode===2?'•':'Atual'}</th>`:''}${proj?`<th class="g-proj" colspan="${proj}"><span>Projeção</span></th>`:''}${sd?'<th rowspan="2">Sem data</th>':''}<th rowspan="2">Total</th></tr><tr>${cols.filter(m=>m).map(th).join('')}</tr></thead><tbody>`;
  const cell=(id,m)=>{const v=soma(C[id][m]);const c=m===REF?'cur':m>REF?'proj':'';return `<td class="v ${c} ${cls(v)}" data-l="${id}" data-m="${m}" title="${n0(v)}">${fx(v)}</td>`};
  for(const l of LINHAS)h+=`<tr class="${l.cl||''}"><td class="nm" title="${l.nm}">${l.nm}<small>${l.sub.replace('DIAS',CFG.dias)}</small></td>${cols.map(m=>cell(l.id,m)).join('')}<td class="tot ${cls(totL(l.id))}" title="${n0(totL(l.id))}">${fx(totL(l.id))}</td></tr>`;
  let ac=0;const tt=cols.reduce((s,m)=>s+salM(m),0);
  h+=`<tr class="saldo"><td class="nm">Saldo do mês</td>${cols.map(m=>{const v=salM(m);return `<td class="${m===REF?'cur':''} ${cls(v)}" title="${n0(v)}">${fx(v)}</td>`}).join('')}<td class="tot ${cls(tt)}" title="${n0(tt)}">${fx(tt)}</td></tr>`;
  h+=`<tr class="acum"><td class="nm">Saldo acumulado</td>${cols.map(m=>{if(m==='')return '<td></td>';ac+=salM(m);return `<td class="${cls(ac)}" title="${n0(ac)}">${fx(ac)}</td>`}).join('')}<td></td></tr>`;
  h+=`<tr class="info"><td class="nm">Pró-soluto · informativo<small>VGV − entrada − financiamento, no mês da venda · fora do saldo</small></td>${cols.map(m=>cell('ps',m)).join('')}<td class="tot" title="${n0(totL('ps'))}">${fx(totL('ps'))}</td></tr>`;
  $('#fluxo').innerHTML=h+'</tbody>';$('#fluxo').className='m'+mode;
  const un=$('#fxunit');un.hidden=!mode;un.textContent=mode===1?'valores em mil':'valores em milhões';
  $('#fluxo').querySelectorAll('td.v').forEach(td=>td.onclick=()=>{const l=td.dataset.l,m=td.dataset.m,a=F.C[l][m]||[];if(!a.length)return;const nm=(LINHAS.find(x=>x.id===l)||{nm:'Pró-soluto'}).nm;
    lista(`${nm} · ${fmtM(m)}`,a.map(x=>x.u),a,`${new Set(a.map(x=>x.u.i)).size} unidades · total ${n0(soma(a))}`)});
  $('#fluxonote').innerHTML=`Mês atual: <b>${fmtM(REF)}</b>. CEF sem Data Retirada é projetada em venda + ${CFG.dias} dias; se a data já passou, entra ${atrasoTxt()}.${F.semData?' "Sem data" reúne valores sem data na fonte.':''} Valores sem R$${mode===1?', em mil':mode===2?', em milhões':''}; passe o mouse sobre um valor para ver o número inteiro.`;
}
function rChart(){
  const{meses}=F;const sal=meses.map(salM);let a=0;const ac=sal.map(v=>a+=v);
  const W=760,Hh=270,P={l:58,r:16,t:18,b:30},iw=W-P.l-P.r,ih=Hh-P.t-P.b;
  const mx=Math.max(1,...sal,...ac),mn=Math.min(0,...sal,...ac);const y=v=>P.t+ih*(mx-v)/(mx-mn);const bw=iw/meses.length;
  let s=`<svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="Saldo mensal e acumulado">`;
  for(let i=0;i<=4;i++){const v=mn+(mx-mn)*i/4;s+=`<line x1="${P.l}" x2="${W-P.r}" y1="${y(v)}" y2="${y(v)}" stroke="#F3EEEF" stroke-width="1"/><text x="${P.l-8}" y="${y(v)+3}" font-size="9.5" text-anchor="end" fill="#958A8F">${mi(v)}</text>`}
  s+=`<line x1="${P.l}" x2="${W-P.r}" y1="${y(0)}" y2="${y(0)}" stroke="#958A8F" stroke-width=".8"/>`;
  const ri=meses.indexOf(REF);if(ri>=0)s+=`<rect x="${P.l+ri*bw}" y="${P.t}" width="${bw}" height="${ih}" fill="#FBF3D8" opacity=".7"/>`;
  meses.forEach((m,i)=>{const v=sal[i],x=P.l+i*bw+bw*.2,w=bw*.6,c=v<0?'#C41420':'#1F7A5C';
    s+=`<rect x="${x}" y="${Math.min(y(v),y(0))}" width="${w}" height="${Math.max(.5,Math.abs(y(v)-y(0)))}" rx="2" fill="${c}" fill-opacity="${m>REF?.08:.18}" stroke="${c}" stroke-width=".8" ${m>REF?'stroke-dasharray="2 2"':''}><title>${fmtM(m)}: ${n0(v)}</title></rect>`;
    s+=`<text x="${x+w/2}" y="${Hh-11}" font-size="9.5" text-anchor="middle" fill="${m===REF?'#5C0A10':'#958A8F'}" font-weight="${m===REF?700:400}">${fmtM(m)}</text>`});
  s+=`<polyline fill="none" stroke="#5C0A10" stroke-width=".9" stroke-dasharray="1.2 2" points="${ac.map((v,i)=>`${P.l+i*bw+bw/2},${y(v)}`).join(' ')}"/>`;
  ac.forEach((v,i)=>{s+=`<circle cx="${P.l+i*bw+bw/2}" cy="${y(v)}" r="2" fill="#5C0A10"><title>Acumulado ${fmtM(meses[i])}: ${n0(v)}</title></circle>`});
  const last=ac.length-1;s+=`<text x="${P.l+last*bw+bw/2}" y="${y(ac[last])-8}" font-size="10" text-anchor="end" fill="#5C0A10" font-weight="700" style="paint-order:stroke;stroke:#fff;stroke-width:3px">${mi(ac[last])}</text></svg>`;
  $('#chart').innerHTML=s;}
function badge(t){return `<span class="badge b-${t==='À VISTA'?'AV':t}">${t}</span>`}
function rFases(){
  const n=U.length;const tv=U.reduce((s,u)=>s+u.vgv,0);const mx=Math.max(...TIPOS.map(t=>U.filter(u=>u.tipo===t).length));
  let h=`<thead><tr><th class="l">Fase</th><th>Unid.</th><th>%</th><th></th><th>VGV</th><th>% VGV</th></tr></thead><tbody>`;
  for(const t of TIPOS){const a=U.filter(u=>u.tipo===t),v=a.reduce((s,u)=>s+u.vgv,0);
    h+=`<tr class="hov" onclick="REC.lista('${t}',REC.U.filter(u=>u.tipo==='${t}'))"><td class="l">${badge(t)}</td><td>${n0(a.length)}</td><td>${pct(a.length,n)}</td><td><div class="trk"><i style="width:${mx?a.length/mx*100:0}%"></i></div></td><td>${n0(v)}</td><td>${pct(v,tv)}</td></tr>`}
  $('#fases').innerHTML=h+`<tr class="tot"><td class="l">Total</td><td>${n0(n)}</td><td>100%</td><td></td><td>${n0(tv)}</td><td>100%</td></tr></tbody>`;}
const UCOLS=[['Unidade','ch','l'],['Cliente antigo','ant','l'],['Tipo','tipo','c'],['Fonte','fonte','c'],['Cliente novo','cli','l'],['Estágio planilha','estSV','l'],['Venda','dv','c'],['VGV','vgv'],['Entrada','ent'],['Financ.','fin'],['Pró-soluto','ps'],['Fase movfin','fase','l'],['Síntese movfin','sint','l'],['Retirada','ret','c'],['Validação','dval','c'],['Validação + dias','proj','c'],['Mês receb.','mrec','c'],['Parado em','parTxt','l'],['Prev. total custas','custo'],['Recompra','drec','c']];
const UHEAD=(extra)=>`<thead><tr>${UCOLS.map(([n,_,a])=>`<th class="${a==='l'?'l':''}">${n}</th>`).join('')}${extra?`<th>${extra}</th>`:''}</tr></thead>`;
function linha(u,extra,txt){return `<tr class="hov" onclick="REC.ficha(${u.i})">${UCOLS.map(([_,k,a])=>{let v=u[k];
  if(k==='tipo')v=badge(v);else if(k==='ch')v=`<b>${esc(v)}</b>`+(u.retAj||u.valAj?' <span class="badge b-ESTEIRA" title="'+esc(u.retAj||u.valAj)+'">ajuste</span>':'');else if(['dv','ret','drec','proj','dval'].includes(k))v=fmtD(v);else if(k==='mrec')v=v?fmtM(v)+(u.atrasada?' <span class="badge b-at">atrasada</span>':''):'';else if(typeof v==='number')v=`<span class="${cls(v)}">${n0(v)}</span>`;else v=esc(v);
  return `<td class="${a||''}">${v}</td>`}).join('')}${extra!==undefined&&extra!==null?`<td><b>${n0(extra)}</b></td>`:''}${txt!==undefined?`<td class="l why">${esc(txt)}</td>`:''}</tr>`}
const casa=(txt,q)=>{const T=nk(txt);return String(q||'').split(/\s+/).map(nk).filter(Boolean).every(w=>T.includes(w))};
function filtroUnid(){const q=$('#fq').value,t=$('#ft').value,r=$('#fr').value;return U.filter(u=>(!q.trim()||casa(u.ch+' '+u.ant+' '+u.cli,q))&&(!t||u.tipo===t)&&(!r||u.rec===r))}
function filtroTxt(){const p=[];if($('#fq').value)p.push('"'+$('#fq').value+'"');if($('#ft').value)p.push($('#ft').value);if($('#fr').value)p.push($('#fr').value);return p.join(' · ')}
function rUnid(){
  const ft=$('#ft');if(ft.options.length<2)TIPOS.forEach(t=>ft.add(new Option(t,t)));
  const a=filtroUnid();const ativo=!!filtroTxt();
  $('#flimpa').style.display=ativo?'':'none';
  $('#ucnt').textContent=`${a.length} de ${U.length} unidades`;
  $('#unid').innerHTML=UHEAD()+`<tbody>${a.map(u=>linha(u)).join('')||`<tr><td colspan="${UCOLS.length}"><div class="empty">${ICON.search}Nenhuma unidade com esses filtros.</div></td></tr>`}</tbody>`;}
function limpaFiltros(){$('#fq').value='';$('#ft').value='';$('#fr').value='';rUnid()}
let REGF='ag';
const regLista=()=>{const m=U.filter(u=>u.tipo==='CEF'&&u.dmin);const ag=m.filter(u=>!u.ret);
  return {m,ag,sem:ag.filter(u=>!u.prevLib),ven:ag.filter(u=>u.prevLib&&u.prevLib<hoje())}};
function rReg(){const L=regLista(),pode=podePrev();
  const a=(REGF==='all'?L.m:REGF==='sem'?L.sem:REGF==='ven'?L.ven:L.ag).slice().sort((x,y)=>(!!x.ret-!!y.ret)||((x.prevLib||'0')<(y.prevLib||'0')?-1:(x.prevLib||'0')>(y.prevLib||'0')?1:0)||(x.dmin<y.dmin?-1:1));
  $('#regcnt').textContent=`${a.length} de ${L.m.length} unidades com minuta · ${L.sem.length} sem previsão · ${L.ven.length} vencidas`;
  const dd=d=>d?Math.round((tms(hoje())-tms(d))/864e5):null;
  $('#regl').innerHTML=a.length?`<div class="rgh"><span>Unidade</span><span>Minuta</span><span>Repasse</span><span>Previsão de liberação</span></div>`+a.map(u=>{const dm=dd(u.dmin);const ven=u.prevLib&&u.prevLib<hoje()&&!u.ret;
    return `<div class="rgi${ven?' ven':''}${u.ret?' ok':''}"><div><b class="lk" onclick="REC.ficha(${u.i})">${esc(u.ch)}</b><small>${esc(u.cli||'')} · financ. ${n0(u.fin)}</small></div>
      <div>${fmtD(u.dmin)}<small>há ${dm} dias${u.dass?' · assin. '+fmtD(u.dass):''}${u.dreg?' · registro '+fmtD(u.dreg):''}</small></div>
      <div>${esc((u.fase||'—').toLowerCase())}<small>${esc((u.stt||'').toLowerCase())}${u.ret?' · <b>retirada '+fmtD(u.ret)+'</b>':''}</small></div>
      <div class="rgp">${u.ret?`<span class="pill live">liberado ${fmtD(u.ret)}</span>`:pode?`<input class="inp" type="date" id="rgd${u.i}" value="${u.prevLib||''}" aria-label="Previsão de liberação ${esc(u.ch)}"><input class="inp" id="rgo${u.i}" placeholder="observação" value="${esc(u.prevSt||'')}"><button class="btn sm" onclick="REC.salvaPrev(${u.i})">Salvar</button>`
        :(u.prevLib?`<b>${fmtD(u.prevLib)}</b>${u.prevSt?' <small>'+esc(u.prevSt.toLowerCase())+'</small>':''}`:'<span class="z">sem previsão</span>')}
        ${!u.ret&&u.prevPor?`<small class="rgw">${ven?'<span class="neg">vencida · </span>':''}${esc(u.prevPor)} · ${esc(u.prevEm)}</small>`:ven?'<small class="rgw neg">vencida</small>':''}</div></div>`}).join(''):'<div class="note">Nenhuma unidade neste filtro.</div>';
  $('#regnote').innerHTML=pode?'Informe a data prevista de liberação do financiamento e salve. A previsão entra no fluxo de caixa (linha "previsão do registro") e vale para todos. Data em branco + salvar apaga a previsão. Quando a retirada aparece no movfin, a unidade sai da lista.'
    :'Lista das unidades CEF que já têm minuta (movfin) e ainda não tiveram retirada. A previsão é informada pela gerente de registros.'}
async function salvaPrev(i){const u=U[i];const d=$('#rgd'+i).value||null,o=$('#rgo'+i).value.trim();
  try{await rpc('rec_previsao_salvar',{p_ch:u.ch,p_data:d,p_obs:o});await lerBanco();tudo();toast(d?`<b>Previsão salva</b>${esc(u.ch)} · ${fmtD(d)}`:`<b>Previsão apagada</b>${esc(u.ch)}`)}
  catch(e){toast('<b>Não foi possível salvar</b>'+esc(msgErro(e)),'err')}}
function rRet(){
  const ag=agRet(),tf=ag.reduce((s,u)=>s+u.fin,0);
  const grp=(f)=>{const m=new Map();ag.forEach(u=>{const k=f(u);if(!m.has(k))m.set(k,[]);m.get(k).push(u)});return m};
  const g1=[...grp(u=>u.fase||'(sem processo no movfin)')].sort((a,b)=>b[1].length-a[1].length);
  $('#retfase').innerHTML=`<thead><tr><th class="l">Fase</th><th>Unid.</th><th>%</th><th>Financiamento</th><th>Atrasadas</th></tr></thead><tbody>`+
    g1.map(([k,a])=>{const at=a.filter(u=>u.atrasada).length;return `<tr class="hov" data-k="${esc(k)}"><td class="l">${esc(k)}</td><td>${a.length}</td><td>${pct(a.length,ag.length)}</td><td>${n0(a.reduce((s,u)=>s+u.fin,0))}</td><td>${at?`<span class="badge b-at">${at}</span>`:'<span class="z">0</span>'}</td></tr>`}).join('')+
    `<tr class="tot"><td class="l">Total</td><td>${ag.length}</td><td>100%</td><td>${n0(tf)}</td><td>${ag.filter(u=>u.atrasada).length}</td></tr></tbody>`;
  $('#retfase').querySelectorAll('tr[data-k]').forEach(tr=>tr.onclick=()=>lista('Aguardando retirada · '+tr.dataset.k,ag.filter(u=>(u.fase||'(sem processo no movfin)')===tr.dataset.k)));
  const g2=[...grp(u=>u.proj?mesDe(u.proj):'')].sort((a,b)=>a[0]<b[0]?-1:1);
  $('#retmesp').textContent=`Mês em que cai a data da venda + ${CFG.dias} dias`;
  $('#retmes').innerHTML=`<thead><tr><th class="l">Venda + ${CFG.dias} dias</th><th>Unid.</th><th>%</th><th>Financiamento</th><th class="l">Entra no fluxo</th></tr></thead><tbody>`+
    g2.map(([k,a])=>`<tr class="hov" data-k="${k}"><td class="l">${fmtM(k)}${a.some(u=>u.atrasada)?` <span class="badge b-at">${a.filter(u=>u.atrasada).length} já passaram</span>`:''}</td><td>${a.length}</td><td>${pct(a.length,ag.length)}</td><td>${n0(a.reduce((s,u)=>s+u.fin,0))}</td><td class="l">${[...new Set(a.map(u=>fmtM(u.mrec)))].join(', ')}</td></tr>`).join('')+'</tbody>';
  $('#retmes').querySelectorAll('tr[data-k]').forEach(tr=>tr.onclick=()=>lista('Projeção em '+fmtM(tr.dataset.k),ag.filter(u=>(u.proj?mesDe(u.proj):'')===tr.dataset.k)));
  $('#retlist').innerHTML=UHEAD('Por que atrasou').replace('<th>Por que atrasou</th>','<th class="l">Por que atrasou</th>')+`<tbody>${ag.slice().sort((a,b)=>(b.diasAtraso||-1)-(a.diasAtraso||-1)||(a.dv<b.dv?-1:1)).map(u=>linha(u,null,u.atrasada?`+${u.diasAtraso} d · ${u.motivo}`:(u.parado?`no prazo · parado em ${u.parado} há ${Math.round(u.parDias)} d`:'no prazo'))).join('')}</tbody>`;}
const origemTag=k=>SRC[k].origem.startsWith('Base Central')?['live','Base Central']:SRC[k].origem.startsWith('banco')?['live','banco']:SRC[k].origem.startsWith('upload')?['up','enviado']:SRC[k].origem.startsWith('CSV')?['live','ao vivo']:['','fotografia'];
function regrasTxt(){return [
  'Universo: só as unidades da aba <b>BASE GERAL RECOMPRAS</b> ('+U.length+'). Chave = empreendimento + unidade, sem acento.',
  '<b>Venda nova</b> = venda ativa no <b>118</b> (Normal ou Quitado, finalidade Venda aprovada / Recompra / Repasse futuro / Transferência assistida / Processo retomada) de um cliente diferente do cliente antigo; a mais recente. Tipo: VendaAVista = SIM <b>ou entrada recebida = valor da venda</b> → À VISTA; TipoVenda DIRETO → DIRETO; senão CEF.',
  'Sem venda ativa no 118: pré-venda na <b>planilha atual</b> (fora "validado em outra unidade" e desistência) → <b>Esteira</b>. Venda validada no <b>histórico</b> só conta se o 118 não tiver nenhum registro desse cliente na unidade (se tiver cancelada, a unidade é estoque). Senão → <b>Estoque</b>.',
  '<b>Movfin</b> pelo contrato do 118 (Obra_Ven + Num_Ven = Numero_Contrato_CRM); sem contrato, pela unidade + nome. Dá a fase do repasse e a <b>Data Retirada</b>.',
  '<b>Recebimento CEF</b> = financiamento do 118 no mês da Data Retirada (ou da data informada manualmente quando a equipe não lançou). Sem retirada e no cartório: <b>previsão de liberação do time de registro</b> (linha própria no fluxo). Sem retirada e sem previsão: <b>data de validação da venda</b> (coluna "DATA VALIDAÇÃO VENDA" da BASE GERAL; se for antiga, de outra venda, usa a entrada em "venda nova" do SLA) + '+CFG.dias+' dias; se essa data já passou, entra '+atrasoTxt()+' (marcada como atrasada). <b>À vista e Direto</b>: entrada e saldo no mês da <b>data de validação da venda</b>.',
  '<b>Despesas</b> = coluna I "PREVISÃO TOTAL CUSTAS" da BASE GERAL RECOMPRAS (já pagos + futuras), sem acréscimo de RET, no mês da coluna AD "data assinatura" (vazia = recompra de hoje, entra no mês atual). <b>Entrada</b> no mês da venda (CEF) ou da validação (à vista e direto), só das vendas no 118 (CEF, À vista, Direto). A <b>Esteira</b> (pré-venda) não contabiliza entrada, financiamento nem pró-soluto (nem no fluxo, nem nos totais da relação): conta só na projeção de VGV.',
  '<b>Projeção VGV estoque + esteira</b> = VGV × 50% / 30% / 20% nos três meses seguintes ao atual (premissa da planilha). VGV do estoque = <b>lista de VGV sugerido</b>; sem ela, o <b>preço de tabela da planilha de estoque</b>; depois o VGV sugerido do RELATORIO RECOMPRAS e, por último, o último valor de venda da unidade no 118. VGV da esteira = valor da pré-venda.',
  '<b>Pró-soluto</b> = VGV − entrada − financiamento (mínimo 0), mostrado no mês da venda, fora do saldo.',
    '<b>SLA da esteira</b> = relatórios de fases e de sínteses do repasse (contrato do 118). Dias em cada etapa = da entrada nela até a entrada na seguinte; a etapa atual conta até hoje. <b>Por que atrasou</b> = maior parada do processo (fase · síntese · dias).']}
function rFontes(){
  $('#srcs').innerHTML=Object.entries(NOMES).map(([k,[n,d]])=>{const[c,t]=origemTag(k);return `<div class="src"><div class="sh"><b>${n}</b><span class="pill ${c}">${t}</span></div><p>${d}</p><div class="n">${n0(SRC[k].rows.length)} linhas das unidades · ${esc(SRC[k].origem)}<br>atualizado em ${esc(SRC[k].em||'')}</div>${k==='t118'||k==='mov'?(ONLINE?`<div><a class="btn sec sm" href="${BC_URL}#/carga/${k==='t118'?'118':'movfin'}">Atualizar na Base Central</a></div>`:`<div><button class="btn sec sm" onclick="$('#file').click()">${ICON.upload}Enviar .xlsx</button></div>`):''}</div>`}).join('');
  const ajs=(SNAP.aj||[]).map(a=>({...a,src:DBI?('banco'+(a.por?' · '+a.por:'')):'build (bases/ajustes_manuais.csv)'})).concat(AJL.map(a=>({...a,src:'informado no painel (só neste navegador)'})));
  $('#srcs').insertAdjacentHTML('beforeend',`<div class="src"><div class="sh"><b>Ajustes manuais</b><span class="pill up">${ajs.length}</span></div><p>Correções que prevalecem sobre o 118 e o movfin (retirada, tipo, VGV, entrada, financiamento).</p><div class="n">${ajs.map(a=>`${esc(a.ch)} · ${esc(a.campo)} ${a.campo==='retirada'?fmtD(a.valor):esc(a.valor)} · ${esc(a.src)}`).join('<br>')||'nenhum'}</div></div>`);
  $('#cdias').value=CFG.dias;$('#catr').value=CFG.atraso;$('#cbase').value=CFG.urlBase;
  $('#regras').innerHTML=regrasTxt().map(x=>`<li>${x}</li>`).join('');
  $('#sstat').innerHTML=[['118','t118'],['Movfin','mov'],['Planilha atual','atual']].map(([n,k])=>{const[c]=origemTag(k);return `<div class="st"><i class="${c==='live'||c==='up'?'live':''}"></i>${n}<span>${esc((SRC[k].em||'').slice(0,10))}</span></div>`}).join('');}
function dropState(st,html){const d=$('#dst');d.className='dst '+st;d.innerHTML=st==='busy'?`<span class="spin"></span><span>${html}</span><span class="bar"></span>`:st?`${ICON[st==='ok'?'check':'alert']}<span>${html}</span>`:'';}

/* ---------- modais com pilha ---------- */
const PILHA=[];let ATUAL=null;
function abre(t,s,b){if(ATUAL&&$('#modal').classList.contains('show'))PILHA.push(ATUAL);ATUAL={t,s,b};mostra()}
function mostra(){$('#mt').textContent=ATUAL.t;$('#ms').textContent=ATUAL.s||'';$('#mb').innerHTML=ATUAL.b;$('#mback').style.display=PILHA.length?'grid':'none';$('#modal').classList.add('show');$('#mb').scrollTop=0}
function volta(){if(!PILHA.length)return fecha();ATUAL=PILHA.pop();mostra()}
function fecha(){$('#modal').classList.remove('show');PILHA.length=0;ATUAL=null}
function lista(t,us,parts,sub){
  const val=parts?new Map():null;if(parts)parts.forEach(p=>val.set(p.u.i,(val.get(p.u.i)||0)+p.v));
  const uniq=[...new Map(us.map(u=>[u.i,u])).values()];
  const sm=x=>x?`<small>${x}</small>`:'';const nm=v=>v?`<span class="${cls(v)}">${n0(v)}</span>`:'<span class="z">0</span>';
  const head=`<thead><tr><th class="l c-un">Unidade</th><th class="c-tp h-sm">Tipo</th><th class="l c-st">Situação</th><th class="c-dt">Venda</th><th class="c-rc">Receb.</th><th class="c-n c-vgv">VGV</th><th class="c-n h-sm">Entrada</th><th class="c-n h-sm">Financ.</th><th class="c-n h-sm">Custas</th>${val?'<th class="c-n">Na célula</th>':''}</tr></thead>`;
  const row=u=>`<tr class="hov" onclick="REC.ficha(${u.i})"><td class="l"><b>${esc(u.ch)}</b>${u.retAj||u.valAj?' <span class="badge b-ESTEIRA">ajuste</span>':''}${sm(esc(u.cli||u.ant||''))}<small class="tp-m">${badge(u.tipo)}</small></td><td class="h-sm">${badge(u.tipo)}</td><td class="l">${esc(u.estSV||u.fase||'—')}${sm(u.estSV&&u.fase?esc(u.fase.toLowerCase()):'')}</td><td>${fmtD(u.dv)||'—'}${sm(u.dval&&u.dval!==u.dv?'valid. '+fmtD(u.dval):'')}</td><td>${u.mrec?fmtM(u.mrec):'—'}${u.atrasada?'<small><span class="badge b-at">atrasada</span></small>':sm(u.ret?'retirada':'')}</td><td class="c-vgv">${nm(u.vgv)}</td><td class="h-sm">${nm(u.ent)}</td><td class="h-sm">${nm(u.fin)}</td><td class="h-sm">${nm(-u.custo)}</td>${val?`<td><b>${n0(val.get(u.i))}</b></td>`:''}</tr>`;
  abre(t,sub||`${uniq.length} unidades`,`<table class="mlist${val?' cel':''}">${head}<tbody>${uniq.map(row).join('')}</tbody></table><div class="note">Clique numa unidade para ver a ficha completa.</div>`)}
function ficha(i){const u=U[i];const d=(k,v)=>`<dt>${k}</dt><dd>${v===''||v==null?'—':v}</dd>`;
  abre(u.ch,`${u.tipo} · fonte da venda nova: ${u.fonte}`,`<div class="ficha">
  <div class="blk"><h4>Recompra · BASE GERAL</h4><dl>${d('Cliente antigo',esc(u.ant))+d('Status na planilha',esc(u.st))+d('Data da recompra',fmtD(u.drec)+(u.drecSem?' <small>(sem data na BASE GERAL: considerada hoje)</small>':''))+d('Previsão total custas (I)',n0(u.custo))}</dl></div>
  <div class="blk"><h4>Venda nova · ${esc(u.fonte)}</h4><dl>${d('Cliente',esc(u.cli))+d('Data',fmtD(u.dv))+d('Tipo',badge(u.tipo))+d('Finalidade 118',esc(u.fn))+d('Estágio planilha',esc(u.estSV)+(u.estSrc?` <small>(${u.estSrc})</small>`:''))+(u.avPor?d('À vista porque',esc(u.avPor)):'')+(u.valAj?d('Ajuste manual',`<span class="badge b-ESTEIRA">ajuste</span> <small>${esc(u.valAj)}</small>`):'')+d('Contrato CRM',esc(u.crm))+d('VGV',n0(u.vgv)+(u.vgvRef?' <small>('+u.vgvRef+')</small>':''))+d('Entrada',n0(u.ent)+(u.tipo==='ESTEIRA'&&u.entProp?` <small>(proposta: ${n0(u.entProp)} · não contabilizada)</small>`:''))+d('Financiamento',n0(u.fin)+(u.tipo==='ESTEIRA'&&u.finProp?` <small>(proposta: ${n0(u.finProp)} · não contabilizado)</small>`:''))+d('Pró-soluto',n0(u.ps))}</dl></div>
  <div class="blk"><h4>Repasse · movfin</h4><dl>${d('Fase',esc(u.fase))+d('Status',esc(u.stt))+d('Data minuta',fmtD(u.dmin))+d('Data Retirada',fmtD(u.ret)+(u.retAj?` <span class="badge b-ESTEIRA">ajuste manual</span><br><small>${esc(u.retAj)}${u.retSis===''?' · movfin sem data':''}</small>`:''))+(u.prevLib?d('Previsão do registro',fmtD(u.prevLib)+(u.prevSt?` <small>(${esc(u.prevSt.toLowerCase())})</small>`:'')+(u.prevPor?`<br><small>${esc(u.prevPor)} · ${esc(u.prevEm)}</small>`:'')):'')+d('Validação da venda',u.dval?fmtD(u.dval)+` <small>(${esc(u.dvalSrc)})</small>`:'')+d('Projeção',u.proj?fmtD(u.proj)+(u.atrasada?' <span class="badge b-at">atrasada</span>':''):'')+d('Entra no fluxo em',u.mrec?fmtM(u.mrec):'')+d('Regra',u.rec)+(u.atrasada?d('Por que atrasou',`<span class="why">+${u.diasAtraso} dias · ${esc(u.motivo)}</span>`):'')}</dl>${u.tipo==='CEF'&&podeEnviar()?`<div class="ajf"><input class="inp" type="date" id="ajd" value="${u.retAj?u.ret:''}" style="min-width:0;width:150px"><button class="btn sec sm" onclick="REC.salvaAjuste(${u.i})">Informar retirada</button>${u.retAj&&(SES&&DBI?(SNAP.aj||[]).some(a=>a.campo==='retirada'&&nk(a.ch)===nk(u.ch)):AJL.some(a=>nk(a.ch)===nk(u.ch)))?`<button class="btn ghost sm" onclick="REC.removeAjuste(${u.i})">Remover</button>`:''}</div>`:''}</div></div>${slaBloco(u)}`)}

/* ---------- navegação ---------- */
function go(v){if(!PAGES[v])v='fluxo';
  RAIZ.querySelectorAll('.ni').forEach(t=>t.classList.toggle('on',t.dataset.v===v));
  RAIZ.querySelectorAll('.view').forEach(s=>s.classList.toggle('on',s.id==='v-'+v));
  $('#ptitle').textContent=PAGES[v][0];$('#psub').textContent=PAGES[v][1];CTX.titulo(PAGES[v][0],v);
  try{history.replaceState(null,'','#/recompras/'+v)}catch(e){}
  RAIZ.classList.remove('nav-open');window.scrollTo(0,0);if(v==='fluxo'&&F)ajustaFluxo()}

/* ---------- busca global ---------- */
let GSEL=0;
function gbusca(){const q=$('#gq').value,box=$('#gres');if(!nk(q)){box.classList.remove('show');return}
  const a=U.filter(u=>casa(u.ch+' '+u.ant+' '+u.cli,q)).slice(0,8);GSEL=0;
  box.innerHTML=a.length?a.map((u,i)=>`<button class="${i?'':'sel'}" data-i="${u.i}"><div style="flex:1;min-width:0"><b>${esc(u.ch)}</b><small>${esc(u.ant)}${u.cli?' → '+esc(u.cli):''}</small></div>${badge(u.tipo)}</button>`).join(''):'<div class="empty">Nenhuma unidade encontrada</div>';
  box.querySelectorAll('button').forEach(b=>b.onmousedown=e=>{e.preventDefault();abreBusca(+b.dataset.i)});box.classList.add('show')}
function abreBusca(i){$('#gq').value='';$('#gres').classList.remove('show');$('#gq').blur();ficha(i)}

/* ---------- exportação ---------- */
const REPORTS=[
  {id:'fluxo',ic:'chart',nm:'Fluxo de caixa mensal',ds:'Todas as linhas do fluxo mês a mês. No PDF: 1 folha paisagem com o fluxo + a relação das unidades em folhas retrato.',fm:['xlsx','csv','pdf'],view:'fluxo',meta:()=>[`${F.meses.length} meses`,`${fmtM(F.meses[0])} a ${fmtM(F.meses[F.meses.length-1])}`,`${LINHAS.length+3} linhas`]},
  {id:'unid',ic:'units',nm:'Unidades recompradas',ds:'Cada unidade com cliente antigo, venda nova, repasse, recebimento e custo.',fm:['xlsx','csv','pdf'],view:'unid',filt:true,meta:()=>[`${U.length} unidades`,`${UCOLS.length} colunas`]},
  {id:'ret',ic:'clock',nm:'CEF aguardando retirada',ds:'Vendas CEF sem Data Retirada, com a fase no movfin, o mês projetado e por que atrasou.',fm:['xlsx','csv','pdf'],view:'ret',meta:()=>{const a=agRet();return [`${a.length} unidades`,mi(a.reduce((s,u)=>s+u.fin,0)),`${a.filter(u=>u.atrasada).length} atrasadas`]}},
  {id:'comp',ic:'layers',nm:'Composição do fluxo',ds:'Cada valor do fluxo aberto por unidade, para conferência e auditoria.',fm:['xlsx','csv'],meta:()=>[`${Object.values(F.C).reduce((s,o)=>s+Object.values(o).reduce((t,a)=>t+a.length,0),0)} lançamentos`]},
  {id:'pacote',ic:'pack',nm:'Pacote completo',ds:'Um único Excel com fluxo, unidades, aguardando retirada, composição, regras e fontes.',fm:['xlsx'],meta:()=>['6 abas']}];
const FMT={xlsx:'Excel',csv:'CSV',pdf:'PDF'};
const r2=v=>Math.round((v||0)*100)/100;
function aoaFluxo(){const cols=fluxoCols();const H=['Linha','Regra',...cols.map(fmtM),'Total'];const out=[H];
  for(const l of LINHAS)out.push([l.nm,l.sub.replace('DIAS',CFG.dias),...cols.map(m=>Math.round(soma(F.C[l.id][m]))),Math.round(totL(l.id))]);
  let ac=0;out.push(['Saldo do mês','',...cols.map(m=>Math.round(salM(m))),Math.round(cols.reduce((s,m)=>s+salM(m),0))]);
  out.push(['Saldo acumulado','',...cols.map(m=>m===''?'':Math.round(ac+=salM(m))),'']);
  out.push(['Pró-soluto (informativo)','fora do saldo',...cols.map(m=>Math.round(soma(F.C.ps[m]))),Math.round(totL('ps'))]);return out}
const sintDe=m=>{const f=String(m.fase||'').trim(),t=String(m.stt||'').trim();if(!t||!f)return '';return t.toUpperCase().startsWith(f.toUpperCase())?t.slice(f.length).replace(/^\s*[-–]\s*/,'').trim():''};
function aoaUnid(list){return [UCOLS.map(c=>c[0]).concat(['Por que atrasou',...MACRO.map(m=>'SLA '+m[0]+' (dias)')]),...list.map(u=>UCOLS.map(([_,k])=>{const v=u[k];if(['dv','ret','drec','proj','dval'].includes(k))return fmtD(v);if(k==='mrec')return v?fmtM(v)+(u.atrasada?' (atrasada)':''):'';return typeof v==='number'?r2(v):(v??'')}).concat([u.atrasada?`+${u.diasAtraso} d · ${u.motivo}`:'',...MACRO.map(m=>u.sla&&u.sla.et[m[0]]!=null?Math.round(u.sla.et[m[0]]):'')]))]}
function aoaRetFase(){const ag=agRet(),m=new Map();ag.forEach(u=>{const k=u.fase||'(sem processo no movfin)';if(!m.has(k))m.set(k,[]);m.get(k).push(u)});
  return [['Fase no movfin','Unidades','%','Financiamento','Atrasadas'],...[...m].sort((a,b)=>b[1].length-a[1].length).map(([k,a])=>[k,a.length,pct(a.length,ag.length),Math.round(a.reduce((s,u)=>s+u.fin,0)),a.filter(u=>u.atrasada).length])]}
function aoaRetFaseSint(){const ag=agRet(),m=new Map();ag.forEach(u=>{const k=(u.fase||'(sem processo no movfin)')+'||'+(u.sint||'');if(!m.has(k))m.set(k,[]);m.get(k).push(u)});
  return [['Fase no movfin','Síntese no movfin','Unidades','%','Financiamento','Atrasadas'],...[...m].sort((a,b)=>b[1].length-a[1].length).map(([k,a])=>{const [f,si]=k.split('||');return [f,si,a.length,pct(a.length,ag.length),Math.round(a.reduce((s,u)=>s+u.fin,0)),a.filter(u=>u.atrasada).length]})]}
function aoaComp(){const out=[['Linha','Mês','Unidade','Cliente antigo','Tipo','Fonte','Valor']];const nm=id=>(LINHAS.find(l=>l.id===id)||{nm:'Pró-soluto (informativo)'}).nm;
  for(const[id,o]of Object.entries(F.C))for(const[m,a]of Object.entries(o))for(const x of a)out.push([nm(id),fmtM(m),x.u.ch,x.u.ant,x.u.tipo,x.u.fonte,r2(x.v)]);return out}
const aoaRegras=()=>[['Regras do cálculo'],...regrasTxt().map(t=>[t.replace(/<[^>]+>/g,'')])];
const aoaFontes=()=>[['Fonte','O que dá','Linhas das unidades','Origem','Atualizado em'],...Object.entries(NOMES).map(([k,[n,d]])=>[n,d,SRC[k].rows.length,SRC[k].origem,SRC[k].em||''])];
function planilhas(rep,o){
  if(rep==='fluxo')return [['Fluxo',aoaFluxo()]];
  if(rep==='unid')return [['Unidades',aoaUnid(o.filtrado?filtroUnid():U)]];
  if(rep==='ret')return [['Aguardando retirada',aoaUnid(agRet().slice().sort((a,b)=>a.dv<b.dv?-1:1))],['Por fase',aoaRetFase()],['Por fase e síntese',aoaRetFaseSint()]];
  if(rep==='comp')return [['Composição',aoaComp()]];
  return [['Fluxo',aoaFluxo()],['Unidades',aoaUnid(U)],['Aguardando retirada',aoaUnid(agRet())],['Composição',aoaComp()],['Regras',aoaRegras()],['Fontes',aoaFontes()]]}
function toCSV(aoa){return '﻿'+aoa.map(r=>r.map(v=>{if(typeof v==='number')return String(v).replace('.',',');v=String(v??'');return /[;"\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v}).join(';')).join('\r\n')}
function stamp(){const d=new Date(),p=n=>String(n).padStart(2,'0');return `${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}_${p(d.getHours())}${p(d.getMinutes())}`}
function baixa(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500)}
let HX=[];
async function exporta(rep,fmt,btn,o={}){
  const R=REPORTS.find(r=>r.id===rep);if(fmt==='pdf')return imprime(R.view,rep);
  if(fmt==='xlsx'&&!window.XLSX){toast('<b>Aguarde um instante</b>O gerador de Excel ainda está carregando.','info');return}
  const old=btn?btn.innerHTML:'';if(btn){btn.disabled=true;btn.innerHTML='<span class="spin"></span>Gerando…'}
  await new Promise(r=>setTimeout(r,40));
  try{
    const sh=planilhas(rep,o);const slug={fluxo:'Fluxo',unid:'Unidades',ret:'Aguardando_Retirada',comp:'Composicao',pacote:'Pacote'}[rep]+(o.filtrado&&filtroTxt()?'_filtrado':'');
    const name=`Recompras_${slug}_${stamp()}.${fmt}`;let blob;
    if(fmt==='xlsx'){const wb=XLSX.utils.book_new();sh.forEach(([n,a])=>{const ws=XLSX.utils.aoa_to_sheet(a);ws['!cols']=a[0].map((_,j)=>({wch:Math.min(42,Math.max(10,...a.slice(0,60).map(r=>String(r[j]??'').length+2)))}));XLSX.utils.book_append_sheet(wb,ws,n.slice(0,31))});
      blob=new Blob([XLSX.write(wb,{bookType:'xlsx',type:'array'})],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})}
    else blob=new Blob([toCSV(sh[0][1])],{type:'text/csv;charset=utf-8'});
    baixa(blob,name);
    const linhas=sh.reduce((s,[_,a])=>s+a.length-1,0);
    await salvaHist({id:Date.now()+'',rep,fmt,name,when:agoraBR(),size:blob.size,desc:`${R.nm}${o.filtrado&&filtroTxt()?' · filtro: '+filtroTxt():''} · ${n0(linhas)} linhas`},blob);
    toast(`<b>${FMT[fmt]} gerado</b>${esc(name)}`);
    if(btn){btn.classList.add('done');btn.innerHTML=ICON.check+'Baixado';setTimeout(()=>{btn.classList.remove('done');btn.innerHTML=old;btn.disabled=false},1800)}
  }catch(e){toast('<b>Não foi possível gerar</b>'+esc(e.message),'err',7000);if(btn){btn.innerHTML=old;btn.disabled=false}}}
function imprime(view,rep){const R=REPORTS.find(r=>r.view===view);const kind=view==='ret'?'ret':view==='unid'?'unid':'geral';montaImpressao(kind);
  salvaHist({id:Date.now()+'',rep:rep||(R&&R.id)||view,fmt:'pdf',name:`Recompras_${(R?R.nm:view).replace(/\s+/g,'_')}.pdf`,when:agoraBR(),size:0,desc:(R?R.nm:view)+' · impressão / salvar como PDF',view},null);
  setTimeout(()=>window.print(),150)}
async function salvaHist(meta,blob){HX.unshift(meta);if(blob)await IDB.set('x:'+meta.id,blob);
  while(HX.length>15){const o=HX.pop();await IDB.del('x:'+o.id)}await IDB.set('hx',HX);rExport();rNav()}
async function rebaixa(id){const h=HX.find(x=>x.id===id);if(!h)return;if(h.fmt==='pdf')return imprime(h.view||'fluxo',h.rep);
  const b=await IDB.get('x:'+id);if(!b){toast('<b>Arquivo não está mais guardado</b>Gere de novo pelo card do relatório.','err');return}baixa(b,h.name)}
async function removeHist(id){HX=HX.filter(x=>x.id!==id);await IDB.del('x:'+id);await IDB.set('hx',HX);rExport();rNav()}
async function limpaHist(){for(const h of HX)await IDB.del('x:'+h.id);HX=[];await IDB.set('hx',HX);rExport();rNav();toast('<b>Histórico limpo</b>','info')}
const kb=b=>b?b<1024?b+' B':b<1048576?Math.round(b/1024)+' KB':(b/1048576).toLocaleString('pt-BR',{maximumFractionDigits:1})+' MB':'—';
function rExport(){
  const ft=filtroTxt();
  $('#reps').innerHTML=REPORTS.map(r=>`<div class="rep"><div class="rt"><div class="ric">${ICON[r.ic]}</div><div><h4>${r.nm}</h4><p>${r.ds}</p></div></div>
    <div class="meta">${r.meta().map(x=>`<span>${x}</span>`).join('')}</div>
    ${r.filt?`<label class="opt"><input type="checkbox" id="opt-${r.id}" ${ft?'':'disabled'}> Só a seleção da tela Unidades ${ft?`<span class="badge b-ESTOQUE">${esc(ft)}</span>`:'<span style="color:var(--rc-muted)">(sem filtro ativo)</span>'}</label>`:''}
    <div class="fmts">${r.fm.map(f=>`<button class="fmt ${f}" onclick="REC.exporta('${r.id}','${f}',this,{filtrado:!!(document.getElementById('opt-${r.id}')||{}).checked})"><span class="tag">${f.toUpperCase()}</span>${FMT[f]}</button>`).join('')}</div></div>`).join('');
  $('#histw').innerHTML=HX.length?`<table><thead><tr><th class="l">Arquivo</th><th class="l">Conteúdo</th><th>Gerado em</th><th>Tamanho</th><th></th></tr></thead><tbody>${HX.map(h=>`<tr><td class="l"><div class="fi"><span class="fmt ${h.fmt}" style="height:auto;padding:0;border:0;background:none"><span class="tag">${h.fmt.toUpperCase()}</span></span>${esc(h.name)}</div></td><td class="l" style="white-space:normal;color:var(--rc-grafite)">${esc(h.desc)}</td><td class="c">${esc(h.when)}</td><td>${kb(h.size)}</td><td><button class="btn sec sm" onclick="REC.rebaixa('${h.id}')">${h.fmt==='pdf'?ICON.print+'Imprimir':ICON.download+'Baixar'}</button> <button class="btn ghost sm" onclick="REC.removeHist('${h.id}')" title="Remover">${ICON.trash}</button></td></tr>`).join('')}</tbody></table>`
    :`<div class="empty">${ICON.download}Nenhum arquivo gerado ainda. Escolha um relatório acima.</div>`;}


/* ---------- SLA da esteira ---------- */
let SLAF='ag';
const heat=d=>d==null?'h0':d<7?'h1':d<15?'h2':d<30?'h3':d<60?'h4':'h5';
function slaBloco(u){
  if(!u.sla)return u.parado?`<div class="ficha" style="grid-template-columns:1fr;padding-top:0"><div class="blk"><h4>SLA da esteira</h4><div style="font-size:12.5px">Processo fora dos relatórios de SLA. No movfin: <b>${esc(u.parado)}</b> há <b>${Math.round(u.parDias)} dias</b> (último status em ${fmtD((u.dstat||'').slice(0,10))}).</div></div></div>`:'';
  const S=u.sla,mx=Math.max(1,...S.segs.concat(S.seg).map(x=>x.dias));
  const tl=(arr)=>arr.map(x=>`<div class="r ${x.atual?'cur':''}"><span title="${esc(x.nome)}">${esc(x.nome.toLowerCase())}</span><div class="b"><i style="width:${Math.max(1.5,x.dias/mx*100)}%"></i></div><span>${x.dias<1?'<1':Math.round(x.dias)} d</span></div>`).join('');
  return `<div class="ficha" style="grid-template-columns:1fr;padding-top:0"><div class="blk"><h4>SLA da esteira · ${Math.round(S.total)} dias desde ${fmtD(S.ini.slice(0,10))}${S.atual?` · hoje em ${esc(S.atual.nome)} há ${Math.round(u.parDias)} dias`:''}</h4>
    <div class="etb">${MACRO.map(m=>{const d=S.et[m[0]];return `<div class="${heat(d)} ${S.atual&&S.atual.nome===m[0]?'hcur':''}"><b>${d==null?'—':d<1?'<1':Math.round(d)}</b><span>${m[0]}</span></div>`}).join('')}</div>
    <div class="grid2 eq" style="margin-top:10px;gap:16px"><div><div class="lbl" style="margin-bottom:4px">Fases (relatório de fases)</div><div class="tl">${tl(S.seg)}</div></div><div><div class="lbl" style="margin-bottom:4px">Sínteses (relatório de sínteses)</div><div class="tl">${tl(S.segs)||'<span class="z">sem sínteses</span>'}</div></div></div></div></div>`}
function rSla(){
  const comSla=U.filter(u=>u.sla);
  const med={};MACRO.forEach(([m])=>{const v=comSla.map(u=>u.sla.et[m]).filter(x=>x!=null);med[m]=v.length?{d:v.reduce((a,b)=>a+b,0)/v.length,n:v.length}:null});
  $('#slap').textContent=`${comSla.length} processos das recompras estão nos relatórios de SLA (fases ${SRC.slaf.em||'—'} · sínteses ${SRC.slas.em||'—'}). Média só entre quem passou pela etapa.`;
  $('#slam').innerHTML=MACRO.map(([m])=>`<div class="${heat(med[m]&&med[m].d)}"><b>${med[m]?Math.round(med[m].d):'—'}</b><span>${m}${med[m]?' · '+med[m].n:''}</span></div>`).join('');
  const base=SLAF==='sla'?comSla:SLAF==='atr'?U.filter(u=>u.atrasada):agRet();
  const rows=base.slice().sort((a,b)=>(b.parDias||0)-(a.parDias||0));
  $('#slacnt').textContent=`${rows.length} unidades`;
  const AB={Entrevista:'Entrev.',Reavaliar:'Reaval.',FGTS:'FGTS',Subir:'Subir',CEHOP:'CEHOP',Conforme:'Conf.',Assinado:'Assin.',Registro:'Registro',Negociação:'Negoc.'};
  $('#slat').innerHTML=`<colgroup><col class="cu"><col class="cf">${MACRO.map(()=>'<col class="cs">').join('')}<col class="ct"><col class="cp"></colgroup><thead><tr><th class="l">Unidade</th><th class="l tdf">Fase atual</th>${MACRO.map(m=>`<th title="${m[0]}">${AB[m[0]]}</th>`).join('')}<th>Total</th><th class="l">Parado em</th></tr></thead><tbody>${
    rows.map(u=>{const S=u.sla;return `<tr class="hov" onclick="REC.ficha(${u.i})"><td class="l"><b>${esc(u.ch)}</b>${u.atrasada?' <span class="badge b-at">+'+u.diasAtraso+' d</span>':''}</td><td class="l tdf" title="${esc(u.stt||u.fase)}">${esc((u.fase||'—').toLowerCase())}</td>${MACRO.map(([m])=>{const d=S?S.et[m]:null;return `<td class="c"><span class="heat ${heat(d)} ${S&&S.atual&&S.atual.nome===m?'hcur':''}">${d==null?'·':d<1?'<1':Math.round(d)}</span></td>`}).join('')}<td><b>${S?Math.round(S.total):'—'}</b></td><td class="l ${u.atrasada?'why':''}" title="${esc(u.motivo||u.parTxt)}">${esc(u.parTxt||'—')}</td></tr>`}).join('')||`<tr><td colspan="${MACRO.length+4}"><div class="empty">Nenhuma unidade neste filtro.</div></td></tr>`}</tbody>`;}

/* ---------- ajustes manuais da Data Retirada ---------- */
async function salvaAjuste(i){if(!podeEnviar())return;const u=U[i],v=$('#ajd').value;if(!v){toast('<b>Informe a data</b>Escolha a data de retirada.','info');return}
  if(SES&&DBI){try{await rpc('rec_ajuste_salvar',{p_ch:u.ch,p_campo:'retirada',p_valor:v,p_obs:'informado no painel por '+SES.email+' em '+agoraBR()+' (não lançado no movfin)'});await lerBanco();tudo();ficha(i);toast(`<b>Retirada gravada no banco</b>${esc(u.ch)} · ${fmtD(v)}`)}catch(e){toast('<b>Erro ao gravar</b>'+esc(msgErro(e)),'err')}return}
  AJL=AJL.filter(a=>nk(a.ch)!==nk(u.ch));AJL.push({ch:u.ch,campo:'retirada',valor:v,obs:'informado no painel em '+agoraBR()+' (não lançado no movfin)'});await IDB.set('ajl',AJL);tudo();ficha(i);toast(`<b>Retirada informada</b>${esc(u.ch)} · ${fmtD(v)}`)}
async function removeAjuste(i){if(!podeEnviar())return;const u=U[i];if(SES&&DBI){try{await rpc('rec_ajuste_remover',{p_ch:u.ch,p_campo:'retirada'});await lerBanco();tudo();ficha(i);toast('<b>Ajuste removido do banco</b>'+esc(u.ch),'info')}catch(e){toast('<b>Erro ao remover</b>'+esc(msgErro(e)),'err')}return}AJL=AJL.filter(a=>nk(a.ch)!==nk(u.ch));await IDB.set('ajl',AJL);tudo();ficha(i);toast('<b>Ajuste removido</b>'+esc(u.ch),'info')}

/* ---------- relatório impresso: 1 folha paisagem (fluxo) + folhas retrato (relação) ---------- */
const ORD_T=t=>t.localeCompare('x');
const mmaa=m=>m?`${m.slice(5)}/${m.slice(0,4)}`:'';
const M2=v=>(v/1e6).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2})+'M';
function cabecalho(t,sub){return `<div class="ph"><img src="${$('.brand img').src}" alt=""><div><b>${t}</b><br><small>${sub}</small></div><div class="dt">Operações — Pedro Aquino<br>${agoraBR()}</div></div>`}
function folhaFluxo(){
  const cols=fluxoCols(),n=U.length,vend=U.filter(isVend),ste=U.filter(u=>u.tipo==='ESTEIRA'),est=U.filter(u=>u.tipo==='ESTOQUE'),desp=U.reduce((s,u)=>s+u.custo,0);
  let receb=0;for(const id of ['ent','ret'])for(const[m,a]of Object.entries(F.C[id]))if(m&&m<=REF)receb+=soma(a);const ag=agRet();
  const k=(c,l,v,sub)=>`<div class="${c}"><em>${l}</em><b>${v}</b><span>${sub}</span></div>`;
  let h=cabecalho('Recompras · Fluxo de caixa projetado',`${n} unidades da BASE GERAL RECOMPRAS · mês atual ${fmtM(REF)} · valores sem R$`);
  h+=`<div class="pk">${k('','Recompradas',n0(n),'custo previsto '+mi(desp))+k('ok','Revendidas',n0(vend.length),pct(vend.length,n)+' · VGV '+mi(vend.reduce((s,u)=>s+u.vgv,0)))+k('am','Esteira',n0(ste.length),pct(ste.length,n)+' · VGV '+mi(ste.reduce((s,u)=>s+u.vgv,0)))+k('','Estoque',n0(est.length),pct(est.length,n)+' · VGV '+mi(est.reduce((s,u)=>s+u.vgv,0)))+k('ok','Recebido',mi(receb),'até '+fmtM(REF)+' · '+pct(receb,desp)+' do custo')+k('cr','Sem retirada',n0(ag.length),mi(ag.reduce((s,u)=>s+u.fin,0))+' · '+ag.filter(u=>u.atrasada).length+' atrasadas')}</div>`;
  const cl=m=>m===REF?'cur':m>REF?'proj':'';const f=v=>`<span class="${cls(v)}">${n0(v)}</span>`;
  h+=`<table class="pf"><colgroup><col style="width:40mm">${cols.map(()=>'<col>').join('')}<col style="width:18.5mm"></colgroup><thead><tr><th class="l">Linha</th>${cols.map(m=>`<th class="${cl(m)}">${fmtM(m)}${m>REF?'<br>proj.':m===REF?'<br>atual':''}</th>`).join('')}<th>Total</th></tr></thead><tbody>`;
  for(const l of LINHAS)h+=`<tr class="${l.cl==='atr'?'atr':''}"><td class="l">${l.nm}<small>${l.sub.replace('DIAS',CFG.dias)}</small></td>${cols.map(m=>`<td class="${cl(m)}">${f(soma(F.C[l.id][m]))}</td>`).join('')}<td class="tt">${f(totL(l.id))}</td></tr>`;
  let ac=0;h+=`<tr class="sal"><td class="l">Saldo do mês</td>${cols.map(m=>`<td class="${cl(m)}">${f(salM(m))}</td>`).join('')}<td class="tt">${f(cols.reduce((s,m)=>s+salM(m),0))}</td></tr>`;
  h+=`<tr class="acu"><td class="l">Saldo acumulado</td>${cols.map(m=>m===''?'<td></td>':`<td class="${cl(m)}">${f(ac+=salM(m))}</td>`).join('')}<td></td></tr>`;
  h+=`<tr class="inf"><td class="l">Pró-soluto · informativo<small>VGV − entrada − financiamento · fora do saldo</small></td>${cols.map(m=>`<td class="${cl(m)}">${f(soma(F.C.ps[m]))}</td>`).join('')}<td class="tt">${f(totL('ps'))}</td></tr></tbody></table>`;
  h+=`<div class="pn">CEF: financiamento no mês da Data Retirada do movfin; no cartório, previsão de liberação do time de registro; sem retirada nem previsão, data de validação da venda + ${CFG.dias} dias (se já passou, entra ${atrasoTxt()}, linha "projeção atrasada"). À vista e Direto: mês da validação da venda. Despesas: previsão total de custas (coluna I) no mês da recompra. Projeção VGV estoque + esteira: 50% · 30% · 20% nos três meses seguintes.</div>`;
  return `<section class="pg land">${h}</section>`}
function folhaRelacao(lista,titulo,sub){
  const L=lista.slice().sort((a,b)=>ORD_T(a.tipo)===ORD_T(b.tipo)?(a.tipo.localeCompare(b.tipo,'pt')||a.ch.localeCompare(b.ch,'pt')):a.tipo.localeCompare(b.tipo,'pt'));
  const sal=u=>(isVend(u)?u.ent+u.fin+u.ps:u.vgv)-u.custo;const T=(f)=>L.reduce((s,u)=>s+f(u),0);
  const dd=d=>d?d.slice(8,10)+'/'+d.slice(5,7)+'/'+d.slice(2,4):'';
  const st=u=>{if(u.tipo==='ESTOQUE')return 'estoque';if(u.tipo==='CEF')return 'VALID. CEF '+dd(u.dval);if(u.tipo==='DIRETO'||u.tipo==='À VISTA')return 'VALID. DIR. '+dd(u.dval);const t=u.st||(u.tipo==='ESTOQUE'?'ESTOQUE':u.est||'');const m=t.match(/VALIDADO - (\d\d\/\d\d)\/\d\d(\d\d)/);return m&&/^SV/.test(t)?'SV validado '+m[1]+'/'+m[2]:t.replace(/^NA SV - /,'SV: ').toLowerCase()};
  const rp=u=>(u.fase||'').toLowerCase();
  const sla=u=>{if(!u.atrasada)return '';const m=u.sla&&u.sla.maior;const [d,o]=m?[m.dias,m.fase.toLowerCase()+(UP(m.nome)!==UP(m.fase)?' ('+m.nome.toLowerCase()+')':'')]:u.parado?[u.parDias,u.parado.replace(' (movfin)','').toLowerCase()]:[0,''];const oo=o.replace(/^(\S+) - \1$/,'$1');return `atrasou ${u.diasAtraso}d`+(oo?` · parado ${Math.round(d)?Math.round(d)+'d ':''}${/^na /.test(oo)?oo:'em '+oo}`:' · sem processo no movfin')};
  let h=cabecalho(titulo,sub)+`<table class="pu"><colgroup><col style="width:10mm"><col style="width:30mm"><col style="width:21mm"><col style="width:26mm"><col style="width:10mm"><col style="width:12mm"><col style="width:11.5mm"><col style="width:12mm"><col style="width:11mm"><col style="width:12.5mm"><col style="width:12mm"><col></colgroup>
  <thead><tr><th class="l">Tipo-venda</th><th class="l">Chave produto</th><th class="l">Status atual</th><th class="l">Fase repasse</th><th>Proj. receb.</th><th>VGV vendido<b>${M2(T(u=>isVend(u)?u.vgv:0))}</b></th><th>Entrada<b>${M2(T(u=>u.ent))}</b></th><th>Financ.<b>${M2(T(u=>u.fin))}</b></th><th>Pró-soluto<b>${M2(T(u=>u.ps))}</b></th><th>Despesas<b>${M2(-T(u=>u.custo))}</b></th><th>Saldo<b>${M2(T(sal))}</b></th><th class="l">SLA · onde parou</th></tr></thead><tbody>`;
  let prev='';for(const u of L){const g=u.tipo!==prev;prev=u.tipo;const f=v=>`<span class="${cls(v)}">${n0(v)}</span>`;
    h+=`<tr class="${g?'g1':''} ${u.atrasada?'at':''}"><td class="l">${u.tipo}</td><td class="l">${esc(u.ch)}</td><td class="l">${esc(st(u))}</td><td class="l">${u.tipo==='ESTOQUE'?'':esc(rp(u))}</td><td>${mmaa(u.mrec)}</td><td>${isVend(u)?f(u.vgv):`<span class="z">${n0(u.vgv)}</span>`}</td><td>${f(u.ent)}</td><td>${f(u.fin)}</td><td>${f(u.ps)}</td><td>${f(-u.custo)}</td><td>${f(sal(u))}</td><td class="l ${u.atrasada?'why':''}">${esc(sla(u))}</td></tr>`}
  h+=`</tbody></table><div class="pn">Saldo = entrada + financiamento + pró-soluto − despesas; em esteira e estoque, saldo = VGV − despesas. VGV vendido soma só CEF, à vista e direto; o VGV de esteira e estoque aparece em cinza e fica fora desse total. SLA · onde parou: só nas CEF atrasadas (linhas em vermelho) — dias de atraso e a etapa em que o processo ficou mais tempo parado (relatórios de SLA; sem SLA, último status do movfin).</div>`;
  return `<section class="pg port">${h}</section>`}
let PKIND='geral';
function montaImpressao(kind){PKIND=kind||PKIND;let h='';
  if(PKIND==='ret'){const a=agRet().slice().sort((x,y)=>(y.diasAtraso||-1)-(x.diasAtraso||-1));h=folhaRelacao(a,'Recompras · CEF aguardando retirada',`${a.length} vendas CEF sem Data Retirada · ${a.filter(u=>u.atrasada).length} atrasadas · validação + ${CFG.dias} dias`)}
  else if(PKIND==='unid'){const a=filtroUnid();h=folhaRelacao(a,'Recompras · Relação das unidades',`${a.length} de ${U.length} unidades${filtroTxt()?' · filtro: '+esc(filtroTxt()):''}`)}
  else h=folhaFluxo()+folhaRelacao(U,'Recompras · Relação das unidades',`${U.length} unidades · ordenadas por tipo de venda · totais no cabeçalho`);
  $('#print').innerHTML=h;document.body.classList.add('prt')}
window.addEventListener('beforeprint',()=>{if(!document.body.classList.contains('prt')&&RAIZ.offsetParent)montaImpressao('geral')});
window.addEventListener('afterprint',()=>document.body.classList.remove('prt'));

/* ---------- eventos ---------- */
RAIZ.querySelectorAll('.ni').forEach(t=>t.onclick=()=>go(t.dataset.v));
let RZT;window.addEventListener('resize',()=>{clearTimeout(RZT);RZT=setTimeout(()=>{if(F&&$('#v-fluxo').classList.contains('on'))ajustaFluxo()},120)});
['#fq','#ft','#fr'].forEach(s=>$(s).addEventListener('input',()=>{rUnid();rExport()}));
$('#cdias').onchange=e=>{CFG.dias=Math.max(0,+e.target.value||0);salvaCfg();tudo();toast('<b>Regra atualizada</b>Projeção em venda + '+CFG.dias+' dias.')};
$('#catr').onchange=e=>{CFG.atraso=e.target.value;salvaCfg();tudo();toast('<b>Regra atualizada</b>Projeção vencida entra '+atrasoTxt()+'.')};
$('#cbase').onchange=async e=>{CFG.urlBase=e.target.value.trim();salvaCfg();if(CFG.urlBase){sync(true,'lendo BASE GERAL…');await atualizaBase()}else SRC.base={...SNAP.base,origem:'fotografia do build'};tudo()};
const drop=$('#drop'),fi=$('#file');
drop.onclick=()=>fi.click();drop.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();fi.click()}};
fi.onchange=async()=>{for(const f of fi.files)await leXlsx(f);fi.value=''};
drop.ondragover=e=>{e.preventDefault();drop.classList.add('on')};drop.ondragleave=()=>drop.classList.remove('on');
drop.ondrop=async e=>{e.preventDefault();drop.classList.remove('on');for(const f of e.dataTransfer.files)await leXlsx(f)};
RAIZ.querySelectorAll('#regf button').forEach(b=>b.onclick=()=>{REGF=b.dataset.f;RAIZ.querySelectorAll('#regf button').forEach(x=>x.classList.toggle('on',x===b));rReg()});
RAIZ.querySelectorAll('#slaf button').forEach(b=>b.onclick=()=>{SLAF=b.dataset.f;RAIZ.querySelectorAll('#slaf button').forEach(x=>x.classList.toggle('on',x===b));rSla()});
const gq=$('#gq');gq.addEventListener('input',gbusca);gq.addEventListener('blur',()=>setTimeout(()=>$('#gres').classList.remove('show'),120));
gq.addEventListener('keydown',e=>{const bs=[...$('#gres').querySelectorAll('button')];if(!bs.length)return;
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();GSEL=(GSEL+(e.key==='ArrowDown'?1:-1)+bs.length)%bs.length;bs.forEach((b,i)=>b.classList.toggle('sel',i===GSEL))}
  else if(e.key==='Enter'){e.preventDefault();abreBusca(+bs[GSEL].dataset.i)}});
document.addEventListener('keydown',e=>{if(!RAIZ.offsetParent)return;
  if(e.key==='Escape'){if($('#modal').classList.contains('show'))fecha();else{gq.value='';$('#gres').classList.remove('show');RAIZ.classList.remove('nav-open')}}
  else if(e.key==='/'&&!/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();gq.focus()}});
function sync(b,t){$('#sync').classList.toggle('busy',b);$('#synctxt').textContent=t}
function tudo(){RAIZ.classList.toggle('ro',!podeEnviar());RAIZ.classList.toggle('online',ONLINE);render();const o=k=>origemTag(k)[1];
  sync(false,`${DBI?'banco · ':''}118 ${SRC.t118.em.slice(0,10)} · movfin ${SRC.mov.em.slice(0,10)} · SV ${o('atual')}`)}

(async function init(){
  for(const k of Object.keys(NOMES))SRC[k]={...(SNAP[k]||{rows:[],em:''}),origem:'fotografia do build'};
  await IDB.open();
  for(const k of (ONLINE?['atual','hist']:['t118','mov','atual','hist','slaf','slas','prev'])){const v=await IDB.get(k);if(v&&v.rows)SRC[k]=v}
  AJL=(await IDB.get('ajl'))||[];
  HX=(await IDB.get('hx'))||[];
  try{SES={email:CTX.email};sync(true,'lendo o banco…');await lerBanco()}
  catch(e){if(ONLINE){const m=msgErro(e);if(e.status===400||e.status===401||/sem_permissao/.test(e.message)){SES=null;sesSalva()}DBI=null;mostraGate(/sem_permissao/.test(e.message)?m:e.status===400||e.status===401?'Sua sessão expirou. Entre de novo.':m);return}
    if(e.status===400||e.status===401||/sem_permissao/.test(e.message)){SES=null;sesSalva()}else{DBI=null;toast('<b>Banco indisponível</b>Usando a fotografia deste arquivo. '+esc(msgErro(e)),'err')}}
  if(ONLINE&&!DBI){mostraGate(SES?'':'');return}
  if(CFG.urlBase){await atualizaBase();if(DBI)try{await leBC()}catch(e){}}
  tudo();go(CTX.vista()||(DBI&&DBI.eu&&DBI.eu.papel==='registro'?'reg':'fluxo'));
  const qi=new URLSearchParams(location.search).get('imprimir');if(qi)montaImpressao(qi);
  const h=await IDB.get('hist');
  atualizaSV(!h);   // histórico (38 MB) só na primeira vez ou pelo botão
})();

Object.assign(REC,{acessos,aoaComp,aoaFluxo,aoaRetFase,aoaUnid,atualizaSV,entraBanco,enviaTudoBanco,exporta,exportaBases,fecha,ficha,imprime,limpa,limpaFiltros,limpaHist,lista,rebaixa,recarregaBanco,removeAjuste,removeHist,saiBanco,salvaAcesso,salvaAjuste,salvaPrev,volta});Object.defineProperty(REC,'U',{get:()=>U});
return {ir(v){if(PAGES[v])go(v)},telas:PAGES};
}};

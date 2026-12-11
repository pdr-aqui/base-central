/* gerado por modulos/build_esteira_registro.py a partir de 3_Repasse/Esteira_Registro/template.html — não editar à mão */
window.MODULOS=window.MODULOS||{};
MODULOS["esteira-registro"]={libs:['mod/lib/xlsx-0.20.3.js'],css:'mod/esteira-registro.css',
montar(RAIZ,CTX){
RAIZ.innerHTML="\n\n<div class=\"cab er-cab\"><div><h1>Esteira de Registro</h1><p>Carteira em registro por fase, síntese, cartório e responsável</p><div class=\"ref\">Referência <b id=\"hdrRef\">—</b> · <span id=\"hdrSrc\">sem base carregada</span></div></div><div class=\"acoes\"><button class=\"btn\" onclick=\"ER.$id('fileIn').click()\">Subir extração (.xlsx / .csv)</button>\n  <input id=\"fileIn\" type=\"file\" accept=\".xlsx,.xls,.xlsm,.csv,.txt\" hidden onchange=\"ER.onFile(this)\">\n  <button class=\"btn sec\" onclick=\"ER.togglePaste(true)\">Colar extração</button>\n  <label class=\"inl\">Mês de referência <input id=\"refMonth\" type=\"month\" onchange=\"ER.onRef()\"></label>\n  <button class=\"btn sec noprint\" id=\"btnExportList\" onclick=\"ER.exportList()\" disabled>Exportar lista (Excel)</button>\n  <button class=\"btn sec noprint\" id=\"btnPdf\" onclick=\"ER.gerarPdf()\" disabled title=\"Abre a impressão: escolha Salvar como PDF. A4 retrato.\">Gerar PDF (A4)</button><button class=\"btn sec\" onclick=\"ER.abreRegras()\" title=\"O que conta em cada parte da esteira\">Regras</button></div><span id=\"msg\" class=\"msg\"></span><span id=\"bcMsg\" class=\"msg\"></span></div>\n<div class=\"pastebox\" id=\"pasteBox\" hidden>\n  <div class=\"hint\" style=\"margin-bottom:6px\">Cole a extração do <b>RELATÓRIO REGISTRO</b> copiada do Excel, <b>com a linha de títulos</b> (Numero_Contrato_CRM, Empreendimento, Fase, Sintese, DataRetirada…).</div>\n  <textarea id=\"pasteArea\" placeholder=\"Cole aqui (Ctrl+V)…\"></textarea>\n  <div style=\"margin-top:8px;display:flex;gap:8px\">\n    <button class=\"btn\" onclick=\"ER.onPaste()\">Gerar esteira</button>\n    <button class=\"btn sec\" onclick=\"ER.togglePaste(false)\">Cancelar</button>\n  </div>\n</div>\n\n<div id=\"regrasBox\" class=\"painel er-regras\" hidden></div>\n<div class=\"painel er-page\"><div class=\"body\" id=\"out\">\n    <div class=\"empty\">\n      <h2>Carregue a extração para montar a esteira</h2>\n      <div>A tela recalcula tudo a partir do relatório de registro, sem fórmula nem planilha auxiliar.</div>\n      <ol>\n        <li><b>Subir extração</b>: o arquivo .xlsx exportado (aba RELATORIO REGISTRO) ou um .csv.</li>\n        <li>Ou <b>Colar extração</b>: selecione no Excel com a linha de títulos e cole.</li>\n        <li>Confira o <b>mês de referência</b>: os registrados contam pela DataRetirada do mês.</li>\n      </ol>\n    </div>\n  </div>\n</div>\n\n<div id=\"pdoc\" aria-hidden=\"true\"></div>\n\n";
{const p=RAIZ.querySelector('#pdoc');const v=document.querySelector('body>#pdoc');if(v)v.remove();document.body.appendChild(p)}
const XLSX=window.XLSX_0203;
const ER=window.ER={};
return (function(){"use strict";
const $id=i=>RAIZ.querySelector('#'+CSS.escape(i))||document.getElementById(i);


// ======================= CONFIG =======================
const MAPS = {"empCart": [["LIBERDADE - VENDAS / COMERCIAL", 1], ["SÃO JOAQUIM - VENDAS / COMERCIAL", 1], ["SANTANA - VENDAS / COMERCIAL", 3], ["AVENIDA VILA EMA - VENDAS/COMERCIAL", 6], ["CAMBUCI - VENDAS / COMERCIAL", 6], ["ESTAÇÃO ORATÓRIO - VENDAS/COMERCIAL", 6], ["ESTAÇÃO SACOMÃ - VENDAS / COMERCIAL", 6], ["RESIDENCIAL METROCASA -  IPIRANGA", 6], ["SACOMÃ II - VENDAS / COMERCIAL", 6], ["VILA PRUDENTE II - VENDAS / COMERCIAL", 6], ["ESTAÇÃO VILA PRUDENTE - VENDAS / COMERCIAL", 6], ["ORATORIO - VENDAS/COMERCIAL", 6], ["PRIME VILA EMA - VENDAS/COMERCIAL", 6], ["ESTAÇÃO VILA TOLSTOI - VENDAS/COMERCIAL", 6], ["ESTAÇÃO MOOCA - VENDAS / COMERCIAL", 7], ["CASA VERDE - VENDAS / COMERCIAL", 8], ["ESTACAO ITABERABA - VENDAS / COMERCIAL", 8], ["ESTAÇÃO JOÃO PAULO I - VENDAS / COMERCIAL", 8], ["FREGUESIA DO Ó I - VENDAS / COMERCIAL", 8], ["VISTA CUPECE - VENDAS / COMERCIAL", 8], ["CUPECÊ - VENDAS / COMERCIAL", 8], ["AVENIDA ITAQUERA - VENDAS / COMERCIAL", 9], ["PARQUE DO CARMO - VENDAS / COMERCIAL", 9], ["SAPOPEMBA - VENDAS / COMERCIAL", 9], ["VILA CARRÃO - VENDAS/COMERCIAL", 9], ["VIVA ITAQUERA - VENDAS / COMERCIAL", 9], ["CLUBE ITAQUERA - VENDAS/COMERCIAL", 9], ["BARRA FUNDA - VENDAS / COMERCIAL", 10], ["ESTAÇÃO LAPA - VENDAS / COMERCIAL", 10], ["CAPÃO REDONDO - VENDAS / COMERCIAL", 11], ["ESTAÇÃO GIOVANNI GRONCHI - VENDAS / COMERCIAL", 11], ["ESTAÇÃO JOÃO DIAS - VENDAS / COMERCIAL", 11], ["INTERLAGOS - VENDAS / COMERCIAL", 11], ["SANTO AMARO - VENDAS / COMERCIAL", 11], ["PANAMBY - VENDAS / COMERCIAL", 11], ["PARQUE NABUCO - VENDAS/COMERCIAL", 11], ["AMADOR BUENO - VENDAS / COMERCIAL", 12], ["AMADOR BUENO - VENDAS / COMERCIAL", 12], ["CANGAIBA II - VENDAS / COMERCIAL", 12], ["GUILHERMINA ESPERANÇA - VENDAS / COMERCIAL", 12], ["PARQUE ECOLÓGICO - VENDAS/COMERCIAL", 12], ["PENHA DE FRANÇA - VENDAS/COMERCIAL", 12], ["SAO MIGUEL PAULISTA - VENDAS / COMERCIAL", 12], ["VILA RÉ - VENDAS / COMERCIAL", 12], ["ESTAÇÃO PATRIARCA - VENDAS / COMERCIAL", 12], ["JARDIM BOTANICO - VENDAS / COMERCIAL", 14], ["PRAÇA DA ÁRVORE - VENDAS / COMERCIAL", 14], ["SAÚDE - VENDAS / COMERCIAL", 14], ["JAÇANÃ - VENDAS / COMERCIAL", 15], ["JAÇANÃ II - VENDAS / COMERCIAL", 15], ["REAL PARQUE - VENDAS / COMERCIAL", 15], ["TUCURUVI - VENDAS / COMERCIAL", 15], ["ARTUR ALVIM - VENDAS / COMERCIAL", 16], ["ESTAÇÃO PENHA - VENDAS / COMERCIAL", 16], ["ESTAÇÃO PIRITUBA - VENDAS / COMERCIAL", 16], ["JARAGUÁ - VENDAS / COMERCIAL", 16], ["PIRITUBA II - VENDAS / COMERCIAL", 16], ["VILA CLARICE - VENDAS / COMERCIAL", 16], ["VILA DOS REMEDIOS - VENDAS / COMERCIAL", 16], ["VIVA PENHA - VENDAS/COMERCIAL", 16], ["VIVA PIRITUBA - VENDAS/COMERCIAL", 16], ["PENHA II - VENDAS / COMERCIAL", 17], ["VILA GUILHERME - VENDAS / COMERCIAL", 17], ["BUTANTÃ - VENDAS / COMERCIAL", 18], ["CIDADE UNIVERSITÁRIA - VENDAS/COMERCIAL", 18], ["JAGUARE - VENDAS / COMERCIAL", 18], ["ESTAÇÃO PERUS - VENDAS/COMERCIAL", 18], ["ESTACAO VILA DAS BELEZAS - VENDAS/COMERCIAL", 11], ["PIRITUBA - VENDAS / COMERCIAL", 16], ["GIOVANNI GRONCHI - VENDAS / COMERCIAL", 11], ["MOOCA - VENDAS / COMERCIAL", 7], ["ITAQUERA III - VENDAS / COMERCIAL", 9], ["VILA SÔNIA II - VENDAS / COMERCIAL", 18], ["PARQUE INDEPENDÊNCIA - VENDAS / COMERCIAL", 6], ["ITAQUERA II - VENDAS / COMERCIAL", 12], ["ERMELINO MATARAZZO - VENDAS / COMERCIAL", 12], ["ALTO DE PINHEIROS - VENDAS / COMERCIAL", 10], ["CAMPO BELO - VENDAS / COMERCIAL", 15], ["CENTRO - VENDAS / COMERCIAL", 2], ["DOM BOSCO - VENDAS / COMERCIAL", 9], ["IPIRANGA II - VENDAS / COMERCIAL", 6], ["MORUMBI - VENDAS / COMERCIAL", 18], ["PRIME SAPOPEMBA - VENDAS/COMERCIAL", 9], ["PRIME SAÚDE - VENDAS/COMERCIAL", 8], ["RESIDENCIAL METROCASA -  PENHA", 17], ["SACOMÃ - VENDAS / COMERCIAL", 6], ["SÃO MIGUEL - VENDAS / COMERCIAL", 12], ["VILA DAS BELEZAS - VENDAS / COMERCIAL", 11], ["VILA EMA II - VENDAS / COMERCIAL", 6], ["ALTO DA BOA VISTA - VENDAS/COMERCIAL", 11], ["RESIDENCIAL METROCASA -  CAMPO LIMPO", 11], ["VIVA CAMPO LIMPO - VENDAS/COMERCIAL", 11], ["CLUBE CANGAÍBA ", 12], ["PRIME ALTO DO IPIRANGA - VENDAS/COMERCIAL", 6], ["CLUBE CANGAÍBA - VENDAS/COMERCIAL", 12], ["ESTAÇÃO VILA TOLSTÓI - VENDAS/COMERCIAL", 6], ["ORATÓRIO - VENDAS/COMERCIAL", 6], ["SÃO MIGUEL PAULISTA - VENDAS / COMERCIAL", 12], ["RESIDENCIAL METROCASA -  CANGAÍBA", 12], ["CLUBE ANÁLIA FRANCO - VENDAS/COMERCIAL", 7], ["BOSQUE GIOVANNI GRONCHI - VENDAS/COMERCIAL", 11], ["JARDIM BOTÂNICO - VENDAS / COMERCIAL", 14], ["MORUMBI II - VENDAS / COMERCIAL", 18], ["VILA SONIA - VENDAS / COMERCIAL", 18], ["PRIME SANTANA - VENDAS / COMERCIAL", 3], ["VILA DAS BELEZAS II - VENDAS / COMERCIAL", 11], ["ALTO DO IPIRANGA - VENDAS / COMERCIAL", 6], ["ESTAÇÃO SAPOPEMBA - VENDAS/COMERCIAL", 6], ["CLUBE GUILHERMINA - VENDAS/COMERCIAL", 12], ["ARICANDUVA - VENDAS / COMERCIAL", 9], ["VILA DOS REMÉDIOS - VENDAS / COMERCIAL", 16], ["VILA PRUDENTE - VENDAS / COMERCIAL", 6], ["VILA ROMANA - VENDAS / COMERCIAL", 10], ["CLUBE ARICANDUVA - VENDAS/COMERCIAL", 6], ["CLUBE VILA DAS BELEZAS - VENDAS/COMERCIAL", 11]], "cartSup": [[14, "GABRIEL"], [17, "GABRIEL"], [12, "GABRIEL"], [9, "NYCOLLE"], [11, "NYCOLLE"], [3, "NYCOLLE"], [18, "NYCOLLE"], [6, "GABRIEL"], [16, "GABRIEL CISI"], [11, "GABRIEL"], [15, "GABRIEL"], [17, "GABRIEL"], [1, "NYCOLLE"], [12, "NYCOLLE"], [7, "NYCOLLE"], [8, "GABRIEL"], [9, "GABRIEL"], [18, "GABRIEL"], [10, "GABRIEL"], [6, "GABRIEL"], [11, "GABRIEL"], [16, "GABRIEL"], [6, "NYCOLLE"]], "empResp": [["LIBERDADE - VENDAS / COMERCIAL", "nycolle.melo"], ["SÃO JOAQUIM - VENDAS / COMERCIAL", "nycolle.melo"], ["SANTANA - VENDAS / COMERCIAL", "nycolle.melo"], ["BARRA FUNDA - VENDAS / COMERCIAL", "GABRIEL CISI"], ["CANGAIBA II - VENDAS / COMERCIAL", "nycolle.melo"], ["ESTAÇÃO PENHA - VENDAS / COMERCIAL", "GABRIEL CISI"], ["FREGUESIA DO Ó I - VENDAS / COMERCIAL", "GABRIEL CISI"], ["RESIDENCIAL METROCASA -  IPIRANGA", "nycolle.melo"], ["SACOMÃ II - VENDAS / COMERCIAL", "nycolle.melo"], ["VILA PRUDENTE II - VENDAS / COMERCIAL", "nycolle.melo"], ["ESTAÇÃO VILA PRUDENTE - VENDAS / COMERCIAL", "NYCOLLE"], ["ORATORIO - VENDAS/COMERCIAL", "NYCOLLE"], ["ESTAÇÃO PATRIARCA - VENDAS / COMERCIAL", "GABRIEL CISI"], ["CLUBE ITAQUERA - VENDAS/COMERCIAL", "NYCOLLE"], ["VILA GUILHERME - VENDAS / COMERCIAL", "GABRIEL CISI"], ["CIDADE UNIVERSITÁRIA - VENDAS/COMERCIAL", "GABRIEL CISI"], ["ESTAÇÃO JOÃO DIAS - VENDAS / COMERCIAL", "GABRIEL CISI"], ["ESTAÇÃO LAPA - VENDAS / COMERCIAL", "GABRIEL CISI"], ["GUILHERMINA ESPERANÇA - VENDAS / COMERCIAL", "nycolle.melo"], ["VISTA CUPECE - VENDAS / COMERCIAL", "GABRIEL CISI"], ["AVENIDA VILA EMA - VENDAS/COMERCIAL", "GABRIEL CISI"], ["PARQUE DO CARMO - VENDAS / COMERCIAL", "GABRIEL CISI"], ["SAPOPEMBA - VENDAS / COMERCIAL", "nycolle.melo"], ["VILA CARRÃO - VENDAS/COMERCIAL", "GABRIEL CISI"], ["VIVA ITAQUERA - VENDAS / COMERCIAL", "GABRIEL"], ["BUTANTÃ - VENDAS / COMERCIAL", "GABRIEL CISI"], ["ESTAÇÃO ORATÓRIO - VENDAS/COMERCIAL", "GABRIEL CISI"], ["CASA VERDE - VENDAS / COMERCIAL", "GABRIEL CISI"], ["ESTACAO ITABERABA - VENDAS / COMERCIAL", "GABRIEL CISI"], ["ESTAÇÃO JOÃO PAULO I - VENDAS / COMERCIAL", "GABRIEL CISI"], ["ITAQUERA II - VENDAS / COMERCIAL", " "], ["SANTO AMARO - VENDAS / COMERCIAL", "nycolle.melo"], ["PANAMBY - VENDAS / COMERCIAL", "GABRIEL CISI"], ["VIVA PIRITUBA - VENDAS/COMERCIAL", "GABRIEL CISI"], ["AMADOR BUENO - VENDAS / COMERCIAL", "nycolle.melo"], ["ARTUR ALVIM - VENDAS / COMERCIAL", "GABRIEL CISI"], ["CAPÃO REDONDO - VENDAS / COMERCIAL", "GABRIEL CISI"], ["INTERLAGOS - VENDAS / COMERCIAL", "GABRIEL CISI"], ["PARQUE ECOLÓGICO - VENDAS/COMERCIAL", "nycolle.melo"], ["PENHA DE FRANÇA - VENDAS/COMERCIAL", "GABRIEL CISI"], ["SAO MIGUEL PAULISTA - VENDAS / COMERCIAL", "nycolle.melo"], ["VILA RÉ - VENDAS / COMERCIAL", "nycolle.melo"], ["PARQUE NABUCO - VENDAS/COMERCIAL", "GABRIEL CISI"], ["JARDIM BOTANICO - VENDAS / COMERCIAL", "GABRIEL CISI"], ["PRAÇA DA ÁRVORE - VENDAS / COMERCIAL", "GABRIEL CISI"], ["SAÚDE - VENDAS / COMERCIAL", "GABRIEL CISI"], ["JAÇANÃ - VENDAS / COMERCIAL", "GABRIEL CISI"], ["JAÇANÃ II - VENDAS / COMERCIAL", "GABRIEL CISI"], ["REAL PARQUE - VENDAS / COMERCIAL", "GABRIEL CISI"], ["TUCURUVI - VENDAS / COMERCIAL", "GABRIEL CISI"], ["AVENIDA ITAQUERA - VENDAS / COMERCIAL", "GABRIEL CISI"], ["ESTAÇÃO PIRITUBA - VENDAS / COMERCIAL", "GABRIEL CISI"], ["ESTAÇÃO SACOMÃ - VENDAS / COMERCIAL", "nycolle.melo"], ["JARAGUÁ - VENDAS / COMERCIAL", "GABRIEL CISI"], ["PIRITUBA II - VENDAS / COMERCIAL", "nycolle.melo"], ["VILA CLARICE - VENDAS / COMERCIAL", "GABRIEL CISI"], ["VILA DOS REMEDIOS - VENDAS / COMERCIAL", "GABRIEL CISI"], ["VIVA PENHA - VENDAS/COMERCIAL", "NYCOLLE"], ["PENHA II - VENDAS / COMERCIAL", "GABRIEL CISI"], ["ESTAÇÃO VILA TOLSTOI - VENDAS/COMERCIAL", "GABRIEL CISI"], ["CAMBUCI - VENDAS / COMERCIAL", "nycolle.melo"], ["ESTAÇÃO GIOVANNI GRONCHI - VENDAS / COMERCIAL", "GABRIEL CISI"], ["JAGUARE - VENDAS / COMERCIAL", "GABRIEL CISI"], ["PRIME VILA EMA - VENDAS/COMERCIAL", "GABRIEL CISI"], ["ESTACAO VILA DAS BELEZAS - VENDAS/COMERCIAL", "nycolle.melo"]]};
const VERSAO = "1.0.0";

// grupos da esteira, na ordem da NOVA TABELA do Excel (id, cor e bloco fixos; nome e explicação vêm das REGRAS)
const GRUPOS = [
  {id:"REG",  nome:"Registrado",                cor:"var(--er-g-reg)",  chip:"reg",  bloco:1},
  {id:"CART", nome:"No cartório",               cor:"var(--er-g-cart)", chip:"cart", bloco:1},
  {id:"PRE",  nome:"A entregar ao cartório",    cor:"var(--er-g-pre)",  chip:"pre",  bloco:2},
  {id:"REP",  nome:"Com repasse · p/ recebermos", cor:"var(--er-g-rep)", chip:"rep", bloco:3},
  {id:"OUT",  nome:"Outras fases ASSINADO",     cor:"var(--er-g-out)",  chip:"out",  bloco:3},
  {id:"FORA", nome:"Distratos", cor:"var(--er-g-fora)", chip:"fora", bloco:9},
];
const G = Object.fromEntries(GRUPOS.map(g=>[g.id,g]));
// REGRAS: o que conta em cada parte da esteira. Na Base Central o admin da esteira edita (tela Regras) e todo mundo
// passa a contar igual; aqui fica o padrão (11/12/2026: ASSINADO - COM VENDEDOR foi para o repasse; "até aguardando
// registro" ficou só com AGUARDANDO REGISTRO, sem EM PAGTO DE CUSTAS e SOLICITAR PAGAMENTO).
const REGRAS_PADRAO = {
  grupos:{
    REG:{nome:"Registrado", regra:"Contrato com registro concluído no mês de referência."},
    CART:{nome:"No cartório", regra:"Contrato já protocolado no cartório, aguardando o registro."},
    PRE:{nome:"A entregar ao cartório", regra:"Contrato assinado que ainda vai ser entregue ao cartório."},
    REP:{nome:"Com repasse · p/ recebermos", regra:"Contrato que ainda está com o repasse e precisa chegar até nós."},
    OUT:{nome:"Outras fases ASSINADO", regra:"Fases ASSINADO… que ainda não têm grupo definido. Se aparecer alguma, defina o grupo dela nas regras."},
    FORA:{nome:"Distratos", regra:"Fase ASSINADO pura (distrato ou ação judicial). Fica na carteira, fora da esteira."}
  },
  fases:[
    {fase:"FINALIZADO", grupo:"REG"},
    {fase:"REGISTRADO", grupo:"REG"},
    {fase:"ASSINADO – NO CARTORIO", grupo:"CART"},
    {fase:"ASSINADO - ENTREGUE AO REGISTRO", grupo:"PRE"},
    {fase:"ASSINADO - PEND. ASSESSORIA", grupo:"PRE"},
    {fase:"ASSINADO - P/CONFERIR", grupo:"REP"},
    {fase:"ASSINADO - C/AGENCIA PRESENCIAL", grupo:"REP"},
    {fase:"ASSINADO - COM VENDEDOR", grupo:"REP"},
    {fase:"ASSINADO", grupo:"FORA"}
  ],
  assinado_sem_regra:"OUT",                                   // fase que começa com ASSINADO e não está na lista
  carteira:{REGISTRADO:"mes_ou_vazia", FINALIZADO:"mes"},     // quando registrado/finalizado entra (pela DataRetirada)
  ate_aguardando:{grupos:["REG"], sinteses:["AGUARDANDO REGISTRO"], grupo_sinteses:"CART"},
  notas:""
};
const CART_OPC = {mes_ou_vazia:"DataRetirada no mês de referência ou vazia", mes:"DataRetirada no mês de referência", sempre:"sempre", nunca:"nunca (fica fora da carteira)"};
let REGRAS, FASES, FASE_ORD, FASE_GRP, FASE_LBL, SINT_ATE_AGUARD;
function aplicaRegras(R){
  const P=REGRAS_PADRAO, r=R||{};
  REGRAS={
    grupos:Object.fromEntries(GRUPOS.map(g=>[g.id,Object.assign({},P.grupos[g.id],(r.grupos||{})[g.id]||{})])),
    fases:(Array.isArray(r.fases)&&r.fases.length?r.fases:P.fases).filter(f=>f&&T(f.fase)&&G[f.grupo]).map(f=>({fase:T(f.fase),grupo:f.grupo})),
    assinado_sem_regra:G[r.assinado_sem_regra]?r.assinado_sem_regra:P.assinado_sem_regra,
    carteira:Object.assign({},P.carteira,r.carteira||{}),
    ate_aguardando:Object.assign({},P.ate_aguardando,r.ate_aguardando||{}),
    notas:T(r.notas)
  };
  for(const g of GRUPOS){ const n=T(REGRAS.grupos[g.id].nome); g.nome=n||P.grupos[g.id].nome; }
  FASES=REGRAS.fases.map(f=>[NK(f.fase),f.fase,f.grupo]);
  FASE_ORD=Object.fromEntries(FASES.map((f,i)=>[f[0],i]));
  FASE_GRP=Object.fromEntries(FASES.map(f=>[f[0],f[2]]));
  FASE_LBL=Object.fromEntries(FASES.map(f=>[f[0],f[1]]));
  SINT_ATE_AGUARD=(REGRAS.ate_aguardando.sinteses||[]).map(NK);
  return REGRAS;
}
// texto de cada regra, montado das REGRAS (dicas dos números, nota do PDF e tela Regras)
const listaE = a => a.length<2 ? (a[0]||"") : a.slice(0,-1).join(", ")+" e "+a[a.length-1];
function fasesDoGrupo(id){ return FASES.filter(f=>f[2]===id).map(f=>f[1]); }
function regraGrupo(id){
  const fs=fasesDoGrupo(id), sem=REGRAS.assinado_sem_regra===id;
  return (fs.length?"Fase"+(fs.length>1?"s ":" ")+listaE(fs):"Nenhuma fase")+(sem?(fs.length?"; e":"; só")+" as fases ASSINADO… que não estão na lista":"")+".";
}
function regraCarteira(){
  const c=REGRAS.carteira, t=k=>({mes_ou_vazia:"com DataRetirada no mês (ou sem data)",mes:"com DataRetirada no mês",sempre:"sempre",nunca:null}[c[k]]);
  const p=["fases ASSINADO…"]; ["REGISTRADO","FINALIZADO"].forEach(k=>{ const x=t(k); if(x) p.push(k+" "+x); });
  return "Entram: "+listaE(p)+".";
}
function regraAteAguard(){
  const a=REGRAS.ate_aguardando, gs=(a.grupos||[]).filter(id=>G[id]).map(id=>G[id].nome);
  const ss=(a.sinteses||[]).filter(T);
  return listaE(gs.concat(ss.length&&G[a.grupo_sinteses]?[G[a.grupo_sinteses].nome.toLowerCase()+" com síntese "+listaE(ss)]:[]))+".";
}
function regrasResumo(){       // [indicador, regra] na ordem da tela
  return [["Carteira",regraCarteira()],[G.REG.nome+" no mês",regraGrupo("REG")+" Registrado conta pela DataRetirada do mês."],["Até aguardando registro",regraAteAguard()]]
    .concat(GRUPOS.filter(g=>g.id!=="REG").map(g=>[g.nome,regraGrupo(g.id)]));
}

// ======================= HELPERS =======================
const T = v => v==null ? "" : String(v).trim();
const NK = v => T(v).normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[–—]/g,"-").toUpperCase()
  .replace(/\s+/g," ").replace(/\s*([\/\-])\s*/g,"$1").trim();
const esc = s => T(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const fmt = n => (n||0).toLocaleString("pt-BR");
const pct = (a,b) => b ? (a/b*100).toLocaleString("pt-BR",{minimumFractionDigits:1,maximumFractionDigits:1})+"%" : "—";
const DAY = 86400000;
const MESES=["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];
function lsGet(k,d){ try{ const v=localStorage.getItem(k); return v==null?d:JSON.parse(v); }catch(e){ return d; } }
function lsSet(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} }

// data -> timestamp UTC (meia-noite) ou null. Aceita Date, serial do Excel, dd/mm/aaaa [hh:mm], aaaa-mm-dd
function toTs(v){
  if(v==null || v==="") return null;
  if(v instanceof Date && !isNaN(v)) return Date.UTC(v.getFullYear(),v.getMonth(),v.getDate());
  if(typeof v==="number" && v>20000 && v<80000) return Math.round((v-25569))*DAY;
  const s=T(v); let m;
  if((m=s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/))) return Date.UTC(+m[3],+m[2]-1,+m[1]);
  if((m=s.match(/^(\d{4})-(\d{2})-(\d{2})/))) return Date.UTC(+m[1],+m[2]-1,+m[3]);
  return null;
}
const ymOf = ts => { if(ts==null) return ""; const d=new Date(ts); return d.getUTCFullYear()+"-"+String(d.getUTCMonth()+1).padStart(2,"0"); };
const dmy = ts => { if(ts==null) return ""; const d=new Date(ts); return String(d.getUTCDate()).padStart(2,"0")+"/"+String(d.getUTCMonth()+1).padStart(2,"0")+"/"+d.getUTCFullYear(); };
const todayTs = () => { const d=new Date(); return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()); };

// TSV/CSV com aspas (colagem do Excel traz quebras de linha dentro de aspas)
function parseDelimited(text){
  const first=text.split(/\r?\n/,1)[0]||"";
  const sep = first.includes("\t") ? "\t" : (first.split(";").length>first.split(",").length ? ";" : ",");
  const rows=[]; let row=[], cell="", q=false;
  for(let i=0;i<text.length;i++){
    const c=text[i];
    if(q){
      if(c==='"'){ if(text[i+1]==='"'){ cell+='"'; i++; } else q=false; }
      else cell+=c;
    } else if(c==='"' && cell===""){ q=true; }
    else if(c===sep){ row.push(cell); cell=""; }
    else if(c==="\n"){ row.push(cell.replace(/\r$/,"")); rows.push(row); row=[]; cell=""; }
    else cell+=c;
  }
  if(cell!=="" || row.length){ row.push(cell.replace(/\r$/,"")); rows.push(row); }
  return rows;
}

// ======================= MAPAS (aba CARTORIO do Excel) =======================
const EMP_CART={}, CART_SUP={}, EMP_RESP={};
(MAPS.empCart||[]).forEach(([e,c])=>{ const k=NK(e); if(!(k in EMP_CART)) EMP_CART[k]=String(c); });
(MAPS.cartSup||[]).forEach(([c,s])=>{ const k=String(c); if(!(k in CART_SUP)) CART_SUP[k]=T(s); });   // PROCV: 1ª ocorrência
(MAPS.empResp||[]).forEach(([e,r])=>{ const k=NK(e); if(!(k in EMP_RESP)) EMP_RESP[k]=T(r); });
const OV_KEY="registro.cartorioOverride.v1";
let OVERRIDE = lsGet(OV_KEY,{});
function cartorioDe(emp){ const k=NK(emp); return OVERRIDE[k] || EMP_CART[k] || ""; }

// ======================= LEITURA DA EXTRAÇÃO =======================
const COLS = {   // nome do campo -> títulos aceitos (comparados sem acento/espaço)
  ctr:["Numero_Contrato_CRM"], emp:["Empreendimento"], bloco:["Bloco"], unid:["Unidade"], nome:["Nome"], cpf:["CPF"],
  cca:["CCA"], analista:["Analista"], analistaMont:["ANALISTA_MONTAGEM"], login:["Login"],
  dtMinuta:["DataMinuta"], dtAss:["DataAssinatura"], dtStatus:["DataStatus"], status:["Status"], fase:["Fase"], sint:["Sintese"],
  obs:["Observacoes"], protocolo:["NumeroProtocolo"], dtEntrega:["DataEntregaEfetiva"], dtEntrada:["DataEntrada"],
  dtReenvio:["DataReenvio"], dtPrev:["DataPrevisao"], dtRet:["DataRetirada"], dtEnvio:["DataEnvio"], valor:["VALORTOTAL"], custas:["TOTAL_CUSTAS"]
};
const HK = s => NK(s).replace(/[^A-Z0-9]/g,"");
function findHeader(rows){
  for(let i=0;i<Math.min(rows.length,40);i++){
    const hs=(rows[i]||[]).map(HK);
    if(hs.includes("NUMEROCONTRATOCRM") && hs.includes("FASE")) return i;
  }
  return -1;
}
function ingest(rows, fonte){
  const h=findHeader(rows);
  if(h<0) throw new Error("Não achei a linha de títulos (Numero_Contrato_CRM, Fase…). Copie a extração com os títulos.");
  const hs=rows[h].map(HK), idx={};
  for(const k in COLS){ const alvo=COLS[k].map(HK); const j=hs.findIndex(x=>alvo.includes(x)); idx[k]=j; }  // 1ª coluna com o nome
  const faltam=["ctr","emp","fase","sint","dtRet"].filter(k=>idx[k]<0);
  if(faltam.length) throw new Error("Faltam colunas na extração: "+faltam.map(k=>COLS[k][0]).join(", "));
  const seen=new Set(), recs=[]; let dup=0, lidas=0;
  for(let i=h+1;i<rows.length;i++){
    const r=rows[i]; if(!r) continue;
    const ctr=T(r[idx.ctr]); if(!ctr) continue;
    lidas++;
    if(seen.has(ctr)){ dup++; continue; } seen.add(ctr);
    const g = k => idx[k]>=0 ? r[idx[k]] : "";
    recs.push({
      ctr, emp:T(g("emp")), bloco:T(g("bloco")), unid:T(g("unid")), nome:T(g("nome")), cca:T(g("cca")),
      analista:T(g("analista")), analistaMont:T(g("analistaMont")), login:T(g("login")),
      faseRaw:T(g("fase")), fase:NK(g("fase")), sintRaw:T(g("sint")), sint:NK(g("sint")), status:T(g("status")),
      obs:T(g("obs")), protocolo:T(g("protocolo")),
      dtMinuta:toTs(g("dtMinuta")), dtAss:toTs(g("dtAss")), dtStatus:toTs(g("dtStatus")), dtEntrega:toTs(g("dtEntrega")),
      dtEntrada:toTs(g("dtEntrada")), dtReenvio:toTs(g("dtReenvio")), dtPrev:toTs(g("dtPrev")), dtRet:toTs(g("dtRet")),
      valor:T(g("valor"))
    });
  }
  BASE={recs, lidas, dup, fonte, carregada:new Date()};
  return BASE;
}

// ======================= MOTOR =======================
aplicaRegras(null);
let BASE=null, DATA=null;
// regra da carteira (validada 1:1 com a DIVISÃO 01.2026: 560 contratos):
//  - fase começando com ASSINADO entra sempre;
//  - REGISTRADO entra se DataRetirada no mês de referência ou vazia;
//  - FINALIZADO entra se DataRetirada no mês de referência.
function grupoDe(fase){
  if(fase in FASE_GRP) return FASE_GRP[fase];
  if(fase.indexOf("ASSINADO")===0) return REGRAS.assinado_sem_regra;
  return null;
}
function compute(refYM){
  const hoje=todayTs(), recs=[];
  const semCart={}, faseOut={};
  for(const b of BASE.recs){
    const grp=grupoDe(b.fase); if(!grp) continue;
    const rc=REGRAS.carteira[b.fase];        // REGISTRADO / FINALIZADO: entram pela DataRetirada (regra editável)
    if(rc==="nunca" || rc==="mes" && ymOf(b.dtRet)!==refYM || rc==="mes_ou_vazia" && !(b.dtRet==null || ymOf(b.dtRet)===refYM)) continue;
    const cart=cartorioDe(b.emp);
    if(!cart) semCart[b.emp]=(semCart[b.emp]||0)+1;
    if(!(b.fase in FASE_GRP)) faseOut[b.faseRaw]=(faseOut[b.faseRaw]||0)+1;
    const noCart = grp==="CART";
    recs.push(Object.assign({}, b, {
      grp, cart, sup: cart ? (CART_SUP[cart]||"") : "", resp: EMP_RESP[NK(b.emp)]||"",
      empCurto: b.emp.replace(/\s*-\s*VENDAS\s*\/\s*COMERCIAL\s*$/i,"").trim(),
      dias: noCart && b.dtEntrada!=null ? Math.round((hoje-b.dtEntrada)/DAY) : null,
      prevVencida: noCart && b.dtPrev!=null && b.dtPrev<hoje
    }));
  }
  const cnt = p => recs.reduce((n,r)=>n+(p(r)?1:0),0);
  const carteira=recs.length;
  const fora=cnt(r=>r.grp==="FORA");
  const esteira=carteira-fora;
  const registrados=cnt(r=>r.grp==="REG");
  const noCart=cnt(r=>r.grp==="CART");
  const AA=REGRAS.ate_aguardando, aaG=AA.grupos||[];
  const ateAguard=cnt(r=>aaG.includes(r.grp) || r.grp===AA.grupo_sinteses && SINT_ATE_AGUARD.includes(r.sint));
  const pre=cnt(r=>r.grp==="PRE"), rep=cnt(r=>r.grp==="REP"), out=cnt(r=>r.grp==="OUT");
  DATA={refYM, recs, carteira, fora, esteira, registrados, noCart, ateAguard, pre, rep, out, semCart, faseOut, hoje};
  return DATA;
}

// ======================= RENDER =======================
const tip = s => ' title="'+esc(s)+'"';
function kpi(label,val,base,cor,dica,extra){
  return '<div class="kpi"'+(cor?' style="--c:'+cor+'"':'')+tip(dica)+'><div class="l">'+esc(label)+'</div><div class="v er-num">'+fmt(val)+'</div>'
    +(base!=null?'<div class="p">'+pct(val,base)+' da carteira</div>':'')+(extra||'')+'</div>';
}
function render(){
  const D=DATA, out=$id("out");
  const [y,m]=D.refYM.split("-"); const refTxt=MESES[+m-1]+" de "+y;
  $id("hdrRef").textContent=refTxt;
  $id("hdrSrc").textContent=BASE.fonte+" · "+fmt(BASE.lidas)+" linhas lidas";
  const metaKey="registro.meta."+D.refYM, meta=lsGet(metaKey,"");
  const gapHtml = (v,lbl) => meta==="" ? "" : '<div class="gap '+(v>=meta?'pos':'neg')+'">'+(v>=meta?'Meta batida (+'+fmt(v-meta)+')':'Faltam '+fmt(meta-v)+' '+lbl)+'</div>';

  let h='';
  // ---- visão geral
  h+='<div class="er-sec"><h3>Visão geral da esteira <span class="r">referência '+refTxt+' · atualizado '+BASE.carregada.toLocaleString("pt-BR",{dateStyle:"short",timeStyle:"short"})+'</span></h3><div class="kpis">';
  h+=kpi("Carteira",D.carteira,null,"#1f2328",regraCarteira(),'<div class="p">esteira '+fmt(D.esteira)+' + distratos '+fmt(D.fora)+'</div>');
  h+=kpi("Registrados no mês",D.registrados,D.carteira,"var(--er-g-reg)",regraGrupo("REG"),gapHtml(D.registrados,"para a meta"));
  h+=kpi("Até aguardando registro",D.ateAguard,D.carteira,"#0f766e",regraAteAguard(),gapHtml(D.ateAguard,"para a meta"));
  h+='<div class="kpi meta" style="--c:var(--er-brand)"'+tip("Meta de registros do mês. Fica salva neste navegador.")+'><div class="l">Meta do mês</div><div class="v"><input id="metaIn" type="number" min="0" step="1" value="'+esc(meta)+'" placeholder="—" onchange="ER.setMeta(this.value)"></div><div class="p">registros em '+esc(MESES[+m-1])+'</div></div>';
  h+=kpi(G.CART.nome,D.noCart,D.carteira,"var(--er-g-cart)",regraGrupo("CART"));
  h+=kpi(G.PRE.nome,D.pre,D.carteira,"var(--er-g-pre)",regraGrupo("PRE"));
  h+=kpi(G.REP.nome,D.rep,D.carteira,"var(--er-g-rep)",regraGrupo("REP"));
  h+=kpi(G.FORA.nome,D.fora,D.carteira,"var(--er-g-fora)",regraGrupo("FORA")+" Fica na carteira, fora da esteira.");
  h+='</div>';
  // faixa
  const partes=GRUPOS.map(g=>({g, n:D.recs.filter(r=>r.grp===g.id).length})).filter(p=>p.n);
  h+='<div class="stack" role="img" aria-label="Distribuição da carteira por grupo">'+partes.map(p=>'<span style="width:'+(p.n/D.carteira*100)+'%;background:'+p.g.cor+'"'+tip(p.g.nome+": "+fmt(p.n)+" ("+pct(p.n,D.carteira)+")")+'></span>').join("")+'</div>';
  h+='<div class="legend">'+partes.map(p=>'<span><i style="background:'+p.g.cor+'"></i>'+esc(p.g.nome)+' · <b class="er-num">'+fmt(p.n)+'</b> ('+pct(p.n,D.carteira)+')</span>').join("")+'</div></div>';

  // ---- status (árvore grupo > fase > síntese), espelho da NOVA TABELA
  h+='<div class="er-sec"><h3>Status do registro <span class="r">grupo › fase › síntese · % sobre a carteira</span></h3><div class="tw"><table><thead><tr><th>Status</th><th class="n">Contratos</th><th class="n">%</th><th style="width:22%"></th></tr></thead><tbody>';
  const max=Math.max(1,...GRUPOS.map(g=>D.recs.filter(r=>r.grp===g.id).length));
  let acum=0, ultimoBloco=0;
  const linhaAcc=(lbl,n)=>'<tr class="acc"><td>'+esc(lbl)+'</td><td class="n">'+fmt(n)+'</td><td class="n">'+pct(n,D.carteira)+'</td><td></td></tr>';
  for(const g of GRUPOS){
    const gr=D.recs.filter(r=>r.grp===g.id); if(!gr.length) continue;
    h+='<tr class="grp" style="--c:'+g.cor+'"><td>'+esc(g.nome)+'</td><td class="n">'+fmt(gr.length)+'</td><td class="n">'+pct(gr.length,D.carteira)+'</td><td><div class="bar"><b style="width:'+(gr.length/max*100)+'%;background:'+g.cor+'"></b></div></td></tr>';
    const fases={}; gr.forEach(r=>{ (fases[r.fase]=fases[r.fase]||{lbl:FASE_LBL[r.fase]||r.faseRaw, n:0, s:{}}).n++; const s=fases[r.fase].s; (s[r.sint]=s[r.sint]||{lbl:r.sintRaw||"(sem síntese)",n:0}).n++; });
    Object.keys(fases).sort((a,b)=>(FASE_ORD[a]??99)-(FASE_ORD[b]??99)||fases[b].n-fases[a].n).forEach(fk=>{
      const f=fases[fk];
      h+='<tr class="fase"><td>'+esc(f.lbl)+'</td><td class="n">'+fmt(f.n)+'</td><td class="n">'+pct(f.n,D.carteira)+'</td><td></td></tr>';
      Object.values(f.s).sort((a,b)=>b.n-a.n).forEach(s=>{ h+='<tr class="sint"><td>'+esc(s.lbl)+'</td><td class="n">'+fmt(s.n)+'</td><td class="n">'+pct(s.n,f.n)+' <span class="pct">da fase</span></td><td></td></tr>'; });
    });
    if(g.bloco<9){ acum+=gr.length; }
    ultimoBloco=g.bloco;
    if(g.id==="CART") h+=linhaAcc("Contratos com registro (registrado + no cartório)",acum);
    if(g.id==="PRE")  h+=linhaAcc("Acumulado até a entrega ao cartório",acum);
  }
  h+='<tr class="tot"><td>Total da esteira</td><td class="n">'+fmt(D.esteira)+'</td><td class="n">'+pct(D.esteira,D.carteira)+'</td><td></td></tr>';
  h+='<tr class="tot"><td>Carteira (esteira + distratos)</td><td class="n">'+fmt(D.carteira)+'</td><td class="n">100,0%</td><td></td></tr>';
  h+='</tbody></table></div></div>';

  // ---- por cartório
  const carts=[...new Set(D.recs.map(r=>r.cart||"?"))].sort((a,b)=>(a==="?")-(b==="?")||(+a)-(+b));
  const linhasCart=[];
  for(const g of GRUPOS){ if(g.id==="FORA") continue;
    const gr=D.recs.filter(r=>r.grp===g.id); if(!gr.length) continue;
    linhasCart.push({cls:"grp",cor:g.cor,lbl:g.nome,rs:gr});
    const fs=[...new Set(gr.map(r=>r.fase))].sort((a,b)=>(FASE_ORD[a]??99)-(FASE_ORD[b]??99));
    fs.forEach(f=>{ const fr=gr.filter(r=>r.fase===f); linhasCart.push({cls:"fase",lbl:FASE_LBL[f]||fr[0].faseRaw,rs:fr});
      if(f==="REGISTRADO"||f==="ASSINADO-NO CARTORIO"||g.id==="PRE"){
        const ss={}; fr.forEach(r=>(ss[r.sint]=ss[r.sint]||[]).push(r));
        Object.keys(ss).sort((a,b)=>ss[b].length-ss[a].length).forEach(s=>linhasCart.push({cls:"sint",lbl:ss[s][0].sintRaw||"(sem síntese)",rs:ss[s]}));
      }
    });
  }
  const est=D.recs.filter(r=>r.grp!=="FORA");
  h+='<div class="er-sec"><h3>Por cartório <span class="r">esteira sem os distratos · cartório pelo empreendimento (aba CARTORIO)</span></h3><div class="tw"><table><thead><tr><th>Status</th>'
    +carts.map(c=>'<th class="n">'+(c==="?"?"sem cartório":"Cart. "+esc(c))+'</th>').join("")+'<th class="n">Total</th></tr></thead><tbody>';
  linhasCart.forEach(L=>{
    h+='<tr class="'+L.cls+'"'+(L.cor?' style="--c:'+L.cor+'"':'')+'><td>'+esc(L.lbl)+'</td>'+carts.map(c=>{ const n=L.rs.filter(r=>(r.cart||"?")===c).length; return '<td class="n'+(n?'':' z')+'">'+(n?fmt(n):"·")+'</td>'; }).join("")+'<td class="n"><b>'+fmt(L.rs.length)+'</b></td></tr>';
  });
  h+='<tr class="tot"><td>Total da esteira</td>'+carts.map(c=>'<td class="n">'+fmt(est.filter(r=>(r.cart||"?")===c).length)+'</td>').join("")+'<td class="n">'+fmt(est.length)+'</td></tr>';
  h+='</tbody></table></div></div>';

  // ---- responsável + aging lado a lado
  const sups=[...new Set(D.recs.map(r=>r.sup||"(sem)"))].sort();
  const gcols=GRUPOS.filter(g=>D.recs.some(r=>r.grp===g.id));
  h+='<div class="er-sec">';
  // aging no cartório
  const nc=D.recs.filter(r=>r.grp==="CART");
  const faixas=[["até 15 dias",0,15],["16 a 30 dias",16,30],["31 a 45 dias",31,45],["mais de 45 dias",46,1e9]];
  const semEnt=nc.filter(r=>r.dias==null).length, venc=nc.filter(r=>r.prevVencida).length;
  h+='<div><h3>Tempo no cartório <span class="r">dias desde a DataEntrada · hoje '+dmy(D.hoje)+'</span></h3><div class="tw"><table><thead><tr><th>Faixa</th><th class="n">Contratos</th><th class="n">%</th><th style="width:30%"></th></tr></thead><tbody>';
  faixas.forEach(([l,a,b],i)=>{ const fr=nc.filter(r=>r.dias!=null&&r.dias>=a&&r.dias<=b), n=fr.length;
    const cor=["#21A550","#F4868A","#EC1C24","#9E1B1F"][i];
    h+='<tr><td'+(a>30&&n?' style="font-weight:600"':'')+'>'+l+'</td><td class="n">'+fmt(n)+'</td><td class="n">'+pct(n,nc.length)+'</td><td><div class="bar"><b style="width:'+(nc.length?n/nc.length*100:0)+'%;background:'+cor+'"></b></div></td></tr>';
    if(a>30) sintesesDe(fr).forEach(([s,q])=>{ h+='<tr><td style="padding-left:26px;color:var(--er-muted);font-size:12px">↳ '+esc(s)+'</td><td class="n" style="font-size:12px">'+fmt(q)+'</td><td class="n" style="font-size:12px;color:var(--er-muted)">'+pct(q,n)+'</td><td></td></tr>'; }); });
  h+='<tr><td>sem DataEntrada</td><td class="n">'+fmt(semEnt)+'</td><td class="n">'+pct(semEnt,nc.length)+'</td><td></td></tr>';
  h+='<tr class="tot"><td>No cartório</td><td class="n">'+fmt(nc.length)+'</td><td class="n">100,0%</td><td></td></tr>';
  h+='</tbody></table></div><div class="hint" style="margin-top:8px"><span class="chip late">'+fmt(venc)+'</span> com DataPrevisao já vencida.</div></div></div>';

  // ---- por empreendimento
  const emps={}; D.recs.forEach(r=>{ const e=emps[r.empCurto]||(emps[r.empCurto]={n:0,cart:r.cart,g:{}}); e.n++; e.g[r.grp]=(e.g[r.grp]||0)+1; });
  const ek=Object.keys(emps).sort((a,b)=>emps[b].n-emps[a].n);
  h+='<div class="er-sec"><h3>Por empreendimento <span class="r">'+fmt(ek.length)+' empreendimentos</span></h3><div class="tw" style="max-height:420px;overflow:auto"><table><thead><tr><th>Empreendimento</th><th class="n">Cart.</th>'+gcols.map(g=>'<th class="n"'+tip(g.nome)+'><span class="chip '+g.chip+'">'+esc(g.nome.split(" (")[0].replace("Com repasse · p/ recebermos","Repasse").replace("A entregar ao cartório","A entregar").replace("Outras fases ASSINADO","Outras"))+'</span></th>').join("")+'<th class="n">Total</th></tr></thead><tbody>';
  ek.forEach(k=>{ const e=emps[k]; h+='<tr><td>'+esc(k)+'</td><td class="n">'+esc(e.cart||"—")+'</td>'+gcols.map(g=>{ const n=e.g[g.id]||0; return '<td class="n'+(n?'':' z')+'">'+(n?fmt(n):"·")+'</td>'; }).join("")+'<td class="n"><b>'+fmt(e.n)+'</b></td></tr>'; });
  h+='</tbody></table></div></div>';

  // ---- lista
  h+='<div class="er-sec"><h3>Contratos <span class="r" id="listCount"></span></h3><div class="filters noprint">'
    +'<input type="search" id="fQ" placeholder="Buscar contrato, cliente, unidade, protocolo…" oninput="ER.renderList()">'
    +sel("fG","Grupo",GRUPOS.filter(g=>D.recs.some(r=>r.grp===g.id)).map(g=>[g.id,g.nome]))
    +sel("fF","Fase",[...new Set(D.recs.map(r=>r.fase))].sort((a,b)=>(FASE_ORD[a]??99)-(FASE_ORD[b]??99)).map(f=>[f,FASE_LBL[f]||f]))
    +sel("fS","Síntese",[...new Set(D.recs.map(r=>r.sint))].sort().map(s=>[s,(D.recs.find(r=>r.sint===s)||{}).sintRaw||"(sem síntese)"]))
    +sel("fC","Cartório",carts.map(c=>[c,c==="?"?"sem cartório":"Cartório "+c]))
    +sel("fR","Responsável",sups.map(s=>[s,s]))
    +'<label class="inl"><input type="checkbox" id="fV" onchange="ER.renderList()"> só previsão vencida</label>'
    +'<button class="btn sec sm" onclick="ER.clearFilters()">Limpar</button></div><div class="tw"><table class="list"><thead><tr>'
    +'<th>Contrato</th><th>Empreendimento</th><th>Unid.</th><th>Cliente</th><th>Grupo</th><th>Fase</th><th>Síntese</th><th class="n">Cart.</th><th>Resp.</th><th>Assinatura</th><th>Entrada</th><th class="n">Dias</th><th>Previsão</th><th>Protocolo</th><th>Registro</th><th>Observações</th>'
    +'</tr></thead><tbody id="listBody"></tbody></table></div><div class="more noprint"><button class="btn sec sm" id="btnMore" onclick="ER.LIST_LIMIT+=200;ER.renderList()">Mostrar mais 200</button><span class="hint" id="moreInfo"></span></div></div>';

  // ---- qualidade
  const sc=Object.keys(D.semCart), fo=Object.keys(D.faseOut);
  h+='<div class="er-sec"><h3>Qualidade da base <span class="r">v'+VERSAO+'</span></h3><div class="qual">'
    +'<div>Linhas lidas: <b>'+fmt(BASE.lidas)+'</b> · contratos únicos: <b>'+fmt(BASE.recs.length)+'</b>'+(BASE.dup?' · <span class="warn">'+fmt(BASE.dup)+' contratos repetidos (vale a 1ª linha)</span>':'')+' · na carteira: <b>'+fmt(D.carteira)+'</b></div>'
    +'<div style="margin-top:6px">REGISTRADO sem DataRetirada (entram na carteira): <b>'+fmt(D.recs.filter(r=>r.fase==="REGISTRADO"&&r.dtRet==null).length)+'</b></div>'
    +(fo.length?'<div class="warn" style="margin-top:6px">Fases sem regra (as ASSINADO… caem em "'+esc(G[REGRAS.assinado_sem_regra].nome)+'"): '+fo.map(f=>esc(f)+' ('+D.faseOut[f]+')').join(", ")+'</div>':'')
    +(sc.length?'<div style="margin-top:8px"><span class="warn">Empreendimentos sem cartório no mapa:</span> informe o nº do cartório (fica salvo neste navegador).<div class="ov">'
      +sc.sort().map(e=>'<span>'+esc(e)+' <span class="hint">('+D.semCart[e]+')</span></span><input type="number" min="1" value="'+esc(OVERRIDE[NK(e)]||"")+'" data-emp="'+esc(e)+'" onchange="ER.setOverride(this)">').join("")+'</div></div>'
      :'<div style="margin-top:6px">Todos os empreendimentos da carteira têm cartório no mapa.</div>')
    +'</div></div>';

  out.innerHTML=h;
  LIST_LIMIT=200; renderList();
  $id("btnExportList").disabled=false;
  $id("btnPdf").disabled=false;
}
function sel(id,lbl,opts){ return '<select id="'+id+'" onchange="ER.renderList()" aria-label="'+lbl+'"><option value="">'+lbl+': todos</option>'+opts.map(([v,t])=>'<option value="'+esc(v)+'">'+esc(t)+'</option>').join("")+'</select>'; }

let LIST_LIMIT=200;
function filtered(){
  const v=id=>{ const e=$id(id); return e?e.value:""; };
  const q=NK(v("fQ")), g=v("fG"), f=v("fF"), s=v("fS"), c=v("fC"), r=v("fR"), venc=($id("fV")||{}).checked;
  return DATA.recs.filter(x=>(!g||x.grp===g)&&(!f||x.fase===f)&&(!s||x.sint===s)&&(!c||(x.cart||"?")===c)&&(!r||(x.sup||"(sem)")===r)&&(!venc||x.prevVencida)
    &&(!q||NK([x.ctr,x.nome,x.unid,x.empCurto,x.protocolo,x.cca].join(" ")).includes(q)))
    .sort((a,b)=>(GRUPOS.findIndex(g=>g.id===a.grp)-GRUPOS.findIndex(g=>g.id===b.grp))||((b.dias??-1)-(a.dias??-1))||a.ctr.localeCompare(b.ctr));
}
function renderList(){
  const rs=filtered(), body=$id("listBody"); if(!body) return;
  body.innerHTML=rs.slice(0,LIST_LIMIT).map(x=>{ const g=G[x.grp];
    return '<tr><td><b>'+esc(x.ctr)+'</b></td><td>'+esc(x.empCurto)+'</td><td>'+esc(x.unid)+'</td><td>'+esc(x.nome)+'</td>'
      +'<td><span class="chip '+g.chip+'">'+esc(g.nome.split(" (")[0])+'</span></td><td>'+esc(x.faseRaw)+'</td><td>'+esc(x.sintRaw)+'</td>'
      +'<td class="n">'+esc(x.cart||"—")+'</td><td>'+esc(x.sup||"—")+'</td><td>'+dmy(x.dtAss)+'</td><td>'+dmy(x.dtEntrada)+'</td>'
      +'<td class="n">'+(x.dias==null?"":(x.dias>45?'<span class="chip late">'+x.dias+'</span>':x.dias))+'</td>'
      +'<td>'+(x.prevVencida?'<span class="chip late">'+dmy(x.dtPrev)+'</span>':dmy(x.dtPrev))+'</td><td>'+esc(x.protocolo)+'</td><td>'+dmy(x.dtRet)+'</td><td class="obs">'+esc(x.obs)+'</td></tr>';
  }).join("") || '<tr><td colspan="16" class="hint" style="padding:18px">Nenhum contrato com esses filtros.</td></tr>';
  $id("listCount").textContent=fmt(rs.length)+" de "+fmt(DATA.carteira)+" contratos";
  const more=$id("btnMore"); more.hidden = rs.length<=LIST_LIMIT;
  $id("moreInfo").textContent = rs.length>LIST_LIMIT ? "mostrando "+fmt(LIST_LIMIT)+" de "+fmt(rs.length) : "";
}
function clearFilters(){ ["fQ","fG","fF","fS","fC","fR"].forEach(id=>{ const e=$id(id); if(e) e.value=""; }); const v=$id("fV"); if(v) v.checked=false; renderList(); }

// ======================= AÇÕES =======================
function setMsg(t,ok){ const m=$id("msg"); m.textContent=t; m.className="msg "+(ok?"ok":"err"); }
function togglePaste(on){ $id("pasteBox").hidden=!on; if(on) $id("pasteArea").focus(); }
function refYM(){ return $id("refMonth").value; }
function run(){ compute(refYM()); render(); }
function onRef(){ if(BASE) run(); }
function setMeta(v){ const n=v===""?"":Math.max(0,Math.round(+v)); lsSet("registro.meta."+DATA.refYM,n); run(); }
function setOverride(inp){ const k=NK(inp.dataset.emp), v=T(inp.value); if(v) OVERRIDE[k]=v; else delete OVERRIDE[k]; lsSet(OV_KEY,OVERRIDE); run(); }
function load(rows,fonte){
  const bcA=BC_ARQ; BC_ARQ=null;
  try{ ingest(rows,fonte); run(); setMsg("Base carregada: "+fmt(BASE.recs.length)+" contratos lidos · "+fmt(DATA.carteira)+" na carteira.",true); togglePaste(false); BC_VISTA=false; if(bcA) bcGrava(bcA); }
  catch(e){ setMsg(e.message,false); }
}
function onPaste(){ const t=$id("pasteArea").value; if(!T(t)){ setMsg("Cole a extração antes de gerar.",false); return; } BC_ARQ={nome:"colagem.csv",buf:new TextEncoder().encode(t).buffer,data:bcDia(Date.now())}; load(parseDelimited(t),"colagem"); }
function onFile(inp){
  const f=inp.files&&inp.files[0]; if(!f) return; setMsg("Lendo "+f.name+"…",true);
  const rd=new FileReader();
  rd.onload=e=>{
    try{
      BC_ARQ={nome:f.name.replace(/\.txt$/i,".csv"),buf:e.target.result,data:bcDia(f.lastModified)};
      if(/\.(csv|txt)$/i.test(f.name)){ load(parseDelimited(new TextDecoder("utf-8").decode(e.target.result)),f.name); return; }
      const wb=XLSX.read(new Uint8Array(e.target.result),{type:"array",cellDates:true});
      // prefere a aba RELATORIO REGISTRO; senão, a 1ª aba com a linha de títulos
      const nomes=wb.SheetNames.slice().sort((a,b)=>(NK(b).includes("RELATORIO REGISTRO"))-(NK(a).includes("RELATORIO REGISTRO")));
      for(const n of nomes){
        const rows=XLSX.utils.sheet_to_json(wb.Sheets[n],{header:1,raw:true,defval:""});
        if(findHeader(rows)>=0){ load(rows,f.name+" › "+n); return; }
      }
      setMsg("Nenhuma aba com a extração (títulos Numero_Contrato_CRM e Fase).",false);
    }catch(err){ setMsg("Não consegui ler o arquivo: "+err.message,false); }
    finally{ inp.value=""; }
  };
  rd.readAsArrayBuffer(f);
}
function exportList(){
  if(!DATA) return;
  const rs=filtered().map(x=>({"Contrato":x.ctr,"Empreendimento":x.empCurto,"Bloco":x.bloco,"Unidade":x.unid,"Cliente":x.nome,"CCA":x.cca,
    "Grupo":G[x.grp].nome,"Fase":x.faseRaw,"Síntese":x.sintRaw,"Cartório":x.cart?+x.cart:"","Responsável (sugestão)":x.sup,"Resp. empreendimento":x.resp,
    "Data minuta":dmy(x.dtMinuta),"Data assinatura":dmy(x.dtAss),"Data entrada":dmy(x.dtEntrada),"Dias no cartório":x.dias??"",
    "Data previsão":dmy(x.dtPrev),"Previsão vencida":x.prevVencida?"Sim":"","Protocolo":x.protocolo,"Data registro (DataRetirada)":dmy(x.dtRet),
    "Data status":dmy(x.dtStatus),"Observações":x.obs}));
  const ws=XLSX.utils.json_to_sheet(rs); ws["!cols"]=Object.keys(rs[0]||{a:1}).map(k=>({wch:Math.min(40,Math.max(10,k.length+2))}));
  const wb=XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb,ws,"Contratos");
  const resumo=[["Esteira de Registro",""],["Referência",DATA.refYM],["Carteira",DATA.carteira],["Esteira",DATA.esteira],["Registrados no mês",DATA.registrados],
    ["Até aguardando registro",DATA.ateAguard],[G.CART.nome,DATA.noCart],[G.PRE.nome,DATA.pre],[G.REP.nome,DATA.rep],[G.FORA.nome,DATA.fora],
    ["Linhas exportadas (filtro atual)",rs.length],["Gerado em",new Date().toLocaleString("pt-BR")]];
  XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(resumo),"Resumo");
  const n=new Date(), p2=v=>String(v).padStart(2,"0");
  XLSX.writeFile(wb,"Esteira_Registro_"+DATA.refYM+"_v"+n.getFullYear()+p2(n.getMonth()+1)+p2(n.getDate())+"-"+p2(n.getHours())+p2(n.getMinutes())+".xlsx");
}
function sintesesDe(rs){ const m={}; rs.forEach(r=>{ const k=r.sintRaw||"(sem síntese)"; m[k]=(m[k]||0)+1; }); return Object.entries(m).sort((a,b)=>b[1]-a[1]); }
// ======================= PDF · A4 retrato (padrão executivo) =======================
const LOGO="data:image/png;base64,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";
const PCOR={REG:"#21A550",CART:"#EC1C24",PRE:"#F4868A",REP:"#9E1B1F",OUT:"#C2410C",FORA:"#A7ABB1"};
const PCURTO={REG:"Registrado",CART:"No cartório",PRE:"A entregar",REP:"Repasse",OUT:"Outras",FORA:"Distratos"};
const brP=(n,max,cor)=>'<div class="br"><b style="width:'+(max?Math.min(100,n/max*100):0)+'%;background:'+cor+'"></b></div>';
const zP=n=>n?'<td class="n">'+fmt(n)+'</td>':'<td class="n z">·</td>';
function chunk(a,n){ const r=[]; for(let i=0;i<a.length;i+=n) r.push(a.slice(i,i+n)); return r.length?r:[[]]; }

function pdfPaginas(){
  const D=DATA, [y,m]=D.refYM.split("-"), mes=MESES[+m-1]+" de "+y, pags=[];
  const meta=lsGet("registro.meta."+D.refYM,"");
  const grupos=GRUPOS.filter(g=>D.recs.some(r=>r.grp===g.id));
  const nG=id=>D.recs.filter(r=>r.grp===id).length;

  // ---------- 1 · visão geral
  const kp=(l,v,s,c,cls)=>'<div class="k" style="--c:'+c+'"><div class="l">'+l+'</div><div class="v er-num">'+v+'</div><div class="s '+(cls||'')+'">'+s+'</div></div>';
  const gapS=v=>meta===""?pct(v,D.carteira)+" da carteira":(v>=meta?'<b>meta batida</b> (+'+fmt(v-meta)+')':'faltam <b>'+fmt(meta-v)+'</b> p/ a meta');
  let c='<p class="lead">Carteira de <b>'+fmt(D.carteira)+'</b> contratos em '+mes+': <b>'+fmt(D.esteira)+'</b> na esteira e <b>'+fmt(D.fora)+'</b> distratos (ASSINADO · distrato/ação judicial). '
    +'<b>'+fmt(D.registrados)+'</b> registrados no mês ('+pct(D.registrados,D.carteira)+') e <b>'+fmt(D.ateAguard)+'</b> até aguardando registro ('+pct(D.ateAguard,D.carteira)+').'
    +(meta!==""?' Meta do mês: <b>'+fmt(meta)+'</b>.':'')+'</p>';
  c+='<div class="pk">'
    +kp("Carteira",fmt(D.carteira),"esteira <b>"+fmt(D.esteira)+"</b> · distratos <b>"+fmt(D.fora)+"</b>","#1A1416")
    +kp("Registrados no mês",fmt(D.registrados),gapS(D.registrados),PCOR.REG,meta===""?"":(D.registrados>=meta?"pos":"neg"))
    +kp("Até aguardando registro",fmt(D.ateAguard),gapS(D.ateAguard),"#17803F",meta===""?"":(D.ateAguard>=meta?"pos":"neg"))
    +kp("Meta do mês",meta===""?"—":fmt(meta),meta===""?"não informada":"registros em "+MESES[+m-1],"#EC1C24")
    +kp(esc(G.CART.nome),fmt(D.noCart),pct(D.noCart,D.carteira)+" da carteira",PCOR.CART)
    +kp(esc(G.PRE.nome),fmt(D.pre),pct(D.pre,D.carteira)+" da carteira",PCOR.PRE)
    +kp(esc(G.REP.nome),fmt(D.rep),pct(D.rep,D.carteira)+" da carteira",PCOR.REP)
    +kp(esc(G.FORA.nome),fmt(D.fora),pct(D.fora,D.carteira)+" da carteira",PCOR.FORA)+'</div>';
  c+='<div><div class="comp">'+grupos.map(g=>'<i style="width:'+(nG(g.id)/D.carteira*100)+'%;background:'+PCOR[g.id]+'"></i>').join("")+'</div>'
    +'<div class="leg">'+grupos.map(g=>'<span><i style="background:'+PCOR[g.id]+'"></i>'+esc(g.nome)+' · <b class="er-num">'+fmt(nG(g.id))+'</b> ('+pct(nG(g.id),D.carteira)+')</span>').join("")+'</div></div>';
  // resumo por grupo + tempo no cartório
  const maxG=Math.max(1,...grupos.map(g=>nG(g.id)));
  let t1='<h4>Carteira por grupo</h4><table><thead><tr><th>Grupo</th><th class="n">Contratos</th><th class="n">%</th><th></th></tr></thead><tbody>'
    +grupos.map(g=>'<tr class="g" style="--c:'+PCOR[g.id]+'"><td>'+esc(g.nome)+'</td><td class="n">'+fmt(nG(g.id))+'</td><td class="n">'+pct(nG(g.id),D.carteira)+'</td><td style="width:22mm">'+brP(nG(g.id),maxG,PCOR[g.id])+'</td></tr>').join("")
    +'<tr class="tot"><td>Carteira</td><td class="n">'+fmt(D.carteira)+'</td><td class="n">100,0%</td><td></td></tr></tbody></table>';
  const nc=D.recs.filter(r=>r.grp==="CART"), fx=[["até 15 dias",0,15,"#21A550"],["16 a 30 dias",16,30,"#F4868A"],["31 a 45 dias",31,45,"#EC1C24"],["mais de 45 dias",46,1e9,"#9E1B1F"]];
  const semE=nc.filter(r=>r.dias==null).length, venc=nc.filter(r=>r.prevVencida).length;
  let t2='<h4>Tempo no cartório <span>dias desde a entrada</span></h4><table><thead><tr><th>Faixa</th><th class="n">Contratos</th><th class="n">%</th><th></th></tr></thead><tbody>'
    +fx.map(([l,a,b,cor])=>{ const fr=nc.filter(r=>r.dias!=null&&r.dias>=a&&r.dias<=b), n=fr.length;
      return '<tr'+(a>30&&n?' class="fx"':'')+'><td>'+l+'</td><td class="n">'+fmt(n)+'</td><td class="n">'+pct(n,nc.length)+'</td><td style="width:22mm">'+brP(n,nc.length,cor)+'</td></tr>'
        +(a>30?sintesesDe(fr).map(([s,q])=>'<tr class="s"><td>'+esc(s)+'</td><td class="n">'+fmt(q)+'</td><td class="n pc">'+pct(q,n)+'</td><td></td></tr>').join(""):""); }).join("")
    +'<tr class="ref"><td>sem data de entrada</td><td class="n">'+fmt(semE)+'</td><td class="n">'+pct(semE,nc.length)+'</td><td></td></tr>'
    +'<tr class="tot"><td>No cartório</td><td class="n">'+fmt(nc.length)+'</td><td class="n">100,0%</td><td></td></tr></tbody></table>'
    +'<div class="nota">Acima de 30 dias: aberto por síntese (% dentro da faixa). Previsão vencida (DataPrevisao antes de hoje): <b>'+fmt(venc)+'</b>.</div>';
  c+='<div class="er-cols2"><div>'+t1+'</div><div>'+t2+'</div></div>';
  c+='<div class="nota">'+regrasResumo().filter(([k])=>k!==G.OUT.nome||D.out).map(([k,v])=>'<b>'+esc(k)+'</b>: '+esc(v)).join(' ')+'</div>';
  pags.push({sec:"Esteira de Registro · "+mes,tit:"Visão geral",corpo:c});

  // ---------- 2 · status do registro
  let s='<p class="lead">Grupo › fase › síntese. % sobre a carteira de <b>'+fmt(D.carteira)+'</b>; nas sínteses, % dentro da fase.</p><table><thead><tr><th>Status</th><th class="n">Contratos</th><th class="n">% carteira</th><th class="n">% da fase</th><th></th></tr></thead><tbody>';
  let acum=0;
  for(const g of grupos){
    const gr=D.recs.filter(r=>r.grp===g.id);
    s+='<tr class="g" style="--c:'+PCOR[g.id]+'"><td>'+esc(g.nome)+'</td><td class="n">'+fmt(gr.length)+'</td><td class="n">'+pct(gr.length,D.carteira)+'</td><td></td><td style="width:30mm">'+brP(gr.length,maxG,PCOR[g.id])+'</td></tr>';
    const fs={}; gr.forEach(r=>{ const f=fs[r.fase]||(fs[r.fase]={lbl:FASE_LBL[r.fase]||r.faseRaw,n:0,s:{}}); f.n++; (f.s[r.sint]=f.s[r.sint]||{lbl:r.sintRaw||"(sem síntese)",n:0}).n++; });
    Object.keys(fs).sort((a,b)=>(FASE_ORD[a]??99)-(FASE_ORD[b]??99)||fs[b].n-fs[a].n).forEach(k=>{ const f=fs[k];
      s+='<tr class="f"><td>'+esc(f.lbl)+'</td><td class="n">'+fmt(f.n)+'</td><td class="n">'+pct(f.n,D.carteira)+'</td><td></td><td></td></tr>';
      Object.values(f.s).sort((a,b)=>b.n-a.n).forEach(x=>{ s+='<tr class="s"><td>'+esc(x.lbl)+'</td><td class="n">'+fmt(x.n)+'</td><td class="n pc">'+pct(x.n,D.carteira)+'</td><td class="n">'+pct(x.n,f.n)+'</td><td></td></tr>'; });
    });
    if(g.bloco<9) acum+=gr.length;
    if(g.id==="CART") s+='<tr class="acc"><td>Contratos com registro (registrado + no cartório)</td><td class="n">'+fmt(acum)+'</td><td class="n">'+pct(acum,D.carteira)+'</td><td></td><td></td></tr>';
    if(g.id==="PRE") s+='<tr class="acc"><td>Acumulado até a entrega ao cartório</td><td class="n">'+fmt(acum)+'</td><td class="n">'+pct(acum,D.carteira)+'</td><td></td><td></td></tr>';
  }
  s+='<tr class="tot"><td>Total da esteira</td><td class="n">'+fmt(D.esteira)+'</td><td class="n">'+pct(D.esteira,D.carteira)+'</td><td></td><td></td></tr>'
    +'<tr class="tot"><td>Carteira (esteira + distratos)</td><td class="n">'+fmt(D.carteira)+'</td><td class="n">100,0%</td><td></td><td></td></tr></tbody></table>';
  pags.push({sec:"Esteira de Registro · "+mes,tit:"Status do registro",corpo:s});

  // ---------- 3 · por cartório
  const est=D.recs.filter(r=>r.grp!=="FORA");
  const carts=[...new Set(est.map(r=>r.cart||"?"))].sort((a,b)=>(a==="?")-(b==="?")||(+a)-(+b));
  const linhas=[];
  for(const g of grupos){ if(g.id==="FORA") continue;
    const gr=est.filter(r=>r.grp===g.id); linhas.push({cls:"g",cor:PCOR[g.id],lbl:g.nome,rs:gr});
    [...new Set(gr.map(r=>r.fase))].sort((a,b)=>(FASE_ORD[a]??99)-(FASE_ORD[b]??99)).forEach(f=>{
      const fr=gr.filter(r=>r.fase===f);
      if(g.id!=="REG"||f==="REGISTRADO") linhas.push({cls:"f",lbl:FASE_LBL[f]||fr[0].faseRaw,rs:fr});
      if(f==="REGISTRADO"||f==="ASSINADO-NO CARTORIO"){ const ss={}; fr.forEach(r=>(ss[r.sint]=ss[r.sint]||[]).push(r));
        Object.keys(ss).sort((a,b)=>ss[b].length-ss[a].length).forEach(k=>linhas.push({cls:"s",lbl:ss[k][0].sintRaw||"(sem síntese)",rs:ss[k]})); }
    });
  }
  let t='<p class="lead">Esteira de <b>'+fmt(est.length)+'</b> contratos (sem os distratos) por cartório. Cartório pelo empreendimento.</p>'
    +'<div class="mx"><table><colgroup><col style="width:56mm">'+carts.map(()=>'<col>').join("")+'<col style="width:11mm"></colgroup>'
    +'<thead><tr><th></th><th colspan="'+carts.length+'">Cartório</th><th></th></tr>'
    +'<tr><th>Status</th>'+carts.map(k=>'<th class="n">'+(k==="?"?"s/":esc(k))+'</th>').join("")+'<th class="n">Total</th></tr></thead><tbody>';
  linhas.forEach(L=>{ t+='<tr class="'+L.cls+'"'+(L.cor?' style="--c:'+L.cor+'"':'')+'><td>'+esc(L.lbl)+'</td>'+carts.map(k=>zP(L.rs.filter(r=>(r.cart||"?")===k).length)).join("")+'<td class="n"><b>'+fmt(L.rs.length)+'</b></td></tr>'; });
  t+='<tr class="tot"><td>Total da esteira</td>'+carts.map(k=>'<td class="n">'+fmt(est.filter(r=>(r.cart||"?")===k).length)+'</td>').join("")+'<td class="n">'+fmt(est.length)+'</td></tr>'
    +'<tr class="ref"><td>% da esteira</td>'+carts.map(k=>'<td class="n">'+pct(est.filter(r=>(r.cart||"?")===k).length,est.length)+'</td>').join("")+'<td class="n">100,0%</td></tr></tbody></table></div>';
  pags.push({sec:"Esteira de Registro · "+mes,tit:"Por cartório",corpo:t});

  // ---------- 4 · por empreendimento (quebra em folhas)
  const emps={}; D.recs.forEach(r=>{ const e=emps[r.empCurto]||(emps[r.empCurto]={n:0,cart:r.cart,g:{}}); e.n++; e.g[r.grp]=(e.g[r.grp]||0)+1; });
  const ek=Object.keys(emps).sort((a,b)=>emps[b].n-emps[a].n||a.localeCompare(b));
  const e='<p class="lead"><b>'+fmt(ek.length)+'</b> empreendimentos na carteira, do maior para o menor.</p>'
    +'<table><thead><tr><th>Empreendimento</th><th class="n">Cart.</th>'+grupos.map(g=>'<th class="n">'+PCURTO[g.id]+'</th>').join("")+'<th class="n">Total</th><th class="n">%</th></tr></thead><tbody>'
    +ek.map(k=>{ const x=emps[k]; return '<tr><td>'+esc(k)+'</td><td class="n">'+esc(x.cart||"—")+'</td>'+grupos.map(g=>zP(x.g[g.id]||0)).join("")+'<td class="n"><b>'+fmt(x.n)+'</b></td><td class="n pc">'+pct(x.n,D.carteira)+'</td></tr>'; }).join("")
    +'<tr class="tot"><td>Carteira</td><td></td>'+grupos.map(g=>'<td class="n">'+fmt(nG(g.id))+'</td>').join("")+'<td class="n">'+fmt(D.carteira)+'</td><td class="n">100,0%</td></tr>'
    +'</tbody></table>';
  pags.push({sec:"Esteira de Registro · "+mes,tit:"Por empreendimento",corpo:e,split:true});

  return pags;
}
function buildPdf(){
  if(!DATA) return false;
  const pags=pdfPaginas(), d=new Date();
  const fonte=BASE.fonte.length>48?BASE.fonte.slice(0,46)+"…":BASE.fonte;
  const rod="Esteira de Registro · base "+fonte+" · gerado "+d.toLocaleDateString("pt-BR")+" "+d.toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"});
  const box=$id("pdoc");
  box.innerHTML=pags.map(p=>'<section class="folha'+(p.split?' split':'')+'"><header class="er-cab"><div class="marca"><img src="'+LOGO+'" alt="Metrocasa"><span>REGISTROS — NYCOLLE DE MELLO JOSE JOAQUIM</span></div>'
    +'<div class="tit"><div class="er-sec">'+esc(p.sec)+'</div><h2>'+esc(p.tit)+'</h2></div></header><div class="corpo">'+p.corpo+'</div>'
    +'<footer class="er-rod"><span>'+esc(rod)+'</span><span class="pg"></span></footer></section>').join("");
  box.classList.add("medir");
  // vaza = último bloco passa do fim do corpo (6px de folga p/ a impressão) ou largura estourada
  const vaza=c=>{ const u=c.lastElementChild; return (!!u && u.getBoundingClientRect().bottom>c.getBoundingClientRect().bottom-6) || c.scrollWidth>c.clientWidth+1; };
  // tabelas longas: continua em nova folha (o cabeçalho da tabela se repete)
  for(let i=0;i<box.children.length && i<40;i++){
    const f=box.children[i], c=f.querySelector(".corpo");
    if(!f.classList.contains("split")||!vaza(c)) continue;
    const nf=f.cloneNode(true), tb=f.querySelector("tbody"), ntb=nf.querySelector("tbody");
    nf.querySelectorAll(".lead").forEach(x=>x.remove()); ntb.innerHTML="";
    nf.querySelector("h2").textContent+=" (continuação)";
    for(let g=0; g<2000 && vaza(c) && tb.rows.length>1; g++) ntb.insertBefore(tb.rows[tb.rows.length-1], ntb.firstChild);
    if(!ntb.rows.length) continue; // nada a mover: não cria folha vazia
    f.after(nf);
  }
  // demais folhas: mais densas se vazarem (nunca abaixo de 6,6pt)
  [...box.children].forEach(f=>{ const c=f.querySelector(".corpo"); if(f.classList.contains("split")) return;
    if(vaza(c)) f.classList.add("dense");
    if(vaza(c)){ f.classList.remove("dense"); f.classList.add("dense2"); }
  });
  const fs=[...box.children], tot=fs.length;
  fs.forEach((f,i)=>{ f.querySelector(".pg").textContent=(i+1)+" / "+tot; });
  const vazou=fs.filter(f=>vaza(f.querySelector(".corpo"))).length;
  box.classList.remove("medir");
  return {paginas:tot, vazou};
}
let TITULO_ORIG=document.title;
async function gerarPdf(){
  if(!DATA) return;
  try{ await document.fonts.ready; }catch(e){}
  const r=buildPdf();
  const n=new Date(), p2=v=>String(v).padStart(2,"0");
  TITULO_ORIG=document.title;
  document.title="Esteira_Registro_"+DATA.refYM+"_v"+n.getFullYear()+p2(n.getMonth()+1)+p2(n.getDate())+"-"+p2(n.getHours())+p2(n.getMinutes());
  setMsg("PDF com "+r.paginas+" páginas: escolha Salvar como PDF.",true);
  document.body.classList.add('er-prt');window.print();
}
window.addEventListener("beforeprint",()=>{ if(!RAIZ.offsetParent) return; document.body.classList.add('er-prt'); if(DATA && !$id("pdoc").innerHTML) buildPdf(); });
window.addEventListener("afterprint",()=>{ if(!document.body.classList.contains('er-prt')) return; document.body.classList.remove('er-prt'); document.title=TITULO_ORIG; });

(function init(){ const d=new Date(); $id("refMonth").value=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0"); })();

// ======================= BASE CENTRAL =======================
const BC_FONTE="registro";
let BC_CARGA=null, BC_ARQ=null, BC_VISTA=false, BC_LENDO=false;
const bcDia=t=>{ const d=new Date(Math.min(t||Date.now(),Date.now())); return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); };
const bcQuando=s=>s?s.slice(8,10)+"/"+s.slice(5,7)+" às "+s.slice(11,16):"";
function bcAviso(t,cls){ const m=$id("bcMsg"); if(m){ m.textContent=t||""; m.className="msg "+(cls||""); } }
async function bcAbre(){
  const f=CTX.fonte(BC_FONTE); if(!f||!f.carga||f.carga===BC_CARGA||BC_LENDO) return;
  if(BASE && !BC_VISTA) return;        // há um arquivo deste computador na tela: não troca sozinha
  BC_LENDO=true; bcAviso("Abrindo o relatório gravado na Base Central…");
  try{
    const m=await CTX.linhas(BC_FONTE,null,(n,t)=>bcAviso("Abrindo o relatório gravado na Base Central… "+Math.round(100*n/Math.max(t,1))+"%"));
    if(!m){ bcAviso(""); return; }
    ingest([m.rotulos].concat(m.rows), m.arquivo+" › Base Central");
    if(m.em) BASE.carregada=new Date(m.em);
    BC_CARGA=m.carga; BC_VISTA=true; run();
    setMsg("Base carregada: "+fmt(BASE.recs.length)+" contratos lidos · "+fmt(DATA.carteira)+" na carteira.",true);
    bcAviso("Relatório da Base Central · gravado em "+bcQuando(m.em)+" por "+String(m.por||"").split("@")[0],"ok");
  }catch(e){ bcAviso("Não deu para abrir o relatório da Base Central: "+e.message,"err"); }
  finally{ BC_LENDO=false; }
}
async function bcGrava(a,forcar){
  const f=CTX.fonte(BC_FONTE);
  if(!f||!f.pode){ bcAviso("Lido só neste navegador. Para gravar na Base Central (e todo mundo ver), peça o papel de editor da Esteira de Registro.","err"); return; }
  bcAviso("Gravando na Base Central…");
  try{
    const r=await CTX.gravaBase(BC_FONTE,a,{forcar:!!forcar,prog:(p,t)=>bcAviso(t+"… "+Math.round(p)+"%")});
    if(r.ok&&r.mesmo){ BC_CARGA=f.carga; BC_VISTA=true; bcAviso("Este arquivo é o mesmo que já está gravado na Base Central.","ok"); return; }
    if(!r.ok&&r.motivo==="queda"){
      if(confirm("O relatório novo tem "+fmt(r.n)+" linhas; o gravado na Base Central tem "+fmt(r.ant)+". Gravar mesmo assim?")) return bcGrava(a,true);
      bcAviso("Lido só neste navegador: não foi gravado na Base Central (tem menos linhas que o atual).","err"); return; }
    if(!r.ok&&r.motivo==="nao_reconhecido"){ bcAviso("Lido só neste navegador: o arquivo não tem as colunas do relatório de registro, então não foi gravado na Base Central.","err"); return; }
    if(!r.ok){ bcAviso("Lido só neste navegador: sem permissão para gravar na Base Central.","err"); return; }
    BC_CARGA=r.carga; BC_VISTA=true;
    bcAviso("Gravado na Base Central: "+fmt(r.linhas)+" linhas. Quem abrir a esteira já vê este relatório.","ok");
  }catch(e){ bcAviso("Lido só neste navegador: não gravou na Base Central ("+e.message+").","err"); }
}

// ======================= REGRAS (Base Central, 11/12/2026) =======================
// O que conta em cada parte da esteira fica gravado na Base Central (base.regras, área esteira-registro).
// Todo mundo que abre a esteira lê; só o admin da esteira (ou admin geral) grava. Sem nada gravado vale REGRAS_PADRAO.
// Este trecho é juntado ao módulo por build_esteira_registro.py (funções e variáveis do template estão no mesmo escopo).
const RG_AREA="esteira-registro";
let RG={srv:null, base:null, rasc:null, aberta:false, erro:"", novaFase:"", novaFaseGrp:"REP", novaSint:""};
const rgCopia=o=>JSON.parse(JSON.stringify(o));
const rgQuando=s=>s?s.slice(8,10)+"/"+s.slice(5,7)+"/"+s.slice(2,4)+" às "+s.slice(11,16):"";
const rgPor=s=>String(s||"").split("@")[0];
const rgPode=()=>!!(RG.srv&&RG.srv.pode_editar);
const rgSujo=()=>!!RG.rasc&&JSON.stringify(RG.rasc)!==JSON.stringify(RG.base);

async function rgCarrega(){
  try{
    const r=await CTX.rpc("bc_regras_ler",{p_area:RG_AREA});
    RG.srv=r; RG.erro="";
    aplicaRegras(r.regras||null);
  }catch(e){ RG.erro=e.message; aplicaRegras(null); }
  RG.base=rgCopia(REGRAS); RG.rasc=rgCopia(REGRAS);
  if(BASE) run();
  if(RG.aberta) rgRender();
}
function abreRegras(){
  RG.aberta=true; if(!RG.rasc){ RG.base=rgCopia(REGRAS); RG.rasc=rgCopia(REGRAS); }
  $id("regrasBox").hidden=false; RAIZ.querySelector(".er-page").hidden=true; togglePaste(false);
  rgRender(); RAIZ.querySelector("#regrasBox").scrollIntoView({block:"start"});
}
function fechaRegras(){
  if(rgSujo()&&!confirm("Há alterações nas regras que não foram gravadas. Sair e descartar?")) return;
  if(RG.base) RG.rasc=rgCopia(RG.base);
  RG.aberta=false; $id("regrasBox").hidden=true; RAIZ.querySelector(".er-page").hidden=false;
}

// conta a carteira com as regras R (sem mexer na tela): devolve os números de cada parte
function rgConta(R){
  if(!BASE) return null;
  const guarda=rgCopia(REGRAS), ym=refYM();
  aplicaRegras(R); const D=compute(ym);
  const n={carteira:D.carteira, registrados:D.registrados, ateAguard:D.ateAguard};
  GRUPOS.forEach(g=>{ n[g.id]=D.recs.filter(r=>r.grp===g.id).length; });
  const semRegra=Object.assign({},D.faseOut);
  aplicaRegras(guarda); compute(ym);
  return {n, semRegra};
}
// texto das regras do rascunho (usa as funções do template com as regras aplicadas por um instante)
function rgTextos(R){ const guarda=rgCopia(REGRAS); aplicaRegras(R); const t=regrasResumo(), g={}; GRUPOS.forEach(x=>{ g[x.id]={nome:x.nome,regra:regraGrupo(x.id)}; }); aplicaRegras(guarda); return {t,g}; }

function rgSet(caminho,v){
  if(!rgPode()) return;
  const p=caminho.split("."); let o=RG.rasc; for(let i=0;i<p.length-1;i++) o=o[p[i]]=o[p[i]]||{};
  o[p[p.length-1]]=v; rgRenderVivo();
}
function rgFaseGrupo(i,g){ if(!rgPode()) return; RG.rasc.fases[i].grupo=g; rgRender(); }
function rgFaseTira(i){ if(!rgPode()) return; RG.rasc.fases.splice(i,1); rgRender(); }
function rgFaseSobe(i){ if(!rgPode()||i<1) return; const f=RG.rasc.fases; [f[i-1],f[i]]=[f[i],f[i-1]]; rgRender(); }
function rgFasePoe(nome,grupo){
  if(!rgPode()) return; nome=T(nome).toUpperCase(); if(!nome) return;
  if(RG.rasc.fases.some(f=>NK(f.fase)===NK(nome))){ CTX.toast("Essa fase já tem regra.",true); return; }
  RG.rasc.fases.push({fase:nome,grupo:G[grupo]?grupo:"OUT"}); RG.novaFase=""; rgRender();
}
function rgAAGrupo(id,on){ if(!rgPode()) return; const a=RG.rasc.ate_aguardando; a.grupos=(a.grupos||[]).filter(x=>x!==id).concat(on?[id]:[]); rgRender(); }
function rgAASint(s,on){ if(!rgPode()) return; const a=RG.rasc.ate_aguardando; a.sinteses=(a.sinteses||[]).filter(x=>NK(x)!==NK(s)).concat(on?[T(s).toUpperCase()]:[]); rgRender(); }
function rgAASintPoe(s){ if(!T(s)) return; RG.novaSint=""; rgAASint(s,true); }
function rgPadrao(){ if(!rgPode()) return; if(!confirm("Trocar o rascunho pelas regras padrão do código? Nada é gravado até você clicar em Gravar regras.")) return; RG.rasc=rgCopia(aplicaRegras(null)); aplicaRegras(RG.base); rgRender(); }
function rgDescarta(){ RG.rasc=rgCopia(RG.base); rgRender(); }
async function rgVersao(v){
  try{ const r=await CTX.rpc("bc_regras_versao",{p_area:RG_AREA,p_versao:v}); if(!r) return;
    const guarda=rgCopia(REGRAS); RG.rasc=rgCopia(aplicaRegras(r)); aplicaRegras(guarda);
    rgRender(); CTX.toast("Versão "+v+" aberta no rascunho. Para voltar a ela, clique em <b>Gravar regras</b>.");
  }catch(e){ CTX.toast("Não deu para abrir a versão: "+esc(e.message),true); }
}
async function rgGrava(){
  if(!rgPode()||!rgSujo()) return;
  const motivo=T(($id("rgMotivo")||{}).value);
  if(!motivo){ CTX.toast("Escreva em uma linha o motivo da mudança (fica no histórico).",true); $id("rgMotivo").focus(); return; }
  const b=$id("rgGravar"); b.disabled=true; b.textContent='Gravando…';
  try{
    const r=await CTX.rpc("bc_regras_salvar",{p_area:RG_AREA,p_regras:RG.rasc,p_versao:(RG.srv&&RG.srv.versao)||0,p_motivo:motivo});
    await rgCarrega(); CTX.toast("<b>Regras gravadas</b> · versão "+r.versao+". A esteira já conta com elas para todo mundo.");
  }catch(e){
    b.disabled=false; b.textContent='Gravar regras';
    CTX.toast(/conflito/.test(e.message)?"Outra pessoa gravou as regras enquanto você editava. Recarregue a página e refaça a mudança.":"Não gravou: "+esc(e.message),true);
  }
}

// partes que mudam enquanto a pessoa digita (sem redesenhar os campos)
function rgRenderVivo(){
  const a=$id("rgResumo"); if(a) a.innerHTML=rgResumoHtml();
  const d=$id("rgDif"); if(d) d.innerHTML=rgDifHtml();
  const g=$id("rgGravar"); if(g) g.disabled=!rgSujo();
  const s=$id("rgSujo"); if(s) s.hidden=!rgSujo();
}
function rgResumoHtml(){
  const {t}=rgTextos(RG.rasc), R=RG.rasc;
  const oque=k=>{ const g=GRUPOS.find(x=>x.nome===k||x.nome+" no mês"===k); return g?T(R.grupos[g.id].regra):""; };
  return '<table class="rg-tab"><thead><tr><th style="width:24%">Número</th><th>Como é contado</th><th style="width:34%">O que significa</th></tr></thead><tbody>'
    +t.map(([k,v])=>'<tr><td><b>'+esc(k)+'</b></td><td>'+esc(v)+'</td><td class="mini">'+esc(oque(k)||(k==="Carteira"?"Todos os contratos da divisão no mês: a esteira mais os distratos.":k==="Até aguardando registro"?"O que já está registrado ou só esperando o cartório registrar.":""))+'</td></tr>').join("")
    +'</tbody></table>'+(T(R.notas)?'<div class="rg-nota"><b>Anotações</b><div>'+esc(R.notas).replace(/\n/g,"<br>")+'</div></div>':'');
}
function rgDifHtml(){
  if(!BASE) return '<div class="mini">Abra um relatório de registro para ver quantos contratos cada regra pega.</div>';
  const a=rgConta(RG.base), b=rgConta(RG.rasc); if(!a||!b) return "";
  const nomes=rgTextos(RG.rasc).g;
  const L=[["Carteira","carteira"],[nomes.REG.nome+" no mês","registrados"],["Até aguardando registro","ateAguard"]].concat(GRUPOS.filter(g=>g.id!=="REG").map(g=>[nomes[g.id].nome,g.id]));
  const mudou=L.some(([,k])=>a.n[k]!==b.n[k]);
  return '<table class="rg-tab"><thead><tr><th>Número</th><th class="n">Regras gravadas</th><th class="n">Com o rascunho</th><th class="n">Diferença</th></tr></thead><tbody>'
    +L.map(([l,k])=>{ const x=a.n[k], y=b.n[k], d=y-x; return '<tr'+(d?' class="rg-mud"':'')+'><td>'+esc(l)+'</td><td class="n">'+fmt(x)+'</td><td class="n"><b>'+fmt(y)+'</b></td><td class="n">'+(d?(d>0?"+":"")+fmt(d):"·")+'</td></tr>'; }).join("")
    +'</tbody></table><div class="mini" style="margin-top:6px">Mês de referência '+esc(refYM())+' · relatório '+esc(BASE.fonte)+(mudou?'':' · o rascunho conta igual às regras gravadas')+'</div>';
}

function rgRender(){
  const box=$id("regrasBox"); if(!box) return;
  const R=RG.rasc, pode=rgPode(), dis=pode?"":" disabled", S=RG.srv;
  const optG=(sel,semFora)=>GRUPOS.filter(g=>!semFora||g.id!=="FORA").map(g=>'<option value="'+g.id+'"'+(g.id===sel?" selected":"")+'>'+esc(T(R.grupos[g.id].nome)||g.nome)+'</option>').join("");
  // contratos por fase em toda a base (não só na carteira)
  const porFase={}, rotulo={};
  (BASE?BASE.recs:[]).forEach(r=>{ porFase[r.fase]=(porFase[r.fase]||0)+1; if(!rotulo[r.fase]) rotulo[r.fase]=r.faseRaw; });
  const comRegra=new Set(R.fases.map(f=>NK(f.fase)));
  // só as ASSINADO… importam: as outras fases sem regra (DISTRATO, VENDA DIRETA…) ficam fora da carteira, como deve ser
  const semRegra=Object.keys(porFase).filter(k=>k.indexOf("ASSINADO")===0&&!comRegra.has(k)).sort((a,b)=>porFase[b]-porFase[a]);
  // sínteses do grupo escolhido para "até aguardando" (como estão na base) + as já marcadas
  const AA=R.ate_aguardando, gS=AA.grupo_sinteses, fGrp=Object.fromEntries(R.fases.map(f=>[NK(f.fase),f.grupo]));
  const sints={}; (BASE?BASE.recs:[]).forEach(r=>{ if(fGrp[r.fase]===gS){ const k=r.sint||""; (sints[k]=sints[k]||{lbl:r.sintRaw||"(sem síntese)",n:0}).n++; } });
  (AA.sinteses||[]).forEach(s=>{ const k=NK(s); if(!sints[k]) sints[k]={lbl:s,n:0}; });
  const marc=new Set((AA.sinteses||[]).map(NK));
  RG.semLista=semRegra.map(k=>[rotulo[k],k.indexOf("ASSINADO")===0?R.assinado_sem_regra:"OUT"]);
  const sintOrd=Object.entries(sints).sort((a,b)=>marc.has(b[0])-marc.has(a[0])||b[1].n-a[1].n); RG.sintLista=sintOrd.map(([,s])=>s.lbl);

  let h='<div class="rg-cab"><div><h2>Regras da esteira</h2>'
    +'<p>O que conta em cada parte da esteira. Vale para todo mundo que abre a Esteira de Registro, na tela, no PDF e no Excel.</p>'
    +'<div class="mini">'+(RG.erro?'<span class="rg-err">Não deu para ler as regras da Base Central ('+esc(RG.erro)+'): valendo o padrão do código.</span>'
      :S&&S.versao?'Versão <b>'+S.versao+'</b> · gravada por '+esc(rgPor(S.por))+' em '+rgQuando(S.em):'Valendo o padrão do código (nada gravado ainda).')+'</div></div>'
    +'<div class="acoes"><button class="btn sec" onclick="ER.fechaRegras()">Voltar para a esteira</button></div></div>';
  if(!pode) h+='<div class="aviso">Você pode ler as regras. Para mudar, é preciso ser admin da Esteira de Registro (Base Central › Pessoas e acessos).</div>';

  h+='<section class="rg-sec"><h3>Como cada número é contado <span class="rg-sujo" id="rgSujo"'+(rgSujo()?'':' hidden')+'>rascunho com alterações não gravadas</span></h3><div id="rgResumo">'+rgResumoHtml()+'</div></section>';

  // ---- grupos
  h+='<section class="rg-sec"><h3>Grupos <span class="mini">nome que aparece na tela e o que ele significa</span></h3><div class="rg-grupos">'
    +GRUPOS.map(g=>'<div class="rg-g" style="--c:'+g.cor+'"><label>Nome<input value="'+esc(R.grupos[g.id].nome)+'"'+dis+' oninput="ER.rgSet(\'grupos.'+g.id+'.nome\',this.value)"></label>'
      +'<label>O que significa<textarea rows="2"'+dis+' oninput="ER.rgSet(\'grupos.'+g.id+'.regra\',this.value)">'+esc(R.grupos[g.id].regra)+'</textarea></label>'
      +'<div class="mini">'+esc(regraGrupoDe(R,g.id))+'</div></div>').join("")+'</div></section>';

  // ---- fases
  h+='<section class="rg-sec"><h3>Fases → grupo <span class="mini">a fase como vem no relatório de registro; a ordem é a das tabelas</span></h3>'
    +'<table class="rg-tab"><thead><tr><th>Fase</th><th style="width:30%">Vai para o grupo</th><th class="n" style="width:14%">Contratos na base</th><th style="width:96px"></th></tr></thead><tbody>'
    +R.fases.map((f,i)=>'<tr><td><b>'+esc(f.fase)+'</b></td><td><select'+dis+' onchange="ER.rgFaseGrupo('+i+',this.value)">'+optG(f.grupo)+'</select></td><td class="n">'+(BASE?fmt(porFase[NK(f.fase)]||0):"—")+'</td>'
      +'<td class="rg-bt">'+(pode?(i?'<button class="btn sec sm" title="Subir" onclick="ER.rgFaseSobe('+i+')">↑</button>':'')+'<button class="btn sec sm" title="Tirar a regra desta fase" onclick="ER.rgFaseTira('+i+')">✕</button>':'')+'</td></tr>').join("")
    +'</tbody></table>'
    +'<div class="rg-linha"><label>Fase que começa com ASSINADO e não está na lista vai para <select'+dis+' onchange="ER.rgSet(\'assinado_sem_regra\',this.value);ER.rgRender()">'+optG(R.assinado_sem_regra)+'</select></label></div>'
    +'<div class="rg-linha mini">Fase que não começa com ASSINADO e não está na lista (DISTRATO, VENDA DIRETA, NEGOCIAÇÃO…) fica fora da carteira.</div>'
    +(semRegra.length?'<div class="rg-sem"><b>Fases ASSINADO… que aparecem no relatório e não têm regra (hoje caem em "'+esc(T(R.grupos[R.assinado_sem_regra].nome))+'")</b>'+semRegra.map((k,i)=>'<span class="rg-chip">'+esc(rotulo[k])+' <i>'+fmt(porFase[k])+'</i>'+(pode?' <button class="btn sec sm" onclick="ER.rgFasePoeSem('+i+')">+ regra</button>':'')+'</span>').join("")+'</div>':'')
    +(pode?'<div class="rg-linha"><label>Nova fase <input id="rgNovaFase" placeholder="ex.: ASSINADO - COM VENDEDOR" value="'+esc(RG.novaFase)+'" oninput="ER.rgNota(\'novaFase\',this.value)"></label>'
      +'<label>grupo <select onchange="ER.rgNota(\'novaFaseGrp\',this.value)">'+optG(RG.novaFaseGrp)+'</select></label><button class="btn sec" onclick="ER.rgFasePoe(ER.$id(\'rgNovaFase\').value,ER.RG_GRP())">Adicionar</button></div>':'')
    +'</section>';

  // ---- carteira
  h+='<section class="rg-sec"><h3>Quem entra na carteira <span class="mini">contratos da divisão no mês de referência</span></h3>'
    +'<div class="rg-linha">Fases que começam com ASSINADO: <b>sempre</b> entram.</div>'
    +["REGISTRADO","FINALIZADO"].map(k=>'<div class="rg-linha"><label>'+k+' entra quando <select'+dis+' onchange="ER.rgSet(\'carteira.'+k+'\',this.value);ER.rgRender()">'
      +Object.entries(CART_OPC).map(([v,t])=>'<option value="'+v+'"'+(R.carteira[k]===v?" selected":"")+'>'+esc(t)+'</option>').join("")+'</select></label></div>').join("")
    +'</section>';

  // ---- até aguardando registro
  h+='<section class="rg-sec"><h3>Até aguardando registro</h3>'
    +'<div class="rg-linha">Conta o grupo inteiro: '+GRUPOS.map(g=>'<label class="rg-ck"><input type="checkbox"'+dis+((AA.grupos||[]).includes(g.id)?" checked":"")+' onchange="ER.rgAAGrupo(\''+g.id+'\',this.checked)"> '+esc(T(R.grupos[g.id].nome)||g.nome)+'</label>').join("")+'</div>'
    +'<div class="rg-linha"><label>e, dentro de <select'+dis+' onchange="ER.rgSet(\'ate_aguardando.grupo_sinteses\',this.value);ER.rgRender()">'+optG(gS)+'</select></label>, só as sínteses marcadas:</div>'
    +'<div class="rg-sints">'+sintOrd.map(([k,s],i)=>'<label class="rg-ck'+(marc.has(k)?" on":"")+'"><input type="checkbox"'+dis+(marc.has(k)?" checked":"")+' onchange="ER.rgAASintI('+i+',this.checked)"> '+esc(s.lbl)+(BASE?' <i>'+fmt(s.n)+'</i>':'')+'</label>').join("")+'</div>'
    +(pode?'<div class="rg-linha"><label>Outra síntese <input id="rgNovaSint" placeholder="como vem no relatório" value="'+esc(RG.novaSint)+'" oninput="ER.rgNota(\'novaSint\',this.value)"></label><button class="btn sec" onclick="ER.rgAASintPoe(ER.$id(\'rgNovaSint\').value)">Marcar</button></div>':'')
    +'</section>';

  // ---- anotações
  h+='<section class="rg-sec"><h3>Anotações <span class="mini">combinados, exceções, de onde veio cada regra</span></h3>'
    +'<textarea class="rg-notas" rows="4"'+dis+' placeholder="Ex.: COM VENDEDOR conta como repasse desde 11/12/2026 (pedido do Pedro)." oninput="ER.rgSet(\'notas\',this.value)">'+esc(R.notas)+'</textarea></section>';

  // ---- efeito + gravar
  h+='<section class="rg-sec"><h3>Efeito no relatório aberto</h3><div id="rgDif">'+rgDifHtml()+'</div>'
    +(pode?'<div class="rg-grava"><label>Motivo da mudança <input id="rgMotivo" placeholder="uma linha, fica no histórico"></label>'
      +'<button class="btn" id="rgGravar" onclick="ER.rgGrava()"'+(rgSujo()?'':' disabled')+'>Gravar regras</button>'
      +'<button class="btn sec" onclick="ER.rgDescarta()">Descartar alterações</button><button class="btn sec" onclick="ER.rgPadrao()">Voltar ao padrão</button></div>':'')
    +'</section>';

  // ---- histórico
  const H=(S&&S.hist)||[];
  h+='<section class="rg-sec"><h3>Histórico <span class="mini">cada gravação fica guardada</span></h3>'
    +(H.length?'<table class="rg-tab"><thead><tr><th>Versão</th><th>Quando</th><th>Quem</th><th>Motivo</th><th></th></tr></thead><tbody>'
      +H.map(x=>'<tr><td>'+x.versao+'</td><td>'+rgQuando(x.em)+'</td><td>'+esc(rgPor(x.por))+'</td><td>'+esc(x.motivo||"")+'</td><td class="rg-bt"><button class="btn sec sm" onclick="ER.rgVersao('+x.versao+')">Abrir no rascunho</button></td></tr>').join("")
      +'</tbody></table>':'<div class="mini">Nenhuma gravação ainda: valendo o padrão do código (11/12/2026).</div>')+'</section>';
  box.innerHTML=h;
}
function rgNota(k,v){ RG[k]=v; }
function RG_GRP(){ return RG.novaFaseGrp; }
function regraGrupoDe(R,id){ const guarda=rgCopia(REGRAS); aplicaRegras(R); const t=regraGrupo(id); aplicaRegras(guarda); return t; }
function rgFasePoeSem(i){ const x=(RG.semLista||[])[i]; if(x) rgFasePoe(x[0],x[1]); }
function rgAASintI(i,on){ const s=(RG.sintLista||[])[i]; if(s!=null) rgAASint(s,on); }

Object.assign(ER,{$id,RG_GRP,abreRegras,bcAbre,bcGrava,buildPdf,clearFilters,compute,exportList,fechaRegras,gerarPdf,ingest,onFile,onPaste,onRef,renderList,rgAAGrupo,rgAASintI,rgAASintPoe,rgDescarta,rgFaseGrupo,rgFasePoe,rgFasePoeSem,rgFaseSobe,rgFaseTira,rgGrava,rgNota,rgPadrao,rgRender,rgSet,rgVersao,setMeta,setOverride,togglePaste});
Object.defineProperty(ER,'LIST_LIMIT',{get:()=>LIST_LIMIT,set:v=>{LIST_LIMIT=v}});
Object.defineProperty(ER,'DATA',{get:()=>DATA});Object.defineProperty(ER,'BASE',{get:()=>BASE});
CTX.titulo('Esteira de Registro');
rgCarrega();
bcAbre();
return {ir(){},aoMostrar(){bcAbre()},telas:{}};
})();
}};

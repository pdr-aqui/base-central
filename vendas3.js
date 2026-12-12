/* Base Central · aba Vendas · fase 3 do DASHBOARD do Power BI (12/12/2026)
   Planejado ... BI 12 Planejado e realizado + recebimento de entrada da carteira (página 1)
   Custos ...... BI 13 Custos comercial + 24 Centro de custos (só administradores)
   Parceria .... BI 11 Parceria CRM
   Dados: public.bc_vendas_planilha(aba) (patch_2026-12-12_vendas_fase3.sql), das planilhas do BI que o Apps Script
   PlanilhasBI.gs sobe de hora em hora. Usa vfGraf/VF_VAZIO de vendas.js e v2Tab/v2Barras/v2Grupos/v2Seg/v2Soma de vendas2.js. */
'use strict';
const V3={P:{},em:{},seq:{},f:{},ano:{},par:'brutas',todosAnos:false};
const V3_ABAS={planejado:'Planejado',custos:'Custos',parceria:'Parceria'};
const V3_DESC={
  planejado:'Indicadores do mês da planilha do planejamento (página 12 do BI), com a conferência do que a Base Central calcula da base de vendas, do movfin e da ETV.',
  custos:'Custo comercial por mês e por área sobre o VGV (página 13 do BI) e o centro de custos de cada diretoria (página 24). Só administradores.',
  parceria:'Agendamentos e visitas das imobiliárias parceiras (página 11 do BI): realizadas, assinaturas, gerentes, coordenadores e imobiliárias.'};
const V3_FONTES={planejado:['bi_planejado','bi_recebimento'],custos:['bi_custos','bi_centro_custos'],parceria:['bi_parceria']};
const V3_NOME_F={bi_planejado:'Planejado',bi_recebimento:'Recebimento',bi_custos:'Custos',bi_centro_custos:'Centro de custos',bi_parceria:'Parceria'};
// parâmetros do planejado: [chave, título, soma no ano? (senão vale o último mês), formato]
const V3_PAR=[['brutas','Vendas brutas',1],['liq','Vendas líquidas',1],['assin','Assinados CEF',1],['dist','Distratos',1],['lanc','Lançamentos',1],
  ['est','Estoque',0],['cor','Número de corretores',0],['pc','Vendas per capita',0,'d'],['midia','Investimento em mídia',1,'r'],['cpv','Mídia por venda',0,'r'],['receb','Recebimento de entrada',1,'r']];
const V3_AREAS=['Time comercial','Repasse','Marketing','Administrativo','Judicial'];
const V3_FIL={parceria:[['ger','Gerente'],['coo','Coordenador'],['imob','Imobiliária'],['emp','Empreendimento'],['mes','Mês da visita'],['st','Status']],
  centro:[['dir','Diretoria'],['tipo','Tipo'],['mes','Mês do pagamento'],['objC','Objetivo']]};

const v3R=v=>v==null||!isFinite(v)?'—':'R$ '+Math.round(v).toLocaleString('pt-BR');
const v3V=(v,f)=>v==null||!isFinite(v)?'—':f==='r'?v3R(v):f==='d'?Number(v).toLocaleString('pt-BR',{maximumFractionDigits:2}):fmt(v);
const v3Dif=(a,b)=>a==null||!b?'':`<span class="dif ${a>=b?'up':'dn'}">${a>=b?'+':''}${pctF(a-b,b)}</span>`;

/* ---------- carga */
async function v3Carrega(forca){const a=vsSub(),P0=V3.P[a];
  if(!forca&&P0&&Date.now()-V3.em[a]<5*60e3)return v3Pinta();
  const seq=V3.seq[a]=(V3.seq[a]||0)+1;
  if(!P0)$('#app').innerHTML=`<div class="tela"><div class="cab"><div><h1>Vendas</h1><p>Carregando ${esc(V3_ABAS[a].toLowerCase())}…</p></div></div>${vsAbas(a)}<div class="esqueleto"></div></div>`;
  let P;try{P=await rpc('bc_vendas_planilha',{p_aba:a})}
  catch(e){if(seq!==V3.seq[a]||rotaAtual()[0]!=='vendas'||vsSub()!==a)return;
    if(P0){toast(esc(msgErro(e)),true);return}
    $('#app').innerHTML=`<div class="tela"><div class="cab"><div><h1>Vendas</h1></div></div>${vsAbas(a)}<div class="painel vazio">${esc(msgErro(e))}<br><br><button class="btn sec sm" onclick="v3Carrega(true)">Tentar de novo</button></div></div>`;return}
  if(seq!==V3.seq[a])return;
  v3Prepara(a,P);V3.P[a]=P;V3.em[a]=Date.now();
  if(rotaAtual()[0]==='vendas'&&vsSub()===a)v3Pinta()}
function v3Tela(recarrega){return v3Carrega(!!recarrega)}
function v3Ano(v){V3.ano[vsSub()]=v;v3Pinta()}
function v3ParSel(v){V3.par=v;v3Pinta()}
function v3Filtro(g,k,v){const f=V3.f[g]||(V3.f[g]={});if(v)f[k]=v;else delete f[k];v3Pinta()}
function v3Limpa(g){V3.f[g]={};v3Pinta()}

function v3Prepara(a,P){
  if(a==='planejado'){
    P.M=P.meses.map(x=>({m:x[0],est:x[1],lanc:x[2],brutas:x[3],assin:x[4],dist:x[5],liq:x[6],cor:x[7],pctEst:x[8],pc:x[9],midia:x[10],cpv:x[11],recebP:x[12],
      receb:x[13]!=null?x[13]:x[12],val:x[14],assM:x[15],corE:x[16]}));
    P.anos=[...new Set(P.M.map(r=>r.m.slice(0,4)))].sort()}
  else if(a==='custos'){
    P.I=P.itens.map(x=>({m:x[0],ins:x[1],v:+x[2]||0,cat:x[3],area:x[4]}));
    const M=new Map();
    for(const r of P.I){let o=M.get(r.m);if(!o){o={m:r.m,ind:{},area:{},tot:0};M.set(r.m,o)}
      if(r.area){o.area[r.area]=(o.area[r.area]||0)+r.v;o.tot+=r.v}else o.ind[String(r.ins).normalize('NFD').replace(/[̀-ͯ]/g,'').toUpperCase()]=r.v}
    P.M=[...M.values()].sort((x,y)=>x.m.localeCompare(y.m)).map(o=>Object.assign(o,{vb:o.ind['VGV BRUTO'],vl:o.ind['VGV LIQUIDO'],nb:o.ind['VENDAS BRUTAS'],nl:o.ind['VENDAS LIQUIDAS']}));
    P.anos=[...new Set(P.M.map(r=>r.m.slice(0,4)))].sort();
    P.C=P.centro.map(x=>({dir:x[0]||VF_VAZIO,ano:x[1],mesC:x[2],dt:x[3],forn:x[4],cnpj:x[5],qte:x[6],val:+x[7]||0,tipo:x[8]||VF_VAZIO,desc:x[9],nf:x[10],part:x[11],emp:x[12],eq:x[13],
      obj:x[14],res:x[15],objC:x[16]||'Sem objetivo',resC:x[17],pl:x[18],mes:x[3]?mesTxt(x[3].slice(0,7)):(x[1]&&x[2]?mesTxt(x[1]+'-'+String(x[2]).padStart(2,'0')):VF_VAZIO)}));
    P.V=P.verbas.map(x=>({pl:x[0],verba:+x[1]||null,usado:+x[2]||0,tit:String(x[3]||x[0]).replace(/^CONTROLE DE CUSTOS - /,'')}))}
  else if(a==='parceria'){
    P.L=P.visitas.map(x=>{const dia=x[5]||x[0];return {ag:x[0],ger:x[1]||VF_VAZIO,coo:x[2]||VF_VAZIO,imob:x[3]||VF_VAZIO,cli:x[4],dia:x[5],hora:x[6],st:x[7]||'Sem status',pos:x[8],ass:!!x[9],
      emp:x[10]||VF_VAZIO,un:x[11],mes:dia?mesTxt(dia.slice(0,7)):VF_VAZIO,mk:dia?dia.slice(0,7):'',
      posAss:!x[9]&&/^\s*ASSIN/i.test(x[8]||'')}})}}

/* ---------- casca */
function v3Filtros(g,L){const F=V3_FIL[g],f=V3.f[g]||(V3.f[g]={});
  const passa=(r,salvo)=>F.every(([k])=>k===salvo||!f[k]||(r[k]??VF_VAZIO)===f[k]);
  const html=F.map(([k,t])=>{const vs=[...new Set(L.filter(r=>passa(r,k)).map(r=>r[k]??VF_VAZIO))].sort((x,y)=>String(x).localeCompare(String(y)));
    if(f[k]&&!vs.includes(f[k]))vs.unshift(f[k]);
    return `<label class="${f[k]?'on':''}">${t}<select onchange="v3Filtro('${g}','${k}',this.value)"><option value="">todos</option>${vs.map(v=>`<option value="${esc(v)}"${f[k]===v?' selected':''}>${esc(v)}</option>`).join('')}</select></label>`}).join('');
  const nf=F.filter(([k])=>f[k]).length;
  return {html:`<div class="painel vf-barra"><details class="vf-fil"${nf?' open':''}><summary>Filtros${nf?` <span class="chip">${nf} ativo${nf>1?'s':''}</span>`:''}</summary>
    <div class="vf-l2">${html}${nf?`<button class="btn lk" onclick="v3Limpa('${g}')">limpar filtros</button>`:''}</div></details></div>`,L:L.filter(r=>passa(r)),nf}}
function v3Chips(P,a){return V3_FONTES[a].map(c=>{const x=(P.fontes||{})[c]||{};
  return `<span class="chip ${x.erro?'w':'ok'}" title="${esc(x.erro?'Erro na última leitura: '+x.erro:'Última mudança na planilha: '+(x.em||'—').replace('T',' ')+' · conferida '+(x.conferida||'—').replace('T',' '))}">${esc(V3_NOME_F[c])} · ${x.em?dataBR(x.em):'sem carga'}${x.erro?' · erro':''}</span>`}).join('')}
function v3Pinta(){if(rotaAtual()[0]!=='vendas')return;const a=vsSub(),P=V3.P[a];if(!V3_ABAS[a]||!P)return;
  const corpo=a==='planejado'?v3Planejado(P):a==='custos'?v3Custos(P):v3Parceria(P);
  $('#app').innerHTML=`<div class="tela vf">
    <div class="cab"><div><h1>Vendas</h1><p>${V3_DESC[a]}</p></div>
      <div class="acoes">${v3Chips(P,a)}<button class="btn sec sm" onclick="v3Carrega(true)">Recarregar</button></div></div>
    ${vsAbas(a)}${corpo}</div>`;
  document.title=V3_ABAS[a]+' · Vendas · Base Central · Metrocasa'}
function v3AnoSel(P,a){const ano=V3.ano[a]&&P.anos.includes(V3.ano[a])?V3.ano[a]:P.anos[P.anos.length-1];
  return {ano,html:`<div class="vf-atalhos"><span class="vf-rot">Ano</span>${v2Seg(ano,P.anos.map(y=>[y,y]),'v3Ano')}</div>`}}

/* ---------- Planejado (BI 12) */
function v3Planejado(P){const S=v3AnoSel(P,'planejado'),ano=S.ano,ant=String(+ano-1);
  const da=P.M.filter(r=>r.m.startsWith(ano)),dp=P.M.filter(r=>r.m.startsWith(ant));
  const ult=da.filter(r=>r.brutas!=null).pop(),nm=ult?+ult.m.slice(5,7):0;
  const ate=L=>L.filter(r=>+r.m.slice(5,7)<=nm);   // ano anterior até o mesmo mês
  const soma=(L,k)=>L.some(r=>r[k]!=null)?v2Soma(L,r=>r[k]):null;
  const kp=(t,k,f,sub)=>{const a1=soma(ate(da),k),a0=soma(ate(dp),k);
    const vk=v=>f==='r'?mi(v):v3V(v,f);
    return `<div class="kpi"><small>${t} · ${ano}${nm&&nm<12?' até '+MES_NOME[nm-1]:''}</small><b class="num">${vk(a1)}</b><span>${a0!=null?`${ant} no mesmo período <b>${vk(a0)}</b> ${v3Dif(a1,a0)}`:''}${sub||''}</span></div>`};
  const pts=P.M.filter(r=>r.brutas!=null).slice(-24).map(r=>[r.m,r.brutas,false]);
  // ano contra ano do parâmetro escolhido
  const par=V3_PAR.find(p=>p[0]===V3.par)||V3_PAR[0],anos=P.anos.slice(-4),val=(m,k)=>{const r=P.M.find(x=>x.m===m);return r?r[k]:null};
  const linhasAno=MES_NOME.map((nmM,i)=>{const mm=String(i+1).padStart(2,'0');return {nmM,vs:anos.map(y=>val(y+'-'+mm,par[0]))}});
  const totAno=anos.map(y=>{const L=P.M.filter(r=>r.m.startsWith(y)&&r[par[0]]!=null);return !L.length?null:par[2]?v2Soma(L,r=>r[par[0]]):L[L.length-1][par[0]]});
  const tabAno=`<div class="painel"><div class="vf-atalhos" style="margin-bottom:8px"><span class="vf-rot">Parâmetro</span>
      <select onchange="v3ParSel(this.value)">${V3_PAR.map(p=>`<option value="${p[0]}"${p[0]===par[0]?' selected':''}>${p[1]}</option>`).join('')}</select></div>
    <div class="rola"><table class="t resp" style="white-space:nowrap"><thead><tr><th>Mês</th>${anos.map(y=>`<th class="n">${y}</th>`).join('')}${anos.length>1?`<th class="n">Δ ${anos[anos.length-1].slice(2)} x ${anos[anos.length-2].slice(2)}</th>`:''}</tr></thead><tbody>
    ${linhasAno.map(l=>`<tr><td data-r="Mês"><b>${l.nmM}</b></td>${l.vs.map((v,i)=>`<td data-r="${anos[i]}" class="n">${v3V(v,par[3])}</td>`).join('')}${anos.length>1?`<td data-r="Δ" class="n">${v3Dif(l.vs[l.vs.length-1],l.vs[l.vs.length-2])}</td>`:''}</tr>`).join('')}
    <tr class="tot"><td><b>${par[2]?'Total':'Último mês'}</b></td>${totAno.map(v=>`<td class="n"><b>${v3V(v,par[3])}</b></td>`).join('')}${anos.length>1?`<td class="n"></td>`:''}</tr>
    </tbody></table></div><p class="nota">${par[2]?'Total do ano = soma dos meses.':'Estoque, corretores, per capita e mídia por venda não somam: o total é o último mês com valor.'} O Δ compara o mesmo mês dos dois últimos anos.</p></div>`;
  const cols=[['Mês',r=>`<b>${mesTxt(r.m)}</b>`],['Estoque',r=>fmt(r.est),'n'],['Lançamentos',r=>v2N(r.lanc),'n'],
    ['Vendas brutas',r=>`<b>${fmt(r.brutas)}</b>`,'n'],['Validadas na base',r=>`${fmt(r.val)}${r.brutas!=null&&r.val!=null&&r.val!==r.brutas?` <small class="mini">${r.val>r.brutas?'+':''}${fmt(r.val-r.brutas)}</small>`:''}`,'n'],
    ['Assinados CEF',r=>fmt(r.assin),'n'],['Assinadas no movfin',r=>fmt(r.assM),'n'],['Distratos',r=>fmt(r.dist),'n'],['Vendas líquidas',r=>fmt(r.liq),'n'],
    ['% vendas / estoque',r=>r.pctEst==null?'—':fmt(r.pctEst)+'%','n'],['Corretores',r=>fmt(r.cor),'n'],['Consultores na ETV',r=>fmt(r.corE),'n'],['Per capita',r=>v3V(r.pc,'d'),'n'],
    ['Mídia',r=>v3R(r.midia),'n'],['Mídia por venda',r=>v3R(r.cpv),'n'],['Recebimento de entrada',r=>`${v3R(r.receb)}${r.recebP!=null&&r.receb!=null&&Math.abs(r.receb-r.recebP)>1?` <small class="mini" title="valor na planilha do planejado">plan. ${milT(r.recebP)}</small>`:''}`,'n']];
  return S.html+`<div class="kpis">
    ${kp('Vendas brutas','brutas')}${kp('Vendas líquidas','liq')}${kp('Assinados CEF','assin')}${kp('Recebimento de entrada','receb','r')}${kp('Investimento em mídia','midia','r')}
    <div class="kpi"><small>Corretores · ${ult?mesTxt(ult.m):'—'}</small><b class="num">${fmt(ult?ult.cor:null)}</b><span>na ETV (consultores e coordenadores ativos no dia 1º): <b>${fmt(ult?ult.corE:null)}</b></span></div>
  </div>
  <h2 class="sec">Vendas brutas por mês</h2><div class="painel"><div class="rola">${vfGraf(pts,'Vendas brutas por mês')}</div></div>
  <h2 class="sec">Ano contra ano</h2>${tabAno}
  <h2 class="sec">Mês a mês</h2>${v2Tab('pl_mes',cols,P.M.slice().reverse(),60,
    'Planilha pln_real do BI, digitada pelo planejamento. Colunas de conferência (calculadas aqui): <b>Validadas na base</b> = vendas validadas da base de vendas pelo mês vigente (o número pequeno é a diferença para a planilha); <b>Assinadas no movfin</b> = contratos com data de assinatura no mês; <b>Consultores na ETV</b> = consultores e coordenadores ativos no dia 1º. <b>Recebimento de entrada</b> vem da planilha Atualização Valor Carteira (a mesma do card da página 1 do BI), que é atualizada depois; quando a planilha do planejado tem outro valor, ele aparece ao lado. <b>Mídia por venda</b> é a coluna "Custo por venda" da planilha: mídia ÷ vendas brutas (o custo comercial completo por venda está em Custos). A coluna "Investimento Mídia (mil)" da planilha está em reais, não em mil.')}`}

/* ---------- Custos (BI 13 e 24) */
function v3Custos(P){const S=v3AnoSel(P,'custos'),ano=S.ano,M=P.M.filter(r=>r.m.startsWith(ano));
  const tot=v2Soma(M,r=>r.tot),vb=v2Soma(M,r=>r.vb),nb=v2Soma(M,r=>r.nb),vl=v2Soma(M,r=>r.vl),nl=v2Soma(M,r=>r.nl);
  const AR=V3_AREAS.map(a=>[a,v2Soma(M,r=>r.area[a]||0)]).filter(x=>x[1]);
  const INS=new Map();for(const r of P.I)if(r.area&&r.m.startsWith(ano)){const o=INS.get(r.ins)||{ins:r.ins,area:r.area,v:0,n:0};o.v+=r.v;if(r.v)o.n++;INS.set(r.ins,o)}
  const IL=[...INS.values()].filter(o=>o.v).sort((a,b)=>b.v-a.v);
  const ult=M.length?M[M.length-1].m:null;
  return S.html+`<div class="kpis">
    <div class="kpi"><small>Custo comercial · ${ano}${ult?' até '+mesTxt(ult):''}</small><b class="num">${mi(tot)}</b><span>${M.length} meses · média <b>${mi(M.length?tot/M.length:null)}</b> por mês</span></div>
    <div class="kpi"><small>Custo sobre o VGV bruto</small><b class="num">${pctF(tot,vb)}</b><span>VGV bruto <b>${mi(vb)}</b></span></div>
    <div class="kpi"><small>Custo por venda bruta</small><b class="num">${v3R(nb?tot/nb:null)}</b><span>${fmt(nb)} vendas brutas</span></div>
    <div class="kpi"><small>Ticket médio líquido</small><b class="num">${milT(nl?vl/nl:null)}</b><span>VGV líquido ${mi(vl)} ÷ ${fmt(nl)} vendas líquidas</span></div>
  </div>
  <h2 class="sec">Custo comercial por mês</h2><div class="painel"><div class="rola">${vfGraf(M.map(r=>[r.m,Math.round(r.tot/1000),false]),'Custo comercial por mês (R$ mil)')}</div><p class="nota">Em R$ mil.</p></div>
  <div class="cols2">${v2Barras('cu_area','Custo por área · '+ano,AR.map(x=>[x[0],Math.round(x[1]/1000)]),Math.round(tot/1000),6,'R$ mil · % do custo')}
    ${v2Barras('cu_ins','Maiores insumos · '+ano,IL.map(o=>[o.ins,Math.round(o.v/1000)]),Math.round(tot/1000),10,'R$ mil · % do custo')}</div>
  ${v2Tab('cu_mes',[['Mês',r=>`<b>${mesTxt(r.m)}</b>`],['Vendas brutas',r=>fmt(r.nb),'n'],['VGV bruto',r=>mi(r.vb),'n'],
    ...V3_AREAS.map(a=>[a,r=>milT(r.area[a]),'n']),['Custo total',r=>`<b>${milT(r.tot)}</b>`,'n'],['% do VGV bruto',r=>pctF(r.tot,r.vb),'n'],['Custo por venda',r=>v3R(r.nb?r.tot/r.nb:null),'n']],M.slice().reverse(),24,
    'Planilha customkt do BI. Áreas: <b>Time comercial</b> = folha e fixos/metas/variáveis do comercial (estratégia, RH, TI, treinamento, inteligência de mercado); <b>Marketing</b> e <b>Repasse</b> já somam o fixo do próprio time; <b>Judicial</b> = acordos e custas. Correções em relação ao BI: o card "VGV Bruto" e as % por área do BI dividiam pelo VGV líquido (aqui é o VGV bruto, como no card "% de custo sobre VGV bruto"); "Segurança e Fiscalização" e "Fixo… Inteligência de Mercado" ficavam fora do custo total.')}
  ${v3Centro(P)}`}

function v3Centro(P){const fil=v3Filtros('centro',P.C),L=fil.L,tot=v2Soma(L,r=>r.val);
  const V=P.V.map(v=>Object.assign({},v,{saldo:v.verba!=null?v.verba-v.usado:null}));
  return `<h2 class="sec">Centro de custos das diretorias</h2>
  ${v2Tab('cc_verba',[['Planilha',r=>`<b>${esc(r.tit)}</b>`],['Verba',r=>v3R(r.verba),'n'],['Usado',r=>v3R(r.usado),'n'],['% usado',r=>r.verba?`<span class="dif ${r.usado>r.verba?'dn':'up'}">${pctF(r.usado,r.verba)}</span>`:'—','n'],
    ['Saldo',r=>r.saldo==null?'—':`<span class="dif ${r.saldo<0?'dn':'up'}">${v3R(r.saldo)}</span>`,'n']],V,10,'Verba = valor no topo de cada planilha; usado = soma dos lançamentos (o mesmo "TOTAL UTILIZADO" da planilha).')}
  ${fil.html}
  <div class="kpis"><div class="kpi"><small>Gasto${fil.nf?' com os filtros':''}</small><b class="num">${v3R(tot)}</b><span>${fmt(L.length)} lançamentos</span></div>
    <div class="kpi"><small>Participantes</small><b class="num">${fmt(v2Soma(L,r=>r.part))}</b><span>somados dos lançamentos que informam</span></div></div>
  <div class="cols2">${v2Barras('cc_dir','Por diretoria',v2Grupos(L,r=>r.dir,r=>r.val),tot,8,'R$ · %')}${v2Barras('cc_tipo','Por tipo',v2Grupos(L,r=>r.tipo,r=>r.val),tot,8,'R$ · %')}</div>
  <div class="cols2">${v2Barras('cc_forn','Por fornecedor',v2Grupos(L,r=>r.forn,r=>r.val),tot,8,'R$ · %')}${v2Barras('cc_obj','Por objetivo',v2Grupos(L,r=>r.objC,r=>r.val),tot,8,'R$ · %')}</div>
  ${v2Tab('cc_rel',[['Pagamento',r=>dataBR(r.dt)],['Diretoria',r=>esc(r.dir)],['Fornecedor',r=>esc(r.forn)],['Tipo',r=>esc(r.tipo)],['Descrição',r=>esc(r.desc||'')],['Equipe',r=>esc(r.eq||'')],
    ['Qtd.',r=>fmt(r.qte),'n'],['Valor',r=>`<b>${v3R(r.val)}</b>`,'n'],['Objetivo',r=>esc(r.obj||'')],['Resultado',r=>esc(r.res||'')],['Nota',r=>r.nf?`<a href="${esc(r.nf)}" target="_blank" rel="noopener">abrir</a>`:'—']],L,100,
    'As 5 planilhas CONTROLE DE CUSTOS (Isabella, Jean, Yago, Lisboa e Pessonia). Objetivo agrupado pelo texto (leads, agendamentos, visitas, vendas, motivar), como no BI.')}`}

/* ---------- Parceria (BI 11) */
function v3Parceria(P){const fil=v3Filtros('parceria',P.L),L=fil.L;
  const real=L.filter(r=>r.st==='REALIZADA'),nao=L.filter(r=>r.st==='NÃO REALIZADA'),ass=L.filter(r=>r.ass),posAss=L.filter(r=>r.posAss);
  const PM=new Map();for(const r of L)if(r.mk)PM.set(r.mk,(PM.get(r.mk)||0)+1);
  const pts=[...PM].sort((a,b)=>a[0].localeCompare(b[0])).map(([m,n])=>[m,n,m===(P.hoje||'').slice(0,7)]);
  const G=new Map();for(const r of L){const o=G.get(r.ger)||{k:r.ger,n:0,real:0,ass:0};o.n++;if(r.st==='REALIZADA')o.real++;if(r.ass)o.ass++;G.set(r.ger,o)}
  return fil.html+`<div class="kpis">
    <div class="kpi"><small>Visitas agendadas${fil.nf?' · com os filtros':''}</small><b class="num">${fmt(L.length)}</b><span>${fmt(P.reservadas)} linhas da planilha só com gerente e data ficaram fora (espaço reservado, sem cliente)</span></div>
    <div class="kpi"><small>Realizadas</small><b class="num">${fmt(real.length)}</b><span>${pctF(real.length,L.length)} das agendadas · não realizadas <b>${fmt(nao.length)}</b></span></div>
    <div class="kpi"><small>Assinaram</small><b class="num">${fmt(ass.length)}</b><span>${pctF(ass.length,real.length)} das realizadas${posAss.length?` · mais <b>${fmt(posAss.length)}</b> com "assinou" no pós-visita e sem SIM`:''}</span></div>
  </div>
  <h2 class="sec">Visitas por mês</h2><div class="painel"><div class="rola">${vfGraf(pts,'Visitas por mês')}</div></div>
  <div class="cols2">${v2Barras('pa_ger','Por gerente',v2Grupos(L,r=>r.ger),L.length,8)}${v2Barras('pa_coo','Por coordenador',v2Grupos(L,r=>r.coo),L.length,10)}</div>
  <div class="cols2">${v2Barras('pa_imob','Por imobiliária / corretor',v2Grupos(L,r=>r.imob),L.length,10)}${v2Barras('pa_emp','Empreendimento das assinaturas',v2Grupos(ass,r=>r.emp),ass.length,10)}</div>
  ${v2Tab('pa_g',[['Gerente',r=>`<b>${esc(r.k)}</b>`],['Visitas',r=>fmt(r.n),'n'],['Realizadas',r=>fmt(r.real),'n'],['% realizadas',r=>pctF(r.real,r.n),'n'],['Assinaram',r=>fmt(r.ass),'n'],['% das realizadas',r=>pctF(r.ass,r.real),'n']],
    [...G.values()].sort((a,b)=>b.n-a.n),20)}
  <h2 class="sec">Relação de visitas</h2>
  ${v2Tab('pa_rel',[['Visita',r=>r.dia?dataBR(r.dia)+(r.hora?' '+esc(r.hora):''):'<span class="mini">sem data</span>'],['Gerente',r=>esc(r.ger)],['Coordenador',r=>esc(r.coo)],['Imobiliária',r=>esc(r.imob)],['Cliente',r=>esc(r.cli||'')],
    ['Status',r=>esc(r.st)],['Pós-visita',r=>esc(r.pos||'')+(r.posAss?' <span class="chip w">sem SIM</span>':'')],['Assinou',r=>r.ass?'<b>sim</b>':''],['Empreendimento',r=>esc(r.emp===VF_VAZIO?'':r.emp)],['Unidade',r=>esc(r.un||'')]],L,100,
    'Planilha PARCERIA_VISITAS do BI. Assinou = coluna ASSINOU? com SIM. Correções em relação ao BI: "Empreendimentos assinados" contava toda visita com empreendimento preenchido (279), e não só as assinadas (66); "Agendamentos por gerente" contava as linhas reservadas sem cliente.')}`}

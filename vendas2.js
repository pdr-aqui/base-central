/* Base Central · aba Vendas · fase 2 do DASHBOARD do Power BI (12/12/2026)
   Time ........ BI 16 Dias sem vender · 17 Gerentes · 18 Consultores · 19 Turnover · 21 Treinamento
   Repasse ..... BI 8 Repasse esteira · 9 Desempenho do time
   Estoque ..... BI 6 Estoque geral · 7 Prontos
   Histórico 118 BI 5
   Dados: public.bc_vendas_aba(aba, de, até) (patch_2026-12-12_vendas_fase2.sql). Usa vfGraf, vfFaixa, vfNum e VF_VAZIO de vendas.js. */
'use strict';
const V2={P:{},chave:{},em:{},seq:{},de:{},ate:{},f:{},todos:{},ver:{time:'consultores',estoque:'todas',historico:'L'},agr:'ger',ord:'estrutura',tpool:'c'};
const V2_ABAS={time:'Time',repasse:'Repasse',estoque:'Estoque',historico:'Histórico 118'};
const V2_FONTE={time:'vendas',repasse:'movfin',estoque:'anapro',historico:'118'};
const V2_DESC={
  time:'Consultores, gerentes, dias sem vender e turnover (páginas 16 a 21 do BI). Venda = validada CEF ou DIRETO/NR, do dono pelo apelido da ETV no ciclo da jornada.',
  repasse:'Esteira do movfin por empreendimento, assinaturas e desempenho do time no repasse (páginas 8 e 9 do BI).',
  estoque:'Estoque do Anapro com a classificação, a região e a entrega do cadastro (páginas 6 e 7 do BI).',
  historico:'Vendas do 118 por data da venda (página 5 do BI): líquidas = StatusVenda Normal ou Quitado.'};
const V2_FAIXA_DIAS=[[15,'até 15 dias'],[30,'16 a 30 dias'],[45,'31 a 45 dias'],[60,'46 a 60 dias'],[90,'61 a 90 dias'],[100,'91 a 100 dias'],[Infinity,'mais de 100 dias']];
const V2_FAIXA_CASA=[[90,'até 90 dias'],[180,'91 a 180 dias'],[365,'181 dias a 1 ano'],[730,'1 a 2 anos'],[Infinity,'mais de 2 anos']];
const V2_FASE={1:'Entrevista',2:'FGTS e subir',3:'Na conformidade (CEHOP)',4:'Conformidade',8:'Demanda futura',9:'Negociação / reavaliar'};
const V2_ST={DISPONIVEL:'Disponível','VENDA SUSPENSA':'Suspensa','FORA DE VENDA':'Fora de venda','EM APROVACAO':'Em aprovação'};
const V2_FIL={
  time:[['dir','Diretoria'],['sup','Superintendente'],['ger','Gerente'],['funG','Função'],['sit','Situação'],['casaF','Tempo de casa']],
  gerentes:[['dir','Diretoria'],['sup','Superintendente'],['ger','Gerente']],
  repasse:[['dir','Diretoria'],['sup','Superintendente']],
  estoque:[['emp','Empreendimento'],['reg','Região'],['cls','Classificação'],['tip','Tipologia'],['cat','Categoria de uso'],['stT','Status']],
  historico:[['emp','Empreendimento'],['tip','Tipologia'],['cat','Categoria de uso'],['tv','Tipo de venda']]};

/* ---------- utilidades */
const v2Meses=(de,ate)=>{const L=[];for(let m=de;m<=ate&&L.length<40;m=mesAdd(m,1))L.push(m);return L};
const v2Soma=(L,f)=>L.reduce((s,r)=>s+(+f(r)||0),0);
const v2Mes=P=>(P.hoje||'').slice(0,7);
function v2Casa(ent){if(!ent)return '—';const a=new Date(ent+'T12:00:00'),h=new Date();
  let m=(h.getFullYear()-a.getFullYear())*12+h.getMonth()-a.getMonth();if(h.getDate()<a.getDate())m--;
  if(m<1)return fmt(diasDesde(ent))+' d';const y=Math.floor(m/12);m%=12;return `${y?y+'a':''}${y&&m?' ':''}${m?m+'m':''}`}
// últimos 3 meses fechados dentro do período (se o período termina no mês corrente, ele fica fora)
function v2Ult3(P){const fim=P.ate>=v2Mes(P)?mesAdd(P.ate,-1):P.ate;return [mesAdd(fim,-2),mesAdd(fim,-1),fim].filter(m=>m>=P.de)}
const v2Seg=(at,ops,fn)=>`<div class="seg" role="group">${ops.map(([k,t])=>`<button class="${at===k?'on':''}" onclick="${fn}('${k}')">${t}</button>`).join('')}</div>`;
function v2Grupos(L,f,v){const M=new Map();for(const r of L){const k=f(r)??VF_VAZIO;M.set(k,(M.get(k)||0)+(v?(+v(r)||0):1))}
  return [...M].sort((a,b)=>b[1]-a[1]||String(a[0]).localeCompare(String(b[0])))}
function v2Barras(id,tit,G,tot,lim,rot){lim=lim||10;const ver=V2.todos[id],L=ver?G:G.slice(0,lim);
  return `<div class="painel"><h4 class="hb-grupo"><span>${tit}</span><span>${rot||'qtd · %'}</span></h4>
    ${G.length?hbLinhas(L,tot):'<div class="vazio">Nada com esses filtros.</div>'}
    ${G.length>lim?`<p class="nota"><button class="btn lk" onclick="v2Todos('${id}')">${ver?'Mostrar só os '+lim+' maiores':'Ver todos os '+G.length}</button></p>`:''}</div>`}
// tabela: cols = [título, (linha)=>html, 'n' para número]
function v2Tab(id,cols,rows,lim,nota){lim=lim||150;const ver=V2.todos[id],L=ver?rows:rows.slice(0,lim);
  return `<div class="painel"><div class="rola"><table class="t resp" style="white-space:nowrap"><thead><tr>${cols.map(c=>`<th${c[2]?` class="${c[2]}"`:''}>${c[0]}</th>`).join('')}</tr></thead><tbody>
    ${L.map(r=>`<tr${r._cls?` class="${r._cls}"`:''}>${cols.map(c=>`<td data-r="${esc(c[0])}"${c[2]?` class="${c[2]}"`:''}>${c[1](r)}</td>`).join('')}</tr>`).join('')||`<tr><td colspan="${cols.length}" class="vazio">Nada com esses filtros.</td></tr>`}
    </tbody></table></div>${rows.length>lim?`<p class="nota"><button class="btn lk" onclick="v2Todos('${id}')">${ver?'Mostrar só as primeiras '+lim:'Ver todas as '+fmt(rows.length)+' linhas'}</button></p>`:''}${nota?`<p class="nota">${nota}</p>`:''}</div>`}
const v2N=v=>v?fmt(v):'<span class="mini">·</span>';

/* ---------- carga */
async function v2Carrega(forca){const a=vsSub(),P0=V2.P[a];
  const de=V2.de[a]||null,ate=V2.ate[a]||null,chave=(de||'')+'|'+(ate||'');
  if(!forca&&P0&&V2.chave[a]===chave&&Date.now()-V2.em[a]<5*60e3)return v2Pinta();
  const seq=V2.seq[a]=(V2.seq[a]||0)+1;
  if(!P0)$('#app').innerHTML=`<div class="tela"><div class="cab"><div><h1>Vendas</h1><p>Carregando ${esc(V2_ABAS[a].toLowerCase())}…</p></div></div>${vsAbas(a)}<div class="esqueleto"></div></div>`;
  else{const b=document.getElementById('v2-carregando');if(b)b.hidden=false}
  let P;try{P=await rpc('bc_vendas_aba',{p_aba:a,p_de:de?de+'-01':null,p_ate:ate?ate+'-01':null})}
  catch(e){if(seq!==V2.seq[a]||rotaAtual()[0]!=='vendas'||vsSub()!==a)return;
    if(P0){toast(esc(msgErro(e)),true);const b=document.getElementById('v2-carregando');if(b)b.hidden=true;return}
    $('#app').innerHTML=`<div class="tela"><div class="cab"><div><h1>Vendas</h1></div></div>${vsAbas(a)}<div class="painel vazio">${esc(msgErro(e))}<br><br><button class="btn sec sm" onclick="v2Carrega(true)">Tentar de novo</button></div></div>`;return}
  if(seq!==V2.seq[a])return;
  v2Prepara(a,P);V2.P[a]=P;V2.em[a]=Date.now();
  if(!V2.de[a])V2.de[a]=P.de;if(!V2.ate[a])V2.ate[a]=P.ate;V2.chave[a]=V2.de[a]+'|'+V2.ate[a];
  if(rotaAtual()[0]==='vendas'&&vsSub()===a)v2Pinta()}
function v2Tela(recarrega){return v2Carrega(!!recarrega)}
function v2Periodo(k,v){const a=vsSub();V2[k][a]=v;if(V2.de[a]>V2.ate[a]){if(k==='de')V2.ate[a]=V2.de[a];else V2.de[a]=V2.ate[a]}
  if(V2.de[a]<mesAdd(V2.ate[a],-23)){V2.de[a]=mesAdd(V2.ate[a],-23);toast('O período vai até 24 meses por vez: ajustei o início para '+mesTxt(V2.de[a])+'.')}
  v2Carrega(false)}
function v2Filtro(k,v){const a=vsSub(),f=V2.f[a]||(V2.f[a]={});if(v)f[k]=v;else delete f[k];v2Pinta()}
function v2Limpa(){V2.f[vsSub()]={};v2Pinta()}
function v2Todos(id){V2.todos[id]=!V2.todos[id];v2Pinta()}
function v2Ver(k){V2.ver[vsSub()]=k;v2Pinta()}
function v2Ord(k){V2.ord=k;v2Pinta()}
function v2Agr(k){V2.agr=k;v2Pinta()}

function v2Prepara(a,P){
  if(a==='time'){P.meses=v2Meses(P.de,P.ate);
    P.L=P.pessoas.map(x=>{const r={ap:x[0],fun:x[1]||VF_VAZIO,sit:x[2]||VF_VAZIO,ger:x[3]||VF_VAZIO,sup:x[4]||VF_VAZIO,dir:x[5]||VF_VAZIO,ent:x[6],ult:x[7],M:x[8]||{},total:+x[9]||0};
      r.funG=String(r.fun).replace(/\s+[\d.,]+$/,'');r.casa=diasDesde(r.ent);r.dias=diasDesde(r.ult||r.ent);
      r.faixa=vfFaixa(r.dias,V2_FAIXA_DIAS,'—');r.casaF=vfFaixa(r.casa,V2_FAIXA_CASA,'—');
      const mE=(r.ent||'').slice(0,7);r.nm=P.meses.filter(m=>m>=mE).length;r.media=r.nm?r.total/r.nm:null;return r});
    P.G=P.gerentes.map(x=>({ger:x[0],sup:x[1]||VF_VAZIO,dir:x[2]||VF_VAZIO,M:x[3]||{},total:+x[4]||0,time:+x[5]||0,desde:x[6]||null,etv:!!x[7]}));
    P.T=P.turnover.map(x=>({m:x[0],c:{at:+x[1],ent:+x[2],sai:+x[3]},g:{at:+x[4]||0,ent:+x[5]||0,sai:+x[6]||0}}));
    P.S=(P.saidas||[]).map(x=>({pool:x[0],mot:x[1],enc:x[2],n:+x[3]}))}
  else if(a==='repasse'){
    P.E=P.emps.map(x=>{const r={emp:x[0],est:+x[1],fut:+x[2],ass:+x[3],cc:+x[4],prop:+x[5],nl:+x[6]};r.pot=r.cc+r.fut+r.est+r.nl;return r});
    P.F=P.fases.map(x=>({o:+x[0],fase:x[1],n:+x[2]}));
    P.A=P.assin_mes.map(x=>({m:x[0],n:+x[1]}));
    P.AS=P.assinados.map(x=>({emp:x[0],un:x[1],dm:x[2],fase:x[3]}));
    P.T=P.time.map(x=>({m:x[0],ger:x[1]||VF_VAZIO,sup:x[2]||VF_VAZIO,dir:x[3]||VF_VAZIO,val:+x[4],ass:+x[5],dis:+x[6],est:+x[7],fut:+x[8],nl:+x[9]}))}
  else if(a==='estoque'){
    P.E=P.emps.map(x=>({emp:x[0],tot:+x[1],disp:+x[2],susp:+x[3],fora:+x[4],aprov:+x[5],vend:+x[6],perm:+x[7],reg:x[8]||VF_VAZIO,entrega:x[9],cls:x[10]||VF_VAZIO}));
    P.U=P.unidades.map(x=>({emp:x[0],un:x[1],tip:x[2]||VF_VAZIO,st:x[3],stT:V2_ST[x[3]]||x[3],cls:x[4]||VF_VAZIO,reg:x[5]||VF_VAZIO,cat:x[6]||VF_VAZIO,m2:x[7],tab:x[8],aval:x[9],ent:x[10]}))}
  else if(a==='historico'){const c=P.cols;
    P.C=P.cubo.map(x=>{const r={};c.forEach((k,i)=>r[k]=x[i]);for(const k of ['tip','cat','tv','emp'])r[k]=r[k]||VF_VAZIO;return r})}}

/* ---------- casca */
function v2Filtros(a,chaveF,L){const F=V2_FIL[chaveF],f=V2.f[a]||(V2.f[a]={});
  const passa=(r,salvo)=>F.every(([k])=>k===salvo||!f[k]||(r[k]??VF_VAZIO)===f[k]);
  const html=F.map(([k,t])=>{const vs=[...new Set(L.filter(r=>passa(r,k)).map(r=>r[k]??VF_VAZIO))].sort((x,y)=>String(x).localeCompare(String(y)));
    if(f[k]&&!vs.includes(f[k]))vs.unshift(f[k]);
    return `<label class="${f[k]?'on':''}">${t}<select onchange="v2Filtro('${k}',this.value)"><option value="">todos</option>${vs.map(v=>`<option value="${esc(v)}"${f[k]===v?' selected':''}>${esc(v)}</option>`).join('')}</select></label>`}).join('');
  const nf=F.filter(([k])=>f[k]).length;
  return {html:`<details class="vf-fil"${nf?' open':''}><summary>Filtros${nf?` <span class="chip">${nf} ativo${nf>1?'s':''}</span>`:''}</summary>
    <div class="vf-l2">${html}${nf?'<button class="btn lk" onclick="v2Limpa()">limpar filtros</button>':''}</div></details>`,filtra:Lx=>Lx.filter(r=>passa(r)),nf}}
function v2Barra(a,extra,fil){const P=V2.P[a],per=a!=='estoque';let sel='';
  if(per){const fim=[P.ate,P.atual,v2Mes(P)].filter(Boolean).sort().pop(),ms=[];for(let i=0;i<36;i++)ms.push(mesAdd(fim,-i));
    const op=s=>ms.map(m=>`<option value="${m}"${m===s?' selected':''}>${mesTxt(m)}</option>`).join('');
    sel=`<label>De<select onchange="v2Periodo('de',this.value)">${op(V2.de[a])}</select></label><label>até<select onchange="v2Periodo('ate',this.value)">${op(V2.ate[a])}</select></label>`}
  return `<div class="painel vf-barra"><div class="vf-l1">${sel}${extra||''}<span id="v2-carregando" class="chip w" hidden>atualizando…</span></div>${fil?fil.html:''}</div>`}
function v2Pinta(){if(rotaAtual()[0]!=='vendas')return;const a=vsSub(),P=V2.P[a];if(!V2_ABAS[a]||!P)return;
  const fv=fonteDe(V2_FONTE[a])||{};
  const corpo=a==='time'?v2Time(P):a==='repasse'?v2Repasse(P):a==='estoque'?v2Estoque(P):v2Hist(P);
  $('#app').innerHTML=`<div class="tela vf">
    <div class="cab"><div><h1>Vendas</h1><p>${V2_DESC[a]}</p></div>
      <div class="acoes"><span class="chip ${fv.sync_erro?'w':'ok'}">${esc((fv.nome||V2_FONTE[a])+' · '+(fv.data_base||fv.em?'base de '+dataBR(fv.data_base||fv.em):'sem data'))}</span>
      <button class="btn sec sm" onclick="v2Carrega(true)">Recarregar</button></div></div>
    ${vsAbas(a)}${corpo}</div>`;
  document.title=V2_ABAS[a]+' · Vendas · Base Central · Metrocasa'}

/* ---------- Time (BI 16, 17, 18, 19, 21) */
const V2_VER_TIME=[['consultores','Consultores'],['gerentes','Gerentes'],['dias','Dias sem vender'],['turnover','Turnover']];
function v2Time(P){const ver=V2.ver.time;
  const fil=ver==='gerentes'?v2Filtros('time','gerentes',P.G):ver==='turnover'?null:v2Filtros('time','time',P.L);
  const extra=`<span class="vf-rot">Ver</span>${v2Seg(ver,V2_VER_TIME,'v2Ver')}`;
  const corpo=ver==='gerentes'?v2Gerentes(P,fil):ver==='dias'?v2Dias(P,fil):ver==='turnover'?v2Turnover(P):v2Consultores(P,fil);
  return v2Barra('time',extra,fil)+corpo}
const v2MesCols=(P,pre)=>P.meses.map(m=>[mesTxt(m),r=>v2N(r.M[m]),'n']);
function v2Consultores(P,fil){const L=fil.filtra(P.L),u3=v2Ult3(P),ma=P.ate;
  const com=L.filter(r=>(r.M[ma]||0)>0).length,v3=v2Soma(L,r=>u3.reduce((s,m)=>s+(r.M[m]||0),0));
  const coord=L.filter(r=>/^COORDENADOR/.test(r.funG)).length,s60=L.filter(r=>r.dias>60).length;
  const ord=V2.ord,R=L.slice();
  if(ord==='vendas')R.sort((a,b)=>b.total-a.total||String(a.ap).localeCompare(String(b.ap)));
  else if(ord==='dias')R.sort((a,b)=>(b.dias??-1)-(a.dias??-1));
  else if(ord==='novos')R.sort((a,b)=>(a.casa??1e9)-(b.casa??1e9));
  const cols=[['Apelido',r=>`<b>${esc(r.ap)}</b>`],['Função',r=>esc(r.fun)],['Gerente',r=>esc(r.ger)],['Superint.',r=>esc(r.sup)],['Diretoria',r=>esc(r.dir)],
    ['Entrada',r=>dataBR(r.ent),'n'],['Tempo de casa',r=>v2Casa(r.ent),'n'],['Última venda',r=>r.ult?dataBR(r.ult):'<span class="mini">nenhuma</span>','n'],
    ['Dias sem vender',r=>r.dias>60?`<b class="crit">${fmt(r.dias)}</b>`:fmt(r.dias),'n'],...v2MesCols(P),['Total',r=>`<b>${fmt(r.total)}</b>`,'n'],
    ['Média/mês',r=>r.media==null?'—':r.media.toLocaleString('pt-BR',{maximumFractionDigits:1}),'n']];
  return `<div class="kpis">
    <div class="kpi"><small>No time agora (ETV)</small><b class="num">${fmt(L.length)}</b><span>${fmt(L.length-coord)} consultores · ${fmt(coord)} coordenadores</span></div>
    <div class="kpi"><small>Com venda em ${mesTxt(ma)}</small><b class="num">${fmt(com)}</b><span><b>${pctF(com,L.length)}</b> · zerados <b>${fmt(L.length-com)}</b></span></div>
    <div class="kpi"><small>Média dos últimos 3 meses fechados</small><b class="num">${L.length&&u3.length?(v3/u3.length/L.length).toLocaleString('pt-BR',{maximumFractionDigits:2}):'—'}</b><span>por pessoa por mês · ${fmt(v3)} vendas em ${u3.map(mesTxt).join(', ')||'—'}</span></div>
    <div class="kpi"><small>Mais de 60 dias sem vender</small><b class="num">${fmt(s60)}</b><span><b>${pctF(s60,L.length)}</b> do time · contado da última venda (ou da entrada)</span></div>
  </div>
  <h2 class="sec">Consultores e coordenadores <small>${fmt(L.length)} pessoas · vendas por mês vigente</small></h2>
  <div class="vf-atalhos"><span class="vf-rot">Ordem</span>${v2Seg(ord,[['estrutura','estrutura'],['vendas','mais vendas'],['dias','mais dias sem vender'],['novos','mais novos']],'v2Ord')}</div>
  ${v2Tab('t_cons',cols,R,150,'Venda = validada CEF ou DIRETO/NR, contada só dentro da jornada atual (quem saiu e voltou começa do zero, como no BI). Média/mês = vendas do período ÷ meses em que a pessoa já estava na casa. Treinamento (página 21 do BI): use o filtro Tempo de casa.')}`}
function v2Gerentes(P,fil){const L=fil.filtra(P.G),u3=v2Ult3(P),ma=P.ate;
  const R=L.map(r=>Object.assign(r,{m3:u3.length?u3.reduce((s,m)=>s+(r.M[m]||0),0)/u3.length:null,med:r.total/P.meses.length}));
  if(V2.ord==='vendas')R.sort((a,b)=>b.total-a.total);
  const com=R.filter(r=>(r.M[ma]||0)>0).length,tot=v2Soma(R,r=>r.total),cv=R.filter(r=>r.total>0).length,etv=R.filter(r=>r.etv);
  const cols=[['Gerente',r=>`<b>${esc(r.ger)}</b>${r.etv?'':' <span class="mini">fora da ETV</span>'}`],['Superint.',r=>esc(r.sup)],['Diretoria',r=>esc(r.dir)],
    ['Gerente desde',r=>r.desde?dataBR(r.desde):'—','n'],['Tempo de gerência',r=>r.desde?v2Casa(r.desde):'—','n'],['Consultores no time',r=>v2N(r.time),'n'],
    ...v2MesCols(P),['Total',r=>`<b>${fmt(r.total)}</b>`,'n'],['Média 3 meses',r=>r.m3==null?'—':r.m3.toLocaleString('pt-BR',{maximumFractionDigits:1}),'n'],
    ['Média/mês',r=>r.med.toLocaleString('pt-BR',{maximumFractionDigits:1}),'n']];
  return `<div class="kpis">
    <div class="kpi"><small>Gerentes ativos na ETV</small><b class="num">${fmt(etv.length)}</b><span>tempo médio de gerência <b>${etv.length?v2Casa(new Date(Date.now()-v2Soma(etv,r=>diasDesde(r.desde))/etv.length*864e5).toISOString().slice(0,10)):'—'}</b></span></div>
    <div class="kpi"><small>Gerentes com venda no período</small><b class="num">${fmt(cv)}</b><span>${fmt(com)} com venda em ${mesTxt(ma)}</span></div>
    <div class="kpi"><small>Vendas dos times · período</small><b class="num">${fmt(tot)}</b><span>média <b>${cv?(tot/cv/P.meses.length).toLocaleString('pt-BR',{maximumFractionDigits:1}):'—'}</b> por gerente com venda por mês</span></div>
    <div class="kpi"><small>Vendas em ${mesTxt(ma)}</small><b class="num">${fmt(v2Soma(R,r=>r.M[ma]))}</b><span>${mesTxt(mesAdd(ma,-1))}: <b>${fmt(v2Soma(R,r=>r.M[mesAdd(ma,-1)]))}</b></span></div>
  </div>
  <div class="cols2">${v2Barras('g_dir','Vendas dos times por diretoria',v2Grupos(R,r=>r.dir,r=>r.total),tot,10)}${v2Barras('g_sup','Por superintendente',v2Grupos(R,r=>r.sup,r=>r.total),tot,10)}</div>
  <h2 class="sec">Gerentes <small>vendas do time por mês vigente</small></h2>
  <div class="vf-atalhos"><span class="vf-rot">Ordem</span>${v2Seg(V2.ord==='vendas'?'vendas':'estrutura',[['estrutura','estrutura'],['vendas','mais vendas']],'v2Ord')}</div>
  ${v2Tab('t_ger',cols,R,150,'Vendas do time = validadas com o gerente na base de vendas (sem o sufixo (G), (B) ou (P)). Consultores no time = ativos da ETV com esse gerente. Gerente desde = DATA QUE VIROU GERENTE da ETV (sem ela, ou antes da entrada, vale a data de entrada). Gerentes ativos na ETV sem venda no período aparecem com zero; fora da ETV = nome que aparece nas vendas mas não está ativo como gerente na ETV.')}`}
function v2Dias(P,fil){const L=fil.filtra(P.L),ord=V2_FAIXA_DIAS.map(x=>x[1]);
  const G=new Map(ord.map(k=>[k,0]));for(const r of L)G.set(r.faixa,(G.get(r.faixa)||0)+1);
  const sups=[...new Set(L.map(r=>r.sup))].sort();
  const M=sups.map(s=>{const o={sup:s,t:0};for(const k of ord)o[k]=0;for(const r of L)if(r.sup===s){o[r.faixa]=(o[r.faixa]||0)+1;o.t++}return o});
  const R=L.slice().sort((a,b)=>(b.dias??-1)-(a.dias??-1));
  return `<div class="cols2">${v2Barras('d_fx','Faixa de dias sem vender',ord.filter(k=>G.get(k)).map(k=>[k,G.get(k)]),L.length,10)}
    <div class="painel"><h4 class="hb-grupo"><span>Quem está há mais tempo</span><span>pessoas</span></h4>
      ${hbLinhas([['mais de 60 dias',L.filter(r=>r.dias>60).length],['mais de 90 dias',L.filter(r=>r.dias>90).length],['nunca vendeu nesta jornada',L.filter(r=>!r.ult).length]],L.length)}</div></div>
  <h2 class="sec">Por superintendente</h2>
  ${v2Tab('d_sup',[['Superintendente',r=>`<b>${esc(r.sup)}</b>`],...ord.map(k=>[k,r=>v2N(r[k]),'n']),['Total',r=>`<b>${fmt(r.t)}</b>`,'n']],M,60)}
  <h2 class="sec">Relação <small>${fmt(L.length)} pessoas, de quem está há mais tempo sem vender</small></h2>
  ${v2Tab('d_rel',[['Apelido',r=>`<b>${esc(r.ap)}</b>`],['Função',r=>esc(r.fun)],['Situação',r=>esc(r.sit)],['Gerente',r=>esc(r.ger)],['Superint.',r=>esc(r.sup)],['Diretoria',r=>esc(r.dir)],
    ['Entrada',r=>dataBR(r.ent),'n'],['Última venda',r=>r.ult?dataBR(r.ult):'<span class="mini">nenhuma</span>','n'],['Dias',r=>`<b>${fmt(r.dias)}</b>`,'n'],['Faixa',r=>esc(r.faixa)]],R,150,
    'Dias sem vender = hoje − a última venda validada da jornada; sem venda, conta da data de entrada.')}`}
const V2_POOL=[['c','Consultores e coordenadores'],['g','Gerentes']];
function v2Pool(k){V2.tpool=k;v2Pinta()}
function v2Turnover(P){const pool=V2.tpool,T=P.T.map(r=>Object.assign({m:r.m},r[pool])),sai=v2Soma(T,r=>r.sai),ent=v2Soma(T,r=>r.ent),med=T.length?v2Soma(T,r=>r.at)/T.length:0,ma=v2Mes(P);
  const S=P.S.filter(r=>r.pool===pool),ns=v2Soma(S,r=>r.n),com=v2Soma(S.filter(r=>r.mot!=='Sem motivo informado'),r=>r.n),g=pool==='g';
  return `<div class="vf-atalhos"><span class="vf-rot">Quem</span>${v2Seg(pool,V2_POOL,'v2Pool')}</div>
  <div class="kpis">
    <div class="kpi"><small>Saídas no período</small><b class="num">${fmt(sai)}</b><span>${fmt(ent)} ${g?'entradas e promoções':'entradas'} · ${T.length} meses</span></div>
    <div class="kpi"><small>Turnover do período</small><b class="num">${pctF(sai,med)}</b><span>saídas ÷ média de ativos no início do mês (${fmt(Math.round(med))})</span></div>
    <div class="kpi"><small>Turnover médio por mês</small><b class="num">${pctF(sai/(T.length||1),med)}</b><span>ativos no início de ${mesTxt(T.length?T[T.length-1].m:ma)}: <b>${fmt(T.length?T[T.length-1].at:null)}</b></span></div>
    <div class="kpi"><small>Saídas com motivo na ETV</small><b class="num">${pctF(com,ns)}</b><span>${fmt(com)} de ${fmt(ns)} · coluna OBS DESLIGAMENTO</span></div>
  </div>
  <h2 class="sec">Saídas por mês</h2><div class="painel"><div class="rola">${vfGraf(T.map(r=>[r.m,r.sai,r.m===ma]),'Saídas por mês')}</div></div>
  <div class="cols2">${v2Barras('to_mot','Motivo da saída',v2Grupos(S,r=>r.mot,r=>r.n),ns,12)}${v2Barras('to_enc','Quem encerrou',v2Grupos(S,r=>r.enc,r=>r.n),ns,5)}</div>
  ${v2Tab('to_mes',[['Mês',r=>`<b>${mesTxt(r.m)}</b>`],['Ativos no início',r=>fmt(r.at),'n'],[g?'Entradas e promoções':'Entradas',r=>fmt(r.ent),'n'],['Saídas',r=>fmt(r.sai),'n'],['Turnover',r=>pctF(r.sai,r.at),'n'],['Saldo',r=>`<span class="dif ${r.ent>=r.sai?'up':'dn'}">${r.ent>=r.sai?'+':''}${fmt(r.ent-r.sai)}</span>`,'n']],T,40,
    g?'Gerentes de vendas da ETV. Entrada = data em que virou gerente (DATA QUE VIROU GERENTE; sem ela, a data de entrada); saída = data de saída. Os filtros da aba não valem aqui.'
     :'Consultores e coordenadores da ETV. Quem virou gerente conta como consultor até a promoção, e a promoção não é saída. Motivo = OBS DESLIGAMENTO agrupado (grafias parecidas viram uma só); quem encerrou = coluna ENCERRAMENTO MC OU PRESTADOR. Os filtros da aba não valem aqui. O relatório de turnover por diretor continua à parte.')}`}

/* ---------- Repasse (BI 8 e 9) */
function v2Repasse(P){const fil=v2Filtros('repasse','repasse',P.T);
  const E=P.E.slice().sort((a,b)=>b.pot-a.pot||a.emp.localeCompare(b.emp)),ms=P.mes;
  const tot=k=>v2Soma(P.E,r=>r[k]),ant=(P.A.find(r=>r.m===mesAdd(ms,-1))||{}).n;
  const FS=[1,2,3,4,8,9].map(o=>[V2_FASE[o],v2Soma(P.F.filter(x=>x.o===o),x=>x.n)]).filter(x=>x[1]);
  const est=tot('est'),fut=tot('fut'),ass=tot('ass'),cc=tot('cc'),prop=tot('prop'),nl=tot('nl');
  const T=fil.filtra(P.T),ag=V2.agr,G=new Map();
  for(const r of T){const k=r[ag]||VF_VAZIO;let o=G.get(k);if(!o){o={k,val:0,ass:0,dis:0,est:0,fut:0,nl:0};G.set(k,o)}for(const c of ['val','ass','dis','est','fut','nl'])o[c]+=r[c]}
  const GR=[...G.values()].sort((a,b)=>b.val-a.val);
  const PM=new Map();for(const r of T){let o=PM.get(r.m);if(!o){o={m:r.m,val:0,ass:0,dis:0,est:0,fut:0,nl:0};PM.set(r.m,o)}for(const c of ['val','ass','dis','est','fut','nl'])o[c]+=r[c]}
  const MR=[...PM.values()].sort((a,b)=>a.m.localeCompare(b.m));
  const colsT=rot=>[[rot,r=>`<b>${esc(rot==='Mês'?mesTxt(r.m):r.k)}</b>`],['Validadas CEF',r=>`<b>${fmt(r.val)}</b>`,'n'],['Assinadas',r=>fmt(r.ass),'n'],['% assinadas',r=>pctF(r.ass,r.val),'n'],
    ['Distrato / negociação',r=>fmt(r.dis),'n'],['% distrato',r=>pctF(r.dis,r.val),'n'],['Na esteira',r=>v2N(r.est),'n'],['Demanda futura',r=>v2N(r.fut),'n'],['Não achadas no movfin',r=>v2N(r.nl),'n']];
  return v2Barra('repasse','',fil)+`<p class="nota">O período e os filtros valem para as assinaturas por mês e o desempenho do time; esteira, demanda futura e potencial são sempre a foto de agora.</p>
  <div class="kpis">
    <div class="kpi"><small>Na esteira do repasse</small><b class="num">${fmt(est)}</b><span>entrevista até conformidade, ainda sem minuta</span></div>
    <div class="kpi"><small>Demanda futura</small><b class="num">${fmt(fut)}</b><span>sem minuta</span></div>
    <div class="kpi"><small>Assinadas em ${mesTxt(ms)}</small><b class="num">${fmt(ass)}</b><span>${mesTxt(mesAdd(ms,-1))}: <b>${fmt(ant)}</b> · pela data da minuta</span></div>
    <div class="kpi"><small>Potencial</small><b class="num">${fmt(cc+fut+est+nl)}</b><span>esteira + futura + crédito MC <b>${fmt(cc)}</b> + validadas sem movfin <b>${fmt(nl)}</b></span><span>propostas CEF na base atual: <b>${fmt(prop)}</b></span></div>
  </div>
  <div class="cols2"><div class="painel"><h4 class="hb-grupo"><span>Funil da esteira</span><span>contratos sem minuta · %</span></h4>${hbLinhas(FS,v2Soma(FS,x=>x[1]))}</div>
    ${v2Barras('r_fdet','Status mais comuns na esteira',P.F.filter(x=>x.o<=4).sort((a,b)=>b.n-a.n).map(x=>[x.fase,x.n]),est,8,'contratos · %')}</div>
  <h2 class="sec">Assinaturas por mês <small>pela data da minuta (assinado, registrado ou finalizado)</small></h2>
  <div class="painel"><div class="rola">${vfGraf(P.A.map(r=>[r.m,r.n,r.m===ms]),'Assinaturas por mês')}</div></div>
  <h2 class="sec">Por empreendimento <small>${fmt(E.length)} empreendimentos com algo em aberto</small></h2>
  ${v2Tab('r_emp',[['Empreendimento',r=>`<b>${esc(r.emp)}</b>`],['Na esteira',r=>v2N(r.est),'n'],['Demanda futura',r=>v2N(r.fut),'n'],['Assinadas no mês',r=>v2N(r.ass),'n'],['Crédito MC (C&C)',r=>v2N(r.cc),'n'],
    ['Propostas CEF',r=>v2N(r.prop),'n'],['Validadas sem movfin',r=>v2N(r.nl),'n'],['Potencial',r=>`<b>${fmt(r.pot)}</b>`,'n']],E,80,
    'Empreendimento do movfin com as fases por bloco do BI (Cangaíba, Parque do Carmo, Prime Vila Ema, Vista Cupecê). Crédito MC e propostas vêm da base atual de vendas (só CEF). Validadas sem movfin = validadas CEF do mês atual e do anterior que não acham o contrato no movfin. A meta por empreendimento (e o "falta para a meta") entra na fase 3, junto com a tabela de metas.')}
  <h2 class="sec">Desempenho do time no repasse <small>validadas CEF do período pelo mês vigente, com a situação atual no movfin</small></h2>
  <div class="vf-atalhos"><span class="vf-rot">Agrupar por</span>${v2Seg(ag,[['ger','gerente'],['sup','superintendente'],['dir','diretoria']],'v2Agr')}</div>
  ${v2Tab('r_time',colsT({ger:'Gerente',sup:'Superintendente',dir:'Diretoria'}[ag]),GR,60)}
  ${v2Tab('r_mes',colsT('Mês'),MR,40,'Assinadas = assinado, registrado ou finalizado no movfin. Distrato / negociação = distrato, negociação ou reavaliar (o grupo "Distratos" do BI). A venda acha o movfin pelo contrato: obra + V + número da venda.')}
  <h2 class="sec">Assinadas em ${mesTxt(ms)} <small>${fmt(P.AS.length)} contratos</small></h2>
  ${v2Tab('r_ass',[['Empreendimento',r=>`<b>${esc(r.emp)}</b>`],['Unidade',r=>esc(r.un||'—')],['Data da minuta',r=>dataBR(r.dm),'n'],['Fase no movfin',r=>esc(r.fase)]],P.AS,100,
    'Para o detalhe por contrato e a meta do mês, abra a <a href="#/esteira-repasse">Esteira de Repasse</a>. Inadimplência e cobrança ficam em <a href="#/cobranca">Cobrança</a>.')}`}

/* ---------- Estoque (BI 6 e 7) */
function v2Estoque(P){const ver=V2.ver.estoque,pr=ver==='prontos';
  const U0=pr?P.U.filter(r=>r.cls==='PRONTO'):P.U,fil=v2Filtros('estoque','estoque',U0),U=fil.filtra(U0),f=V2.f.estoque||{};
  const E=P.E.filter(r=>(!pr||r.cls==='PRONTO')&&(!f.emp||r.emp===f.emp)&&(!f.reg||r.reg===f.reg)&&(!f.cls||r.cls===f.cls))
    .map(r=>Object.assign(r,{pd:r.tot?r.disp/r.tot:0})).sort((a,b)=>b.disp-a.disp||a.emp.localeCompare(b.emp));
  const D=U.filter(r=>r.st==='DISPONIVEL'),lan=v2Soma(E,r=>r.tot),dispE=v2Soma(E,r=>r.disp);
  const extra=`<span class="vf-rot">Ver</span>${v2Seg(ver,[['todas','todo o estoque'],['prontos','só prontos']],'v2Ver')}`;
  return v2Barra('estoque',extra,fil)+`<div class="kpis">
    <div class="kpi"><small>Unidades lançadas${pr?' · prontos':''}</small><b class="num">${fmt(lan)}</b><span>${fmt(E.length)} empreendimentos · sem vagas e lojas</span></div>
    <div class="kpi"><small>Disponíveis</small><b class="num">${fmt(D.length)}</b><span><b>${pctF(dispE,lan)}</b> do lançado</span></div>
    <div class="kpi"><small>Suspensas</small><b class="num">${fmt(U.filter(r=>r.st==='VENDA SUSPENSA').length)}</b><span>fora de venda <b>${fmt(U.filter(r=>r.st==='FORA DE VENDA').length)}</b> · em aprovação <b>${fmt(U.filter(r=>r.st==='EM APROVACAO').length)}</b></span></div>
    <div class="kpi"><small>Prontos disponíveis</small><b class="num">${fmt(P.U.filter(r=>r.cls==='PRONTO'&&r.st==='DISPONIVEL').length)}</b><span>classificação 6 do cadastro</span></div>
  </div>
  <h2 class="sec">Disponíveis <small>${fmt(D.length)} unidades com esses filtros</small></h2>
  <div class="cols2">${v2Barras('e_cls','Classificação',v2Grupos(D,r=>r.cls),D.length,10)}${v2Barras('e_reg','Região',v2Grupos(D,r=>r.reg),D.length,10)}</div>
  <div class="cols2">${v2Barras('e_tip','Tipologia',v2Grupos(D,r=>r.tip),D.length,10)}${v2Barras('e_cat','Categoria de uso',v2Grupos(D,r=>r.cat),D.length,10)}</div>
  <h2 class="sec">Por empreendimento</h2>
  ${v2Tab('e_emp',[['Empreendimento',r=>`<b>${esc(r.emp)}</b>`],['Região',r=>esc(r.reg)],['Entrega',r=>dataBR(r.entrega),'n'],['Classificação',r=>esc(r.cls)],['Lançadas',r=>fmt(r.tot),'n'],
    ['Disponíveis',r=>`<b>${v2N(r.disp)}</b>`,'n'],['% disponível',r=>vfPct(r.pd),'n'],['Suspensas',r=>v2N(r.susp),'n'],['Fora de venda',r=>v2N(r.fora),'n'],['Em aprovação',r=>v2N(r.aprov),'n'],
    ['Vendidas',r=>v2N(r.vend),'n'],['Permuta',r=>v2N(r.perm),'n']],E,60,'Por empreendimento valem só os filtros de empreendimento, região e classificação.')}
  <h2 class="sec">Relação de unidades <small>${fmt(U.length)} disponíveis, suspensas, fora de venda ou em aprovação</small></h2>
  ${v2Tab('e_un',[['Empreendimento',r=>esc(r.emp)],['Unidade',r=>`<b>${esc(r.un)}</b>`],['Tipologia',r=>esc(r.tip)],['Status',r=>esc(r.stT)],['Classificação',r=>esc(r.cls)],['Região',r=>esc(r.reg)],
    ['Categoria',r=>esc(r.cat)],['m²',r=>r.m2==null?'—':Number(r.m2).toLocaleString('pt-BR',{maximumFractionDigits:2}),'n'],['Preço de tabela',r=>vfNum(r.tab),'n'],['Avaliação',r=>vfNum(r.aval),'n'],['Entrega',r=>dataBR(r.ent),'n']],U,150,
    `Status do Anapro; classificação, região, categoria e entrega do cadastro (classificação 6 = pronto, 7 = transferência, 8 = recompra). Vagas e lojas ficam fora (${fmt(P.vaga_loja)} unidades). Para cruzar com o 118 e o movfin e achar o que liberar, use o <a href="#/tabelao">Inventário</a>.`)}`}

/* ---------- Histórico 118 (BI 5) */
function v2Hist(P){const st=V2.ver.historico,C0=P.C.filter(r=>st==='T'||r.st===st),fil=v2Filtros('historico','historico',C0),C=fil.filtra(C0);
  const n=v2Soma(C,r=>r.n),vgv=v2Soma(C,r=>r.vgv),ent=v2Soma(C,r=>r.ent),entr=v2Soma(C,r=>r.entr),gar=v2Soma(C,r=>r.gar),pos=v2Soma(C,r=>r.pos),pre=v2Soma(C,r=>r.pre),m2=v2Soma(C,r=>r.m2);
  const PM={};for(const r of C)PM[r.m]=(PM[r.m]||0)+r.n;const ma=v2Mes(P);
  const pts=v2Meses(P.de,P.ate).map(m=>[m,PM[m]||0,m===ma]);
  const ag=(L,f)=>{const M=new Map();for(const r of L){const k=f(r);let o=M.get(k);if(!o){o={k,n:0,vgv:0,gar:0,pre:0,pos:0,m2:0,ent:0};M.set(k,o)}for(const c of ['n','vgv','gar','pre','pos','m2','ent'])o[c]+=+r[c]||0}return [...M.values()].sort((a,b)=>b.n-a.n)};
  const TV=ag(C,r=>r.tv),linhas=[];for(const t of TV){linhas.push(Object.assign({_cls:'',tit:t.k,grupo:true},t));for(const x of ag(C.filter(r=>r.tv===t.k),r=>r.tip))linhas.push(Object.assign({tit:'· '+x.k},x))}
  const vm2=r=>r.m2?vfNum(r.vgv/r.m2):'—';
  const colsA=rot=>[[rot,r=>r.grupo?`<b>${esc(r.tit)}</b>`:esc(r.tit||r.k)],['Qtd',r=>r.grupo?`<b>${fmt(r.n)}</b>`:fmt(r.n),'n'],['VGV',r=>mi(r.vgv),'n'],['Ticket médio',r=>milT(r.n?r.vgv/r.n:null),'n'],['Valor m²',vm2,'n'],
    ['% garantido',r=>pctF(r.gar,r.vgv),'n'],['% pré-chaves',r=>pctF(r.pre,r.vgv),'n'],['% pós-chaves',r=>pctF(r.pos,r.vgv),'n']];
  const EM=ag(C,r=>r.emp).map(r=>Object.assign(r,{entrega:P.entregas[r.k]}));
  const rot={L:'Líquidas',C:'Canceladas',T:'Brutas (todas)'}[st];
  const extra=`<span class="vf-rot">Vendas</span>${v2Seg(st,[['L','líquidas'],['C','canceladas'],['T','brutas']],'v2Ver')}`;
  return v2Barra('historico',extra,fil)+`<div class="kpis">
    <div class="kpi"><small>${rot} · ${mesTxt(P.de)} a ${mesTxt(P.ate)}</small><b class="num">${fmt(n)}</b><span>VGV <b>${mi(vgv)}</b> · ticket <b>${milT(n?vgv/n:null)}</b></span></div>
    <div class="kpi"><small>Entrada</small><b class="num">${mi(ent)}</b><span>recebida <b>${mi(entr)}</b> (${pctF(entr,ent)})</span></div>
    <div class="kpi"><small>Garantido</small><b class="num">${pctF(gar,vgv)}</b><span>do VGV · pré-chaves <b>${pctF(pre,vgv)}</b> · pós-chaves <b>${pctF(pos,vgv)}</b></span></div>
    <div class="kpi"><small>Valor do m²</small><b class="num">${m2?vfNum(vgv/m2):'—'}</b><span>m² médio <b>${n?(m2/n).toLocaleString('pt-BR',{maximumFractionDigits:1}):'—'}</b></span></div>
  </div>
  <h2 class="sec">${rot} por mês <small>pela data da venda no 118 · base até ${dataBR(P.data_max)}</small></h2>
  <div class="painel"><div class="rola">${vfGraf(pts,rot+' por mês')}</div></div>
  <h2 class="sec">Tipo de venda e tipologia</h2>${v2Tab('h_tv',colsA('Tipo de venda / tipologia'),linhas,80)}
  <div class="cols2">${v2Barras('h_cat','Categoria de uso',v2Grupos(C,r=>r.cat,r=>r.n),n,10)}${v2Barras('h_tip','Tipologia',v2Grupos(C,r=>r.tip,r=>r.n),n,10)}</div>
  <h2 class="sec">Empreendimentos campeões</h2>
  ${v2Tab('h_emp',[...colsA('Empreendimento').slice(0,1),['Entrega da obra',r=>dataBR(r.entrega),'n'],...colsA('Empreendimento').slice(1)],EM,20,
    'Líquidas = StatusVenda Normal ou Quitado; canceladas = Cancelada; brutas = todas. Tipologia e categoria do cadastro (sem cadastro, a tipologia do Anapro). Valor do m² = VGV ÷ m² somados. Entrega da obra = a menor DataEntObra do empreendimento no 118.')}`}

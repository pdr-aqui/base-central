/* Base Central · Vendas 2 (#/vendas2) · 12/12/2026, pedido do Pedro
   Cópia das páginas do DASHBOARD do Power BI, com a mesma disposição e os mesmos gráficos, uma aba para cada:
   #/vendas2 = página 1 ("1. Vendas - Comercial") · #/vendas2/garantido = página 2 ("2. Vendas - Garantido e Pós", 2.42.0)
   · #/vendas2/prontos = página 3 ("3. Vendas - Unidades Prontas", 2.43.0) · #/vendas2/esteira = página 4 ("4. Vendas - Esteira", 2.44.0)
   · #/vendas2/historico = página 5 ("5. Vendas - Histórico", 2.45.0, lê bc_vendas_bi5: o 118 inteiro)
   · #/vendas2/estoque = página 6 ("6. Estoque - Geral", 2.46.0, lê bc_vendas_bi6: planilha STOCK + tabelão do Anapro)
   · #/vendas2/pronto = página 7 ("7. Estoque - Prontos", 2.47.0, lê bc_vendas_bi7; no BI a planilha dela está vazia)
   · #/vendas2/repasse = página 8 ("8. Repasse - Esteira", o "Controle Repasse", 2.48.0, lê bc_vendas_bi8: movfin + base de vendas + metas).
   Dados: bc_vendas_painel (linhas do mês vigente escolhido + mensal por etapa) e bc_vendas_bi1 (118 por data de contrato,
   estoque e lançamentos das planilhas do BI, recebimento da carteira e o tipo de venda da coluna ESCRITURA UAU).
   Os botões do topo (Venda, Crédito MC, Venda 100% OK, Comercial proposta) funcionam como no BI: ligam e desligam o que entra
   em todos os quadros do mês. Clicar numa barra filtra a página por ela (de novo, tira). */
const VB={P:null,B:null,mes:null,em:0,seq:0,sel:{venda:true,credito:true,ok100:true,proposta:false},f:{}};
const VB_TOG=[['venda','Venda',['validada','venda','prestador']],['credito','Crédito MC',['credito']],['ok100','Venda 100% OK',['ok100']],['proposta','Comercial proposta',['proposta']]];
const VB_FN={dir:'Diretoria',sup:'Superintendente',ger:'Gerente',vend:'Consultor',emp:'Empreendimento',sem:'Semana',emp_parc:'Parceiro',fr:'Faixa de renda',fe:'Faixa de entrada',fi:'Faixa etária',est:'Estágio',tv:'Tipo de venda',vend:'Vendedor',tipo:'Tipo de venda',tipAj:'Tipologia',fp:'Faixa de pós-chaves',cat:'Categoria de uso'};
const VB_TIPO={'A REPASSAR':'R. IMEDIATO','REPASSE FUTURO':'R. FUTURO','VENDA DIRETA':'V. DIRETA','A VISTA':'À VISTA','PRE-VENDA':'PRÉ-VENDA'};

/* ---------- carga */
async function vbTela(forca){vbCss();
  const mes=VB.mes;if(!forca&&VB.P&&VB.B&&(!mes||VB.P.de===mes)&&Date.now()-VB.em<5*60e3)return vbPinta();
  const seq=++VB.seq;
  if(!VB.P)$('#app').innerHTML=`<div class="tela"><div class="cab"><div><h1>Vendas 2</h1><p>Carregando a página 1 do BI…</p></div></div><div class="esqueleto"></div></div>`;
  else{const b=document.getElementById('vb-carregando');if(b)b.hidden=false}
  let P,B;try{[P,B]=await Promise.all([rpc('bc_vendas_painel',{p_de:mes?mes+'-01':null,p_ate:mes?mes+'-01':null}),rpc('bc_vendas_bi1',{p_mes:mes?mes+'-01':null})])}
  catch(e){if(seq!==VB.seq||rotaAtual()[0]!=='vendas2')return;
    if(VB.P){toast(esc(msgErro(e)),true);const b=document.getElementById('vb-carregando');if(b)b.hidden=true;return}
    $('#app').innerHTML=`<div class="tela"><div class="cab"><div><h1>Vendas 2</h1></div></div><div class="painel vazio">${esc(msgErro(e))}<br><br><button class="btn sec sm" onclick="vbTela(true)">Tentar de novo</button></div></div>`;return}
  if(seq!==VB.seq)return;
  VB.P=P;VB.B=B;VB.mes=P.de;VB.em=Date.now();VB.L=vbLinhas(P,B);vbPinta()}
function vbMes(m){VB.mes=m;VB.f={};vbTela(true)}
function vbTog(k){VB.sel[k]=!VB.sel[k];vbPinta()}
function vbF(k,v){if(VB.f[k]===v)delete VB.f[k];else VB.f[k]=v;vbPinta()}
function vbLimpa(){VB.f={};vbPinta()}

/* linhas do mês: o mesmo formato do bc_vendas_painel, com o tipo de venda e as faixas do BI */
const vbVazio=v=>v==null||/^[\s\-.#]*$|^#?N\/A$/i.test(String(v));
function vbLinhas(P,B){const c=P.cols,T=new Map();for(const [e,u,t,q] of B.tipo||[]){const k=e+'|'+u;if(!T.has(k))T.set(k,[t,q])}
  return P.linhas.map(a=>{const r={};c.forEach((k,i)=>r[k]=vbVazio(a[i])?null:a[i]);
    const [t,q]=T.get(r.emp+'|'+r.un)||[];r.tipo=t?(VB_TIPO[t]||t):null;r.q=q||null;r.tipAj=vbTipAj(r);
    const pp=r.vgv>0?(+r.pos||0)/r.vgv:Infinity;r.fp=pp<=0?'A · 0%':pp<=.03?'B · 1% a 3%':pp<=.05?'C · 4% a 5%':pp<=.1?'D · 5% a 10%':pp<=.2?'E · 10% a 20%':pp<=.3?'F · 20% a 30%':pp<=.4?'G · 30% a 40%':pp<=.5?'H · 40% a 50%':'I · 50%+';
    r.fr=vbFaixaRenda(r.renda);r.fe=vbFaixaEntrada(r.ent);r.fi=vbFaixaIdade(r.idade);return r})}
// Tipologia Ajustada do BI: 1D + OFFICE RET 1 pelo valor da venda CEF; STUDIO RET 1 = studio CEF com renda até 2.850 (vazia conta como zero, como no BI)
function vbTipAj(r){const t=r.tip,v=r.vgv,m=r.mes||'';
  if(t==='1D + OFFICE'&&r.tv==='CEF'&&v!=null&&((m>='2026-01'&&v<204787.80)||(m<'2025-06'&&v>=184800&&v<=184801)||(m>='2025-06'&&v>=195888&&v<=195889)||(r.emp==='ESTACAO PERUS'&&v<=195888)))return '1D + OFFICE RET 1';
  if(t==='STUDIO'&&r.tv==='CEF'&&(+r.renda||0)<=2850)return 'STUDIO RET 1';
  return t}
// faixas: as mesmas do BI (colunas Faixa_Renda, Faixa_Entrada_Paga e Faixa_Etaria); renda e entrada vazias ou zero ficam fora
function vbFaixaRenda(v){if(!(v>0))return null;return v<=1999?'A · até 1.999':v<=2799?'B · 2.000 a 2.799':v<=3200?'C · 2.800 a 3.200':v<=3999?'D · 3.201 a 3.999':v<=4999?'E · 4.000 a 4.999':v<=5999?'F · 5.000 a 5.999':v<=11999?'G · 6.000 a 11.999':'H · 12.000+'}
function vbFaixaEntrada(v){if(!(v>0))return null;return v<=100?'A · até 100':v<=499?'B · 101 a 499':v<=999?'C · 500 a 999':v<=2499?'D · 1.000 a 2.499':v<=4999?'E · 2.500 a 4.999':v<=9999?'F · 5.000 a 9.999':'G · 10.000+'}
function vbFaixaIdade(v){if(v==null||v<18||v>100)return null;return v===18?'A · 18':v<=22?'B · 19 a 22':v<=29?'C · 23 a 29':v<=40?'D · 30 a 40':v<=50?'E · 41 a 50':'F · 51+'}

/* ---------- números */
const vbEt=()=>VB_TOG.filter(t=>VB.sel[t[0]]).flatMap(t=>t[2]);
function vbSel(semFiltro){const et=vbEt();let L=VB.L.filter(r=>et.includes(r.et));
  if(!semFiltro)for(const [k,v] of Object.entries(VB.f))L=L.filter(r=>(r[k]??'(sem)')===v);return L}
const vbSoma=(L,k)=>L.reduce((s,r)=>s+(+r[k]||0),0);
function vbGr(L,k,val){const M=new Map();for(const r of L){const g=r[k];if(g==null)continue;M.set(g,(M.get(g)||0)+(val?(+r[val]||0):1))}
  return [...M].sort((a,b)=>b[1]-a[1]||String(a[0]).localeCompare(String(b[0])))}
// valor curto como o BI: 54,05 mi · 329,5 mil
function vbR(v){if(v==null||!isFinite(v))return '—';const a=Math.abs(v);
  return a>=1e6?(v/1e6).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2})+' mi'
    :a>=1e3?(v/1e3).toLocaleString('pt-BR',{maximumFractionDigits:a>=1e5?0:1})+' mil':fmt(Math.round(v))}

// cada gráfico é desenhado na largura real do quadro (medida depois de pintar), para as letras não encolherem
const vbW=(id,def)=>(id&&VB.w&&VB.w[id])||def;
const vbBox=(id,h)=>`<div class="vb-svg" data-id="${id}">${h}</div>`;
function vbMede(){if(VB.medindo)return;let mudou=false;VB.w=VB.w||{};
  document.querySelectorAll('.vb .vb-svg').forEach(el=>{const w=Math.round(el.clientWidth),id=el.dataset.id;if(w>40&&Math.abs((VB.w[id]||0)-w)>6){VB.w[id]=w;mudou=true}});
  if(mudou){VB.medindo=true;try{vbPinta()}finally{VB.medindo=false}}}
let vbRz;window.addEventListener('resize',()=>{clearTimeout(vbRz);vbRz=setTimeout(()=>{if(rotaAtual()[0]==='vendas2')vbMede()},200)});
// valor compacto para os rótulos dos gráficos estreitos: 8,2 mi · 917 mil
function vbRc(v){if(v==null||!isFinite(v))return '—';const a=Math.abs(v);return a>=1e6?(v/1e6).toLocaleString('pt-BR',{maximumFractionDigits:1})+' mi':a>=1e3?Math.round(v/1e3)+' mil':fmt(Math.round(v))}

/* ---------- gráficos (SVG, no estilo da casa: barra clara com contorno, linha pontilhada fina, rótulo em toda barra) */
const vbE=s=>esc(String(s));
// colunas verticais: G=[[rótulo,valor]], o = {cor, pct (mostra % do total), k (campo do filtro), fv (formato)}
function vbCols(G,o){o=o||{};if(!G.length)return '<div class="vazio">Nada com essa seleção.</div>';
  const W=vbW(o.id,Math.max(300,G.length*62)),H=o.h||200,top=30,bot=o.bot||40,gw=W/G.length,bw=Math.min(46,gw*.58),mx=Math.max(1,...G.map(g=>g[1]))*1.08,
        Y=v=>top+(H-top-bot)*(1-v/mx),tot=G.reduce((s,g)=>s+g[1],0),fv=o.fv||fmt;
  let s=`<svg viewBox="0 0 ${W} ${H}" class="graf vb-g" role="img" aria-label="${vbE(o.tit||'')}">`;
  G.forEach(([n,v],i)=>{const cor=o.corF?o.corF(n):(o.cor||'');const cx=gw*(i+.5),y=Y(v),on=o.k&&VB.f[o.k]===n,cl=o.k?` onclick="vbF('${o.k}',${vbE(JSON.stringify(n))})" class="vb-cl${on?' on':''}"`:'';
    const pq=gw<66,ls=vbQuebra(String(n).replace(/^[A-H] · /,''),Math.max(6,Math.floor(gw/(pq?5.9:6.9))));
    s+=`<g${cl}><rect x="${(cx-bw/2).toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(1,H-bot-y).toFixed(1)}" rx="2" class="bb ${cor}"><title>${vbE(n)}: ${fv(v)}${o.pct?' · '+pctF(v,tot):''}</title></rect>`
      +`<text x="${cx.toFixed(1)}" y="${(y-(o.pct?17:6)).toFixed(1)}" class="vl">${fv(v)}</text>${o.pct?`<text x="${cx.toFixed(1)}" y="${(y-5).toFixed(1)}" class="vp">${pctF(v,tot)}</text>`:''}`
      +ls.map((t,j)=>`<text x="${cx.toFixed(1)}" y="${H-bot+15+j*13}" class="mx${pq?' pq':''}">${vbE(t)}</text>`).join('')+'</g>'});
  return s+`<line x1="0" x2="${W}" y1="${H-bot}" y2="${H-bot}" class="eixo"/></svg>`}
function vbQuebra(t,n){const p=String(t).split(' ').map(w=>w.length>n?w.slice(0,n-1)+'…':w),L=[];let c='';for(const w of p){if((c+' '+w).trim().length>n&&c){L.push(c);c=w}else c=(c+' '+w).trim()}if(c)L.push(c);
  return L.length>3?[L[0],L[1],L.slice(2).join(' ').slice(0,n-1)+'…']:L}
// barras horizontais compactas (como as listas de pessoas do BI), com rolagem dentro do quadro
function vbLista(G,o){o=o||{};if(!G.length)return '<div class="vazio">Ninguém com essa seleção.</div>';
  const mx=Math.max(1,...G.map(g=>g[1])),fv=o.fv||fmt;
  return `<div class="vb-lista${o.alto?' alto':''}">${G.map(([n,v])=>{const on=o.k&&VB.f[o.k]===n;
    return `<div class="vb-li${o.k?' vb-cl':''}${on?' on':''}"${o.k?` onclick="vbF('${o.k}',${vbE(JSON.stringify(n))})"`:''} title="${vbE(n)}: ${fv(v)}"><span class="nm">${vbE(n)}</span><span class="tr"><i class="${o.cor||''}" style="width:${(100*v/mx).toFixed(1)}%"></i></span><span class="v">${fv(v)}</span></div>`}).join('')}</div>`}
// semana: colunas com a quantidade e, em cima, o recebimento (entrada paga) da semana
function vbSemana(L){const S=vbGr(L,'sem').sort((a,b)=>String(a[0]).localeCompare(String(b[0]),'pt-BR',{numeric:true}));
  if(!S.length)return '<div class="vazio">Nada com essa seleção.</div>';
  const R=new Map(vbGr(L,'sem','ent'));const W=vbW('sem',Math.max(300,S.length*110)),H=220,top=34,bot=30,gw=W/S.length,bw=Math.min(90,gw*.6),mx=Math.max(1,...S.map(s=>s[1]))*1.05,Y=v=>top+(H-top-bot)*(1-v/mx);
  let s=`<svg viewBox="0 0 ${W} ${H}" class="graf vb-g" role="img" aria-label="Vendas e recebimento por semana">`;
  S.forEach(([n,v],i)=>{const cx=gw*(i+.5),y=Y(v),on=VB.f.sem===n;
    s+=`<g class="vb-cl${on?' on':''}" onclick="vbF('sem',${vbE(JSON.stringify(n))})"><rect x="${(cx-bw/2).toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(1,H-bot-y).toFixed(1)}" rx="2" class="bb"><title>${vbE(n)}: ${fmt(v)} vendas · recebimento ${vbR(R.get(n)||0)}</title></rect>`
      +`<text x="${cx.toFixed(1)}" y="${(y-8).toFixed(1)}" class="vl vb-big">${fmt(v)}</text>`
      +`<rect x="${(cx-34).toFixed(1)}" y="${(y+12).toFixed(1)}" width="68" height="20" rx="10" class="vb-pill"/><text x="${cx.toFixed(1)}" y="${(y+26).toFixed(1)}" class="vb-pillt">${vbR(R.get(n)||0)}</text>`
      +`<text x="${cx.toFixed(1)}" y="${H-10}" class="mx">${vbE(n)}</text></g>`});
  return s+`<line x1="0" x2="${W}" y1="${H-bot}" y2="${H-bot}" class="eixo"/></svg>`}
// produtos campeões: duas colunas por empreendimento (quantidade e recebimento), cada uma na sua escala
function vbProdutos(L){const G=vbGr(L,'emp').slice(0,5);if(!G.length)return '<div class="vazio">Nada com essa seleção.</div>';
  const R=new Map(vbGr(L,'emp','ent')),W=vbW('pro',520),H=200,top=34,bot=46,gw=W/G.length,bw=Math.min(22,gw*.2),
        mq=Math.max(1,...G.map(g=>g[1]))*1.1,mr=Math.max(1,...G.map(g=>R.get(g[0])||0))*1.1,Yq=v=>top+(H-top-bot)*(1-v/mq),Yr=v=>top+(H-top-bot)*(1-v/mr);
  let s=`<svg viewBox="0 0 ${W} ${H}" class="graf vb-g" role="img" aria-label="Produtos campeões">`;
  G.forEach(([n,q],i)=>{const cx=gw*(i+.5),r=R.get(n)||0,yq=Yq(q),yr=Yr(r),on=VB.f.emp===n;
    s+=`<g class="vb-cl${on?' on':''}" onclick="vbF('emp',${vbE(JSON.stringify(n))})"><title>${vbE(n)}: ${fmt(q)} vendas · recebimento ${vbR(r)}</title>`
      +`<rect x="${(cx-bw-2).toFixed(1)}" y="${yq.toFixed(1)}" width="${bw}" height="${Math.max(1,H-bot-yq).toFixed(1)}" rx="2" class="bb"/>`
      +`<rect x="${(cx+2).toFixed(1)}" y="${yr.toFixed(1)}" width="${bw}" height="${Math.max(1,H-bot-yr).toFixed(1)}" rx="2" class="ba"/>`
      +`<text x="${(cx-bw/2-2).toFixed(1)}" y="${(yq-5).toFixed(1)}" class="vl">${fmt(q)}</text><text x="${(cx+bw/2+2).toFixed(1)}" y="${(yr-5).toFixed(1)}" class="vl vb-cz">${vbR(r)}</text>`
      +vbQuebra(n,Math.max(7,Math.floor(gw/6.9))).map((t,j)=>`<text x="${cx.toFixed(1)}" y="${H-bot+15+j*13}" class="mx pq">${vbE(t)}</text>`).join('')+'</g>'});
  return s+`<line x1="0" x2="${W}" y1="${H-bot}" y2="${H-bot}" class="eixo"/></svg>
    <div class="vb-leg"><span><i class="bb"></i>quantidade de vendas</span><span><i class="ba"></i>recebimento (entrada paga)</span></div>`}
// rótulos das linhas: cada um tenta em cima, embaixo, mais acima e mais abaixo do ponto e fica no primeiro lugar livre
// (sem encostar noutro rótulo nem nos meses); se não houver lugar, fica fora (o valor segue no "passar o mouse")
function vbRotulos(P,W,H,top,bot,pq){const ocup=[],out=[],cw=pq?5.4:6.6;
  const livre=(x0,y0,x1,y1)=>x0>=0&&x1<=W&&y0>=2&&y1<=H-bot-2&&!ocup.some(b=>x0<b[2]+2&&b[0]<x1+2&&y0<b[3]+1&&b[1]<y1+1);
  for(const p of P.sort((a,b)=>a.ordem-b.ordem)){const w=Math.max(24,p.t.length*cw+8),x0=Math.min(Math.max(p.x-w/2,0),W-w),x1=x0+w,xc=x0+w/2;
    const cand=p.cima?[-20,6,-36,22,-52]:[6,-20,22,-36,38];let pos=null;
    for(const d of cand){const y0=p.y+d;if(livre(x0,y0,x1,y0+15)){pos=y0;break}}
    if(pos==null)continue;ocup.push([x0,pos,x1,pos+15]);
    out.push(`<rect x="${x0.toFixed(1)}" y="${pos.toFixed(1)}" width="${w.toFixed(1)}" height="15" rx="7.5" class="vb-tag ${p.cl}"/><text x="${xc.toFixed(1)}" y="${(pos+11).toFixed(1)}" class="vb-tagt ${p.cl}${pq}">${p.t}</text>`)}
  return out.join('')}
// dois anos lado a lado por mês, linhas pontilhadas
function vbAnos(A,Bv,o){o=o||{};const W=vbW(o.id,760),H=o.h||230,top=26,bot=30,gw=W/12,fv=gw<56&&o.fc?o.fc:(o.fv||fmt),pq=gw<46?' pq':'',
    all=[...A,...Bv].filter(v=>v!=null),mx=Math.max(1,...all)*1.12,Y=v=>top+(H-top-bot)*(1-v/mx),X=i=>gw*(i+.5);
  const path=S=>{let d='',ini=true;S.forEach((v,i)=>{if(v==null){ini=true;return}d+=(ini?'M':'L')+X(i).toFixed(1)+','+Y(v).toFixed(1)+' ';ini=false});return d};
  let s=`<svg viewBox="0 0 ${W} ${H}" class="graf vb-g" role="img" aria-label="${vbE(o.tit||'')}">`;
  for(const f of [.25,.5,.75])s+=`<line x1="0" x2="${W}" y1="${Y(mx*f).toFixed(1)}" y2="${Y(mx*f).toFixed(1)}" class="gl"/>`;
  s+=`<path d="${path(A)}" class="vb-ln a0"/><path d="${path(Bv)}" class="vb-ln a1"/>`;
  const P=[];
  for(let i=0;i<12;i++){const a=A[i],b=Bv[i],aCima=b==null||(a!=null&&a>=b);
    for(const [v,cl,cima] of [[a,'a0',aCima],[b,'a1',!aCima]]){if(v==null)continue;
      s+=`<circle cx="${X(i).toFixed(1)}" cy="${Y(v).toFixed(1)}" r="2.6" class="vb-pt ${cl}"><title>${MES_NOME[i]} · ${fv(v)}</title></circle>`;
      P.push({x:X(i),y:Y(v),t:fv(v),cl,cima,ordem:(cl==='a1'?0:1)*100+i})}
    s+=`<text x="${X(i).toFixed(1)}" y="${H-8}" class="mx">${MES_NOME[i]}</text>`}
  return s+vbRotulos(P,W,H,top,bot,pq)+`<line x1="0" x2="${W}" y1="${H-bot}" y2="${H-bot}" class="eixo"/></svg>`}
// uma linha só (recebimento de entrada da carteira no ano)
function vbLinha(V,o){o=o||{};const W=vbW(o.id,760),H=o.h||210,top=28,bot=30,gw=W/12,fv=gw<56&&o.fc?o.fc:(o.fv||fmt),pq=gw<46?' pq':'',mx=Math.max(1,...V.filter(v=>v!=null))*1.15,Y=v=>top+(H-top-bot)*(1-v/mx),X=i=>gw*(i+.5);
  let d='',ini=true;V.forEach((v,i)=>{if(v==null){ini=true;return}d+=(ini?'M':'L')+X(i).toFixed(1)+','+Y(v).toFixed(1)+' ';ini=false});
  let s=`<svg viewBox="0 0 ${W} ${H}" class="graf vb-g" role="img" aria-label="${vbE(o.tit||'')}">`;
  for(const f of [.25,.5,.75])s+=`<line x1="0" x2="${W}" y1="${Y(mx*f).toFixed(1)}" y2="${Y(mx*f).toFixed(1)}" class="gl"/>`;
  s+=`<path d="${d}" class="vb-ln a1 cheia"/>`;const P=[];
  V.forEach((v,i)=>{if(v==null)return;s+=`<circle cx="${X(i).toFixed(1)}" cy="${Y(v).toFixed(1)}" r="2.6" class="vb-pt a1"><title>${MES_NOME[i]} · ${fv(v)}</title></circle>`;
    P.push({x:X(i),y:Y(v),t:fv(v),cl:'a1',cima:!(i%2),ordem:i})});
  for(let i=0;i<12;i++)s+=`<text x="${X(i).toFixed(1)}" y="${H-8}" class="mx">${MES_NOME[i]}</text>`;
  return s+vbRotulos(P,W,H,top,bot,pq)+`<line x1="0" x2="${W}" y1="${H-bot}" y2="${H-bot}" class="eixo"/></svg>`}
// pizza com a legenda ao lado (quantidade e %)
function vbPizza(G){const tot=G.reduce((s,g)=>s+g[1],0);if(!tot)return '<div class="vazio">Nada com essa seleção.</div>';
  const cores=['var(--mc-red)','var(--mc-red-100)','var(--ink-4)','var(--warn-dot)','var(--info)'],R=70,cx=80,cy=80;let a=-Math.PI/2,s=`<svg viewBox="0 0 160 160" class="vb-pz" role="img" aria-label="Tipo de venda">`;
  G.forEach(([n,v],i)=>{const b=a+2*Math.PI*v/tot,lg=b-a>Math.PI?1:0,on=VB.f.tipo===n;
    const p=v===tot?`<circle cx="${cx}" cy="${cy}" r="${R}" fill="${cores[i%5]}"/>`:`<path d="M${cx},${cy} L${(cx+R*Math.cos(a)).toFixed(2)},${(cy+R*Math.sin(a)).toFixed(2)} A${R},${R} 0 ${lg} 1 ${(cx+R*Math.cos(b)).toFixed(2)},${(cy+R*Math.sin(b)).toFixed(2)} Z" fill="${cores[i%5]}"/>`;
    s+=`<g class="vb-cl${on?' on':''}" onclick="vbF('tipo',${vbE(JSON.stringify(n))})" stroke="#fff" stroke-width="1.5"><title>${vbE(n)}: ${fmt(v)} (${pctF(v,tot)})</title>${p}</g>`;a=b});
  return `<div class="vb-pzbox">${s}</svg><div class="vb-pzleg">${G.map(([n,v],i)=>`<div class="vb-cl${VB.f.tipo===n?' on':''}" onclick="vbF('tipo',${vbE(JSON.stringify(n))})"><i style="background:${cores[i%5]}"></i><span>${vbE(n)}</span><b class="num">${fmt(v)}</b><small>${pctF(v,tot)}</small></div>`).join('')}</div></div>`}

/* ---------- tela */
const vbPag=()=>['garantido','prontos','esteira','historico','estoque','pronto','repasse'].includes(rotaAtual()[1])?rotaAtual()[1]:'comercial';
// faixa vermelha, título e abas (uma por página do BI)
function vbCab(desc){const B=VB.B,fV=(EU.fontes||[]).find(x=>x.codigo==='vendas')||{},pg=vbPag();
  const chip=(c,n)=>{const x=(B.fontes||{})[c]||{};return `<span class="chip ${x.erro?'w':'ok'}" title="${esc(x.erro?'Erro na última leitura: '+x.erro:'Última mudança: '+(x.em||'—').replace('T',' ')+' · conferida '+(x.conferida||'—').replace('T',' '))}">${n} · ${x.em?dataBR(x.em):'sem carga'}</span>`};
  return `<div class="vb-faixa"><span>Base de vendas conferida em <b>${fV.conferida?dataBR(fV.conferida)+' '+fV.conferida.slice(11,16):'—'}</b></span>
    <span class="vb-chips">${chip('118','118')}${chip('bi_estoque','Estoque')}${chip('bi_lancamentos','Lançamentos')}${chip('bi_recebimento','Recebimento')}</span>
    <span id="vb-carregando" class="vb-car" hidden>atualizando…</span></div>
  <div class="cab"><div><h1>Vendas 2</h1><p>${desc}</p></div>
    <div class="acoes"><a class="btn sec sm" href="#/vendas">Vendas (versão atual)</a><button class="btn sec sm" onclick="vbTela(true)">Recarregar</button></div></div>
  <nav class="vb-abas" aria-label="Páginas do BI"><a href="#/vendas2"${pg==='comercial'?' class="on" aria-current="page"':''}>1 · Comercial</a><a href="#/vendas2/garantido"${pg==='garantido'?' class="on" aria-current="page"':''}>2 · Garantido e pós</a><a href="#/vendas2/prontos"${pg==='prontos'?' class="on" aria-current="page"':''}>3 · Unidades prontas</a><a href="#/vendas2/esteira"${pg==='esteira'?' class="on" aria-current="page"':''}>4 · Esteira</a><a href="#/vendas2/historico"${pg==='historico'?' class="on" aria-current="page"':''}>5 · Histórico</a><a href="#/vendas2/estoque"${pg==='estoque'?' class="on" aria-current="page"':''}>6 · Estoque</a><a href="#/vendas2/pronto"${pg==='pronto'?' class="on" aria-current="page"':''}>7 · Prontos</a><a href="#/vendas2/repasse"${pg==='repasse'?' class="on" aria-current="page"':''}>8 · Repasse</a></nav>`}
function vbPinta(){if(rotaAtual()[0]!=='vendas2'||!VB.P)return;if(vbPag()==='garantido')return vbPinta2();if(vbPag()==='prontos')return vbPinta3();if(vbPag()==='esteira')return vbPinta4();if(vbPag()==='historico')return vbPinta5();if(vbPag()==='estoque')return vbPinta6();if(vbPag()==='pronto')return vbPinta7();if(vbPag()==='repasse')return vbPinta8();
  const P=VB.P,B=VB.B,mes=P.de,Lall=VB.L,L=vbSel(),Ls=vbSel(true);
  const nEt=k=>Lall.filter(r=>VB_TOG.find(t=>t[0]===k)[2].includes(r.et)).length;
  const ano=+mes.slice(0,4),anoA=ano-1,par=L.filter(r=>r.eq==='PARCERIA'),prop=L.filter(r=>r.eq!=='PARCERIA');
  // comparativo do BI: validadas por mês vigente e a entrada paga delas (empresa toda; não segue os botões nem os filtros, como no BI)
  const PM={},PR={};for(const [m,n,ent] of B.comp||[]){PM[m]=n;PR[m]=+ent||0}
  const serie=(O,y,ate)=>MES_NOME.map((_,i)=>{const m=y+'-'+p2(i+1);return m>ate?null:(O[m]||0)});
  const atual=P.atual,vA=serie(PM,anoA,atual),vB=serie(PM,ano,atual),rA=serie(PR,anoA,atual),rB=serie(PR,ano,atual),sm=a=>a.reduce((s,v)=>s+(v||0),0);
  const lanc={};for(const [m,e,n] of B.lanc||[])if(!/^CONTAR/.test(e||''))lanc[m]=(lanc[m]||0)+(n>=1?n:0);
  const hojeM=(B.hoje||'').slice(0,7),lA=MES_NOME.map((_,i)=>lanc[anoA+'-'+p2(i+1)]||0),lB=MES_NOME.map((_,i)=>{const m=ano+'-'+p2(i+1);return m>hojeM?null:(lanc[m]||0)});
  const RC={};for(const [m,v] of B.receb||[])RC[m]=v;const rcB=MES_NOME.map((_,i)=>{const m=ano+'-'+p2(i+1);return RC[m]??null}),rcTot=sm(rcB);
  const v118={};for(const [m,n] of B.v118||[])v118[m]=n;const m3=[3,2,1].map(k=>mesAdd(hojeM,-k));
  // estoque (planilha do BI): sem vaga; "S/ Especiais" tira também especial e loja
  const E=(B.estoque||[]).filter(r=>r[1]&&r[1]!=='VAGA'),Es=E.filter(r=>!['ESPECIAL','LOJA'].includes(r[1]));
  const eGr=(A,i)=>{const M=new Map();for(const r of A){const k=r[i];if(k==null)continue;M.set(k,(M.get(k)||0)+r[5])}return [...M].sort((a,b)=>b[1]-a[1])};
  const eTot=E.reduce((s,r)=>s+r[5],0),eTip=eGr(Es,1),eEsp=E.filter(r=>r[1]==='ESPECIAL').reduce((s,r)=>s+r[5],0),eReg=eGr(E,2),eEmp=eGr(Es,0);
  const susp=E.filter(r=>r[4]==='SUSPENSA').reduce((s,r)=>s+r[5],0);
  const tipos=vbGr(L,'tipo'),semTipo=L.filter(r=>!r.tipo).length;
  const rMes=RC[mes];
  const meses=[...new Set(P.mensal.map(x=>x[0]))].filter(m=>m<=atual).sort().reverse().slice(0,24);
  const filtros=Object.entries(VB.f);
  const tog=([k,t])=>`<button class="vb-tog${VB.sel[k]?' on':''}" onclick="vbTog('${k}')" aria-pressed="${VB.sel[k]}"><i></i><span><small>${t}</small><b class="num">${fmt(nEt(k))}</b></span></button>`;
  const quadro=(tit,corpo,cl,sub)=>`<section class="vb-q ${cl||''}"><h3>${tit}</h3>${sub?`<p class="vb-sub">${sub}</p>`:''}${corpo}</section>`;
  $('#app').innerHTML=`<div class="tela vb">
  ${vbCab('A página 1 do DASHBOARD do Power BI (Vendas · Comercial), com os dados da Base Central. Os botões de cima ligam e desligam as etapas; clique numa barra para filtrar a página.')}

  <div class="vb-topo">
    <label class="vb-mes"><small>Mês vigente</small><select onchange="vbMes(this.value)">${meses.map(m=>`<option value="${m}"${m===mes?' selected':''}>${mesTxt(m)}${m===atual?' (atual)':''}</option>`).join('')}</select></label>
    <div class="vb-card vb-n"><b class="num">${fmt(L.length)}</b><small>${filtros.length?'com o filtro':'selecionados'}</small></div>
    <div class="vb-togs">${VB_TOG.map(tog).join('')}</div>
    <div class="vb-card"><b class="num">${vbR(vbSoma(L,'ent'))}</b><small>Recebimento total</small><span title="Soma da entrada paga de todas as linhas do mês, com propostas e canceladas: é o número do cartão do BI">mês inteiro ${vbR(vbSoma(Lall,'ent'))}</span></div>
    <div class="vb-card"><b class="num">${vbR(vbSoma(L,'vgv'))}</b><small>Total VGV</small></div>
    <div class="vb-card"><b class="num">${vbR(rMes)}</b><small>Entrada venda nova</small><span>acumulado do mês · carteira</span></div>
  </div>
  ${filtros.length?`<div class="vb-filtros">${filtros.map(([k,v])=>`<button class="vb-fchip" onclick="vbF('${k}',${vbE(JSON.stringify(v))})">${VB_FN[k]||k}: <b>${vbE(String(v).replace(/^[A-H] · /,''))}</b> ×</button>`).join('')}<button class="btn lk" onclick="vbLimpa()">Tirar todos</button></div>`:''}

  <div class="vb-grade">
    ${quadro('Vendas e recebimento por semana',vbBox('sem',vbSemana(L)),'a-sem')}
    ${quadro('Vendas por diretoria',vbBox('dir',vbCols(vbGr(L,'dir'),{id:'dir',k:'dir',tit:'Vendas por diretoria',h:220})),'a-dir')}
    <div class="a-pes vb-pes">
      ${quadro('Superintendentes',vbLista(vbGr(L,'sup'),{k:'sup'}))}
      ${quadro('Gerentes',vbLista(vbGr(prop,'ger'),{k:'ger',cor:'m'}))}
      ${quadro('Consultores',vbLista(vbGr(prop,'vend'),{k:'vend',cor:'c'}))}
      ${quadro('Parceiros',vbLista(vbGr(par,'emp_parc'),{k:'emp_parc',cor:'c'}))}
      ${quadro('Gerentes de parceria',vbLista(vbGr(par,'ger'),{k:'ger',cor:'m'}))}
      ${quadro('Coordenadores de parceria',vbLista(vbGr(par,'vend'),{k:'vend',cor:'c'}))}
    </div>
    <div class="a-rec vb-dois">
      ${quadro('Recebimento',vbLista(vbGr(L,'dir','ent'),{k:'dir',fv:v=>fmt(Math.round(v))}),'','Diretores e superintendentes estratégicos')}
      ${quadro('Recebimento',vbLista(vbGr(L,'sup','ent').slice(0,8),{k:'sup',fv:v=>fmt(Math.round(v))}),'','Superintendentes campeões')}
    </div>
    ${quadro('Produtos campeões',vbBox('pro',vbProdutos(L)),'a-pro')}
    <div class="a-fx vb-fx">
      ${quadro('Faixas de renda',vbBox('fr',vbCols(vbGr(L,'fr').sort((a,b)=>a[0].localeCompare(b[0])),{id:'fr',k:'fr',pct:true,h:190,bot:44})),'','Renda informada; vazia ou zero fica de fora')}
      ${quadro('Faixa de entrada',vbBox('fe',vbCols(vbGr(L,'fe').sort((a,b)=>a[0].localeCompare(b[0])),{id:'fe',k:'fe',pct:true,cor:'az',h:190,bot:44})),'','Entrada paga (R$)')}
      ${quadro('Faixa etária',vbBox('fi',vbCols(vbGr(L,'fi').sort((a,b)=>a[0].localeCompare(b[0])),{id:'fi',k:'fi',pct:true,cor:'vd',h:190,bot:44})))}
    </div>
  </div>

  <div class="vb-baixo">
    <section class="vb-q vb-comp"><h3 class="vb-h2">Comparativo · ${anoA} x ${ano}</h3>
      <div class="vb-dois">
        <div><div class="vb-cmp"><h4>Vendas <small>validadas</small></h4><div class="vb-anos"><div><small>${anoA}</small><b class="num">${fmt(sm(vA))}</b></div><div><small>${ano}</small><b class="num">${fmt(sm(vB))}</b></div></div></div>
          <div class="vb-leg"><span><i class="a0"></i>${anoA}</span><span><i class="a1"></i>${ano}</span></div>${vbBox('cv',vbAnos(vA,vB,{id:'cv',tit:'Vendas por mês',h:260}))}</div>
        <div><div class="vb-cmp"><h4>Recebimento <small>entrada paga das validadas</small></h4><div class="vb-anos"><div><small>${anoA}</small><b class="num">${vbR(sm(rA))}</b></div><div><small>${ano}</small><b class="num">${vbR(sm(rB))}</b></div></div></div>
          <div class="vb-leg"><span><i class="a0"></i>${anoA}</span><span><i class="a1"></i>${ano}</span></div>${vbBox('cr',vbAnos(rA,rB,{id:'cr',tit:'Recebimento por mês',fv:vbR,fc:vbRc,h:260}))}</div>
      </div>
      <div class="vb-tres">
        <div><h4>Tipo de venda <small>(repasse imediato, futuro, venda direta e à vista)</small></h4>${vbPizza(tipos)}${semTipo?`<p class="nota">${fmt(semTipo)} sem tipo na base de vendas (coluna ESCRITURA UAU vazia) ficam fora, como no BI.</p>`:''}</div>
        <div><h4>Lançamentos <small>(unidades)</small></h4><div class="vb-leg"><span><i class="a0"></i>${anoA} · ${fmt(sm(lA))}</span><span><i class="a1"></i>${ano} · ${fmt(sm(lB))}</span></div>${vbBox('la',vbAnos(lA,lB,{id:'la',tit:'Lançamentos por mês',h:200}))}</div>
        <div><h4>Recebimento · entrada venda nova <b class="num">${fmt(Math.round(rcTot))}</b></h4>${vbBox('rc',vbLinha(rcB,{id:'rc',fv:vbR,fc:vbRc,tit:'Recebimento de entrada de venda nova'}))}</div>
      </div>
    </section>
    <div class="vb-dir">
      ${quadro('Estoque por empreendimento',vbLista(eEmp,{alto:true}),'vb-est','S/ especiais · disponível + venda suspensa')}
      <section class="vb-q vb-res">
        <h3>Vendas por data de contrato · ${ano}</h3><p class="vb-sub">118, sem canceladas (regra do BI)</p>
        <div class="vb-m3">${m3.map(m=>`<div><small>${MES_NOME[+m.slice(5,7)-1]}</small><b class="num">${fmt(v118[m]||0)}</b></div>`).join('')}</div>
        <h3 class="vb-mt">Estoque atual</h3><b class="num vb-et">${fmt(eTot-eEsp)}</b><p class="vb-sub">S/ especiais · ${fmt(susp)} em venda suspensa</p>
        <table class="vb-tb"><thead><tr><th>Tipologia</th><th class="n">Qtde</th></tr></thead><tbody>${eTip.map(([t,n])=>`<tr><td>${vbE(t)}</td><td class="n">${fmt(n)}</td></tr>`).join('')}
          <tr class="tt"><td>Total</td><td class="n">${fmt(eTip.reduce((s,x)=>s+x[1],0))}</td></tr><tr><td>Especial</td><td class="n">${fmt(eEsp)}</td></tr></tbody></table>
        <table class="vb-tb"><thead><tr><th>Região</th><th class="n">Qtde</th></tr></thead><tbody>${eReg.map(([t,n])=>`<tr><td>${t==='CENTRO'?'CENTRO':'ZONA '+vbE(t)}</td><td class="n">${fmt(n)}</td></tr>`).join('')}
          <tr class="tt"><td>Total</td><td class="n">${fmt(eReg.reduce((s,x)=>s+x[1],0))}</td></tr></tbody></table>
      </section>
    </div>
  </div>

  <details class="painel vb-notas"><summary>Como cada número é contado (e o que muda em relação ao BI)</summary><ul>
    <li><b>Botões do topo:</b> Venda = validadas + aguardando assinatura + prestadores SV; Crédito MC; Venda 100% OK; Comercial proposta. As etapas vêm da tela Esteira da aba Vendas. Ligados juntos, os três primeiros dão o "Em andamento" da aba Vendas.</li>
    <li><b>Recebimento total</b> soma a entrada paga do que está selecionado. O cartão do BI soma o mês inteiro, com propostas e canceladas (o "mês inteiro" embaixo do número).</li>
    <li><b>Entrada venda nova</b> e a linha do recebimento vêm da planilha da carteira (Atualização Valor Carteira), a mesma do BI.</li>
    <li><b>Comparativo:</b> como no BI, só as validadas (SV validado CEF ou direto/NR), por mês vigente, da empresa toda: não segue os botões nem os filtros. ${ano} vai até ${mesTxt(atual)}. O recebimento é a entrada paga dessas vendas; entrada paga maior que o valor da venda não entra (há uma no HISTÓRICO: VILA CARRAO U-1307, ago/25, com "2345678'0." digitado).</li>
    <li><b>Vendas por data de contrato:</b> 118 pela data da venda, sem canceladas, com finalidade venda aprovada, recompra, repasse futuro, transferência assistida ou solicitação de distrato de venda (a mesma regra dos cartões do BI).</li>
    <li><b>Estoque e lançamentos</b> vêm das planilhas que o BI lê (STOCK e LANÇAMENTOS), sincronizadas de hora em hora; a coluna de cliente do estoque não sobe. A aba Estoque da Vendas usa o Anapro, por isso os números podem diferir um pouco.</li>
    <li><b>Tipo de venda:</b> coluna ESCRITURA UAU da base de vendas (A REPASSAR = repasse imediato).</li>
    <li><b>Faixas:</b> as mesmas do BI. Renda e entrada vazias ou zero ficam de fora; idade só de 18 a 100 anos.</li>
  </ul></details>
  </div>`;
  document.title='Vendas 2 · Base Central · Metrocasa';
  if(!VB.medindo)vbMede()}

/* ---------- página 2 do BI: Vendas · Garantido e Pós (#/vendas2/garantido)
   Base = a "Classificação Estágio" VENDA do BI (validadas + aguardando assinatura + prestadores SV) do mês vigente escolhido.
   Não segue os botões da página 1, como no BI; os filtros (diretoria, superintendente, tipologia, cliques nas barras) valem para a página toda. */
const VB_VENDA=['validada','venda','prestador'];
const vbMd=a=>{a=a.filter(v=>v!=null&&isFinite(v)).sort((x,y)=>x-y);const n=a.length;return n?(n%2?a[(n-1)/2]:(a[n/2-1]+a[n/2])/2):null};
const vbAv=a=>{a=a.filter(v=>v!=null&&isFinite(v));return a.length?a.reduce((s,v)=>s+v,0)/a.length:null};
const vbPc=x=>x==null||!isFinite(x)?'—':(x*100).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2})+'%';
const vbN=v=>v==null||!isFinite(v)?'—':fmt(Math.round(v));
function vbSel2(){let L=VB.L.filter(r=>VB_VENDA.includes(r.et));for(const [k,v] of Object.entries(VB.f))L=L.filter(r=>(r[k]??'(sem)')===v);return L}
function vbSet(k,v){if(v)VB.f[k]=v;else delete VB.f[k];vbPinta()}
// os números de uma linha das tabelas do BI (médias como o BI: só de quem tem o valor; % sobre o valor da venda)
function vbAg(A){const q=k=>A.map(r=>r[k]==null?null:+r[k]),pv=k=>A.map(r=>r.vgv>0?(+r[k]||0)/r.vgv:null);
  return {n:A.length,rec:vbSoma(A,'ent'),vgv:vbAv(q('vgv')),m2:vbAv(q('vm2')),gar:vbAv(q('gar')),pgar:vbAv(A.map(r=>r.vgv>0&&r.gar!=null?r.gar/r.vgv:null)),
    tot:vbSoma(A,'vgv'),mrec:vbAv(q('entr')),pre:vbAv(q('pre')),ppre:vbAv(pv('pre')),pos:vbAv(q('pos')),ppos:vbAv(pv('pos')),pst:vbAv(q('pst')),ppst:vbAv(pv('pst'))}}
const VB_COL={n:['Qtde',x=>fmt(x.n)],pct:['%',(x,t)=>vbPc(t?x.n/t:null)],rec:['Recebimento',x=>vbN(x.rec)],vgv:['Média VGV',x=>vbN(x.vgv)],m2:['Média VLR m²',x=>vbN(x.m2)],
  gar:['Média garantido',x=>vbN(x.gar)],pgar:['Média % garantido',x=>vbPc(x.pgar)],tot:['Total VGV',x=>vbN(x.tot)],pre:['Média pré-chaves',x=>vbN(x.pre)],ppre:['Média % pré-chaves',x=>vbPc(x.ppre)],
  pos:['Média pós-chaves',x=>vbN(x.pos)],ppos:['Média % pós-chaves',x=>vbPc(x.ppos)],pst:['Média pró-soluto',x=>vbN(x.pst)],mrec:['Média de recebimento',x=>vbN(x.mrec)],ppst:['Média % pró-soluto',x=>vbPc(x.ppst)]};
// tabela agrupada: linhas por grupo (k), total embaixo; sub = grupo dentro do grupo (tipo de venda → tipologia, nas prontas)
function vbTabela(A,k,cols,o){o=o||{};if(!A.length)return '<div class="vazio">Nenhuma venda com essa seleção.</div>';
  const tot=A.length,cab=`<tr><th>${o.rot||'Tipologia'}</th>${cols.map(c=>`<th class="n">${VB_COL[c][0]}</th>`).join('')}</tr>`;
  const lin=(nome,B,cl,ref)=>{const x=vbAg(B);return `<tr class="${cl||''}"><td>${nome}</td>${cols.map(c=>`<td class="n">${VB_COL[c][1](x,ref??tot)}</td>`).join('')}</tr>`};
  const grupos=G=>[...G].sort((a,b)=>b[1].length-a[1].length||String(a[0]).localeCompare(String(b[0])));
  const por=(B,kk)=>{const M=new Map();for(const r of B){const g=r[kk]??'(sem)';if(!M.has(g))M.set(g,[]);M.get(g).push(r)}return grupos(M)};
  let corpo='';
  if(o.sub){for(const [g,B] of por(A,o.sub)){corpo+=lin(vbE(g),B,'gr');for(const [t,C] of por(B,k))corpo+=lin('<span class="vb-in">'+vbE(t)+'</span>',C,'',tot)}}
  else for(const [g,B] of por(A,k))corpo+=lin(vbE(g),B);
  return `<div class="vb-tw"><table class="vb-tb vb-bi"><thead>${cab}</thead><tbody>${corpo}${lin('Total',A,'tt')}</tbody></table></div>`}
// tabela de três tipologias (TIPOLOGIA COM ESPECIAL), com o % dentro delas, como o quadrinho embaixo das tabelas do BI
function vbTres(A,cols){const B=A.filter(r=>['1D + OFFICE','STUDIO','STUDIO 24'].includes(r.tip));if(!B.length)return '';
  const tot=B.length,M=new Map();for(const r of B){if(!M.has(r.tip))M.set(r.tip,[]);M.get(r.tip).push(r)}
  return `<div class="vb-tw"><table class="vb-tb vb-bi vb-tres3"><tbody>${[...M].sort((a,b)=>a[0].localeCompare(b[0])).map(([t,C])=>{const x=vbAg(C);return `<tr><td>${vbE(t)}</td>${cols.map(c=>`<td class="n">${VB_COL[c][1](x,tot)}</td>`).join('')}</tr>`}).join('')}</tbody></table></div>`}
// mediana ou média de um campo por grupo, maior primeiro
function vbMed(L,k,campo,f,filtro){const M=new Map();for(const r of L){const v=+r[campo];if(r[k]==null||!(filtro?filtro(v):v>0))continue;if(!M.has(r[k]))M.set(r[k],[]);M.get(r[k]).push(v)}
  return [...M].map(([g,a])=>[g,f(a)]).sort((a,b)=>b[1]-a[1])}
// os dois meses anteriores, só para a "Evolutiva de vendas por tipologia" (busca uma vez por mês escolhido)
async function vbEvol(mes){if(VB.evc===mes)return;VB.evc=mes;
  try{const P=await rpc('bc_vendas_painel',{p_de:mesAdd(mes,-2)+'-01',p_ate:mesAdd(mes,-1)+'-01'});if(VB.evc!==mes)return;VB.ev={mes,L:vbLinhas(P,{tipo:[]})}}
  catch(e){VB.evc=null;toast(esc(msgErro(e)),true);return}
  if(rotaAtual()[0]==='vendas2'&&vbPag()==='garantido')vbPinta()}
function vbEvolTab(mes,Lm){if(!VB.ev||VB.ev.mes!==mes){vbEvol(mes);return '<div class="esqueleto" style="height:180px"></div>'}
  const ms=[mesAdd(mes,-2),mesAdd(mes,-1),mes],por={};
  const filt=r=>VB_VENDA.includes(r.et)&&Object.entries(VB.f).every(([k,v])=>(r[k]??'(sem)')===v);
  for(const r of VB.ev.L.filter(filt))(por[r.mes]=por[r.mes]||[]).push(r);por[mes]=Lm;
  const tip=new Set();ms.forEach(m=>(por[m]||[]).forEach(r=>tip.add(r.tipAj??'(sem)')));
  const cnt=(m,t)=>(por[m]||[]).filter(r=>(r.tipAj??'(sem)')===t).length,tm=m=>(por[m]||[]).length,tg=ms.reduce((s,m)=>s+tm(m),0);
  const lin=t=>{const tot=ms.reduce((s,m)=>s+cnt(m,t),0);return `<tr><td>${vbE(t)}</td>${ms.map(m=>{const n=cnt(m,t);return `<td class="n">${n?fmt(n):''}</td><td class="n">${n?vbPc(n/tm(m)):''}</td>`}).join('')}<td class="n tt">${fmt(tot)}</td><td class="n tt">${vbPc(tot/tg)}</td></tr>`};
  return `<div class="vb-tw"><table class="vb-tb vb-bi"><thead><tr><th rowspan="2">Tipologia</th>${ms.map(m=>`<th colspan="2" class="c">${MES_NOME[+m.slice(5,7)-1]}/${m.slice(2,4)}</th>`).join('')}<th colspan="2" class="c">Total</th></tr>
    <tr>${ms.map(()=>'<th class="n">Vendas</th><th class="n">%</th>').join('')}<th class="n">Vendas</th><th class="n">%</th></tr></thead>
    <tbody>${[...tip].sort().map(lin).join('')}<tr class="tt"><td>Total</td>${ms.map(m=>`<td class="n">${fmt(tm(m))}</td><td class="n">${tm(m)?'100,00%':''}</td>`).join('')}<td class="n">${fmt(tg)}</td><td class="n">100,00%</td></tr></tbody></table></div>`}
// relação de unidades (sem nome de cliente)
function vbRelacao(L){if(!L.length)return '<div class="vazio">Nenhuma venda com essa seleção.</div>';const A=L.slice().sort((a,b)=>(b.vgv||0)-(a.vgv||0));
  const c=[['Tipologia',r=>vbE(r.tipAj||'—')],['Gerente',r=>vbE(r.ger||'—')],['Superint.',r=>vbE(r.sup||'—')],['Renda alçada',r=>vbN(r.renda_alc),1],['Renda',r=>vbN(r.renda),1],['VGV',r=>vbN(r.vgv),1],
    ['Garantido',r=>vbN(r.gar),1],['Pré-chaves',r=>vbN(r.pre),1],['Pós-chaves',r=>vbN(r.pos),1],['Pró-soluto',r=>vbN(r.pst),1]];
  const md=k=>vbN(vbAv(A.map(r=>r[k]==null?null:+r[k])));
  return `<div class="vb-tw alto"><table class="vb-tb vb-bi vb-rel"><thead><tr><th>Unidade</th>${c.map(x=>`<th${x[2]?' class="n"':''}>${x[0]}</th>`).join('')}</tr></thead>
    <tbody>${A.map(r=>`<tr><td>${vbE(r.emp||'—')} <b>${vbE(r.un||'')}</b></td>${c.map(x=>`<td${x[2]?' class="n"':''}>${x[1](r)}</td>`).join('')}</tr>`).join('')}
    <tr class="tt"><td>Média · ${fmt(A.length)} vendas</td><td></td><td></td><td></td>${['renda_alc','renda','vgv','gar','pre','pos','pst'].map(k=>`<td class="n">${md(k)}</td>`).join('')}</tr></tbody></table></div>`}
// comprometimento de renda: média de parcela pré-chaves ÷ renda, por tipologia (o número de baixo é a parcela média)
function vbCompr(L){const M=new Map();for(const r of L){if(!(r.renda>0)||r.parc==null||!r.tipAj)continue;if(!M.has(r.tipAj))M.set(r.tipAj,[]);M.get(r.tipAj).push(r)}
  const G=[...M].map(([t,a])=>[t,vbAv(a.map(r=>r.parc/r.renda)),vbAv(a.map(r=>+r.parc))]).sort((a,b)=>b[1]-a[1]);if(!G.length)return '<div class="vazio">Nada com essa seleção.</div>';
  const W=vbW('cp',560),H=200,top=36,bot=30,gw=W/G.length,bw=Math.min(64,gw*.6),mx=Math.max(.01,...G.map(g=>g[1]))*1.08,Y=v=>top+(H-top-bot)*(1-v/mx);
  let s=`<svg viewBox="0 0 ${W} ${H}" class="graf vb-g" role="img" aria-label="Comprometimento de renda por tipologia">`;
  G.forEach(([t,p,pa],i)=>{const cx=gw*(i+.5),y=Y(p),on=VB.f.tipAj===t;
    s+=`<g class="vb-cl${on?' on':''}" onclick="vbF('tipAj',${vbE(JSON.stringify(t))})"><rect x="${(cx-bw/2).toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(1,H-bot-y).toFixed(1)}" rx="2" class="bb"><title>${vbE(t)}: ${vbPc(p)} da renda · parcela média ${vbN(pa)}</title></rect>`
      +`<text x="${cx.toFixed(1)}" y="${(y-17).toFixed(1)}" class="vl">${(p*100).toLocaleString('pt-BR',{minimumFractionDigits:1,maximumFractionDigits:1})}%</text><text x="${cx.toFixed(1)}" y="${(y-5).toFixed(1)}" class="vp">${fmt(Math.round(pa))}</text>`
      +vbQuebra(t,Math.max(7,Math.floor(gw/6.9))).slice(0,2).map((x,j)=>`<text x="${cx.toFixed(1)}" y="${H-bot+14+j*12}" class="mx${gw<66?' pq':''}">${vbE(x)}</text>`).join('')+'</g>'});
  return s+`<line x1="0" x2="${W}" y1="${H-bot}" y2="${H-bot}" class="eixo"/></svg>`}
function vbPinta2(){const P=VB.P,mes=P.de,atual=P.atual,L=vbSel2(),Lmes=VB.L.filter(r=>VB_VENDA.includes(r.et));
  const meses=[...new Set(P.mensal.map(x=>x[0]))].filter(m=>m<=atual).sort().reverse().slice(0,24),filtros=Object.entries(VB.f);
  const opc=(k,lab)=>{const vs=[...new Set(Lmes.map(r=>r[k]).filter(v=>v!=null))].sort((a,b)=>String(a).localeCompare(String(b)));
    return `<label class="vb-mes"><small>${lab}</small><select onchange="vbSet('${k}',this.value)"><option value="">Todos</option>${vs.map(v=>`<option value="${vbE(v)}"${VB.f[k]===v?' selected':''}>${vbE(v)}</option>`).join('')}</select></label>`};
  const quadro=(tit,corpo,cl,sub)=>`<section class="vb-q ${cl||''}"><h3>${tit}</h3>${sub?`<p class="vb-sub">${sub}</p>`:''}${corpo}</section>`;
  const cef=L.filter(r=>r.tv==='CEF'),dir=L.filter(r=>r.tv==='DIRETO'),vis=L.filter(r=>r.tv==='A VISTA'),pr=L.filter(r=>r.q==='6');
  const ord=G=>G.sort((a,b)=>String(a[0]).localeCompare(String(b[0]))),tot=L.length;
  const fpG=ord(vbGr(L,'fp')),fiG=vbGr(L,'fi'),idd=v=>v>=16&&v<=100;
  const colsCEF=['n','pct','rec','vgv','m2','gar','pgar','tot','pre','ppre','pos','ppos','pst','ppst'];
  $('#app').innerHTML=`<div class="tela vb vb2">
  ${vbCab('A página 2 do DASHBOARD do Power BI (Vendas · Garantido e Pós): só as vendas (validadas, aguardando assinatura e prestadores SV) do mês vigente, como no BI. Clique numa barra para filtrar a página.')}
  <div class="vb-topo2">
    <label class="vb-mes"><small>Período de vendas · mês vigente</small><select onchange="vbMes(this.value)">${meses.map(m=>`<option value="${m}"${m===mes?' selected':''}>${mesTxt(m)}${m===atual?' (atual)':''}</option>`).join('')}</select></label>
    ${opc('dir','Diretoria')}${opc('sup','Superintendente')}${opc('tipAj','Tipologia')}
    <div class="vb-card vb-n"><b class="num">${fmt(tot)}</b><small>${filtros.length?'vendas com o filtro':'vendas no mês'}</small></div>
  </div>
  ${filtros.length?`<div class="vb-filtros">${filtros.map(([k,v])=>`<button class="vb-fchip" onclick="vbF('${k}',${vbE(JSON.stringify(v))})">${VB_FN[k]||k}: <b>${vbE(String(v).replace(/^[A-I] · /,''))}</b> ×</button>`).join('')}<button class="btn lk" onclick="vbLimpa()">Tirar todos</button></div>`:''}
  <div class="vb2-grade">
    <div class="vb2-esq">
      ${quadro('Análise: vendas CEF',vbTabela(cef,'tipAj',colsCEF)+vbTres(cef,colsCEF))}
      ${quadro('Análise de vendas: geral',vbTabela(L,'tipAj',['n','pct','rec','vgv','m2','gar','pgar','tot','ppre','ppos'])+vbTres(L,['n','pct','rec','vgv','m2','gar','pgar','tot','ppre','ppos']),'','Todos os tipos de venda')}
      ${quadro('Análise: vendas diretas',vbTabela(dir,'tipAj',['n','pct','rec','vgv','m2','tot','ppre','ppos']))}
      ${quadro('Análise: vendas à vista',vbTabela(vis,'tipAj',['n','pct','rec','vgv','m2','tot']))}
      ${quadro('Análise: vendas de unidades prontas',vbTabela(pr,'tipAj',['n','pct','rec','vgv','m2','tot','ppre','ppos'],{sub:'tv',rot:'Tipo de venda · tipologia'}),'','Quadrante 6 da base de vendas')}
    </div>
    <div class="vb2-dir">
      <div class="vb-dois">
        ${quadro('Faixas de pós-chaves',vbLista(fpG,{k:'fp',fv:v=>vbPc(v/tot)+' · '+fmt(v),alto:true}),'','Pós-chaves ÷ valor da venda')}
        <div class="vb-fx">
          ${quadro('Vendas · semanal',vbBox('s2',vbCols(ord(vbGr(L,'sem')),{id:'s2',k:'sem',tit:'Vendas por semana',h:170})))}
          ${quadro('Vendas por empreendimento',vbLista(vbGr(L,'emp'),{k:'emp'}))}
        </div>
      </div>
      ${quadro('Evolutiva de vendas por tipologia',vbEvolTab(mes,L),'','Três últimos meses vigentes')}
      ${quadro('Relação de unidades',vbRelacao(L),'','Maior VGV primeiro · sem dados do cliente')}
      ${quadro('Comprometimento de renda por tipologia',vbBox('cp',vbCompr(L)),'','Média de parcela pré-chaves ÷ renda; embaixo, a parcela média')}
    </div>
  </div>
  <div class="vb2-baixo">
    ${quadro('Faixas de renda',vbBox('r1',vbCols(ord(vbGr(L,'fr')),{id:'r1',k:'fr',pct:true,h:210,bot:44})),'','Renda informada; vazia ou zero fica de fora')}
    ${quadro('Faixa etária',vbBox('r2',vbCols(fiG,{id:'r2',k:'fi',pct:true,cor:'vd',h:210,bot:44})))}
    ${quadro('Faixa de entrada',vbBox('r3',vbCols(ord(vbGr(L,'fe')),{id:'r3',k:'fe',pct:true,cor:'az',h:210,bot:44})),'','Entrada paga (R$)')}
    ${quadro('Média de renda por tipologia',vbBox('t1',vbCols(vbMed(L,'tipAj','renda',vbMd),{id:'t1',k:'tipAj',h:210,bot:40,fv:vbN})),'','Mediana, como no BI')}
    ${quadro('Média de idade por tipologia',vbBox('t2',vbCols(vbMed(L,'tipAj','idade',vbAv,idd),{id:'t2',k:'tipAj',cor:'vd',h:210,bot:40,fv:vbN})))}
    ${quadro('Média de entrada por tipologia',vbBox('t3',vbCols(vbMed(L,'tipAj','ent',vbAv),{id:'t3',k:'tipAj',cor:'az',h:210,bot:40,fv:vbN})),'','Entrada paga, sem as vazias ou zero')}
    ${quadro('Média de renda por categoria de uso',vbLista(vbMed(L,'cat','renda',vbMd),{k:'cat',fv:vbN}),'','Mediana, como no BI')}
    ${quadro('Média de idade por categoria de uso',vbLista(vbMed(L,'cat','idade',vbAv,idd),{k:'cat',cor:'vd',fv:vbN}))}
    ${quadro('Média de entrada por categoria de uso',vbLista(vbMed(L,'cat','ent',vbAv),{k:'cat',cor:'az',fv:vbN}))}
  </div>
  <details class="painel vb-notas"><summary>Como cada número é contado (e o que muda em relação ao BI)</summary><ul>
    <li><b>Base:</b> a classificação VENDA do BI: validadas (SV validado CEF ou direto/NR, transferência assistida), aguardando assinatura e prestadores SV, do mês vigente. Os botões da página 1 não mudam esta página, como no BI.</li>
    <li><b>Tipologia</b> é a "Tipologia Ajustada" do BI: 1D + OFFICE RET 1 pelo valor da venda CEF (abaixo de 204.787,80 a partir de 2026) e STUDIO RET 1 = studio CEF com renda até 2.850.</li>
    <li><b>Médias</b> contam só quem tem o valor. Os % (garantido, pré-chaves, pós-chaves, pró-soluto) são a média do % de cada venda sobre o valor da venda. Recebimento = entrada paga.</li>
    <li><b>Prontas:</b> quadrante 6 da base de vendas, como no BI.</li>
    <li><b>Médias por tipologia e categoria de uso:</b> renda pela mediana (como o BI); idade e entrada pela média.</li>
    <li>No BI, a tabela "geral" separa como "comercial proposta" umas poucas vendas que a coluna PRE-VENDA OU VENDA da planilha ainda não atualizou; aqui elas entram como venda. O total é o mesmo.</li>
  </ul></details>
  </div>`;
  document.title='Garantido e pós · Vendas 2 · Base Central · Metrocasa';
  if(!VB.medindo)vbMede()}

/* ---------- página 3 do BI: Vendas · Unidades Prontas (#/vendas2/prontos)
   Base = vendas do mês vigente em unidade de quadrante 6, 7 ou 8 (pronta, transferência, recompra), em qualquer etapa da esteira.
   Os botões de etapa são desta página (no BI, nenhum marcado = todos). */
VB.sel3={venda:true,credito:true,ok100:true,proposta:true};
const VB_CL3={validada:'VENDA',venda:'VENDA',prestador:'VENDA',credito:'CRÉDITO MC',ok100:'VENDA 100% OK',proposta:'COMERCIAL PROPOSTA'};
const VB_CL3O=['COMERCIAL PROPOSTA','CRÉDITO MC','VENDA','VENDA 100% OK'],VB_CL3C={'COMERCIAL PROPOSTA':'p0','CRÉDITO MC':'p1','VENDA':'p2','VENDA 100% OK':'p3'};
const vbPronta=r=>['6','7','8'].includes(r.q)&&VB_CL3[r.et];
function vbTog3(k){VB.sel3[k]=!VB.sel3[k];vbPinta()}
function vbSel3(){const et=VB_TOG.filter(t=>VB.sel3[t[0]]).flatMap(t=>t[2]);let L=VB.L.filter(r=>vbPronta(r)&&et.includes(r.et));
  for(const [k,v] of Object.entries(VB.f))L=L.filter(r=>(r[k]??'(sem)')===v);return L}
// barras empilhadas por etapa (como os ranks do BI): horizontais (superintendentes) ou em colunas (empreendimentos)
function vbPilha(L,k,o){o=o||{};const M=new Map();for(const r of L){const g=r[k];if(g==null)continue;if(!M.has(g))M.set(g,{});const c=VB_CL3[r.et];M.get(g)[c]=(M.get(g)[c]||0)+1}
  const G=[...M].map(([g,c])=>[g,c,Object.values(c).reduce((s,v)=>s+v,0)]).sort((a,b)=>b[2]-a[2]||String(a[0]).localeCompare(String(b[0]))).slice(0,o.max||12);
  if(!G.length)return '<div class="vazio">Nada com essa seleção.</div>';
  const mx=Math.max(...G.map(g=>g[2])),leg=`<div class="vb-leg">${VB_CL3O.map(c=>`<span><i class="vb-p ${VB_CL3C[c]}"></i>${c.toLowerCase()}</span>`).join('')}</div>`;
  if(o.horiz){const W=vbW(o.id,420),lw=Math.min(130,W*.3),bh=22,H=G.length*(bh+10)+6,X=v=>(W-lw-30)*v/mx;
    let s=`<svg viewBox="0 0 ${W} ${H}" class="graf vb-g" role="img" aria-label="${vbE(o.tit||'')}">`;
    G.forEach(([g,c,t],i)=>{const y=6+i*(bh+10),on=VB.f[k]===g;let x=lw+4;
      s+=`<g class="vb-cl${on?' on':''}" onclick="vbF('${k}',${vbE(JSON.stringify(g))})"><title>${vbE(g)}: ${VB_CL3O.filter(e=>c[e]).map(e=>e.toLowerCase()+' '+c[e]).join(' · ')}</title><text x="${lw}" y="${y+bh/2+4}" class="mx vb-ld">${vbE(g)}</text>`;
      for(const e of VB_CL3O){if(!c[e])continue;const w=X(c[e]);s+=`<rect x="${x.toFixed(1)}" y="${y}" width="${Math.max(1,w).toFixed(1)}" height="${bh}" class="vb-p ${VB_CL3C[e]}"/>${w>14?`<text x="${(x+w/2).toFixed(1)}" y="${y+bh/2+4}" class="vb-pt3">${c[e]}</text>`:''}`;x+=w}
      s+=`<text x="${(x+5).toFixed(1)}" y="${y+bh/2+4}" class="vl" style="text-anchor:start">${t}</text></g>`});
    return leg+s+'</svg>'}
  const W=vbW(o.id,560),H=o.h||230,top=24,bot=50,gw=W/G.length,bw=Math.min(52,gw*.66),Y=v=>(H-top-bot)*v/mx;
  let s=`<svg viewBox="0 0 ${W} ${H}" class="graf vb-g" role="img" aria-label="${vbE(o.tit||'')}">`;
  G.forEach(([g,c,t],i)=>{const cx=gw*(i+.5),on=VB.f[k]===g;let y=H-bot;
    s+=`<g class="vb-cl${on?' on':''}" onclick="vbF('${k}',${vbE(JSON.stringify(g))})"><title>${vbE(g)}: ${VB_CL3O.filter(e=>c[e]).map(e=>e.toLowerCase()+' '+c[e]).join(' · ')}</title>`;
    for(const e of VB_CL3O){if(!c[e])continue;const h=Y(c[e]);y-=h;s+=`<rect x="${(cx-bw/2).toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(1,h).toFixed(1)}" class="vb-p ${VB_CL3C[e]}"/>${h>15?`<text x="${cx.toFixed(1)}" y="${(y+h/2+4).toFixed(1)}" class="vb-pt3">${c[e]}</text>`:''}`}
    s+=`<text x="${cx.toFixed(1)}" y="${(y-6).toFixed(1)}" class="vl">${t}</text>`+vbQuebra(g,Math.max(7,Math.floor(gw/6.9))).map((x,j)=>`<text x="${cx.toFixed(1)}" y="${H-bot+15+j*12}" class="mx${gw<66?' pq':''}">${vbE(x)}</text>`).join('')+'</g>'});
  return leg+s+`<line x1="0" x2="${W}" y1="${H-bot}" y2="${H-bot}" class="eixo"/></svg>`}
function vbNegoc(L){if(!L.length)return '<div class="vazio">Nenhuma negociação com essa seleção.</div>';const A=L.slice().sort((a,b)=>VB_CL3O.indexOf(VB_CL3[a.et])-VB_CL3O.indexOf(VB_CL3[b.et])||String(a.emp).localeCompare(String(b.emp)));
  return `<div class="vb-tw alto"><table class="vb-tb vb-bi vb-rel"><thead><tr><th>Mês vigente</th><th>Unidade</th><th>Estágio de contrato</th><th>Corretor</th><th>Gerente</th><th>Superint.</th><th class="n">VGV</th><th class="n">Recebimento</th></tr></thead>
    <tbody>${A.map(r=>`<tr><td>${mesTxt(r.mes)}</td><td>${vbE(r.emp||'—')} <b>${vbE(r.un||'')}</b></td><td class="vb-est3">${vbE(r.est||'—')}</td><td>${vbE(r.vend||'—')}</td><td>${vbE(r.ger||'—')}</td><td>${vbE(r.sup||'—')}</td><td class="n">${vbN(r.vgv)}</td><td class="n">${vbN(r.entr)}</td></tr>`).join('')}
    <tr class="tt"><td colspan="6">Total · ${fmt(A.length)}</td><td class="n">${vbN(vbSoma(A,'vgv'))}</td><td class="n">${vbN(vbSoma(A,'entr'))}</td></tr></tbody></table></div>`}
function vbPinta3(){const P=VB.P,B=VB.B,mes=P.de,atual=P.atual,L=vbSel3(),Lp=VB.L.filter(vbPronta);
  const meses=[...new Set(P.mensal.map(x=>x[0]))].filter(m=>m<=atual).sort().reverse().slice(0,24),filtros=Object.entries(VB.f),ano=+mes.slice(0,4),anoA=ano-1;
  const nEt=k=>Lp.filter(r=>VB_TOG.find(t=>t[0]===k)[2].includes(r.et)).length;
  const tog=([k,t])=>`<button class="vb-tog${VB.sel3[k]?' on':''}" onclick="vbTog3('${k}')" aria-pressed="${VB.sel3[k]}"><i></i><span><small>${t}</small><b class="num">${fmt(nEt(k))}</b></span></button>`;
  const quadro=(tit,corpo,cl,sub)=>`<section class="vb-q ${cl||''}"><h3>${tit}</h3>${sub?`<p class="vb-sub">${sub}</p>`:''}${corpo}</section>`;
  const PR={};for(const [m,n] of B.prontos||[])PR[m]=n;const ser=y=>MES_NOME.map((_,i)=>{const m=y+'-'+p2(i+1);return m>atual?null:(PR[m]||0)});
  const nay=Object.fromEntries(B.nay||[]),c6=['n','pct','mrec','vgv','m2','tot'];
  $('#app').innerHTML=`<div class="tela vb vb2">
  ${vbCab('A página 3 do DASHBOARD do Power BI (Vendas · Unidades Prontas): negociações do mês vigente em unidades prontas, de transferência ou de recompra (quadrante 6, 7 ou 8), em qualquer etapa. Clique numa barra para filtrar a página.')}
  <div class="vb-topo2">
    <label class="vb-mes"><small>Mês vigente</small><select onchange="vbMes(this.value)">${meses.map(m=>`<option value="${m}"${m===mes?' selected':''}>${mesTxt(m)}${m===atual?' (atual)':''}</option>`).join('')}</select></label>
    <div class="vb-card vb-n"><b class="num">${fmt(L.length)}</b><small>${filtros.length?'com o filtro':'selecionados'}</small></div>
    <div class="vb-togs">${[VB_TOG[2],VB_TOG[0],VB_TOG[1],VB_TOG[3]].map(tog).join('')}</div>
    <div class="vb-card" title="Coluna NAY (118) VENDAS CANCELADAS do HISTÓRICO, todas as datas, como o cartão do BI"><b class="num">${fmt(nay['RECOMPRA']||0)}</b><small>Recompra</small><span>todo o histórico</span></div>
    <div class="vb-card" title="Coluna NAY (118) VENDAS CANCELADAS do HISTÓRICO, todas as datas, como o cartão do BI"><b class="num">${fmt(nay['TRANSF. ASSISTIDA']||0)}</b><small>Transf. assistida</small><span>todo o histórico</span></div>
  </div>
  ${filtros.length?`<div class="vb-filtros">${filtros.map(([k,v])=>`<button class="vb-fchip" onclick="vbF('${k}',${vbE(JSON.stringify(v))})">${VB_FN[k]||k}: <b>${vbE(String(v).replace(/^[A-I] · /,''))}</b> ×</button>`).join('')}<button class="btn lk" onclick="vbLimpa()">Tirar todos</button></div>`:''}
  <div class="vb3-grade">
    <div class="vb2-esq">
      ${quadro('Rank de superintendentes',vbBox('p3s',vbPilha(L,'sup',{id:'p3s',horiz:true,tit:'Rank de superintendentes'})))}
      ${quadro('Rank de gerentes',vbLista(vbGr(L,'ger'),{k:'ger',alto:true}))}
    </div>
    <div class="vb2-esq">
      ${quadro('Rank de empreendimentos',vbBox('p3e',vbPilha(L,'emp',{id:'p3e',tit:'Rank de empreendimentos'})))}
      ${quadro('Parâmetros de vendas por tipo de venda',vbTabela(L,'tv',c6,{rot:'Tipo de venda'}))}
      ${quadro('Parâmetros de vendas por tipologia',vbTabela(L,'tip',c6))}
    </div>
    <div class="vb2-esq">
      ${quadro('Evolutiva de vendas de unidades prontas',`<div class="vb-leg"><span><i class="a0"></i>${anoA} · ${fmt(ser(anoA).reduce((s,v)=>s+(v||0),0))}</span><span><i class="a1"></i>${ano} · ${fmt(ser(ano).reduce((s,v)=>s+(v||0),0))}</span></div>`+vbBox('p3v',vbAnos(ser(anoA),ser(ano),{id:'p3v',tit:'Vendas de unidades prontas por mês',h:240})),'','Validadas (SV CEF ou direto/NR) por mês vigente, empresa toda')}
      ${quadro('Negociações de unidades prontas',vbNegoc(L),'','Do mês vigente escolhido')}
    </div>
  </div>
  <details class="painel vb-notas"><summary>Como cada número é contado (e o que muda em relação ao BI)</summary><ul>
    <li><b>Base:</b> vendas do mês vigente em unidade de quadrante 6, 7 ou 8 da base de vendas (pronta, transferência, recompra), em qualquer etapa da esteira. Os botões ligam e desligam as etapas, como no BI.</li>
    <li><b>Recompra e transf. assistida:</b> coluna "NAY (118) VENDAS CANCELADAS" do HISTÓRICO, de todas as datas, como os cartões do BI.</li>
    <li><b>Evolutiva:</b> validadas por mês vigente, empresa toda; não segue os botões nem os filtros. O BI desenha uma linha só de jan/${anoA} a dez/${ano}; aqui os dois anos ficam lado a lado por mês.</li>
    <li><b>Recebimento</b> desta página é a ENTRADA da venda (coluna ENTRADA), como no BI; nas outras páginas é a entrada paga.</li>
    <li><b>Rank de empreendimentos:</b> as cores são as etapas da esteira (no BI, a coluna PRE-VENDA OU VENDA da planilha).</li>
    <li><b>Negociações:</b> a tabela mostra o mês escolhido; no BI ela soma o ano inteiro.</li>
  </ul></details>
  </div>`;
  document.title='Unidades prontas · Vendas 2 · Base Central · Metrocasa';
  if(!VB.medindo)vbMede()}

/* ---------- página 4 do BI: Vendas · Esteira, o "Filtro geral" (#/vendas2/esteira)
   Toda a esteira de um ou mais meses vigentes, separada como a Classificação Estágio do BI (comercial proposta, crédito MC,
   venda, venda 100% OK), com os filtros da lateral do BI. Sem nome nem observação do cliente. */
VB.es={de:null,ate:null,L:null,dez:false,carregando:null};
const VB_ES_P=['VALIDADO EM OUTRA UNIDADE'];   // desistência fica fora, como na esteira do BI
// proposta parada (coluna PROPOSTAS COM MAIS DE 10 DIAS do BI): comercial proposta (sem "validado em outra unidade") com mais de 10 dias desde a data de contrato do Anapro
const vbParada=r=>vbClE(r)==='COMERCIAL PROPOSTA'&&r.est!=='VALIDADO EM OUTRA UNIDADE'&&(diasDesde(r.dc)??0)>10;
const vbClE=r=>VB_CL3[r.et]||(r.et==='fora'&&VB_ES_P.includes(r.est)?'COMERCIAL PROPOSTA':null);
async function vbEsPer(de,ate){if(de>ate)[de,ate]=[ate,de];VB.es.de=de;VB.es.ate=ate;VB.es.L=null;vbPinta()}
function vbEsDez(v){VB.es.dez=v;vbPinta()}
async function vbEsCarrega(de,ate){const ch=de+'|'+ate;if(VB.es.carregando===ch)return;VB.es.carregando=ch;
  try{const P=await rpc('bc_vendas_painel',{p_de:de+'-01',p_ate:ate+'-01'});if(VB.es.carregando!==ch)return;VB.es.L=vbLinhas(P,{tipo:[]});VB.es.ch=ch}
  catch(e){toast(esc(msgErro(e)),true)}finally{if(VB.es.carregando===ch)VB.es.carregando=null}
  if(rotaAtual()[0]==='vendas2'&&vbPag()==='esteira')vbPinta()}
function vbPinta4(){const P=VB.P,atual=P.atual;if(!VB.es.de){VB.es.de=VB.es.ate=P.de}
  const de=VB.es.de,ate=VB.es.ate,ch=de+'|'+ate;let Lb;
  if(de===ate&&de===P.de)Lb=VB.L;else if(VB.es.L&&VB.es.ch===ch)Lb=VB.es.L;else{Lb=null;vbEsCarrega(de,ate)}
  const meses=[...new Set(P.mensal.map(x=>x[0]))].filter(m=>m<=atual).sort().reverse().slice(0,24),filtros=Object.entries(VB.f);
  const quadro=(tit,corpo,cl,sub)=>`<section class="vb-q ${cl||''}"><h3>${tit}</h3>${sub?`<p class="vb-sub">${sub}</p>`:''}${corpo}</section>`;
  const selM=(v,f)=>`<select onchange="${f}">${meses.map(m=>`<option value="${m}"${m===v?' selected':''}>${mesTxt(m)}</option>`).join('')}</select>`;
  let L=[],Ls=[];if(Lb){Ls=Lb.filter(r=>vbClE(r)&&(!VB.es.dez||vbParada(r)));L=Ls;for(const [k,v] of Object.entries(VB.f))L=L.filter(r=>(r[k]??'(sem)')===v)}
  const opc=(k,lab)=>{const vs=[...new Set(Ls.map(r=>r[k]).filter(v=>v!=null))].sort((a,b)=>String(a).localeCompare(String(b)));
    return `<label class="vb-mes"><small>${lab}</small><select onchange="vbSet('${k}',this.value)"><option value="">Todos</option>${vs.map(v=>`<option value="${vbE(v)}"${VB.f[k]===v?' selected':''}>${vbE(v)}</option>`).join('')}</select></label>`};
  const pend=n=>/PENDENCIA|DEVOLVID/.test(n)?'am':'';
  const bloco=(cl,tit)=>{const A=L.filter(r=>vbClE(r)===cl),G=vbGr(A,'est');
    return `<section class="vb-q vb-es"><div class="vb-esn"><small>${tit}</small><b class="num">${fmt(A.length)}</b></div><div class="vb-esg">${vbBox('e'+VB_CL3C[cl],vbCols(G,{id:'e'+VB_CL3C[cl],k:'est',corF:cl==='CRÉDITO MC'?pend:null,h:200,bot:58,tit}))}</div></section>`};
  const porSup=VB.f.sup?['ger','Esteira por gerente']:['sup','Esteira por superintendente'];
  $('#app').innerHTML=`<div class="tela vb vb2">
  ${vbCab('A página 4 do DASHBOARD do Power BI (Vendas · Esteira, o "Filtro geral"): toda a esteira dos meses escolhidos, por etapa. Clique numa barra para filtrar a página.')}
  <div class="vb4-grade">
    <aside class="vb-q vb4-lat">
      <label class="vb-mes"><small>Mês vigente · de</small>${selM(de,`vbEsPer(this.value,VB.es.ate)`)}</label>
      <label class="vb-mes"><small>até</small>${selM(ate,`vbEsPer(VB.es.de,this.value)`)}</label>
      <label class="vb-ck"><input type="checkbox"${VB.es.dez?' checked':''} onchange="vbEsDez(this.checked)"> Só propostas paradas há mais de 10 dias</label>
      ${opc('sem','Semana da venda')}${opc('dir','Diretoria')}${opc('sup','Superintendência')}${opc('ger','Gerência')}${opc('vend','Vendedor')}${opc('emp','Empreendimento')}${opc('tv','Tipo de venda')}${opc('tipAj','Tipologia')}
      ${filtros.length?`<button class="btn sec sm" onclick="vbLimpa()">Tirar todos os filtros</button>`:''}
    </aside>
    <div class="vb2-esq">
      ${!Lb?'<div class="painel vazio">Carregando os meses escolhidos…</div>':`
      ${filtros.length?`<div class="vb-filtros">${filtros.map(([k,v])=>`<button class="vb-fchip" onclick="vbF('${k}',${vbE(JSON.stringify(v))})">${VB_FN[k]||k}: <b>${vbE(String(v).replace(/^[A-I] · /,''))}</b> ×</button>`).join('')}</div>`:''}
      <div class="vb4-l1">${bloco('COMERCIAL PROPOSTA','Comercial propostas')}${bloco('VENDA 100% OK','Venda 100% OK')}</div>
      <div class="vb-dois">${bloco('CRÉDITO MC','Crédito MC')}${bloco('VENDA','Vendas')}</div>
      <div class="vb4-l1">
        ${quadro(porSup[1],vbBox('esu',vbCols(vbGr(L,porSup[0]),{id:'esu',k:porSup[0],h:220,bot:44,tit:porSup[1]})),'',VB.f.sup?'Superintendente '+vbE(VB.f.sup)+': por gerente':'Escolha um superintendente para ver por gerente')}
        ${quadro('Esteira por diretoria',vbLista(vbGr(L,'dir'),{k:'dir',fv:v=>fmt(v)+' · '+vbPc(v/(L.length||1))}))}
      </div>
      ${quadro('Relação de unidades',vbEsRel(L),'','Sem nome nem observação do cliente; o processo abre no Anapro')}`}
    </div>
  </div>
  <details class="painel vb-notas"><summary>Como cada número é contado (e o que muda em relação ao BI)</summary><ul>
    <li><b>Etapas:</b> a "Classificação Estágio" do BI. Comercial proposta inclui "validado em outra unidade"; desistência fica fora, como no BI; venda = validadas, aguardando assinatura e prestadores SV. No crédito MC, em amarelo, os estágios com pendência ou devolução, como no BI.</li>
    <li><b>Período:</b> um ou mais meses vigentes seguidos. "Propostas paradas há mais de 10 dias" deixa só as comerciais propostas com mais de 10 dias desde a data de contrato do Anapro, como a coluna do BI.</li>
    <li>Os filtros da lateral valem para a página toda e também para as outras abas da Vendas 2.</li>
    <li>A relação não mostra o nome nem a observação do cliente, que o BI mostra.</li>
  </ul></details>
  </div>`;
  document.title='Esteira · Vendas 2 · Base Central · Metrocasa';
  if(!VB.medindo)vbMede()}
function vbEsRel(L){if(!L.length)return '<div class="vazio">Nada com essa seleção.</div>';
  const o=['COMERCIAL PROPOSTA','CRÉDITO MC','VENDA 100% OK','VENDA'],A=L.slice().sort((a,b)=>o.indexOf(vbClE(a))-o.indexOf(vbClE(b))||String(a.dc||'').localeCompare(String(b.dc||'')));
  return `<div class="vb-tw alto"><table class="vb-tb vb-bi vb-rel"><thead><tr><th>Mês</th><th>Unidade</th><th>Tipologia</th><th>Vendedor</th><th>Gerente</th><th>Superint.</th><th>Estágio de contrato</th><th class="n">Dias</th><th>Processo</th></tr></thead>
    <tbody>${A.map(r=>{const d=diasDesde(r.dc);return `<tr><td>${mesTxt(r.mes)}</td><td>${vbE(r.emp||'—')} <b>${vbE(r.un||'')}</b></td><td>${vbE(r.tipAj||'—')}</td><td>${vbE(r.vend||'—')}</td><td>${vbE(r.ger||'—')}</td><td>${vbE(r.sup||'—')}</td><td class="vb-est3">${vbE(r.est||'—')}</td><td class="n" title="Desde a data de contrato ${r.dc?dataBR(r.dc):'—'}">${d==null?'—':fmt(d)}</td>
      <td>${/^\d+$/.test(String(r.proc||''))?`<a href="https://metrocasa.anapro.com.br/anapro/processo/detalhes.aspx?idProcesso=${r.proc}" target="_blank" rel="noopener">${r.proc}</a>`:vbE(r.proc||'—')}</td></tr>`}).join('')}
    <tr class="tt"><td colspan="9">Total · ${fmt(A.length)}</td></tr></tbody></table></div>`}

/* ---------- página 5 do BI: Histórico ("Análise geral - empreendimento e tempo"), o 118 inteiro desde a primeira venda */
VB.h={P:null,C:null,carregando:false,de:null,ate:null,f:{},abre:false};
async function vbHCarrega(){if(VB.h.carregando)return;VB.h.carregando=true;
  try{const P=await rpc('bc_vendas_bi5');VB.h.P=P;VB.h.C=P.cubo.map(a=>{const r={};P.cols.forEach((k,i)=>r[k]=a[i]);return r})}
  catch(e){toast(esc(msgErro(e)),true)}finally{VB.h.carregando=false}
  if(rotaAtual()[0]==='vendas2'&&vbPag()==='historico')vbPinta()}
function vbHF(k,v){if(v===''||VB.h.f[k]===v)delete VB.h.f[k];else VB.h.f[k]=v;vbPinta()}
function vbHPer(de,ate){if(de>ate)[de,ate]=[ate,de];VB.h.de=de;VB.h.ate=ate;vbPinta()}
function vbHLimpa(){VB.h.f={};VB.h.de=VB.h.ate=null;vbPinta()}
function vbHAbre(){VB.h.abre=!VB.h.abre;vbPinta()}
const vbHS=(A,k)=>A.reduce((s,r)=>s+(+r[k]||0),0);
function vbHGr(A,k){const M=new Map();for(const r of A)if(r.st==='L')M.set(r[k]??'(sem)',(M.get(r[k]??'(sem)')||0)+r.n);return [...M].sort((a,b)=>b[1]-a[1])}
// lista com o filtro do histórico (clique filtra a página)
function vbHLista(G,k,alto){if(!G.length)return '<div class="vazio">Nada com essa seleção.</div>';const mx=Math.max(1,...G.map(g=>g[1]));
  return `<div class="vb-lista${alto?' alto':''}">${G.map(([n,v])=>{const on=VB.h.f[k]===n;
    return `<div class="vb-li vb-cl${on?' on':''}" onclick="vbHF('${k}',${vbE(JSON.stringify(n))})" title="${vbE(n)}: ${fmt(v)}"><span class="nm">${vbE(n)}</span><span class="tr"><i style="width:${(100*v/mx).toFixed(1)}%"></i></span><span class="v">${fmt(v)}</span></div>`}).join('')}</div>`}
// evolutiva mês a mês (área com linha fina), rótulo onde couber
function vbHSerie(pts,o){o=o||{};if(!pts.length)return '<div class="vazio">Nada com essa seleção.</div>';
  const W=vbW(o.id,1100),H=o.h||250,top=24,bot=26,n=pts.length,gw=W/n,mx=Math.max(1,...pts.map(p=>p[1]))*1.12,Y=v=>top+(H-top-bot)*(1-v/mx),X=i=>gw*(i+.5);
  let d='';pts.forEach((p,i)=>{d+=(i?'L':'M')+X(i).toFixed(1)+','+Y(p[1]).toFixed(1)+' '});
  let s=`<svg viewBox="0 0 ${W} ${H}" class="graf vb-g" role="img" aria-label="${vbE(o.tit||'')}">`;
  for(const f of [.25,.5,.75])s+=`<line x1="0" x2="${W}" y1="${Y(mx*f).toFixed(1)}" y2="${Y(mx*f).toFixed(1)}" class="gl"/>`;
  s+=`<path d="${d}L${X(n-1).toFixed(1)},${H-bot} L${X(0).toFixed(1)},${H-bot} Z" class="vb-area"/><path d="${d}" class="vb-ln a1 cheia"/>`;
  const P=[];pts.forEach(([m,v],i)=>{s+=`<circle cx="${X(i).toFixed(1)}" cy="${Y(v).toFixed(1)}" r="${gw<9?1.4:2.4}" class="vb-pt a1"><title>${mesTxt(m)} · ${fmt(v)}</title></circle>`;
    P.push({x:X(i),y:Y(v),t:fmt(v),cl:'a1',cima:true,ordem:-v})});
  pts.forEach(([m],i)=>{if(m.endsWith('-01')||n<=14)s+=`<text x="${X(i).toFixed(1)}" y="${H-8}" class="mx">${n<=14?mesTxt(m):m.slice(0,4)}</text>`});
  return s+vbRotulos(P,W,H,top,bot,' pq')+`<line x1="0" x2="${W}" y1="${H-bot}" y2="${H-bot}" class="eixo"/></svg>`}
// tabela de vendas líquidas: tipo de venda (à vista = entrada igual ao valor) e, dentro, a tipologia
function vbHTab(A){const L=A.filter(r=>r.st==='L'),tot=vbHS(L,'n');if(!tot)return '<div class="vazio">Nenhuma venda líquida com essa seleção.</div>';
  const dv=(a,b)=>b?a/b:null,f0=v=>v==null?'—':fmt(Math.round(v)),fp=v=>v==null?'—':(100*v).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2})+'%';
  const lin=(nome,B,cl)=>{const n=vbHS(B,'n'),v=vbHS(B,'vgv');
    return `<tr class="${cl||''}"><td>${nome}</td><td class="n">${fmt(n)}</td><td class="n">${fp(n/tot)}</td><td class="n">${f0(dv(v,n))}</td><td class="n">${f0(dv(vbHS(B,'m2p'),n))}</td><td class="n">${f0(dv(vbHS(B,'gar'),n))}</td><td class="n">${f0(dv(vbHS(B,'pre'),n))}</td><td class="n">${f0(dv(vbHS(B,'pos'),n))}</td><td class="n">${f0(dv(vbHS(B,'vm2'),n))}</td><td class="n">${fp(dv(vbHS(B,'pg'),n))}</td><td class="n">${fp(dv(vbHS(B,'ppre'),n))}</td><td class="n">${fp(dv(vbHS(B,'ppos'),n))}</td></tr>`};
  const por=(B,k)=>{const M=new Map();for(const r of B){const g=r[k]??'(sem)';if(!M.has(g))M.set(g,[]);M.get(g).push(r)}return [...M].sort((a,b)=>String(a[0]).localeCompare(String(b[0])))};
  let corpo='';for(const [t,B] of por(L,'tv')){corpo+=lin(vbE(t==='A VISTA'?'À VISTA':t),B,'gr');for(const [g,C] of por(B,'tip'))corpo+=lin('<span class="vb-in">'+vbE(g)+'</span>',C)}
  return `<div class="vb-tw"><table class="vb-tb vb-bi"><thead><tr><th>Tipo de venda / tipologia</th><th class="n">Qtd</th><th class="n">% qtd</th><th class="n">Média do valor de venda</th><th class="n">Média m² pré-chaves</th><th class="n">Média garantido</th><th class="n">Média pré-chaves</th><th class="n">Média pós-chaves</th><th class="n">Média valor m²</th><th class="n">% garantido</th><th class="n">% pré</th><th class="n">% pós</th></tr></thead><tbody>${corpo}${lin('Total',L,'tt')}</tbody></table></div>`}
// evolutiva dos últimos 180 dias: médias por mês (todas as vendas do mês, como no BI), abre por tipologia
function vbH180(A,ate){const ms=[];for(let i=6;i>=0;i--){const d=new Date(+ate.slice(0,4),+ate.slice(5,7)-1-i,1);ms.push(d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0'))}
  const B=A.filter(r=>ms.includes(r.m));if(!B.length)return '<div class="vazio">Nenhuma venda nos últimos meses com essa seleção.</div>';
  const md=(C,k)=>{const n=vbHS(C,'n');return n?fmt(Math.round(vbHS(C,k)/n)):'—'};
  const tips=[...new Set(B.map(r=>r.tip))].sort();
  const linhas=(k,rot)=>`<tr class="gr"><td>${rot}</td>${ms.map(m=>`<td class="n">${md(B.filter(r=>r.m===m),k)}</td>`).join('')}<td class="n">${md(B,k)}</td></tr>`
    +(VB.h.abre?tips.map(t=>`<tr><td><span class="vb-in">${vbE(t)}</span></td>${ms.map(m=>`<td class="n">${md(B.filter(r=>r.m===m&&r.tip===t),k)}</td>`).join('')}<td class="n">${md(B.filter(r=>r.tip===t),k)}</td></tr>`).join(''):'');
  return `<div class="vb-tw"><table class="vb-tb vb-bi"><thead><tr><th>Média por venda</th>${ms.map(m=>`<th class="n">${mesTxt(m)}</th>`).join('')}<th class="n">Total</th></tr></thead><tbody>
    ${linhas('gar','Garantido')}${linhas('pre','Pré-chaves')}${linhas('vgv','Valor de venda')}
    <tr class="tt"><td>Vendas</td>${ms.map(m=>`<td class="n">${fmt(vbHS(B.filter(r=>r.m===m),'n'))}</td>`).join('')}<td class="n">${fmt(vbHS(B,'n'))}</td></tr></tbody></table></div>
    <button class="btn sec sm" onclick="vbHAbre()">${VB.h.abre?'Fechar':'Abrir'} por tipologia</button>`}
function vbPinta5(){const H=VB.h;if(!H.C&&!H.carregando)vbHCarrega();
  const quadro=(tit,corpo,cl,sub)=>`<section class="vb-q ${cl||''}"><h3>${tit}</h3>${sub?`<p class="vb-sub">${sub}</p>`:''}${corpo}</section>`;
  let corpo='<div class="painel vazio">Carregando o 118 inteiro (leva alguns segundos)…</div>',lat='';
  if(H.C){const todos=[...new Set(H.C.map(r=>r.m))].sort(),de=H.de||todos[0],ate=H.ate||todos[todos.length-1];
    const C0=H.C.filter(r=>r.m>=de&&r.m<=ate);let A=C0;for(const [k,v] of Object.entries(H.f))A=A.filter(r=>(r[k]??'(sem)')===v);
    const sel=(k,lab)=>{let B=C0;for(const [kk,v] of Object.entries(H.f))if(kk!==k)B=B.filter(r=>(r[kk]??'(sem)')===v);
      const vs=[...new Set(B.map(r=>r[k]).filter(v=>v!=null))].sort((a,b)=>String(a).localeCompare(String(b)));
      return `<label class="vb-mes"><small>${lab}</small><select onchange="vbHF('${k}',this.value)"><option value="">Todos</option>${vs.map(v=>`<option value="${vbE(v)}"${H.f[k]===v?' selected':''}>${vbE(v)}</option>`).join('')}</select></label>`};
    const selM=(v,f)=>`<select onchange="${f}">${todos.slice().reverse().map(m=>`<option value="${m}"${m===v?' selected':''}>${mesTxt(m)}</option>`).join('')}</select>`;
    lat=`<div class="vb-q vb5-fil">${sel('emp','Empreendimento')}${sel('cat','Categoria de uso')}${sel('tip','Tipologia')}
      <label class="vb-mes"><small>Data da venda · de</small>${selM(de,`vbHPer(this.value,VB.h.ate||'${ate}')`)}</label>
      <label class="vb-mes"><small>até</small>${selM(ate,`vbHPer(VB.h.de||'${de}',this.value)`)}</label>
      <button class="btn sec sm" onclick="vbHLimpa()"${Object.keys(H.f).length||H.de||H.ate?'':' disabled'}>Limpar</button></div>`;
    const L=A.filter(r=>r.st==='L'),Cc=A.filter(r=>r.st==='C'),nB=vbHS(A,'n'),vB=vbHS(A,'vgv'),ent=H.f.emp?H.P.entregas[H.f.emp]:null;
    const PM={};for(const r of L)PM[r.m]=(PM[r.m]||0)+r.n;const pts=todos.filter(m=>m>=de&&m<=ate).map(m=>[m,PM[m]||0]);
    const card=(v,t,tt)=>`<div class="vb-card"${tt?` title="${tt}"`:''}><b class="num">${v}</b><small>${t}</small></div>`;
    corpo=`<div class="vb5-cards">
        ${card(fmt(nB),'Vendas brutas','Líquidas + distratos, pela data da venda no 118')}${card(fmt(vbHS(Cc,'n')),'Distratos','StatusVenda Cancelada')}${card(vbR(vB),'VGV bruto')}
        ${card(fmt(vbHS(L,'n')),'Vendas líquidas','StatusVenda Normal ou Quitado')}${card(vbR(vbHS(L,'vgv')),'VGV líquido')}
        ${card(ent?dataBR(ent):'—','Data de entrega',H.f.emp?'A menor DataEntObra do empreendimento no 118':'Escolha um empreendimento')}${card(vbR(nB?vB/nB:null),'VGV médio','VGV bruto ÷ vendas brutas')}${card(vbR(vbHS(A,'entr')),'Recebimento','Entrada recebida, todas as vendas')}
      </div>
      ${quadro('Evolutiva de vendas · visão micro',vbBox('h5s',vbHSerie(pts,{id:'h5s',tit:'Vendas por mês'})),'','Vendas líquidas por mês, pela data da venda no 118')}
      <div class="vb5-tres">
        ${quadro('Empreendimentos campeões',vbHLista(vbHGr(A,'emp'),'emp'))}
        ${quadro('Categorias de uso',vbHLista(vbHGr(A,'cat'),'cat'))}
        ${quadro('Tipologias',vbHLista(vbHGr(A,'tip'),'tip'))}
      </div>
      ${quadro('Tabela de vendas líquidas',vbHTab(A))}
      ${quadro('Evolutiva dos últimos 180 dias',vbH180(A,ate),'','Média por venda nos 7 últimos meses do período, todas as vendas do mês (líquidas e distratos), como no BI')}`}
  $('#app').innerHTML=`<div class="tela vb vb2">
  ${vbCab('A página 5 do DASHBOARD do Power BI (Vendas · Histórico, "Análise geral - empreendimento e tempo"): o 118 inteiro, desde a primeira venda. Clique numa barra para filtrar a página.')}
  ${lat}${corpo}
  <details class="painel vb-notas"><summary>Como cada número é contado (e o que muda em relação ao BI)</summary><ul>
    <li><b>Base:</b> o 118 da Base Central, pela data da venda, com os filtros da página do BI: sem finalidade vazia, "solicitação de distrato de pré-venda", "venda direta" e "proposta de venda"; sem vaga, loja e unidade sem categoria de uso.</li>
    <li><b>Líquidas</b> = StatusVenda Normal ou Quitado; <b>distratos</b> = Cancelada; <b>brutas</b> = as duas. À vista = entrada igual ao valor da venda (TipoVendaNovo do BI). Tipologia ajustada com o 1D + OFFICE RET 1 do BI.</li>
    <li><b>Tipologia e categoria de uso</b> vêm do cadastro de unidades. Aqui o 118 é ligado ao cadastro também pelo de-para do Inventário (CLUBE CANGAIBA - FASE 01, ... - MODULO 01 → MODULO I). O BI não liga parte desses módulos e fases e deixa as vendas de fora; por isso aqui há mais vendas (sobretudo STUDIO 24): em 12/12, 28.772 líquidas x 27.997 no BI.</li>
    <li>Médias da tabela = soma ÷ quantidade; valor do m² e m² pré-chaves = média de VGV ÷ m² (e pré-chaves ÷ m²) de cada venda. Essas duas médias saem cerca de 4% acima das do BI, que usa colunas próprias de m² (VLR M2 e M2 PRE-CHAVES); as outras colunas batem. O cartão "Classificação" do BI não foi trazido.</li>
  </ul></details>
  </div>`;
  document.title='Histórico · Vendas 2 · Base Central · Metrocasa';
  if(!VB.medindo)vbMede()}

/* ---------- página 6 do BI: Estoque · Geral (planilha STOCK do BI + tabelão do Anapro para as unidades lançadas) */
VB.e={P:null,E:null,R:null,LA:null,carregando:false,f:{}};
// região do tabelão quando o empreendimento não está na STOCK: a lista fixa da coluna REGIAO do BI (Tabelao de Unidades)
const VB_E_REG=(()=>{const M={"LESTE":["ARTUR ALVIM","CANGAIBA II","GUILHERMINA ESPERANCA","AMADOR BUENO","ARICANDUVA","AVENIDA ITAQUERA","CANGAIBA","DOM BOSCO","ESTACAO MOOCA","ESTACAO PENHA","ESTACAO VILA PRUDENTE","ITAQUERA","ITAQUERA II","ITAQUERA III","MOOCA","PARQUE DO CARMO - FASE 1","PARQUE DO CARMO - FASE 2","PARQUE DO CARMO - FASE 3","PATRIARCA","PENHA","SAO MIGUEL","SAO MIGUEL PAULISTA","SAPOPEMBA","VILA EMA","VILA EMA II","VILA MATILDE","VILA PRUDENTE","VILA PRUDENTE II","VILA RE","AVENIDA VILA EMA","VILA CARRAO","PENHA DE FRANCA","PARQUE ECOLOGICO","ESTACAO ORATORIO","PENHA II","VIVA ITAQUERA","VIVA PENHA","ORATORIO","ESTACAO VILA TOLSTOI","PRIME VILA EMA - FASE 02","PRIME VILA EMA - FASE 01","CLUBE ITAQUERA","ESTACAO PATRIARCA","ERMELINO MATARAZZO","CLUBE CANGAIBA","PRIME SAPOPEMBA","CLUBE ANALIA FRANCO"],"SUL":["CAMBUCI","ALTO DO IPIRANGA","BERRINI","CAMPO BELO","CAMPO LIMPO","CAPAO REDONDO","CIDADE UNIVERSITARIA","CONGONHAS","CUPECE","ESTACAO GIOVANNI GRONCHI","ESTACAO SACOMA","ESTACAO VILA SONIA","GIOVANNI GRONCHI","INTERLAGOS","IPIRANGA","IPIRANGA II","JARDIM BOTANICO","MORUMBI","MORUMBI II","PANAMBY","PRACA DA ARVORE","REAL PARQUE","SACOMA","SANTA CRUZ","SANTO AMARO","SAUDE","VILA DAS BELEZAS","VILA DAS BELEZAS II","VILA SONIA","VILA SONIA II","VISTA CUPECE - FASE 01","VISTA CUPECE - FASE 02","SACOMA II","ESTACAO JOAO DIAS","PARQUE NABUCO","ESTACAO VILA DAS BELEZAS","PARQUE INDEPENDENCIA","PRIME SAUDE","ALTO DA BOA VISTA","VIVA CAMPO LIMPO","PRIME ALTO DO IPIRANGA","BOSQUE GIOVANNI GRONCHI"],"OESTE":["ESTACAO LAPA","ALTO DE PINHEIROS","BUTANTA","LAPA","VILA ROMANA","JAGUARE","BARRA FUNDA"],"NORTE":["CASA VERDE","ESTACAO JOAO PAULO I","ESTACAO PIRITUBA","FREGUESIA DO O","JACANA","JACANA II","JARAGUA","PARQUE SAO DOMINGOS","PIRITUBA","PIRITUBA II","TUCURUVI","VILA CLARICE","VILA DOS REMEDIOS","SANTANA","ESTACAO ITABERABA","ESTACAO PERUS","VILA GUILHERME","VIVA PIRITUBA"],"CENTRO":["CENTRO","LIBERDADE","NOVE DE JULHO","PAULISTA","REPUBLICA","SAO JOAQUIM","ACLIMACAO"]},o={};for(const [z,L] of Object.entries(M))for(const e of L)o[e]=z;return o})();
const VB_E_TIP=['STUDIO 24','1D + OFFICE','STUDIO','1D','2D','ESPECIAL'];
const vbNe=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase().replace(/\s+/g,' ').trim();
// a classificação do BI é número inteiro: "2,5" vira 2 (arredondamento do Power BI, metade para o par)
const vbECls=c=>{if(c==null)return '(sem)';const v=Number(String(c).replace(',','.'));if(!isFinite(v))return String(c);const f=Math.floor(v),r=v-f===.5?(f%2?f+1:f):Math.round(v);return String(r)};
async function vbECarrega(){if(VB.e.carregando)return;VB.e.carregando=true;
  try{const P=await rpc('bc_vendas_bi6');VB.e.P=P;
    VB.e.R=P.rel.map(a=>({emp:a[0],un:a[1],planta:a[2],tip:a[3],reg:a[4]||'(sem)',cat:a[5]||'(sem)',cls:vbECls(a[6])}));
    const LA={};for(const [e,t,n] of P.lanc)(LA[e]=LA[e]||{})[t]=n;VB.e.LA=LA}
  catch(e){toast(esc(msgErro(e)),true)}finally{VB.e.carregando=false}
  if(rotaAtual()[0]==='vendas2'&&vbPag()==='estoque')vbPinta()}
function vbEF(k,v){if(v===''||VB.e.f[k]===v)delete VB.e.f[k];else VB.e.f[k]=v;vbPinta()}
function vbELimpa(){VB.e.f={};vbPinta()}
const vbECnt=(A,k)=>{const M=new Map();for(const r of A)M.set(r[k],(M.get(r[k])||0)+1);return [...M].sort((a,b)=>b[1]-a[1])};
// barras horizontais com quantidade e %, clique filtra
function vbEBar(G,k,tot,o){o=o||{};if(!G.length)return '<div class="vazio">Nada com essa seleção.</div>';const mx=Math.max(1,...G.map(g=>g[1]));
  return `<div class="vb-lista">${G.map(([n,v])=>{const on=VB.e.f[k]===n;return `<div class="vb-li vb-cl${on?' on':''}" onclick="vbEF('${k}',${vbE(JSON.stringify(n))})" title="${vbE(n)}: ${fmt(v)}"><span class="nm">${vbE(n)}</span><span class="tr"><i style="width:${(100*v/mx).toFixed(1)}%"></i></span><span class="v">${o.pct?pctF(v,tot)+' · ':''}${fmt(v)}</span></div>`}).join('')}</div>`}
// colunas agrupadas: grupos (eixo) × séries (cores), com legenda
function vbEGrupos(A,kg,ks,ordG,ordS,o){o=o||{};if(!A.length)return '<div class="vazio">Nada com essa seleção.</div>';
  const C={};for(const r of A){const g=r[kg],s=r[ks];(C[g]=C[g]||{})[s]=(C[g][s]||0)+1}
  const G=[...new Set(ordG)].filter(g=>C[g]),S=[...new Set(ordS)].filter(s=>G.some(g=>C[g][s]));if(!G.length)return '<div class="vazio">Nada com essa seleção.</div>';
  const W=vbW(o.id,760),H=o.h||220,top=22,bot=28,gw=W/G.length,bw=Math.min(22,gw*.8/S.length),mx=Math.max(1,...G.flatMap(g=>S.map(s=>C[g][s]||0)))*1.1,Y=v=>top+(H-top-bot)*(1-v/mx);
  let s=`<svg viewBox="0 0 ${W} ${H}" class="graf vb-g" role="img" aria-label="${vbE(o.tit||'')}">`;
  G.forEach((g,i)=>{const x0=gw*(i+.5)-bw*S.length/2;S.forEach((se,j)=>{const v=C[g][se]||0;if(!v)return;const x=x0+j*bw,y=Y(v);
      s+=`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(bw-2).toFixed(1)}" height="${Math.max(1,H-bot-y).toFixed(1)}" rx="1.5" class="bb s${j%5}"><title>${vbE(g)} · ${vbE(se)}: ${fmt(v)}</title></rect><text x="${(x+bw/2-1).toFixed(1)}" y="${(y-4).toFixed(1)}" class="vl pq">${fmt(v)}</text>`});
    s+=`<text x="${(gw*(i+.5)).toFixed(1)}" y="${H-10}" class="mx">${vbE(g)}</text>`});
  return `<div class="vb-leg">${S.map((x,j)=>`<span><i class="s${j%5}"></i>${vbE(x)}</span>`).join('')}</div>`+s+`<line x1="0" x2="${W}" y1="${H-bot}" y2="${H-bot}" class="eixo"/></svg>`}
// barras 100% empilhadas por tipologia (cada linha soma 100%), com a quantidade dentro
function vbECem(A,kl,ks,ordL,ordS){const C={};for(const r of A){(C[r[kl]]=C[r[kl]]||{})[r[ks]]=(C[r[kl]][r[ks]]||0)+1}
  const L=[...new Set(ordL)].filter(l=>C[l]),S=[...new Set(ordS)].filter(s=>L.some(l=>C[l][s]));if(!L.length)return '<div class="vazio">Nada com essa seleção.</div>';
  return `<div class="vb-leg">${S.map((x,j)=>`<span><i class="s${j%5}"></i>${vbE(x)}</span>`).join('')}</div><div class="vb-cem">${L.map(l=>{const t=S.reduce((a,s)=>a+(C[l][s]||0),0);
    return `<div class="vb-cemL"><span class="nm">${vbE(l)}</span><span class="tr">${S.map((s,j)=>{const v=C[l][s]||0;return v?`<i class="s${j%5}" style="width:${(100*v/t).toFixed(2)}%" title="${vbE(l)} · ${vbE(s)}: ${fmt(v)} (${pctF(v,t)})">${v/t>.06?fmt(v):''}</i>`:''}).join('')}</span></div>`}).join('')}</div>`}
function vbPinta6(){const H=VB.e;if(!H.R&&!H.carregando)vbECarrega();
  const quadro=(tit,corpo,cl,sub)=>`<section class="vb-q ${cl||''}"><h3>${tit}</h3>${sub?`<p class="vb-sub">${sub}</p>`:''}${corpo}</section>`;
  let corpo='<div class="painel vazio">Carregando o estoque…</div>',lat='';
  if(H.R){let A=H.R;for(const [k,v] of Object.entries(H.f))A=A.filter(r=>r[k]===v);
    const sel=(k,lab)=>{let B=H.R;for(const [kk,v] of Object.entries(H.f))if(kk!==k)B=B.filter(r=>r[kk]===v);
      const vs=[...new Set(B.map(r=>r[k]))].sort((a,b)=>String(a).localeCompare(String(b)));
      return `<label class="vb-mes"><small>${lab}</small><select onchange="vbEF('${k}',this.value)"><option value="">Todos</option>${vs.map(v=>`<option value="${vbE(v)}"${H.f[k]===v?' selected':''}>${vbE(v)}</option>`).join('')}</select></label>`};
    lat=`<aside class="vb-q vb4-lat">${sel('emp','Empreendimento')}${sel('cat','Categoria de uso')}${sel('reg','Região')}${sel('tip','Tipologia')}
      ${Object.keys(H.f).length?`<button class="btn sec sm" onclick="vbELimpa()">Tirar todos os filtros</button>`:''}</aside>`;
    // unidades lançadas (tabelão do Anapro) do empreendimento, nas tipologias que ele tem em estoque com o filtro
    const tot=A.length,totAll=H.R.filter(r=>!['VAGA','LOJA'].includes(r.tip)).length,porE={};for(const r of A){(porE[r.emp]=porE[r.emp]||{n:0,t:new Set()});porE[r.emp].n++;porE[r.emp].t.add(r.tip)}
    const tipsA=new Set(A.map(r=>r.tip)),laE=e=>{const x=H.LA[vbNe(e)];if(!x)return null;return [...porE[e].t].reduce((s,t)=>s+(x[t]||0),0)};
    // total como a medida do BI: tabelão nas tipologias e regiões do estoque filtrado; a região do empreendimento vem da STOCK ou da lista fixa do BI (sem região, fica fora)
    const regE={};for(const r of H.R)regE[vbNe(r.emp)]=r.reg;const regsA=new Set(A.map(r=>r.reg));
    const laTot=(H.f.emp||H.f.cat)?Object.keys(porE).reduce((s,e)=>s+(laE(e)||0),0):Object.entries(H.LA).filter(([e])=>regsA.has(regE[e]||VB_E_REG[e])).reduce((s,[,x])=>s+Object.entries(x).filter(([t])=>tipsA.has(t)).reduce((a,[,n])=>a+n,0),0);
    const card=(v,t,cl)=>`<div class="vb-card${cl?' '+cl:''}"><small>${t}</small><b class="num">${v}</b></div>`;
    const tipN=vbECnt(A,'tip'),ordT=[...VB_E_TIP,...tipN.map(x=>x[0]).filter(t=>!VB_E_TIP.includes(t))];
    const regs=['CENTRO','LESTE','NORTE','SUL','OESTE',...new Set(A.map(r=>r.reg))].filter((x,i,a)=>a.indexOf(x)===i);
    const porTipReg=`<div class="vb6-tr">${ordT.filter(t=>tipN.some(x=>x[0]===t)).map(t=>{const B=A.filter(r=>r.tip===t),G=regs.map(g=>[g,B.filter(r=>r.reg===g).length]).filter(g=>g[1]);
        return `<div><h4>${vbE(t)}</h4>${vbEBar(G,'reg',B.length)}</div>`}).join('')}</div>`;
    const ordCls=['1','2','3','4','PRONTO','TRANSF.','RECOMPRA'],cls=vbECnt(A,'cls').sort((a,b)=>(ordCls.indexOf(a[0])+99)%(99+ordCls.length)-(ordCls.indexOf(b[0])+99)%(99+ordCls.length));
    const cats=vbECnt(A,'cat');
    const esp=A.filter(r=>!['STUDIO','1D','1D + OFFICE','2D','STUDIO 24'].includes(r.tip));
    const tabS=(G,rot)=>`<div class="vb-tw"><table class="vb-tb vb-bi"><thead><tr><th>${rot}</th><th class="n">Qtd</th></tr></thead><tbody>${G.map(([n,v])=>`<tr><td>${vbE(n)}</td><td class="n">${fmt(v)}</td></tr>`).join('')}<tr class="tt"><td>Total</td><td class="n">${fmt(G.reduce((s,g)=>s+g[1],0))}</td></tr></tbody></table></div>`;
    const EM=Object.entries(porE).map(([e,x])=>({e,n:x.n,l:laE(e)})).sort((a,b)=>(b.l?b.n/b.l:-1)-(a.l?a.n/a.l:-1)||b.n-a.n);
    const tabEmp=`<div class="vb-tw alto"><table class="vb-tb vb-bi"><thead><tr><th>Empreendimento</th><th class="n">Estoque disponível</th><th class="n">Unidades lançadas</th><th class="n">% do lançado</th><th class="n">Estoque disponível total</th><th class="n">% do estoque disponível</th></tr></thead><tbody>
      ${EM.map(x=>`<tr class="vb-cl${H.f.emp===x.e?' on':''}" onclick="vbEF('emp',${vbE(JSON.stringify(x.e))})"><td>${vbE(x.e)}</td><td class="n">${fmt(x.n)}</td><td class="n">${x.l==null?'—':fmt(x.l)}</td><td class="n">${x.l?pctF(x.n,x.l):'—'}</td><td class="n">${fmt(totAll)}</td><td class="n">${pctF(x.n,totAll)}</td></tr>`).join('')}
      <tr class="tt"><td>Total</td><td class="n">${fmt(tot)}</td><td class="n">${fmt(laTot)}</td><td class="n">${pctF(tot,laTot)}</td><td class="n">${fmt(totAll)}</td><td class="n">${pctF(tot,totAll)}</td></tr></tbody></table></div>`;
    const rel=`<div class="vb-tw alto"><table class="vb-tb vb-bi"><thead><tr><th>Empreendimento</th><th>Unidade</th><th>Planta</th></tr></thead><tbody>${A.map(r=>`<tr><td>${vbE(r.emp)}</td><td>${vbE(r.un||'—')}</td><td>${vbE(r.planta||'—')}</td></tr>`).join('')}<tr class="tt"><td colspan="3">Total · ${fmt(tot)}</td></tr></tbody></table></div>`;
    corpo=`<div class="vb6-cards">
        <div class="vb-card vb-n"><small>Estoque disponível</small><b class="num">${fmt(tot)}</b><span>${pctF(tot,laTot)} do lançado</span></div>
        ${ordT.filter(t=>VB_E_TIP.includes(t)).map(t=>card(fmt((tipN.find(x=>x[0]===t)||[0,0])[1]),t)).join('')}
        ${card(fmt(A.filter(r=>r.cls==='PRONTO').length),'Imóveis prontos')}${card(fmt(laTot),'Total de unidades lançadas','vb-n')}
      </div>
      <div class="vb6-l1">${quadro('Disponibilidade por região',vbEBar(regs.map(g=>[g,A.filter(r=>r.reg===g).length]).filter(g=>g[1]),'reg',tot))}${quadro('Disponibilidade por tipologia e região',porTipReg)}</div>
      ${quadro('Estoque por empreendimento',`<div class="rola"><div style="min-width:${Object.keys(porE).length*74}px">${vbBox('e6emp',vbCols(Object.entries(porE).map(([e,x])=>[e,x.n]).sort((a,b)=>b[1]-a[1]),{id:'e6emp',h:230,bot:46,tit:'Estoque por empreendimento'}))}</div></div>`,'','Clique numa linha da tabela do fim da página ou escolha o empreendimento ao lado para filtrar')}
      <h2 class="sec">Categoria de uso</h2>
      <div class="vb6-l1">${quadro('Disponibilidade por categoria de uso',vbEBar(cats,'cat',tot,{pct:true}))}${quadro('Tipologia por categoria de uso',vbBox('e6cat',vbEGrupos(A,'tip','cat',ordT,['HIS-1','HIS-2','NR','R2V','R2V-1',...cats.map(c=>c[0])].filter((x,i,a)=>a.indexOf(x)===i),{id:'e6cat',tit:'Tipologia por categoria de uso'})))}</div>
      <h2 class="sec">Classificação</h2>
      <div class="vb6-l1">${quadro('Disponibilidade por classificação',vbEBar(cls,'cls',tot,{pct:true}))}${quadro('Tipologia por classificação',vbECem(A,'tip','cls',ordT,ordCls.concat(cls.map(c=>c[0]))))}</div>
      <div class="vb6-l3">
        ${quadro('Unidades especiais',tabS(vbECnt(esp,'planta'),'Planta'))}
        ${quadro('Unidades especiais por empreendimento',tabS(vbECnt(esp,'emp'),'Empreendimento'))}
        ${quadro('Relação de unidades',rel,'','Sem dado do cliente')}
      </div>
      ${quadro('Estoque atual por empreendimento e % de velocidade de vendas',tabEmp,'','% do lançado = estoque ÷ unidades lançadas do empreendimento no Anapro, nas tipologias que ele tem em estoque, como no BI')}`}
  $('#app').innerHTML=`<div class="tela vb vb2">
  ${vbCab('A página 6 do DASHBOARD do Power BI (Estoque · Geral): o estoque da planilha STOCK do BI, com as unidades lançadas do tabelão do Anapro. Clique numa barra para filtrar a página.')}
  <div class="vb4-grade">${lat||'<aside></aside>'}<div class="vb2-esq">${corpo}</div></div>
  <details class="painel vb-notas"><summary>Como cada número é contado (e o que muda em relação ao BI)</summary><ul>
    <li><b>Estoque:</b> a planilha STOCK do BI (sincronizada de hora em hora), sem tipologia VAGA ou vazia, como o filtro da página. A data dela está no selo "Estoque" da faixa vermelha.</li>
    <li><b>Unidades lançadas:</b> o tabelão do Anapro carregado na Base Central (a "Tabelao de Unidades" do BI), contando, para cada empreendimento, só as tipologias que ele tem em estoque com os filtros escolhidos, como a medida do BI. Sem filtro de empreendimento ou categoria, o total é o tabelão inteiro nessas tipologias e regiões; a região de cada empreendimento vem da STOCK ou da lista fixa do BI, e quem não tem região fica fora, como no BI.</li>
    <li><b>Classificação:</b> como o BI, que lê a coluna como número inteiro: 2,5 entra como 2; 6 = pronto, 7 = transferência, 8 = recompra.</li>
    <li>"Estoque disponível total" = todo o estoque sem vaga e loja, sem filtro, como no BI. A relação de unidades não mostra cliente.</li>
  </ul></details>
  </div>`;
  document.title='Estoque · Vendas 2 · Base Central · Metrocasa';
  if(!VB.medindo)vbMede()}

/* ---------- página 7 do BI: Estoque · Prontos ("Tabela de prontos"). No BI ela lê a planilha UNID PRONTAS, que está vazia;
   aqui sai da STOCK (classificação 6, 7 e 8) + Anapro (m², preço de tabela) + cadastro (avaliação, entrega) + base de vendas (negociação) */
VB.p={R:null,carregando:false,f:{}};
const vbPTrat=r=>r.cat==='NR'?'NÃO RESIDENCIAIS':r.cls==='RECOMPRA'?'RECOMPRAS':r.cls==='TRANSF. ASSISTIDA'?'TRANSF. ASSISTIDA':'PRONTOS';
async function vbPCarrega(){if(VB.p.carregando)return;VB.p.carregando=true;
  try{const P=await rpc('bc_vendas_bi7');VB.p.R=P.rows.map(a=>{const r=Object.fromEntries(P.cols.map((k,i)=>[k,a[i]]));r.trat=vbPTrat(r);r.negS=r.neg?'SIM':'NÃO';return r}).filter(r=>r.tip&&r.tip!=='VAGA')}
  catch(e){toast(esc(msgErro(e)),true)}finally{VB.p.carregando=false}
  if(rotaAtual()[0]==='vendas2'&&vbPag()==='pronto')vbPinta()}
function vbPF(k,v){if(v===''||VB.p.f[k]===v)delete VB.p.f[k];else VB.p.f[k]=v;vbPinta()}
function vbPinta7(){const H=VB.p;if(!H.R&&!H.carregando)vbPCarrega();
  const quadro=(tit,corpo,cl,sub)=>`<section class="vb-q ${cl||''}"><h3>${tit}</h3>${sub?`<p class="vb-sub">${sub}</p>`:''}${corpo}</section>`;
  let corpo='<div class="painel vazio">Carregando as unidades prontas…</div>';
  if(H.R){let A=H.R;for(const [k,v] of Object.entries(H.f))A=A.filter(r=>r[k]===v);
    const cnt=(B,k)=>{const M=new Map();for(const r of B)M.set(r[k],(M.get(r[k])||0)+1);return [...M].sort((a,b)=>b[1]-a[1])};
    const ordT=['PRONTOS','TRANSF. ASSISTIDA','RECOMPRAS','NÃO RESIDENCIAIS'],trat=ordT.map(t=>[t,H.R.filter(r=>r.trat===t).length]);
    const f0=v=>v==null?'—':fmt(Math.round(v)),fm=v=>v==null?'—':Number(v).toLocaleString('pt-BR',{maximumFractionDigits:2});
    const sel=(k,lab)=>{let B=H.R;for(const [kk,v] of Object.entries(H.f))if(kk!==k)B=B.filter(r=>r[kk]===v);const vs=[...new Set(B.map(r=>r[k]).filter(v=>v!=null))].sort();
      return `<label class="vb-mes"><small>${lab}</small><select onchange="vbPF('${k}',this.value)"><option value="">Todos</option>${vs.map(v=>`<option value="${vbE(v)}"${H.f[k]===v?' selected':''}>${vbE(v)}</option>`).join('')}</select></label>`};
    const G=(k,id,tit)=>{const L=cnt(A,k);return vbBox(id,vbCols(L,{id,k:'__p',h:220,bot:46,tit}).replace(/onclick="vbF\('[^']*'/g,`onclick="vbPF('${k}'`))};
    corpo=`<div class="vb7-topo">
        <div class="vb-card vb-n"><small>Total de unidades</small><b class="num">${fmt(A.length)}</b><span>${Object.keys(H.f).length?'com o filtro':'prontas, transferências e recompras'}</span></div>
        <div class="vb7-trat">${trat.map(([t,n])=>`<button class="vb-tg${H.f.trat===t?' on':''}" onclick="vbPF('trat','${t}')"${n?'':' disabled'}><b class="num">${fmt(n)}</b><small>${t}</small></button>`).join('')}</div>
        <div class="vb-q vb7-fil">${sel('emp','Empreendimento')}${sel('tip','Tipologia')}${sel('st','Status')}${sel('negS','Em negociação?')}</div>
      </div>
      <div class="vb7-l1">${quadro('Distribuição por classificação',G('trat','p7cls','Distribuição por classificação'))}${quadro('Volume por empreendimento',`<div class="rola"><div style="min-width:${new Set(A.map(r=>r.emp)).size*74}px">${G('emp','p7emp','Volume por empreendimento')}</div></div>`)}</div>
      ${quadro('Relação de unidades',A.length?`<div class="vb-tw alto"><table class="vb-tb vb-bi"><thead><tr><th>Empreendimento</th><th>Unidade</th><th>Tipologia</th><th>Classificação</th><th>Status</th><th>Cat. de uso</th><th>Região</th><th class="n">Metragem</th><th class="n">Valor de tabela</th><th class="n">Valor de avaliação</th><th class="n">Entrega</th><th>Em negociação?</th></tr></thead><tbody>
        ${A.map(r=>`<tr><td>${vbE(r.emp)}</td><td><b>${vbE(r.un||'—')}</b></td><td>${vbE(r.tip||'—')}</td><td>${vbE(r.trat)}</td><td>${vbE(r.st||'—')}</td><td>${vbE(r.cat||'—')}</td><td>${vbE(r.reg||'—')}</td><td class="n">${fm(r.m2)}</td><td class="n">${f0(r.tab)}</td><td class="n">${f0(r.aval)}</td><td class="n">${r.ent?dataBR(r.ent):'—'}</td><td title="${vbE(r.neg||'')}">${r.neg?'SIM · '+vbE(r.neg):'não'}</td></tr>`).join('')}
        <tr class="tt"><td colspan="7">Total · ${fmt(A.length)}</td><td class="n">${fm(A.reduce((s,r)=>s+(+r.m2||0),0))}</td><td class="n">${f0(A.reduce((s,r)=>s+(+r.tab||0),0))}</td><td class="n">${f0(A.reduce((s,r)=>s+(+r.aval||0),0))}</td><td colspan="2"></td></tr></tbody></table></div>`:'<div class="vazio">Nenhuma unidade com essa seleção.</div>','','Sem dado do cliente')}`}
  $('#app').innerHTML=`<div class="tela vb vb2">
  ${vbCab('A página 7 do DASHBOARD do Power BI (Estoque · Prontos, a "Tabela de prontos"): as unidades prontas, de transferência assistida e de recompra que estão no estoque.')}
  ${corpo}
  <details class="painel vb-notas" open><summary>De onde vem (e o que muda em relação ao BI)</summary><ul>
    <li><b>No BI esta página está em branco:</b> ela lê a planilha UNID PRONTAS, que hoje só tem o cabeçalho.</li>
    <li><b>Aqui</b> ela sai da planilha STOCK do BI (a mesma da aba 6): unidades com classificação 6 (pronto), 7 (transferência assistida) ou 8 (recompra), sem vaga e sem tipologia vazia, como na aba 6. Classificação como no BI: categoria NR = não residenciais.</li>
    <li>Metragem e valor de tabela do tabelão do Anapro (sem ele, o valor de tabela do cadastro); valor de avaliação e entrega do cadastro de unidades.</li>
    <li><b>Em negociação?</b> = a unidade está na base de vendas do mês vigente com proposta, crédito, 100% OK ou venda (desistência não conta).</li>
    <li>Valor de venda sugerido e financiamento máximo e mínimo, que a planilha do BI teria, não existem em nenhuma base da Base Central e ficaram de fora.</li>
  </ul></details>
  </div>`;
  document.title='Prontos · Vendas 2 · Base Central · Metrocasa';
  if(!VB.medindo)vbMede()}

/* ---------- página 8 do BI: Repasse · Esteira (o "Controle Repasse"): por empreendimento do repasse (fases por bloco, como no BI),
   meta da planilha META DE EMPREENDIMENTOS, assinados no mês, esteira, demanda futura, vendas na SV, crédito MC e propostas */
VB.r={R:null,fora:[],mt:0,mes:null,carregando:false,f:{}};
async function vbRCarrega(){if(VB.r.carregando)return;VB.r.carregando=true;
  try{const P=await rpc('bc_vendas_bi8');VB.r.mes=P.mes;VB.r.mt=+P.meta_total||0;VB.r.fora=P.fora||[];
    VB.r.R=P.emps.map(a=>{const r=Object.fromEntries(P.cols.map((k,i)=>[k,a[i]]));r.meta=+r.meta||0;
      r.grupo=r.meta>0?r.cls:'SEM META';r.falta=r.mes-r.meta;r.pot=r.cc+r.fut+r.est+r.sv;return r})}
  catch(e){toast(esc(msgErro(e)),true)}finally{VB.r.carregando=false}
  if(rotaAtual()[0]==='vendas2'&&vbPag()==='repasse')vbPinta()}
function vbRF(k,v){if(v===''||VB.r.f[k]===v)delete VB.r.f[k];else VB.r.f[k]=v;vbPinta()}
function vbPinta8(){const H=VB.r;if(!H.R&&!H.carregando)vbRCarrega();
  const quadro=(tit,corpo,cl,sub)=>`<section class="vb-q ${cl||''}"><h3>${tit}</h3>${sub?`<p class="vb-sub">${sub}</p>`:''}${corpo}</section>`;
  const fV=(EU.fontes||[]).find(x=>x.codigo==='movfin')||{};
  let corpo='<div class="painel vazio">Carregando o controle do repasse…</div>';
  if(H.R){let A=H.R;for(const [k,v] of Object.entries(H.f))A=A.filter(r=>r[k]===v);
    const S=(L,k)=>L.reduce((a,r)=>a+(+r[k]||0),0),filt=Object.keys(H.f).length;
    const meta=filt?S(A,'meta'):H.mt,ass=S(A,'mes'),pend=meta-ass;
    const sel=(k,lab,ord)=>{let B=H.R;for(const [kk,v] of Object.entries(H.f))if(kk!==k)B=B.filter(r=>r[kk]===v);const vs=[...new Set(B.map(r=>r[k]))].sort((a,b)=>ord?ord.indexOf(a)-ord.indexOf(b):String(a).localeCompare(String(b)));
      return `<label class="vb-mes"><small>${lab}</small><select onchange="vbRF('${k}',this.value)"><option value="">Todos</option>${vs.map(v=>`<option value="${vbE(v)}"${H.f[k]===v?' selected':''}>${vbE(v)}</option>`).join('')}</select></label>`};
    const card=(t,v,sub,cl)=>`<div class="vb-card ${cl||''}"><small>${t}</small><b class="num">${fmt(v)}</b>${sub?`<span>${sub}</span>`:''}</div>`;
    const fal=v=>`<td class="n${v<0?' vb8-neg':''}">${fmt(v)}</td>`;
    const pct=r=>r.meta>0?Math.round(100*r.mes/r.meta):null;
    const linha=r=>`<tr class="vb-cl${H.f.emp===r.emp?' on':''}" onclick="vbRF('emp',${vbE(JSON.stringify(r.emp))})"><td>${vbE(r.emp)}</td><td class="n">${fmt(r.meta)}</td><td class="n"><b>${fmt(r.mes)}</b></td>${fal(r.falta)}<td class="n">${fmt(r.est)}</td><td class="n">${fmt(r.fut)}</td><td class="n">${fmt(r.sv)}</td><td class="n">${fmt(r.cc)}</td><td class="n vb8-pot">${fmt(r.pot)}</td><td class="n">${fmt(r.prop)}</td></tr>`;
    const tabela=(tit,L,sub)=>{if(!L.length&&filt)return '';L=L.slice().sort((a,b)=>b.meta-a.meta||b.pot-a.pot||a.emp.localeCompare(b.emp));
      const t={meta:S(L,'meta'),mes:S(L,'mes'),est:S(L,'est'),fut:S(L,'fut'),sv:S(L,'sv'),cc:S(L,'cc'),pot:S(L,'pot'),prop:S(L,'prop')};
      return quadro(tit,L.length?`<div class="vb-tw"><table class="vb-tb vb-bi vb8-tb"><thead><tr><th>Empreendimento</th><th class="c">Meta</th><th class="c">Mês</th><th class="c">Faltam (mês)</th><th class="c">Esteira repasse</th><th class="c">Demanda futura</th><th class="c">Vendas na SV</th><th class="c">Qtd C&amp;C</th><th class="c">Potencial</th><th class="c">Propostas</th></tr></thead><tbody>
        ${L.map(linha).join('')}<tr class="tt"><td>Total · ${fmt(L.length)}</td><td class="n">${fmt(t.meta)}</td><td class="n">${fmt(t.mes)}</td>${fal(t.mes-t.meta)}<td class="n">${fmt(t.est)}</td><td class="n">${fmt(t.fut)}</td><td class="n">${fmt(t.sv)}</td><td class="n">${fmt(t.cc)}</td><td class="n">${fmt(t.pot)}</td><td class="n">${fmt(t.prop)}</td></tr></tbody></table></div>`:'<div class="vazio">Nenhum empreendimento com essa seleção.</div>','',sub)};
    const AS=A.filter(r=>r.mes>0||r.meta>0).sort((a,b)=>b.mes-a.mes||b.meta-a.meta||a.emp.localeCompare(b.emp));
    const nomeMes=H.mes?new Date(H.mes+'-15').toLocaleDateString('pt-BR',{month:'long',year:'numeric'}):'';
    corpo=`<div class="vb8-topo">
        <div class="vb-q vb8-fil">${sel('emp','Empreendimento')}${sel('grupo','Classificação',['DEMANDA MÍNIMA','AGREGAÇÃO','SEM META'])}</div>
        <div class="vb8-cards">
          ${card('Assinados',ass,nomeMes,'vb8-dest')}${card('Esteira repasse',S(A,'est'),'fases 1 a 4, sem minuta')}${card('Demanda futura',S(A,'fut'),'sem minuta')}
          ${card('Vendas na SV',S(A,'sv'),'validadas, fora do movfin')}${card('Vendas no crédito',S(A,'cc'),'crédito MC, CEF')}${card('Potencial',S(A,'pot'),'crédito + futura + esteira + SV','vb8-dest')}
          ${card('Propostas',S(A,'prop'),'proposta e 100% OK, CEF')}${card('Meta',meta,filt?'dos filtrados':'do mês')}${card('Meta pendente',pend,meta>0?Math.round(100*ass/meta)+'% da meta assinada':'')}
        </div></div>
      <div class="vb8-grade">
        ${quadro('Relação de assinados',AS.length?`<div class="vb-tw alto"><table class="vb-tb vb-bi vb8-as"><thead><tr><th>Empreendimento</th><th class="c">Qtd</th><th class="c">Meta</th><th class="c">Faltam (mês)</th><th class="c">% da meta</th></tr></thead><tbody>
          ${AS.map(r=>`<tr class="vb-cl${H.f.emp===r.emp?' on':''}" onclick="vbRF('emp',${vbE(JSON.stringify(r.emp))})"><td>${vbE(r.emp)}</td><td class="n"><b>${fmt(r.mes)}</b></td><td class="n">${fmt(r.meta)}</td>${fal(r.falta)}<td class="n">${pct(r)==null?'—':`<span class="vb8-bar"><i style="width:${Math.min(100,pct(r))}%"></i></span>${pct(r)}%`}</td></tr>`).join('')}
          <tr class="tt"><td>Total</td><td class="n">${fmt(S(AS,'mes'))}</td><td class="n">${fmt(S(AS,'meta'))}</td>${fal(S(AS,'mes')-S(AS,'meta'))}<td class="n">${S(AS,'meta')?Math.round(100*S(AS,'mes')/S(AS,'meta'))+'%':'—'}</td></tr></tbody></table></div>`:'<div class="vazio">Nenhum assinado nem meta com essa seleção.</div>','vb8-ass','Assinados no mês = data da minuta no mês, fase assinado, registrado ou finalizado')}
        <div class="vb8-tres">
          ${tabela('Empreendimentos de demanda mínima',A.filter(r=>r.grupo==='DEMANDA MÍNIMA'),'Cangaíba fases 1 e 2, Prime Alto do Ipiranga e Clube Anália Franco')}
          ${tabela('Empreendimentos em agregação',A.filter(r=>r.grupo==='AGREGAÇÃO'),'Os demais com meta')}
          ${tabela('Empreendimentos sem meta',A.filter(r=>r.grupo==='SEM META'))}
        </div></div>`}
  $('#app').innerHTML=`<div class="tela vb vb2">
  ${vbCab('A página 8 do DASHBOARD do Power BI (Repasse · Esteira, o "Controle Repasse"): meta, assinados do mês e o que vem pela frente, por empreendimento. Clique numa linha para filtrar a página.')}
  ${corpo}
  <details class="painel vb-notas" open><summary>De onde vem (e o que muda em relação ao BI)</summary><ul>
    <li><b>Movfin</b> ${fV.data_base?'de '+dataBR(fV.data_base)+(fV.em?', subida em '+dataBR(fV.em)+' '+fV.em.slice(11,16):''):'da Base Central'} · <b>base de vendas</b> sincronizada a cada 15 min · <b>metas</b> da planilha META DE EMPREENDIMENTOS do BI (nova fonte bi_metas, de hora em hora).</li>
    <li>Empreendimento = o "Empreendimento Correto" do BI: Cangaíba, Parque do Carmo, Prime Vila Ema e Vista Cupecê separados em fases pelo bloco. Meta = a maior meta do empreendimento na planilha.</li>
    <li><b>Assinados (mês)</b> = data da minuta no mês corrente e fase assinado, registrado ou finalizado. <b>Esteira</b> = fases entrevista, FGTS/subir, na CEHOP e conforme, sem minuta. <b>Demanda futura</b> = fase demanda futura, sem minuta. <b>Faltam</b> = assinados − meta.</li>
    <li><b>Vendas na SV</b> = SV validado CEF do mês vigente e do anterior que ainda não está no movfin. <b>Crédito</b> e <b>propostas</b> = base de vendas do mês vigente, só CEF, pela mesma lista de estágios do BI (crédito inclui "devolvido com pendência comercial"; propostas incluem desistência, prestadores e 100% OK). <b>Potencial</b> = crédito + demanda futura + esteira + vendas na SV.</li>
    <li><b>No BI a "Relação de assinados" está com aviso de correção</b> (total 0); aqui ela já sai do movfin.</li>
    ${H.fora.length?`<li><b>Ficam de fora, como no BI</b>, as vendas cujo empreendimento na base de vendas tem nome diferente do movfin (o BI liga os dois pelo nome): ${H.fora.map(f=>`${vbE(f[0])} (${fmt(f[1])} no crédito, ${fmt(f[2])} propostas)`).join(' · ')}.</li>`:''}
  </ul></details>
  </div>`;
  document.title='Repasse · Vendas 2 · Base Central · Metrocasa';
  if(!VB.medindo)vbMede()}

/* ---------- estilo da tela (só desta página) */
function vbCss(){if(document.getElementById('vb-css'))return;const s=document.createElement('style');s.id='vb-css';s.textContent=`
main#app:has(> .tela.vb){max-width:none}
.vb-cmp h4 small{font-weight:400;color:var(--ink-3);font-size:var(--t-xs)}
.vb .vb-faixa{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;background:var(--mc-red-700);color:#fff;border-radius:var(--r-2,6px);padding:6px 12px;font-size:var(--t-xs);margin-bottom:12px}
.vb .vb-faixa b{color:#fff}.vb .vb-chips{display:flex;gap:6px;flex-wrap:wrap;margin-left:auto}.vb .vb-faixa .chip{background:rgba(255,255,255,.14);color:#fff;border-color:transparent}
.vb .vb-car{font-weight:600}
.vb-topo{display:grid;grid-template-columns:auto auto minmax(380px,2.6fr) repeat(3,minmax(120px,1fr));gap:10px;align-items:stretch;margin-bottom:12px}
.vb-mes{display:flex;flex-direction:column;gap:4px;justify-content:center;font-size:var(--t-xs);color:var(--ink-3);font-weight:600}
.vb-mes select{font:inherit;font-size:var(--t-sm);padding:6px 8px;border:1px solid var(--line-2);border-radius:6px;background:var(--surface);color:var(--ink)}
.vb-card{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:10px 14px;display:flex;flex-direction:column;justify-content:center;gap:2px;min-width:0}
.vb-card b.num{font-size:26px;line-height:1.05;font-weight:600}.vb-card small{font-size:var(--t-xs);color:var(--ink-3);font-weight:600}.vb-card span{font-size:11px;color:var(--ink-3)}
.vb-n{align-items:center;text-align:center;min-width:110px}
.vb-togs{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
.vb-tog{display:flex;gap:10px;align-items:center;text-align:left;border:1px solid var(--line-2);background:var(--surface);color:var(--ink);border-radius:10px;padding:8px 12px;cursor:pointer;font:inherit}
.vb-tog i{width:16px;height:16px;border-radius:50%;border:2px solid var(--ink-4);flex:none;box-sizing:border-box}
.vb-tog small{display:block;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.03em}.vb-tog b{font-size:20px}
.vb-tog.on{background:var(--ink);color:#fff;border-color:var(--ink)}.vb-tog.on i{border-color:#fff;background:radial-gradient(circle,#fff 0 3px,transparent 4px)}
.vb-tog:focus-visible{outline:2px solid var(--mc-red);outline-offset:2px}
.vb-filtros{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:-2px 0 12px}
.vb-fchip{border:1px solid var(--mc-red);background:var(--mc-red-50);color:var(--mc-red-700);border-radius:99px;padding:4px 10px;font:inherit;font-size:var(--t-xs);cursor:pointer}
.vb-grade{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr) minmax(0,1.9fr) minmax(0,1.2fr);grid-template-areas:"sem dir pes fx" "rec pro pes fx";gap:12px;align-items:stretch}
.vb .a-sem{grid-area:sem}.vb .a-dir{grid-area:dir}.vb .a-pes{grid-area:pes}.vb .a-rec{grid-area:rec}.vb .a-pro{grid-area:pro}.vb .a-fx{grid-area:fx}
.vb-q{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:12px 14px;min-width:0}
.vb-q h3{font:600 var(--t-md) var(--f-ui);margin:0 0 6px;text-align:center;color:var(--ink)}.vb-q h4{font:600 var(--t-sm) var(--f-ui);margin:4px 0 6px}.vb-q h4 small{font-weight:400;color:var(--ink-3)}
.vb-sub{margin:-4px 0 6px;text-align:center;font-size:11px;color:var(--ink-3)}
.vb-pes{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:auto auto;gap:8px}
.vb-pes .vb-q{padding:10px 8px}.vb-pes .vb-q h3{font-size:var(--t-sm)}
.vb-dois{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.vb-fx{display:flex;flex-direction:column;gap:12px}
.vb-lista{max-height:236px;overflow:auto;padding-right:2px}.vb-lista.alto{max-height:560px}
.vb-li{display:grid;grid-template-columns:minmax(60px,42%) 1fr auto;gap:6px;align-items:center;font-size:11.5px;padding:3px 2px;border-radius:4px}
.vb-li .nm{text-align:right;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--ink-2);font-weight:500}
.vb-li .tr{height:14px;background:transparent}.vb-li .tr i{display:block;height:100%;min-width:2px;border-radius:2px;background:var(--mc-red-50);border:1px solid var(--mc-red);box-sizing:border-box}
.vb-li .tr i.m{background:var(--mc-red-100);border-color:var(--mc-red-600)}.vb-li .tr i.c{background:var(--surface-2);border-color:var(--ink-4)}
.vb-li .v{font:600 11px var(--f-num);color:var(--ink-2);min-width:22px;text-align:right}
.vb-cl{cursor:pointer}.vb-li.vb-cl:hover{background:var(--hover)}.vb-li.on{background:var(--mc-red-50);outline:1px solid var(--mc-red)}
.vb-g .vb-cl:hover rect.bb{fill:var(--mc-red-100)}.vb-g .vb-cl.on rect.bb{fill:var(--mc-red);}.vb-g .vb-cl.on text.mx{fill:var(--mc-red-700);font-weight:700}
.graf .bb.az{fill:var(--info-50);stroke:var(--info)}.graf .bb.vd{fill:var(--ok-50);stroke:var(--ok)}
.vb-g .vl.vb-big{font-size:14px;fill:var(--ink)}.vb-g .vp{font:500 10px var(--f-num);fill:var(--ink-3);text-anchor:middle}.vb-g .vb-cz{fill:var(--ink-3)}
.vb-g .vb-pill{fill:var(--mc-red-700)}.vb-g .vb-pillt{font:600 11px var(--f-num);fill:#fff;text-anchor:middle}
.vb-g .vb-ln{fill:none;stroke-width:1.6;stroke-dasharray:2 4;stroke-linecap:round}.vb-g .vb-ln.a0{stroke:var(--ink-4)}.vb-g .vb-ln.a1{stroke:var(--mc-red)}.vb-g .vb-ln.cheia{stroke-dasharray:none;stroke-width:1.8}
.vb-g .vb-pt.a0{fill:var(--ink-4)}.vb-g .vb-pt.a1{fill:var(--mc-red)}
.vb-g .vb-tag.a0{fill:var(--surface-2);stroke:var(--ink-4)}.vb-g .vb-tag.a1{fill:var(--mc-red-50);stroke:var(--mc-red)}
.graf .mx.pq{font-size:10px}.vb-g .vb-tagt{font:600 10px var(--f-num);text-anchor:middle}.vb-g .vb-tagt.pq{font-size:9px}.vb-g .vb-tagt.a0{fill:var(--ink-2)}.vb-g .vb-tagt.a1{fill:var(--mc-red-700)}
.vb-leg{display:flex;gap:14px;flex-wrap:wrap;font-size:11px;color:var(--ink-3);margin:2px 0 4px}.vb-leg i{display:inline-block;width:12px;height:8px;border-radius:2px;margin-right:5px;vertical-align:middle}
.vb-leg i.bb{background:var(--mc-red-50);border:1px solid var(--mc-red)}.vb-leg i.ba{background:var(--surface-2);border:1px solid var(--ink-4)}
.vb-leg i.a0{height:0;border-top:2px dotted var(--ink-4);border-radius:0}.vb-leg i.a1{height:0;border-top:2px dotted var(--mc-red);border-radius:0}
.vb-baixo{display:grid;grid-template-columns:minmax(0,3.1fr) minmax(0,1.25fr);gap:12px;margin-top:12px}
.vb-comp .vb-h2{text-align:left;font-size:var(--t-xl);font-family:var(--f-num)}
.vb-cmp{display:flex;justify-content:space-between;align-items:flex-end;gap:10px}.vb-cmp h4{font-size:var(--t-lg)}
.vb-anos{display:flex;gap:18px;border:1px solid var(--line);border-radius:12px;padding:6px 14px}.vb-anos div{text-align:center}.vb-anos small{display:block;font-size:var(--t-xs);color:var(--ink-3);font-weight:600}.vb-anos b{font-size:24px}
.vb-tres{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.1fr) minmax(0,1.1fr);gap:16px;margin-top:10px;border-top:1px solid var(--line);padding-top:10px}
.vb-pzbox{display:flex;gap:14px;align-items:center;flex-wrap:wrap}.vb-pz{width:150px;height:150px;flex:none}
.vb-pzleg{display:flex;flex-direction:column;gap:6px;font-size:var(--t-sm);flex:1;min-width:140px}.vb-pzleg div{display:grid;grid-template-columns:12px 1fr auto auto;gap:8px;align-items:center;padding:2px 4px;border-radius:4px}
.vb-pzleg i{width:12px;height:12px;border-radius:3px}.vb-pzleg small{color:var(--ink-3);min-width:44px;text-align:right}.vb-pzleg div.on{background:var(--mc-red-50)}
.vb-dir{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:12px}
.vb-est .vb-li{grid-template-columns:minmax(80px,64%) 1fr auto;font-size:11px}
.vb-m3{display:grid;grid-template-columns:repeat(3,1fr);text-align:center;margin:6px 0 12px}.vb-m3 small{display:block;color:var(--ink-3);font-weight:600;font-size:var(--t-xs);text-transform:capitalize}.vb-m3 b{font-size:24px}
.vb-mt{margin-top:8px}.vb-et{display:block;text-align:center;font-size:30px}
.vb-tb{width:100%;border-collapse:collapse;font-size:var(--t-sm);margin:8px 0}.vb-tb th{font-size:11px;color:var(--ink-3);text-align:left;border-bottom:1px solid var(--line-2);padding:4px 2px;font-weight:600;text-transform:uppercase}
.vb-tb td{padding:3px 2px;border-bottom:1px solid var(--line)}.vb-tb .n{text-align:right;font-variant-numeric:tabular-nums}.vb-tb tr.tt td{font-weight:700;border-top:1px solid var(--line-2)}
.vb-notas{margin-top:12px}.vb-notas summary{cursor:pointer;font-weight:600}.vb-notas ul{margin:8px 0 0;padding-left:18px;font-size:var(--t-sm);color:var(--ink-2);display:grid;gap:4px}
.vb-abas{display:flex;gap:4px;border-bottom:1px solid var(--line-2);margin:-4px 0 12px}
.vb-abas a{padding:8px 14px;font-weight:600;font-size:var(--t-sm);color:var(--ink-3);text-decoration:none;border-bottom:2px solid transparent;margin-bottom:-1px}
.vb-abas a:hover{color:var(--ink)}.vb-abas a.on{color:var(--mc-red-700);border-bottom-color:var(--mc-red)}
.vb-li .tr i.az{background:var(--info-50);border-color:var(--info)}.vb-li .tr i.vd{background:var(--ok-50);border-color:var(--ok)}
.vb-topo2{display:flex;flex-wrap:wrap;gap:10px 16px;align-items:stretch;margin-bottom:12px}.vb-topo2 .vb-mes select{min-width:150px;max-width:260px}.vb-topo2 .vb-n{margin-left:auto}
.vb2-grade{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:12px;align-items:start}
.vb2-esq,.vb2-dir{display:flex;flex-direction:column;gap:12px;min-width:0}
.vb2-baixo{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:12px}
.vb2 .vb-q h3{text-align:left}.vb2 .vb-sub{text-align:left;margin-top:-2px}
.vb-tw{overflow:auto;max-width:100%}.vb-tw.alto{max-height:360px}
.vb-bi{font-size:12px;margin:4px 0}.vb-bi th{background:var(--mc-red-700);color:#fff;border:0;padding:5px 6px;text-transform:none;font-size:11px;white-space:nowrap;position:sticky;top:0}
.vb-bi th.c{text-align:center}.vb-bi td{padding:3px 6px;white-space:nowrap}.vb-bi tr.gr td{font-weight:700;background:var(--surface-2)}.vb-bi .vb-in{padding-left:14px}
.vb-bi tr.tt td{background:var(--surface-2)}.vb-bi td.tt{font-weight:700;background:var(--surface-2)}
.vb-tres3{margin-top:8px}.vb-tres3 td:first-child{font-weight:600}
.vb-rel td:first-child{white-space:normal;min-width:170px}
.vb3-grade{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.5fr) minmax(0,1.6fr);gap:12px;align-items:start}
.graf .vb-p.p0{fill:var(--mc-red-700)}.graf .vb-p.p1{fill:var(--mc-red)}.graf .vb-p.p2{fill:#ef8a8e}.graf .vb-p.p3{fill:#f7c4c6}
.vb-leg i.vb-p.p0{background:var(--mc-red-700)}.vb-leg i.vb-p.p1{background:var(--mc-red)}.vb-leg i.vb-p.p2{background:#ef8a8e}.vb-leg i.vb-p.p3{background:#f7c4c6}
.vb-g .vb-pt3{font:600 10px var(--f-num);fill:#fff;text-anchor:middle;pointer-events:none}.vb-g .vb-ld{text-anchor:end}
.vb-g .vb-cl.on .vb-p{stroke:var(--ink);stroke-width:1.5}
.vb-est3{white-space:normal!important;min-width:160px;font-size:11px}
.vb4-grade{display:grid;grid-template-columns:230px minmax(0,1fr);gap:12px;align-items:start}
.vb4-lat{display:flex;flex-direction:column;gap:10px;background:var(--mc-red-50);position:sticky;top:12px}.vb4-lat select{width:100%}
.vb-ck{display:flex;gap:6px;align-items:flex-start;font-size:var(--t-xs);color:var(--mc-red-700);font-weight:600}
.vb4-l1{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,1fr);gap:12px}
.vb-es{display:grid;grid-template-columns:110px minmax(0,1fr);gap:8px;align-items:center}.vb-esn{text-align:center}.vb-esn small{display:block;font-size:var(--t-xs);color:var(--ink-3);font-weight:600}.vb-esn b{font-size:30px}
.graf .bb.am{fill:#f4ef9a;stroke:#b8ab00}
@media (max-width:1500px){.vb2-grade,.vb3-grade{grid-template-columns:1fr}.vb4-l1{grid-template-columns:1fr}}
@media (max-width:900px){.vb4-grade{grid-template-columns:1fr}.vb4-lat{position:static}}
.vb5-fil{display:grid;grid-template-columns:2fr 1fr 1fr 1fr 1fr auto;gap:10px;align-items:end;margin-bottom:12px;background:var(--mc-red-50)}.vb5-fil select{width:100%}
.vb5-cards{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:10px;margin-bottom:12px}.vb5-cards .vb-card{text-align:center;min-height:74px}.vb5-cards .vb-card b.num{font-size:22px}
.vb5-tres{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:12px 0}
.graf .vb-area{fill:var(--mc-red-50);stroke:none}
.vb6-cards{display:grid;grid-template-columns:1.3fr repeat(6,minmax(0,1fr)) 1fr 1.3fr;gap:10px;margin-bottom:12px}.vb6-cards .vb-card{text-align:center;min-height:70px}.vb6-cards .vb-card b.num{font-size:20px}.vb6-cards .vb-n b.num{font-size:26px}
.vb6-l1{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2.4fr);gap:12px;margin-bottom:12px}.vb6-l3{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr) minmax(0,1.3fr);gap:12px;margin:12px 0}
.vb6-tr{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px}.vb6-tr h4{text-align:center;margin:0 0 4px}
.vb-leg{display:flex;flex-wrap:wrap;gap:4px 12px;justify-content:center;font-size:11px;color:var(--ink-3);margin-bottom:4px}.vb-leg i{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:4px;vertical-align:-1px}
.graf .bb.s0,.vb-leg .s0,.vb-cem .s0{fill:#8E1B21;background:#8E1B21}.graf .bb.s1,.vb-leg .s1,.vb-cem .s1{fill:var(--mc-red);background:var(--mc-red)}.graf .bb.s2,.vb-leg .s2,.vb-cem .s2{fill:#F08A8E;background:#F08A8E}.graf .bb.s3,.vb-leg .s3,.vb-cem .s3{fill:#F7C3C5;background:#F7C3C5}.graf .bb.s4,.vb-leg .s4,.vb-cem .s4{fill:#B9A9A6;background:#B9A9A6}
.graf .vl.pq{font-size:9px}
.vb-cem{display:flex;flex-direction:column;gap:6px}.vb-cemL{display:grid;grid-template-columns:110px minmax(0,1fr);gap:8px;align-items:center;font-size:11px}.vb-cemL .nm{text-align:right;color:var(--ink-2)}.vb-cemL .tr{display:flex;height:18px;border-radius:3px;overflow:hidden;background:var(--surface-2)}.vb-cemL i{display:flex;align-items:center;justify-content:center;color:#fff;font-style:normal;font-size:10px;font-weight:600;min-width:0}.vb-cemL i.s3,.vb-cemL i.s2{color:var(--ink)}
tr.vb-cl{cursor:pointer}
.vb7-topo{display:grid;grid-template-columns:200px minmax(0,1.4fr) minmax(0,2fr);gap:12px;margin-bottom:12px;align-items:stretch}.vb7-topo .vb-card{text-align:center}.vb7-topo .vb-card b.num{font-size:40px}
.vb7-trat{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.vb7-trat .vb-tg{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;border:1px solid var(--line);border-radius:12px;background:var(--surface);padding:8px;cursor:pointer;font:inherit}.vb7-trat .vb-tg b{font-size:22px}.vb7-trat .vb-tg small{font-size:var(--t-xs);color:var(--ink-3);font-weight:600}.vb7-trat .vb-tg.on{background:var(--mc-red-50);border-color:var(--mc-red)}.vb7-trat .vb-tg:disabled{opacity:.45;cursor:default}
.vb7-fil{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;background:var(--mc-red-50)}.vb7-fil select{width:100%}
.vb8-topo{display:grid;grid-template-columns:260px minmax(0,1fr);gap:12px;margin-bottom:12px;align-items:stretch}
.vb8-fil{display:flex;flex-direction:column;gap:8px;justify-content:center;background:var(--mc-red-50)}.vb8-fil select{width:100%}
.vb8-cards{display:grid;grid-template-columns:repeat(9,minmax(0,1fr));gap:8px}.vb8-cards .vb-card{text-align:center;min-height:74px;padding:8px 6px}.vb8-cards .vb-card b.num{font-size:24px}
.vb8-cards .vb8-dest{background:var(--mc-red-50);border-color:var(--mc-red)}.vb8-cards .vb8-dest b.num{color:var(--mc-red-700)}
.vb8-grade{display:grid;grid-template-columns:minmax(420px,1fr) minmax(0,2.6fr);gap:12px;align-items:start}
.vb8-ass .vb-tw.alto{max-height:820px}.vb8-tres{display:flex;flex-direction:column;gap:12px;min-width:0}
.vb8-as td:first-child{white-space:normal}.vb8-tb td:first-child{white-space:normal;min-width:190px}.vb-bi td.vb8-neg{color:var(--mc-red-700);font-weight:600}.vb-bi td.vb8-pot{font-weight:700}
.vb8-bar{display:inline-block;width:46px;height:7px;border-radius:4px;background:var(--surface-2);margin-right:6px;vertical-align:middle;overflow:hidden}.vb8-bar i{display:block;height:100%;background:var(--mc-red)}
@media (max-width:1500px){.vb8-cards{grid-template-columns:repeat(5,minmax(0,1fr))}.vb8-grade{grid-template-columns:1fr}}
@media (max-width:900px){.vb8-topo{grid-template-columns:1fr}.vb8-cards{grid-template-columns:repeat(3,minmax(0,1fr))}}
.vb7-l1{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.8fr);gap:12px;margin-bottom:12px}
@media (max-width:1100px){.vb7-topo,.vb7-l1{grid-template-columns:1fr}}tr.vb-cl.on td{background:var(--mc-red-50)}
@media (max-width:1100px){.vb6-cards{grid-template-columns:repeat(3,minmax(0,1fr))}.vb6-l1,.vb6-l3{grid-template-columns:1fr}}
@media (max-width:1100px){.vb5-cards{grid-template-columns:repeat(4,minmax(0,1fr))}.vb5-fil{grid-template-columns:1fr 1fr 1fr}.vb5-tres{grid-template-columns:1fr}}
@media (max-width:900px){.vb2-baixo{grid-template-columns:1fr}}
@media (max-width:1500px){.vb-topo{grid-template-columns:auto auto repeat(3,minmax(120px,1fr))}.vb-togs{grid-column:1/-1;order:9}
  .vb-grade{grid-template-columns:repeat(2,minmax(0,1fr));grid-template-areas:"sem dir" "rec pro" "pes pes" "fx fx"}.vb-fx{display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}
  .vb-baixo{grid-template-columns:1fr}}
@media (max-width:900px){.vb-topo{grid-template-columns:1fr 1fr}.vb-togs{grid-template-columns:1fr 1fr}
  .vb-grade{grid-template-columns:1fr;grid-template-areas:"sem" "dir" "rec" "pro" "pes" "fx"}.vb-fx,.vb-dois,.vb-tres,.vb-dir{grid-template-columns:1fr}.vb-pes{grid-template-columns:1fr 1fr}}
`;document.head.appendChild(s)}

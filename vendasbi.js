/* Base Central · Vendas 2 (#/vendas2) · 12/12/2026, pedido do Pedro
   Cópia da página 1 do DASHBOARD do Power BI ("1. Vendas - Comercial"), com a mesma disposição e os mesmos gráficos.
   Dados: bc_vendas_painel (linhas do mês vigente escolhido + mensal por etapa) e bc_vendas_bi1 (118 por data de contrato,
   estoque e lançamentos das planilhas do BI, recebimento da carteira e o tipo de venda da coluna ESCRITURA UAU).
   Os botões do topo (Venda, Crédito MC, Venda 100% OK, Comercial proposta) funcionam como no BI: ligam e desligam o que entra
   em todos os quadros do mês. Clicar numa barra filtra a página por ela (de novo, tira). */
const VB={P:null,B:null,mes:null,em:0,seq:0,sel:{venda:true,credito:true,ok100:true,proposta:false},f:{}};
const VB_TOG=[['venda','Venda',['validada','venda','prestador']],['credito','Crédito MC',['credito']],['ok100','Venda 100% OK',['ok100']],['proposta','Comercial proposta',['proposta']]];
const VB_FN={dir:'Diretoria',sup:'Superintendente',ger:'Gerente',vend:'Consultor',emp:'Empreendimento',sem:'Semana',emp_parc:'Parceiro',fr:'Faixa de renda',fe:'Faixa de entrada',fi:'Faixa etária',tipo:'Tipo de venda'};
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
function vbLinhas(P,B){const c=P.cols,T=new Map();for(const [e,u,t] of B.tipo||[]){const k=e+'|'+u;if(!T.has(k))T.set(k,t)}
  return P.linhas.map(a=>{const r={};c.forEach((k,i)=>r[k]=vbVazio(a[i])?null:a[i]);
    const t=T.get(r.emp+'|'+r.un);r.tipo=t?(VB_TIPO[t]||t):null;
    r.fr=vbFaixaRenda(r.renda);r.fe=vbFaixaEntrada(r.ent);r.fi=vbFaixaIdade(r.idade);return r})}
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
        Y=v=>top+(H-top-bot)*(1-v/mx),tot=G.reduce((s,g)=>s+g[1],0),fv=o.fv||fmt,cor=o.cor||'';
  let s=`<svg viewBox="0 0 ${W} ${H}" class="graf vb-g" role="img" aria-label="${vbE(o.tit||'')}">`;
  G.forEach(([n,v],i)=>{const cx=gw*(i+.5),y=Y(v),on=o.k&&VB.f[o.k]===n,cl=o.k?` onclick="vbF('${o.k}',${vbE(JSON.stringify(n))})" class="vb-cl${on?' on':''}"`:'';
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
function vbPinta(){if(rotaAtual()[0]!=='vendas2'||!VB.P)return;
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
  const rMes=RC[mes],fV=(EU.fontes||[]).find(x=>x.codigo==='vendas')||{};
  const meses=[...new Set(P.mensal.map(x=>x[0]))].filter(m=>m<=atual).sort().reverse().slice(0,24);
  const filtros=Object.entries(VB.f);
  const tog=([k,t])=>`<button class="vb-tog${VB.sel[k]?' on':''}" onclick="vbTog('${k}')" aria-pressed="${VB.sel[k]}"><i></i><span><small>${t}</small><b class="num">${fmt(nEt(k))}</b></span></button>`;
  const quadro=(tit,corpo,cl,sub)=>`<section class="vb-q ${cl||''}"><h3>${tit}</h3>${sub?`<p class="vb-sub">${sub}</p>`:''}${corpo}</section>`;
  const chip=(c,n)=>{const x=(B.fontes||{})[c]||{};return `<span class="chip ${x.erro?'w':'ok'}" title="${esc(x.erro?'Erro na última leitura: '+x.erro:'Última mudança: '+(x.em||'—').replace('T',' ')+' · conferida '+(x.conferida||'—').replace('T',' '))}">${n} · ${x.em?dataBR(x.em):'sem carga'}</span>`};
  $('#app').innerHTML=`<div class="tela vb">
  <div class="vb-faixa"><span>Base de vendas conferida em <b>${fV.conferida?dataBR(fV.conferida)+' '+fV.conferida.slice(11,16):'—'}</b></span>
    <span class="vb-chips">${chip('118','118')}${chip('bi_estoque','Estoque')}${chip('bi_lancamentos','Lançamentos')}${chip('bi_recebimento','Recebimento')}</span>
    <span id="vb-carregando" class="vb-car" hidden>atualizando…</span></div>
  <div class="cab"><div><h1>Vendas 2</h1><p>A página 1 do DASHBOARD do Power BI (Vendas · Comercial), com os dados da Base Central. Os botões de cima ligam e desligam as etapas; clique numa barra para filtrar a página.</p></div>
    <div class="acoes"><a class="btn sec sm" href="#/vendas">Vendas (versão atual)</a><button class="btn sec sm" onclick="vbTela(true)">Recarregar</button></div></div>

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
@media (max-width:1500px){.vb-topo{grid-template-columns:auto auto repeat(3,minmax(120px,1fr))}.vb-togs{grid-column:1/-1;order:9}
  .vb-grade{grid-template-columns:repeat(2,minmax(0,1fr));grid-template-areas:"sem dir" "rec pro" "pes pes" "fx fx"}.vb-fx{display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}
  .vb-baixo{grid-template-columns:1fr}}
@media (max-width:900px){.vb-topo{grid-template-columns:1fr 1fr}.vb-togs{grid-template-columns:1fr 1fr}
  .vb-grade{grid-template-columns:1fr;grid-template-areas:"sem" "dir" "rec" "pro" "pes" "fx"}.vb-fx,.vb-dois,.vb-tres,.vb-dir{grid-template-columns:1fr}.vb-pes{grid-template-columns:1fr 1fr}}
`;document.head.appendChild(s)}

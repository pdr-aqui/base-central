/* Base Central · aba Vendas · fase 1 da migração do DASHBOARD do Power BI (12/12/2026).
   Carregado por telaVendas() (index.html) quando a sub-aba não é "Mês a mês". Lê public.bc_vendas_painel:
   linhas do período SEM nome, CPF, telefone ou endereço do cliente.
   Regras simplificadas do BI (auditoria de 12/12):
   - uma tabela estágio → etapa (base.vendas_etapa), que o admin muda na Esteira;
   - três números com nome fixo, iguais em toda a aba: Validadas · Vendas · Em andamento;
   - mês vigente calculado pela Base Central; comparativo pelo mesmo dia da data de validação;
   - faixas de renda pelos cortes do RET; renda vazia fica vazia (não entra na média);
   - alçada lida de base.vendas_alcada (com vigência), não de números dentro da fórmula. */
'use strict';
const VF={P:null,L:[],em:0,chave:'',seq:0,de:null,ate:null,contar:'vendas',f:{},porContrato:false,todos:{},estEtapa:'credito',estTodos:false,alcVig:null,alcTodos:false,alcRegras:false};
const VF_CONTAR={
  validadas:{t:'Validadas',et:['validada'],d:'SV validado CEF ou direto/NR'},
  vendas:{t:'Vendas',et:['validada','venda','prestador'],d:'validadas + aguardando assinatura, validações do cliente, transferência assistida e prestadores SV validado'},
  andamento:{t:'Em andamento',et:['validada','venda','prestador','credito','ok100'],d:'vendas + crédito MC + contrato 100% OK'}};
const VF_ETAPAS=[['proposta','Proposta'],['credito','Crédito MC'],['ok100','Contrato 100% OK'],['venda','Venda (aguardando)'],['validada','Validada'],['prestador','Prestadores SV'],['troca','Troca'],['fora','Fora']];
const VF_ET_TXT=Object.assign(Object.fromEntries(VF_ETAPAS),{sem_regra:'Sem regra'});
const VF_FILTROS=[['dir','Diretoria'],['sup','Superintendente'],['tipAj','Tipologia'],['tv','Tipo de venda'],['emp','Empreendimento'],['eq','Equipe'],['pronto','Pronto']];
const VF_ANAPRO='https://metrocasa.anapro.com.br/anapro/processo/detalhes.aspx?idProcesso=';
const VF_VAZIO='(vazio)';

/* ---------- faixas (cortes do RET para renda; os demais seguem o BI) */
const vfFaixa=(v,F,sem)=>{if(v==null||!isFinite(v))return sem;for(const [lim,t] of F)if(v<=lim)return t;return F[F.length-1][1]};
const VF_F_RENDA=[[2850,'até 2.850'],[3200,'2.851 a 3.200'],[3999.99,'3.201 a 3.999'],[4999.99,'4.000 a 4.999'],[5999.99,'5.000 a 5.999'],[11999.99,'6.000 a 11.999'],[Infinity,'12.000 ou mais']];
const VF_F_ENTRADA=[[100,'até 100'],[499.99,'101 a 499'],[999.99,'500 a 999'],[2499.99,'1.000 a 2.499'],[4999.99,'2.500 a 4.999'],[9999.99,'5.000 a 9.999'],[Infinity,'10.000 ou mais']];
const VF_F_IDADE=[[18,'até 18'],[22,'19 a 22'],[29,'23 a 29'],[40,'30 a 40'],[50,'41 a 50'],[Infinity,'51 ou mais']];
const VF_F_POS=[[0,'sem pós-chaves'],[.03,'até 3%'],[.05,'3 a 5%'],[.10,'5 a 10%'],[.20,'10 a 20%'],[.30,'20 a 30%'],[.40,'30 a 40%'],[.50,'40 a 50%'],[Infinity,'mais de 50%']];
const VF_F_COMP=[[.10,'até 10%'],[.20,'10 a 20%'],[.30,'20 a 30%'],[Infinity,'mais de 30%']];
const vfOrdem=F=>F.map(x=>x[1]);

/* ---------- linhas */
const vfNk=s=>String(s??'').normalize('NFD').replace(/[̀-ͯ]/g,'').toUpperCase().replace(/\s+/g,' ').trim();
const vfLimpa=v=>v==null||/^[-. ]*$/.test(v)||v==='#N/A'?null:v;
// Tipologia Ajustada do BI (os preços de RET ainda são fixos aqui; viram cadastro com vigência numa fase seguinte)
function vfTipAj(r){const t=r.tip||VF_VAZIO,v=r.vgv,m=r.mes||'';
  if(t==='1D + OFFICE'&&r.tv==='CEF'&&v!=null&&((m>='2026-01'&&v<204787.80)||(m<'2025-06'&&v>=184800&&v<=184801)||(m>='2025-06'&&m<'2026-01'&&v>=195888&&v<=195889)||(r.emp==='ESTACAO PERUS'&&v<=195888)))return '1D + OFFICE RET 1';
  if(t==='STUDIO'&&r.tv==='CEF'&&r.rendaP!=null&&r.rendaP<=2850)return 'STUDIO RET 1';
  return t}
// andar pela unidade, como no BI: U-0637 → 6 · 1-1002 → 10 · subsolo (S) ou sem hífen → 0
function vfAndar(u){const s=String(u||'').toUpperCase(),h=s.indexOf('-');if(h<0)return 0;const a=s.slice(h+1,h+3);if(a.includes('S'))return 0;const n=parseInt(a,10);return isFinite(n)?n:0}
function vfLinhas(P){const c=P.cols;return P.linhas.map(a=>{const r={};c.forEach((k,i)=>r[k]=a[i]);
  for(const k of ['vend','ger','sup','dir','emp','tip','tipo','tv','cat','eq','emp_parc','cca','pronto','tr','cid','uf','reg','civil','dep','sem'])r[k]=vfLimpa(r[k]);
  r.rendaP=r.renda!=null&&r.renda>0?r.renda:null;           // perfil: renda zero ou vazia = sem renda
  r.idade=r.idade!=null&&r.idade>=16&&r.idade<=100?r.idade:null;
  r.tipAj=vfTipAj(r);r.andar=vfAndar(r.un);r.dias=diasDesde(r.dc);r.diasEst=diasDesde(r.dest);
  return r})}

/* ---------- carga */
const vfMin=(a,b)=>a<b?a:b;
async function vfCarrega(forca){const P0=VF.P;
  const ate2=VF.ate&&VF.porContrato&&P0?vfMin(mesAdd(VF.ate,3),P0.atual):VF.ate;  // por data de contrato: vendas validadas até 3 meses depois
  const chave=(VF.de||'')+'|'+(ate2||'');
  if(!forca&&P0&&VF.chave===chave&&Date.now()-VF.em<5*60e3)return vfPinta();
  const seq=++VF.seq;
  if(!P0)$('#app').innerHTML=`<div class="tela"><div class="cab"><div><h1>Vendas</h1><p>Carregando a base de vendas…</p></div></div>${vsAbas(vsSub())}<div class="esqueleto"></div></div>`;
  else{const b=document.getElementById('vf-carregando');if(b)b.hidden=false}
  let P;try{P=await rpc('bc_vendas_painel',{p_de:VF.de?VF.de+'-01':null,p_ate:ate2?ate2+'-01':null})}
  catch(e){if(seq!==VF.seq||rotaAtual()[0]!=='vendas')return;
    if(P0){toast(esc(msgErro(e)),true);const b=document.getElementById('vf-carregando');if(b)b.hidden=true;return}
    $('#app').innerHTML=`<div class="tela"><div class="cab"><div><h1>Vendas</h1></div></div>${vsAbas(vsSub())}<div class="painel vazio">${esc(msgErro(e))}<br><br><button class="btn sec sm" onclick="vfCarrega(true)">Tentar de novo</button></div></div>`;return}
  if(seq!==VF.seq)return;
  VF.P=P;VF.L=vfLinhas(P);VF.em=Date.now();
  if(!VF.de)VF.de=P.de;if(!VF.ate)VF.ate=P.ate;
  VF.chave=(VF.de)+'|'+(VF.ate&&VF.porContrato?vfMin(mesAdd(VF.ate,3),P.atual):VF.ate);
  VF.alc=P.alcada.map(a=>({vig:a[0],tip:a[1],emp:a[2],r2v:a[3],rmin:+a[4],rate:+a[5],amin:+a[6],amax:+a[7],preco:+a[8],pro_max:+a[9],pos_max:+a[10],acr30:+a[11],prio:+a[12]}));
  VF.vigs=[...new Set(VF.alc.map(a=>a.vig))].sort();
  if(!VF.alcVig||!VF.vigs.includes(VF.alcVig))VF.alcVig=VF.vigs[VF.vigs.length-1]||null;
  if(rotaAtual()[0]==='vendas')vfPinta()}
function vfTela(recarrega){if(recarrega||!VF.P)return vfCarrega(!!recarrega);return vfCarrega(false)}
function vfPeriodo(k,v){VF[k]=v;if(VF.de>VF.ate){if(k==='de')VF.ate=VF.de;else VF.de=VF.ate}
  if(VF.de<mesAdd(VF.ate,-11)){VF.de=mesAdd(VF.ate,-11);toast('O período vai até 12 meses por vez: ajustei o início para '+mesTxt(VF.de)+'.')}
  vfCarrega(false)}
function vfFiltro(k,v){if(v)VF.f[k]=v;else delete VF.f[k];vfPinta()}
function vfContar(k){VF.contar=k;vfPinta()}
function vfModo(c){if(VF.porContrato===c)return;VF.porContrato=c;vfCarrega(false)}
function vfTodos(k){VF.todos[k]=!VF.todos[k];vfPinta()}

/* ---------- recortes */
const vfNoPeriodo=r=>{const m=VF.porContrato?(r.dc||'').slice(0,7):r.mes;return !!m&&m>=VF.de&&m<=VF.ate};
const vfPassa=(r,salvo)=>VF_FILTROS.every(([k])=>k===salvo||!VF.f[k]||(r[k]??VF_VAZIO)===VF.f[k]);
const vfBase=()=>VF.L.filter(r=>vfNoPeriodo(r)&&vfPassa(r));
const vfConta=L=>{const E=VF_CONTAR[VF.contar].et;return L.filter(r=>E.includes(r.et))};
function vfGrupos(L,f){const M=new Map();for(const r of L){const k=f(r)??VF_VAZIO;let o=M.get(k);if(!o){o={k,n:0,vgv:0,L:[]};M.set(k,o)}o.n++;o.vgv+=r.vgv||0;o.L.push(r)}
  return [...M.values()].sort((a,b)=>b.n-a.n||String(a.k).localeCompare(String(b.k)))}
const vfMedia=(L,f)=>{let s=0,n=0;for(const r of L){const v=f(r);if(v!=null&&isFinite(v)){s+=v;n++}}return n?s/n:null};
const vfSoma=(L,f)=>L.reduce((s,r)=>s+(+f(r)||0),0);
const vfNum=v=>v==null||!isFinite(v)?'—':Math.round(v).toLocaleString('pt-BR');
const vfPct=v=>v==null||!isFinite(v)?'—':(100*v).toLocaleString('pt-BR',{minimumFractionDigits:1,maximumFractionDigits:1})+'%';
const vfPer=()=>VF.de===VF.ate?mesTxt(VF.de):`${mesTxt(VF.de)} a ${mesTxt(VF.ate)}`;
const vfAnapro=id=>id?`<a href="${VF_ANAPRO}${encodeURIComponent(id)}" target="_blank" rel="noopener" title="Abrir o processo no Anapro">${esc(id)} ↗</a>`:'<span class="mini">—</span>';

/* painel de barras horizontais com "ver todos" */
function vfBloco(id,tit,G,tot,lim,extra){const ver=VF.todos[id],L=ver?G:G.slice(0,lim);
  return `<div class="painel"><h4 class="hb-grupo"><span>${tit}</span><span>${esc(VF_CONTAR[VF.contar].t.toLowerCase())} · %${extra?'':' · VGV'}</span></h4>
    ${G.length?hbLinhas(L.map(g=>[g.k,g.n,extra?extra(g):mi(g.vgv)]),tot):'<div class="vazio">Nada no período.</div>'}
    ${G.length>lim?`<p class="nota"><button class="btn lk" onclick="vfTodos('${id}')">${ver?'Mostrar só os '+lim+' maiores':'Ver todos os '+G.length}</button></p>`:''}</div>`}
/* distribuição em ordem fixa de faixas */
function vfDist(tit,L,f,ordem,sem,nota){const G=new Map();for(const r of L){const k=f(r);G.set(k,(G.get(k)||0)+1)}
  const lin=ordem.filter(k=>G.get(k)).map(k=>[k,G.get(k)]);const ns=sem?G.get(sem)||0:0,tot=lin.reduce((s,x)=>s+x[1],0);
  return `<div class="painel"><h4 class="hb-grupo"><span>${tit}</span><span>qtd · % ${sem?'de quem tem o dado':''}</span></h4>
    ${lin.length?hbLinhas(lin,tot):'<div class="vazio">Sem dado no período.</div>'}
    ${ns?`<p class="nota">${fmt(ns)} sem o dado (${pctF(ns,ns+tot)}) ficam fora das porcentagens.</p>`:''}${nota?`<p class="nota">${nota}</p>`:''}</div>`}

/* ---------- casca: abas + barra de período, contagem e filtros */
function vfBarra(sub){const P=VF.P,ms=[...new Set(P.mensal.map(x=>x[0]))].sort().reverse();
  const op=sel=>ms.map(m=>`<option value="${m}"${m===sel?' selected':''}>${mesTxt(m)}${m===P.atual?' (atual)':''}</option>`).join('');
  const B=VF.L.filter(r=>vfNoPeriodo(r));
  const fil=VF_FILTROS.map(([k,t])=>{const vs=[...new Set(B.filter(r=>vfPassa(r,k)).map(r=>r[k]??VF_VAZIO))].sort((a,b)=>String(a).localeCompare(String(b)));
    if(VF.f[k]&&!vs.includes(VF.f[k]))vs.unshift(VF.f[k]);
    return `<label class="${VF.f[k]?'on':''}">${t}<select onchange="vfFiltro('${k}',this.value)"><option value="">todos</option>${vs.map(v=>`<option value="${esc(v)}"${VF.f[k]===v?' selected':''}>${esc(v)}</option>`).join('')}</select></label>`}).join('');
  const nf=Object.keys(VF.f).length;
  return `<div class="painel vf-barra">
    <div class="vf-l1">
      <label>De<select onchange="vfPeriodo('de',this.value)">${op(VF.de)}</select></label>
      <label>até<select onchange="vfPeriodo('ate',this.value)">${op(VF.ate)}</select></label>
      ${sub==='esteira'?'':`<span class="vf-rot">Contar</span><div class="seg" role="group" aria-label="O que contar">${Object.entries(VF_CONTAR).map(([k,c])=>`<button class="${VF.contar===k?'on':''}" title="${esc(c.d)}" onclick="vfContar('${k}')">${c.t}</button>`).join('')}</div>`}
      ${sub==='geral'?`<span class="vf-rot">Mês por</span><div class="seg" role="group" aria-label="Mês por"><button class="${VF.porContrato?'':'on'}" onclick="vfModo(false)">mês vigente</button><button class="${VF.porContrato?'on':''}" onclick="vfModo(true)">data de contrato</button></div>`:''}
      <span id="vf-carregando" class="chip w" hidden>atualizando…</span>
    </div>
    <details class="vf-fil"${nf?' open':''}><summary>Filtros${nf?` <span class="chip">${nf} ativo${nf>1?'s':''}</span>`:''}</summary>
      <div class="vf-l2">${fil}${nf?'<button class="btn lk" onclick="VF.f={};vfPinta()">limpar filtros</button>':''}</div></details>
  </div>`}
function vfPinta(){if(rotaAtual()[0]!=='vendas')return;const sub=vsSub();if(sub==='mes'||!VF.P||(typeof VS_V2!=='undefined'&&VS_V2.includes(sub))||(typeof VS_V3!=='undefined'&&VS_V3.includes(sub)))return;
  const fv=fonteDe('vendas')||{};
  const corpo=sub==='analise'?vfAnalise():sub==='esteira'?vfEsteira():sub==='alcada'?vfAlcada():sub==='perfil'?vfPerfil():vfGeral();
  const T={geral:'Visão geral',analise:'Análise',esteira:'Esteira',alcada:'Alçada',perfil:'Perfil do cliente'}[sub];
  $('#app').innerHTML=`<div class="tela vf">
    <div class="cab"><div><h1>Vendas</h1><p>As telas do DASHBOARD do Power BI, com as regras da tela inicial simplificadas: um só jeito de contar em toda a aba, mês vigente calculado e comparativo pelo mesmo dia. Mês atual: <b>${mesTxt(VF.P.atual)}</b>.</p></div>
      <div class="acoes"><span class="chip ${fv.sync_erro?'w':'ok'}" title="${esc(fv.sync_erro||'')}">${fv.sync_erro?'última sincronização falhou':'base atual conferida '+esc(dataHoraBR(fv.conferida||fv.em))}</span>
      <button class="btn sec sm" onclick="vfCarrega(true)">Recarregar</button></div></div>
    ${vsAbas(sub)}${vfBarra(sub)}${corpo}</div>`;
  document.title=T+' · Vendas · Base Central · Metrocasa'}

/* ---------- Visão geral (BI 1 Comercial + 22 Comercial por data de contrato) */
function vfGraf(pts,tit){if(!pts.length)return '<div class="vazio">Sem meses.</div>';
  const W=960,H=230,top=22,bot=32,gw=W/pts.length,bw=Math.min(34,gw*.62),mx=Math.max(1,...pts.map(p=>p[1]))*1.1,Y=v=>top+(H-top-bot)*(1-v/mx);
  let s=`<svg viewBox="0 0 ${W} ${H}" class="graf" role="img" aria-label="${esc(tit)}">`;
  for(const f of [.25,.5,.75])s+=`<line x1="0" x2="${W}" y1="${Y(mx*f).toFixed(1)}" y2="${Y(mx*f).toFixed(1)}" class="gl"/>`;
  pts.forEach(([m,v,and],i)=>{const cx=gw*(i+.5),y=Y(v);
    s+=`<rect x="${(cx-bw/2).toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(1,H-bot-y).toFixed(1)}" rx="2" class="bb${and?' and':''}"><title>${mesTxt(m)}: ${fmt(v)}${and?' (mês em andamento)':''}</title></rect>`
      +`<text x="${cx.toFixed(1)}" y="${(y-6).toFixed(1)}" class="vl">${fmt(v)}</text><text x="${cx.toFixed(1)}" y="${H-11}" class="mx">${mesTxt(m)}</text>`});
  return s+`<line x1="0" x2="${W}" y1="${H-bot}" y2="${H-bot}" class="eixo"/></svg>`}
function vfGeral(){const P=VF.P,B=vfBase(),C=vfConta(B),ct=VF_CONTAR[VF.contar],tot=C.length;
  const n3=k=>B.filter(r=>VF_CONTAR[k].et.includes(r.et)).length;
  const vgv=vfSoma(C,r=>r.vgv),ent=vfSoma(C,r=>r.ent),nEnt=C.filter(r=>r.ent!=null).length;
  // comparativo até o mesmo dia (validadas, pela data de validação; empresa toda)
  const hoje=new Date().getDate(),acum=m=>P.diario.filter(x=>x[0]===m&&x[1]<=hoje).reduce((s,x)=>s+x[2],0);
  const ma=P.atual,cA=acum(ma),cP=acum(mesAdd(ma,-1)),cY=acum(mesAdd(ma,-12));
  const dif=(a,b)=>b?`<span class="dif ${a>=b?'up':'dn'}">${a>=b?'+':''}${fmt(a-b)} (${a>=b?'+':''}${pctF(a-b,b)})</span>`:'';
  // mês a mês (empresa toda, sem os filtros): até 13 meses terminando no fim do período
  const PM={};for(const [m,et,n] of P.mensal)if(ct.et.includes(et))PM[m]=(PM[m]||0)+n;
  const pts=[];for(let i=12;i>=0;i--){const m=mesAdd(VF.ate,-i);if(PM[m]!=null||m<=P.atual)pts.push([m,PM[m]||0,m===P.atual])}
  const filtrado=Object.keys(VF.f).length>0;
  const par=C.filter(r=>r.eq==='PARCERIA');
  return `<div class="kpis">
    <div class="kpi"><small>${esc(ct.t)} · ${vfPer()}${VF.porContrato?' · por data de contrato':''}</small><b class="num">${fmt(tot)}</b>
      <span>Validadas <b>${fmt(n3('validadas'))}</b> · Vendas <b>${fmt(n3('vendas'))}</b> · Em andamento <b>${fmt(n3('andamento'))}</b></span></div>
    <div class="kpi"><small>VGV · ${esc(ct.t.toLowerCase())}</small><b class="num">${mi(vgv)}</b><span>ticket médio <b>${milT(tot?vgv/tot:null)}</b></span></div>
    <div class="kpi"><small>Entrada paga (base de vendas)</small><b class="num">${mi(ent)}</b><span>média <b>${vfNum(nEnt?ent/nEnt:null)}</b> por venda · ${fmt(nEnt)} com valor</span></div>
    <div class="kpi"><small>Validadas até o dia ${hoje} · empresa toda</small><b class="num">${fmt(cA)}</b>
      <span>${mesTxt(mesAdd(ma,-1))}: <b>${fmt(cP)}</b> ${dif(cA,cP)}</span><span>${mesTxt(mesAdd(ma,-12))}: <b>${fmt(cY)}</b> ${dif(cA,cY)}</span></div>
  </div>
  <p class="nota">${esc(ct.t)} = ${esc(ct.d)}. Troque em "Contar" acima: vale para toda a aba.${VF.porContrato?' Por data de contrato: entram as vendas com contrato no período que já estão na base até 3 meses depois.':''}</p>
  <h2 class="sec">${esc(ct.t)} por mês <small>empresa toda, pelo mês vigente${filtrado?' (os filtros não valem para este gráfico)':''}</small></h2>
  <div class="painel"><div class="rola">${vfGraf(pts,ct.t+' por mês')}</div></div>
  <h2 class="sec">Quem vendeu <small>${fmt(tot)} ${esc(ct.t.toLowerCase())} · ${vfPer()}</small></h2>
  <div class="cols2">${vfBloco('dir','Diretoria',vfGrupos(C,r=>r.dir),tot,10)}${vfBloco('sup','Superintendente',vfGrupos(C,r=>r.sup),tot,10)}</div>
  <div class="cols2">${vfBloco('ger','Gerente',vfGrupos(C,r=>r.ger),tot,10)}${vfBloco('vend','Consultor',vfGrupos(C,r=>r.vend),tot,10)}</div>
  <h2 class="sec">O que vendeu</h2>
  <div class="cols2">${vfBloco('emp','Empreendimento',vfGrupos(C,r=>r.emp),tot,10)}${vfBloco('tip','Tipologia',vfGrupos(C,r=>r.tipAj),tot,10)}</div>
  <div class="cols2">${vfBloco('tv','Tipo de venda',vfGrupos(C,r=>r.tv),tot,10)}${vfBloco('et','Etapa',vfGrupos(C,r=>VF_ET_TXT[r.et]||r.et),tot,10)}</div>
  <h2 class="sec">Parceria <small>${fmt(par.length)} ${esc(ct.t.toLowerCase())} com equipe = parceria (${pctF(par.length,tot)})</small></h2>
  <div class="cols2">${vfBloco('par','Empresa parceira',vfGrupos(par,r=>r.emp_parc),par.length,10)}${vfBloco('parsup','Superintendente da parceria',vfGrupos(par,r=>r.sup),par.length,10)}</div>`}

/* ---------- Análise (BI 2 Garantido e Pós + 20 À Vista + 3 Prontos) */
function vfTabAnalise(G,rot){const lin=G.map(g=>{const L=g.L;return {k:g.k,n:g.n,vgv:g.vgv,tk:g.vgv/g.n,m2:vfMedia(L,r=>r.vm2),gar:vfMedia(L,r=>r.gar),pst:vfMedia(L,r=>r.pst),pos:vfMedia(L,r=>r.pos),
    ppos:vfMedia(L,r=>r.vgv&&r.pos!=null?r.pos/r.vgv:null),ent:vfMedia(L,r=>r.ent),renda:vfMedia(L,r=>r.rendaP)}});
  const td=(r,c,v)=>`<td data-r="${c}" class="n">${v}</td>`;
  return `<div class="painel"><div class="rola"><table class="t resp"><thead><tr><th>${rot}</th><th class="n">Qtd</th><th class="n">VGV</th><th class="n">Ticket médio</th><th class="n">Valor m²</th><th class="n">Garantido médio</th><th class="n">Pró-soluto médio</th><th class="n">Pós-chaves médio</th><th class="n">% pós-chaves</th><th class="n">Entrada paga média</th><th class="n">Renda média</th></tr></thead><tbody>
    ${lin.map(x=>`<tr><td data-r="${rot}"><b>${esc(x.k)}</b></td>${td(x,'Qtd','<b>'+fmt(x.n)+'</b>')}${td(x,'VGV',mi(x.vgv))}${td(x,'Ticket médio',milT(x.tk))}${td(x,'Valor m²',vfNum(x.m2))}${td(x,'Garantido médio',milT(x.gar))}${td(x,'Pró-soluto médio',vfNum(x.pst))}${td(x,'Pós-chaves médio',vfNum(x.pos))}${td(x,'% pós-chaves',vfPct(x.ppos))}${td(x,'Entrada paga média',vfNum(x.ent))}${td(x,'Renda média',vfNum(x.renda))}</tr>`).join('')}
  </tbody></table></div><p class="nota">Médias só de quem tem o dado: renda vazia ou zero não entra (no BI ela entrava como zero e puxava a média para baixo).</p></div>`}
function vfAnalise(){const C=vfConta(vfBase()),ct=VF_CONTAR[VF.contar],tot=C.length;
  if(!tot)return '<div class="painel vazio">Nenhuma venda no período com esses filtros.</div>';
  const vgv=vfSoma(C,r=>r.vgv),pos=vfSoma(C,r=>r.pos),gar=vfSoma(C,r=>r.gar);
  const atalho=(k,v,t)=>`<button class="btn sec sm${VF.f[k]===v?' on':''}" onclick="vfFiltro('${k}','${VF.f[k]===v?'':v}')">${t}</button>`;
  const prontos=[...new Set(VF.L.map(r=>r.pronto).filter(Boolean))].filter(v=>v!=='EM OBRAS');
  return `<div class="vf-atalhos">${atalho('tv','A VISTA','Só à vista')}${atalho('tv','DIRETO','Só direto')}${atalho('tv','CEF','Só CEF')}${prontos.map(p=>atalho('pronto',p,'Só '+p.toLowerCase())).join('')}</div>
  <div class="kpis">
    <div class="kpi"><small>${esc(ct.t)} · ${vfPer()}</small><b class="num">${fmt(tot)}</b><span>VGV <b>${mi(vgv)}</b> · ticket <b>${milT(vgv/tot)}</b></span></div>
    <div class="kpi"><small>Garantido</small><b class="num">${mi(gar)}</b><span><b>${pctF(gar,vgv)}</b> do VGV</span></div>
    <div class="kpi"><small>Pró-soluto pós-chaves</small><b class="num">${mi(pos)}</b><span><b>${pctF(pos,vgv)}</b> do VGV · média <b>${vfNum(vfMedia(C,r=>r.pos))}</b></span></div>
    <div class="kpi"><small>Valor do m² (média)</small><b class="num">${vfNum(vfMedia(C,r=>r.vm2))}</b><span>m² médio <b>${(vfMedia(C,r=>r.m2)||0).toLocaleString('pt-BR',{maximumFractionDigits:1})}</b></span></div>
  </div>
  <h2 class="sec">Por empreendimento <small>${fmt(tot)} ${esc(ct.t.toLowerCase())}</small></h2>${vfTabAnalise(vfGrupos(C,r=>r.emp),'Empreendimento')}
  <h2 class="sec">Por tipologia</h2>${vfTabAnalise(vfGrupos(C,r=>r.tipAj),'Tipologia')}
  <h2 class="sec">Faixas</h2>
  <div class="cols2">${vfDist('Pós-chaves (% do valor da venda)',C,r=>vfFaixa(r.vgv&&r.pos!=null?r.pos/r.vgv:null,VF_F_POS,'sem dado'),vfOrdem(VF_F_POS),'sem dado')}
    ${vfDist('Entrada paga',C,r=>vfFaixa(r.ent,VF_F_ENTRADA,'sem valor'),vfOrdem(VF_F_ENTRADA),'sem valor')}</div>
  <div class="cols2">${vfBloco('an_tv','Tipo de venda',vfGrupos(C,r=>r.tv),tot,10)}${vfBloco('an_pr','Obra',vfGrupos(C,r=>r.pronto),tot,10)}</div>
  <div class="cols2">${vfBloco('an_cca','CCA',vfGrupos(C,r=>r.cca),tot,10)}${vfBloco('an_tr','Transferência assistida e recompra',vfGrupos(C,r=>r.tr),tot,10)}</div>`}

/* ---------- Esteira (BI 4) */
async function vfEtapaSalva(est,et,sel){if(!et)return;sel.disabled=true;
  try{await rpc('bc_vendas_etapa_salvar',{p_estagio:est,p_etapa:et});toast(`"${esc(est)}" agora conta como <b>${esc(VF_ET_TXT[et])}</b>. Recarregando…`);await vfCarrega(true)}
  catch(e){sel.disabled=false;toast(esc(msgErro(e)),true)}}
function vfEsteira(){const P=VF.P;
  if(VF.ate<P.atual)return `<div class="painel vazio">A esteira mostra a base atual (${mesTxt(P.atual)}). <button class="btn sec sm" onclick="vfPeriodo('ate','${P.atual}')">Ir para ${mesTxt(P.atual)}</button></div>`;
  const A=VF.L.filter(r=>r.o==='a'&&vfPassa(r)),tot=A.length;
  const G=Object.fromEntries(VF_ETAPAS.map(([k])=>[k,[]]));G.sem_regra=[];for(const r of A)(G[r.et]||(G[r.et]=[])).push(r);
  const fun=[...VF_ETAPAS.map(x=>x[0]),'sem_regra'].filter(k=>G[k]&&G[k].length);
  const parados=G.proposta.filter(r=>r.dias!=null&&r.dias>10).sort((a,b)=>b.dias-a.dias);
  const ests=vfGrupos(A,r=>r.est||'(sem estágio)');
  const opEt=sel=>VF_ETAPAS.map(([k,t])=>`<option value="${k}"${k===sel?' selected':''}>${t}</option>`).join('');
  const aba=VF.estEtapa==='parados'?parados:(G[VF.estEtapa]||[]);
  const L=aba.slice().sort((a,b)=>(b.dias??-1)-(a.dias??-1)),lim=VF.estTodos?L.length:150;
  const n=k=>(G[k]||[]).length;
  return `<div class="kpis">
    <div class="kpi"><small>Na base atual agora</small><b class="num">${fmt(tot)}</b><span>${fmt(n('proposta'))} propostas · ${fmt(n('fora'))} fora</span></div>
    <div class="kpi"><small>Em andamento</small><b class="num">${fmt(n('validada')+n('venda')+n('prestador')+n('credito')+n('ok100'))}</b><span>crédito MC <b>${fmt(n('credito'))}</b> · 100% OK <b>${fmt(n('ok100'))}</b> · aguardando <b>${fmt(n('venda'))}</b></span></div>
    <div class="kpi"><small>Validadas</small><b class="num">${fmt(n('validada'))}</b><span>+ <b>${fmt(n('prestador'))}</b> prestadores SV</span></div>
    <div class="kpi"><small>Propostas paradas há mais de 10 dias</small><b class="num">${fmt(parados.length)}</b><span>de ${fmt(n('proposta'))} propostas · contado da data de contrato no Anapro</span></div>
  </div>
  ${n('sem_regra')?`<div class="painel" style="border-color:var(--warn,#d97706)"><b>${fmt(n('sem_regra'))} linhas com estágio sem regra.</b> ${P.admin?'Escolha a etapa delas na lista de estágios abaixo.':'Peça a um administrador para classificar.'}</div>`:''}
  <h2 class="sec">Funil <small>base atual por etapa</small></h2>
  <div class="painel larga">${hbLinhas(fun.map(k=>[VF_ET_TXT[k],G[k].length,mi(vfSoma(G[k],r=>r.vgv))]),tot)}</div>
  <h2 class="sec">Relação <small>sem nome do cliente; o processo abre no Anapro</small></h2>
  <div style="margin:-4px 0 12px"><div class="seg">${[...fun.filter(k=>k!=='validada'),'parados'].map(k=>`<button class="${VF.estEtapa===k?'on':''}" onclick="VF.estEtapa='${k}';VF.estTodos=false;vfPinta()">${k==='parados'?'Propostas paradas +10 dias':VF_ET_TXT[k]} (${fmt(k==='parados'?parados.length:n(k))})</button>`).join('')}</div></div>
  <div class="painel">${L.length?`<div class="rola"><table class="t resp"><thead><tr><th>Empreendimento</th><th>Unidade</th><th>Estágio</th><th class="n">Dias desde o contrato</th><th class="n">Dias no estágio</th><th>Consultor</th><th>Gerente</th><th>Diretoria</th><th class="n">VGV</th><th>Anapro</th></tr></thead><tbody>
    ${L.slice(0,lim).map(r=>`<tr><td data-r="Empreendimento"><b>${esc(r.emp||'—')}</b></td><td data-r="Unidade" class="nw">${esc(r.un||'—')}</td><td data-r="Estágio" class="est">${esc(r.est||'—')}</td>
      <td data-r="Dias desde o contrato" class="n">${r.dias==null?'—':`<b${r.dias>10&&r.et==='proposta'?' class="crit"':''}>${fmt(r.dias)}</b>`}</td><td data-r="Dias no estágio" class="n">${r.diasEst==null?'—':fmt(r.diasEst)}</td>
      <td data-r="Consultor">${esc(r.vend||'—')}</td><td data-r="Gerente">${esc(r.ger||'—')}</td><td data-r="Diretoria">${esc(r.dir||'—')}</td><td data-r="VGV" class="n">${milT(r.vgv)}</td><td data-r="Anapro">${vfAnapro(r.proc)}</td></tr>`).join('')}
  </tbody></table></div>${L.length>lim?`<p class="nota"><button class="btn lk" onclick="VF.estTodos=true;vfPinta()">Ver as ${fmt(L.length)} linhas</button></p>`:''}`:'<div class="vazio">Nada nesta etapa.</div>'}</div>
  <h2 class="sec">Estágios da planilha <small>${P.admin?'admin: mude a etapa e ela vale na hora para todos os meses':'qual etapa cada estágio conta'}</small></h2>
  <div class="painel"><table class="t resp"><thead><tr><th>Estágio</th><th class="n">Linhas agora</th><th>Etapa</th></tr></thead><tbody>
    ${ests.map(g=>{const et=g.L[0].et;return `<tr><td data-r="Estágio">${esc(g.k)}</td><td data-r="Linhas agora" class="n">${fmt(g.n)}</td>
      <td data-r="Etapa">${P.admin?`<select aria-label="Etapa de ${esc(g.k)}" onchange="vfEtapaSalva(this.dataset.e,this.value,this)" data-e="${esc(g.k)}">${et==='sem_regra'?'<option value="" selected>— escolha —</option>':''}${opEt(et)}</select>`:`<span class="chip${et==='sem_regra'?' w':''}">${esc(VF_ET_TXT[et]||et)}</span>`}</td></tr>`}).join('')}
  </tbody></table><p class="nota">Esta tabela substitui as seis classificações do BI (Classificação Estágio, Classificação 2, Categoria, Esteira de Vendas, "Venda ou não atualizada" e a coluna PRE-VENDA OU VENDA da planilha). Estágio novo sem regra aparece aqui em amarelo e fica fora dos três números até alguém classificar.</p></div>`}

/* ---------- Alçada (coluna "Alcada Motivo1" do BI, com a tabela no banco) */
function vfAlc(r){const V=VF.vigs;if(!r.dc)return {st:'SEM DATA'};if(!V.length)return {st:'SEM REGRA'};
  let vig=null;for(const v of V)if(v<=r.dc)vig=v;if(!vig)vig=V[0];               // antes da 1ª alçada: usa a 1ª (como o BI)
  const r2v=/^R2V/.test(r.cat||''),and=r.andar;
  let cand=VF.alc.filter(x=>x.vig===vig&&x.tip===r.tipo&&(x.emp===r.emp||x.emp==='*')&&(x.r2v==='QUALQUER'||(x.r2v==='SIM'&&r2v)||(x.r2v==='NAO'&&!r2v))&&and>=x.amin&&and<=x.amax);
  if(!cand.length)return {st:'SEM REGRA',vig};
  const pr=Math.min(...cand.map(x=>x.prio));cand=cand.filter(x=>x.prio===pr);
  const renda=r.renda_alc,com=renda==null?[]:cand.filter(x=>renda>=x.rmin&&renda<x.rate),lin=renda==null?cand:com;
  if(r.vgv==null)return {st:'s/d',vig};
  const tol=1,preco=lin.length?Math.min(...lin.map(x=>x.preco+(r.m2>30?x.acr30:0))):null,proMax=lin.length?Math.max(...lin.map(x=>x.pro_max)):0,posMax=lin.length?Math.max(...lin.map(x=>x.pos_max)):0;
  const pro=r.gar!=null?r.vgv-r.gar:null,M=[];
  if(renda!=null&&!com.length)M.push(['RENDA','faixa de renda']);
  if(preco!=null&&r.vgv<preco-tol)M.push(['PREÇO','preço '+vfNum(r.vgv-preco)]);
  if(proMax>0&&pro!=null&&pro>proMax+tol)M.push(['PRÓ-SOLUTO','pró-soluto +'+vfNum(pro-proMax)]);
  if(posMax>0&&r.pos!=null&&r.pos>posMax+tol)M.push(['PÓS-CHAVES','pós-chaves +'+vfNum(r.pos-posMax)]);
  if(r.entr!=null&&r.entr<500-tol)M.push(['ENTRADA','entrada < 500']);
  const o={vig,preco,proMax,posMax,M};
  if(M.length)return Object.assign(o,{st:'FORA'});if(renda==null)return Object.assign(o,{st:'VERIFICAR'});return Object.assign(o,{st:'DENTRO'})}
const VF_ALC_ST=[['DENTRO','Dentro'],['FORA','Fora'],['VERIFICAR','Verificar (sem renda)'],['SEM REGRA','Sem regra para a tipologia/empreendimento'],['SEM DATA','Sem data de contrato'],['s/d','Sem valor de venda']];
function vfAlcada(){const C=vfConta(vfBase()),ct=VF_CONTAR[VF.contar];
  if(!VF.vigs.length)return '<div class="painel vazio">A tabela de alçada ainda não tem linhas no banco.</div>';
  const R=C.map(r=>[r,vfAlc(r)]),cnt=k=>R.filter(x=>x[1].st===k).length;
  const av=cnt('DENTRO')+cnt('FORA')+cnt('VERIFICAR');
  const F=R.filter(x=>x[1].st==='FORA').sort((a,b)=>String(a[0].emp).localeCompare(String(b[0].emp))||String(a[0].un).localeCompare(String(b[0].un)));
  const mot={};for(const [,a] of F)for(const [g] of a.M)mot[g]=(mot[g]||0)+1;
  const porEmp=vfGrupos(R.map(([r,a])=>({emp:r.emp,vgv:r.vgv,a})),x=>x.emp).map(g=>{const c=k=>g.L.filter(x=>x.a.st===k).length;return {k:g.k,n:g.n,d:c('DENTRO'),f:c('FORA'),v:c('VERIFICAR'),s:g.n-c('DENTRO')-c('FORA')-c('VERIFICAR')}}).filter(x=>x.d+x.f+x.v>0).sort((a,b)=>b.f-a.f||b.n-a.n);
  const lim=VF.alcTodos?F.length:100;
  const regras=VF.alc.filter(x=>x.vig===VF.alcVig);
  return `<div class="kpis">
    <div class="kpi"><small>${esc(ct.t)} avaliadas · ${vfPer()}</small><b class="num">${fmt(av)}</b><span>de ${fmt(C.length)} · ${fmt(cnt('SEM REGRA'))} sem regra (tipologia ou empreendimento fora da tabela)</span></div>
    <div class="kpi"><small>Dentro da alçada</small><b class="num">${fmt(cnt('DENTRO'))}</b><span>${pctF(cnt('DENTRO'),av)} das avaliadas</span></div>
    <div class="kpi"><small>Fora da alçada</small><b class="num">${fmt(cnt('FORA'))}</b><span>${pctF(cnt('FORA'),av)} · ${Object.entries(mot).sort((a,b)=>b[1]-a[1]).map(([k,n])=>`${k.toLowerCase()} <b>${fmt(n)}</b>`).join(' · ')||'—'}</span></div>
    <div class="kpi"><small>Verificar: sem renda</small><b class="num">${fmt(cnt('VERIFICAR'))}</b><span>passou no resto, mas a renda está vazia</span></div>
  </div>
  <p class="nota">Regra do BI: vale a alçada vigente na data de contrato (antes da primeira, a primeira); empreendimento específico antes de "*"; faixa de renda pela renda do cliente HIS; andar pela unidade; tolerância de 1 real; acima de 30 m² soma o acréscimo da linha.</p>
  <h2 class="sec">Por empreendimento <small>só os que têm regra</small></h2>
  <div class="painel">${porEmp.length?`<div class="rola"><table class="t resp"><thead><tr><th>Empreendimento</th><th class="n">Dentro</th><th class="n">Fora</th><th class="n">Verificar</th><th class="n">% fora</th></tr></thead><tbody>
    ${porEmp.map(x=>`<tr><td data-r="Empreendimento"><b>${esc(x.k)}</b></td><td data-r="Dentro" class="n">${fmt(x.d)}</td><td data-r="Fora" class="n">${x.f?`<b>${fmt(x.f)}</b>`:'0'}</td><td data-r="Verificar" class="n">${fmt(x.v)}</td><td data-r="% fora" class="n">${pctF(x.f,x.d+x.f+x.v)}</td></tr>`).join('')}
  </tbody></table></div>`:'<div class="vazio">Nenhuma venda do período tem regra de alçada.</div>'}</div>
  <h2 class="sec">Vendas fora da alçada <small>${fmt(F.length)} · sem nome do cliente</small></h2>
  <div class="painel">${F.length?`<div class="rola"><table class="t resp"><thead><tr><th>Empreendimento</th><th>Unidade</th><th>Tipologia</th><th class="n">Valor da venda</th><th class="n">Preço mínimo</th><th class="n">Renda HIS</th><th>Motivos</th><th>Consultor</th><th>Etapa</th><th>Anapro</th></tr></thead><tbody>
    ${F.slice(0,lim).map(([r,a])=>`<tr><td data-r="Empreendimento"><b>${esc(r.emp)}</b></td><td data-r="Unidade" class="nw">${esc(r.un||'—')}</td><td data-r="Tipologia">${esc(r.tipo||'—')}</td>
      <td data-r="Valor da venda" class="n">${vfNum(r.vgv)}</td><td data-r="Preço mínimo" class="n">${vfNum(a.preco)}</td><td data-r="Renda HIS" class="n">${vfNum(r.renda_alc)}</td>
      <td data-r="Motivos">${a.M.map(m=>`<span class="chip w">${esc(m[1])}</span>`).join(' ')}</td><td data-r="Consultor">${esc(r.vend||'—')}</td><td data-r="Etapa">${esc(VF_ET_TXT[r.et]||r.et)}</td><td data-r="Anapro">${vfAnapro(r.proc)}</td></tr>`).join('')}
  </tbody></table></div>${F.length>lim?`<p class="nota"><button class="btn lk" onclick="VF.alcTodos=true;vfPinta()">Ver as ${fmt(F.length)}</button></p>`:''}`:'<div class="vazio">Nenhuma venda fora da alçada.</div>'}</div>
  <h2 class="sec">Tabela de alçada <small>${fmt(VF.alc.length)} linhas em ${VF.vigs.length} vigências (base.vendas_alcada)</small></h2>
  <div class="painel"><div class="vf-l1"><label>Vigência desde<select onchange="VF.alcVig=this.value;VF.alcRegras=true;vfPinta()">${VF.vigs.map(v=>`<option value="${v}"${v===VF.alcVig?' selected':''}>${dataBR(v)}</option>`).join('')}</select></label>
    <button class="btn lk" onclick="VF.alcRegras=!VF.alcRegras;vfPinta()">${VF.alcRegras?'Esconder as regras':'Ver as '+regras.length+' regras'}</button></div>
    ${VF.alcRegras?`<div class="rola"><table class="t resp"><thead><tr><th>Tipologia</th><th>Empreendimento</th><th>R2V</th><th class="n">Renda de</th><th class="n">até</th><th class="n">Andar</th><th class="n">Preço mínimo</th><th class="n">Pró-soluto máx.</th><th class="n">Pós-chaves máx.</th><th class="n">+ acima de 30 m²</th></tr></thead><tbody>
      ${regras.map(x=>`<tr><td data-r="Tipologia">${esc(x.tip)}</td><td data-r="Empreendimento">${x.emp==='*'?'<i>demais</i>':esc(x.emp)}</td><td data-r="R2V">${esc(x.r2v.toLowerCase())}</td><td data-r="Renda de" class="n">${vfNum(x.rmin)}</td><td data-r="até" class="n">${x.rate>=999999?'—':vfNum(x.rate)}</td>
        <td data-r="Andar" class="n">${x.amin===0&&x.amax===99?'todos':x.amin+' a '+x.amax}</td><td data-r="Preço mínimo" class="n">${vfNum(x.preco)}</td><td data-r="Pró-soluto máx." class="n">${x.pro_max?vfNum(x.pro_max):'—'}</td><td data-r="Pós-chaves máx." class="n">${x.pos_max?vfNum(x.pos_max):'—'}</td><td data-r="+ acima de 30 m²" class="n">${x.acr30?vfNum(x.acr30):'—'}</td></tr>`).join('')}
    </tbody></table></div>`:''}
    <p class="nota">Nova alçada = novas linhas com a data de início; as antigas continuam valendo para as vendas anteriores.</p></div>`}

/* ---------- Perfil do cliente (BI 14 Persona + 15 Mapa de Compra; agregado, sem endereço) */
function vfPerfil(){const C=vfConta(vfBase()),ct=VF_CONTAR[VF.contar],tot=C.length;
  if(!tot)return '<div class="painel vazio">Nenhuma venda no período com esses filtros.</div>';
  const fr=r=>vfFaixa(r.rendaP,VF_F_RENDA,'sem renda'),ordR=vfOrdem(VF_F_RENDA);
  const tips=vfGrupos(C,r=>r.tipAj).slice(0,8);
  const cR=C.filter(r=>r.rendaP!=null).length;
  return `<div class="kpis">
    <div class="kpi"><small>${esc(ct.t)} · ${vfPer()}</small><b class="num">${fmt(tot)}</b><span>${fmt(cR)} com renda informada (${pctF(cR,tot)})</span></div>
    <div class="kpi"><small>Renda média</small><b class="num">${vfNum(vfMedia(C,r=>r.rendaP))}</b><span>mediana <b>${vfNum((()=>{const v=C.map(r=>r.rendaP).filter(x=>x!=null).sort((a,b)=>a-b);return v.length?v[Math.floor(v.length/2)]:null})())}</b> · renda vazia não entra</span></div>
    <div class="kpi"><small>Idade média</small><b class="num">${vfNum(vfMedia(C,r=>r.idade))}</b><span>${fmt(C.filter(r=>r.idade!=null).length)} com data de nascimento</span></div>
    <div class="kpi"><small>Parcela pré-chaves ÷ renda</small><b class="num">${vfPct(vfMedia(C,r=>r.rendaP&&r.parc!=null?r.parc/r.rendaP:null))}</b><span>média de quem tem os dois dados</span></div>
  </div>
  <h2 class="sec">Renda <small>faixas pelos cortes do RET (até 2.850 = RET 1; até 3.200 = novo RET 1)</small></h2>
  <div class="cols2">${vfDist('Faixa de renda',C,fr,ordR,'sem renda')}
    <div class="painel"><h4 class="hb-grupo"><span>Renda média por tipologia</span><span>renda · qtd com renda</span></h4>
      ${hbLinhas(tips.map(g=>{const L=g.L.filter(r=>r.rendaP!=null);return [g.k,Math.round(vfMedia(L,r=>r.rendaP)||0),fmt(L.length)+' de '+fmt(g.n)]}),0,true)}
      <p class="nota">Nesta lista a barra é a renda média (não a quantidade).</p></div></div>
  <h2 class="sec">Tipologia × faixa de renda <small>quantas vendas em cada cruzamento · % da linha</small></h2>
  <div class="painel"><div class="rola"><table class="t resp"><thead><tr><th>Tipologia</th>${ordR.map(k=>`<th class="n">${k}</th>`).join('')}<th class="n">Sem renda</th><th class="n">Total</th></tr></thead><tbody>
    ${tips.map(g=>{const c={};for(const r of g.L){const k=fr(r);c[k]=(c[k]||0)+1}const cr=g.n-(c['sem renda']||0);
      return `<tr><td data-r="Tipologia"><b>${esc(g.k)}</b></td>${ordR.map(k=>`<td data-r="${k}" class="n">${c[k]?`${fmt(c[k])} <span class="mini">${pctF(c[k],cr)}</span>`:'<span class="mini">—</span>'}</td>`).join('')}<td data-r="Sem renda" class="n">${fmt(c['sem renda']||0)}</td><td data-r="Total" class="n"><b>${fmt(g.n)}</b></td></tr>`}).join('')}
  </tbody></table></div></div>
  <h2 class="sec">Quem é o cliente</h2>
  <div class="cols2">${vfDist('Faixa etária',C,r=>vfFaixa(r.idade,VF_F_IDADE,'sem idade'),vfOrdem(VF_F_IDADE),'sem idade')}
    ${vfDist('Parcela pré-chaves ÷ renda',C,r=>vfFaixa(r.rendaP&&r.parc!=null?r.parc/r.rendaP:null,VF_F_COMP,'sem dado'),vfOrdem(VF_F_COMP),'sem dado')}</div>
  <div class="cols2">${vfBloco('pf_civ','Estado civil',vfGrupos(C,r=>r.civil),tot,8,g=>'')}${vfBloco('pf_dep','Possui dependente',vfGrupos(C,r=>r.dep),tot,8,g=>'')}</div>
  <h2 class="sec">De onde vem <small>cidade, UF e região do cadastro; sem endereço</small></h2>
  <div class="cols2">${vfBloco('pf_reg','Região',vfGrupos(C,r=>r.reg),tot,10,g=>'')}${vfBloco('pf_cid','Cidade',vfGrupos(C,r=>r.cid),tot,10,g=>'')}</div>`}

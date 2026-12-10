/* gerado por modulos/build_tabelao.py a partir de 1_Sistemas/Tabelao Vinculado/template.html — não editar à mão */
window.MODULOS=window.MODULOS||{};
MODULOS.tabelao={libs:['https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js','https://cdnjs.cloudflare.com/ajax/libs/PapaParse/5.4.1/papaparse.min.js'],css:'mod/tabelao.css',
montar(RAIZ,CTX){
RAIZ.innerHTML="\n<header class=\"hd\">\n  <nav class=\"nav\" id=\"tbnav\">\n    <button data-t=\"ov\" onclick=\"TB.aba('ov')\">Visão geral</button>\n    <button data-t=\"un\" onclick=\"TB.aba('un')\">Unidades</button>\n    <button data-t=\"em\" onclick=\"TB.aba('em')\">Empreendimentos</button>\n  </nav>\n  <div class=\"sp\"></div>\n  <span class=\"tb-quem\" id=\"whoD\"></span>\n  <button class=\"btn sec sm\" onclick=\"TB.abreOverview()\" title=\"Como estão todas as unidades: abre o relatório em nova aba para salvar em PDF\">Overview (PDF)</button>\n  <button class=\"btn sec sm\" onclick=\"TB.abreRelatorio()\" title=\"Relatório da seleção atual (filtros)\">Relatório</button>\n  <button class=\"btn sec sm\" onclick=\"TB.exporta()\">Exportar Excel</button>\n  <button class=\"btn sec sm\" id=\"badm\" onclick=\"TB.abreAdmin()\" style=\"display:none\">Bases e acessos</button>\n  <button class=\"btn ghost sm\" onclick=\"TB.ajuda()\">Como ler</button>\n</header>\n<div class=\"app\" data-sf>\n  <aside class=\"tb-side\">\n    <div class=\"pre\" id=\"pre\"></div>\n    <div class=\"blk fech\" id=\"bvis\"><h3 onclick=\"TB.togBlk(this)\">Visões salvas<span class=\"sp\"></span><span class=\"bd\" id=\"vsbd\" style=\"display:none\"></span></h3><div class=\"bc\">\n      <select class=\"vsel\" id=\"vsel\" onchange=\"TB.aplicaVisaoSel(this.value)\"></select>\n      <div class=\"row\"><button class=\"btn sec sm\" onclick=\"TB.salvarVisao()\">Salvar</button><button class=\"btn sec sm\" id=\"vger\" onclick=\"TB.gerenciaVisao()\" disabled>Editar</button><button class=\"btn sec sm\" onclick=\"TB.copiaLink()\" title=\"Copia um link com estes filtros\">Link</button></div>\n    </div></div>\n    <div class=\"blk fech\" id=\"bper\"><h3 onclick=\"TB.togBlk(this)\">Período<span class=\"sp\"></span><span class=\"bd\" id=\"perbd\" style=\"display:none\">ativo</span><a style=\"font-size:11px;font-weight:500;text-transform:none;letter-spacing:0;cursor:pointer;color:var(--tb-info)\" onclick=\"event.stopPropagation();TB.limpaPer()\" id=\"perx\"></a></h3><div class=\"bc\">\n      <select class=\"fin\" id=\"pref\" onchange=\"TB.setPer()\"><option value=\"e\">Data da venda no 118</option><option value=\"a\">Data da venda no Anapro</option><option value=\"m\">Data do status no movfin</option></select>\n      <div class=\"row\"><input class=\"fin\" type=\"date\" id=\"pde\" onchange=\"TB.setPer()\"><input class=\"fin\" type=\"date\" id=\"pate\" onchange=\"TB.setPer()\"></div>\n      <div class=\"qk\" id=\"pqk\"><button data-d=\"30\">30 dias</button><button data-d=\"90\">90 dias</button><button data-d=\"365\">12 meses</button><button data-d=\"ano\">Este ano</button></div>\n    </div></div>\n    <div id=\"facs\"></div>\n  </aside>\n  <section class=\"main\">\n    <div class=\"bar\"><button class=\"btn sec sm bfil\" id=\"bfil\" onclick=\"TB.togFiltros()\" title=\"Mostrar ou esconder o painel de filtros\">Filtros</button><input class=\"srch sb\" id=\"q\" placeholder=\"Buscar unidade, cliente, CPF, contrato…  ( / )\" autocomplete=\"off\"><div class=\"tb-chips\" id=\"chips\"></div><span class=\"cnt\" id=\"cnt\"></span><button class=\"btn ghost sm\" id=\"blimpa\" onclick=\"TB.limpa()\">Limpar filtros</button></div>\n    <div class=\"pane\" id=\"p-ov\"><div class=\"scroll\" id=\"ovs\"><div class=\"ov\" id=\"ov\"></div></div></div>\n    <div class=\"pane\" id=\"p-un\"><div class=\"kp\" id=\"kp\"></div>\n      <div class=\"tw\"><div class=\"th\" id=\"th\"></div><div class=\"tb\" id=\"tb\"><div id=\"sp\"></div></div></div></div>\n    <div class=\"pane\" id=\"p-em\"><div class=\"scroll\"><div class=\"emw\" id=\"em\"></div></div></div>\n  </section>\n</div>\n<div class=\"dr\" id=\"dr\"><div class=\"drh\"><div><h2 id=\"drt\"></h2><p id=\"drs\"></p></div><div class=\"drn\"><button onclick=\"TB.navDr(-1)\" title=\"anterior (↑)\">↑</button><button onclick=\"TB.navDr(1)\" title=\"próxima (↓)\">↓</button></div><button class=\"x\" onclick=\"TB.fechaDr()\">×</button></div><div class=\"drb\" id=\"drb\"></div></div>\n<div class=\"mb\" id=\"mb\" onclick=\"if(event.target===this)TB.fechaMd()\"><div class=\"md\" id=\"mdx\"><div class=\"mdh\"><h3 id=\"mdt\"></h3><div style=\"flex:1\"></div><div id=\"mda\"></div><button class=\"x\" onclick=\"TB.fechaMd()\">×</button></div><div class=\"mdb\" id=\"mdb\"></div></div></div>\n</div>\n<div class=\"ld\" id=\"ld\"><b id=\"ldt\">Carregando…</b><div class=\"pb\"><i id=\"ldp\"></i></div><span id=\"lds\"></span></div>\n<div id=\"prt\"></div>\n";
{const pr=RAIZ.querySelector('#prt');const v=document.getElementById('prt');if(v&&v!==pr)v.remove();document.body.appendChild(pr)}
const TELAS={"ov": ["Visão geral"], "un": ["Unidades"], "em": ["Empreendimentos"]};
const TB=window.TB={};
const VERSAO='2.19.0';
const SB={url:'https://jspfqktrbimrarimpzgh.supabase.co',key:'sb_publishable_v5q-FJsZbsufq31dqi3zlA_ddzJQ_f-'};
const $=s=>RAIZ.querySelector(s)||document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>Number(n||0).toLocaleString('pt-BR');
const pc=(a,b,d=0)=>{if(!b)return '—';const v=100*a/b,min=Math.pow(10,-d);return a>0&&v<min/2?'<'+String(min).replace('.',',')+'%':v.toFixed(d).replace('.',',')+'%'};
const jsq=s=>esc(JSON.stringify(s));
function toast(m,err){CTX.toast(String(m),!!err)}
function load(on,t,s,p){$('#ld').classList.toggle('on',!!on);if(t)$('#ldt').textContent=t;$('#lds').textContent=s||'';$('#ldp').style.width=(p==null?0:p)+'%'}
const HOJE=new Date();const isoD=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const iso=s=>{s=String(s||'');let m=s.match(/^(\d{4})-(\d{2})-(\d{2})/);if(m)return m[0];m=s.match(/(\d{2})\/(\d{2})\/(\d{4})/);return m?m[3]+'-'+m[2]+'-'+m[1]:null};
const isoHM=s=>{const m=String(s||'').match(/(\d{2})\/(\d{2})\/(\d{4})\s+(\d{2}):(\d{2})/);return m?`${m[3]}-${m[2]}-${m[1]} ${m[4]}:${m[5]}`:null};
const dBR=d=>d?String(d).slice(0,10).split('-').reverse().join('/'):'';
const dias=s=>{const d=iso(s);return d?Math.floor((HOJE-new Date(d+'T12:00:00'))/864e5):null};

/* ------------------------------------------------ Supabase */
let SES=null,INFO=null;
const sbH=t=>({'Content-Type':'application/json',apikey:SB.key,...(t?{Authorization:'Bearer '+t}:{})});
async function sbCall(url,opt){const r=await fetch(url,opt);const tx=await r.text();let j=null;try{j=tx?JSON.parse(tx):null}catch(e){}
  if(!r.ok){const e=new Error((j&&(j.message||j.error_description||j.msg||j.error))||('HTTP '+r.status));e.status=r.status;throw e}return j}
const sesSalva=()=>{};
let _ren=null;function sbRenova(){return _ren||(_ren=_sbRenova().finally(()=>_ren=null))}
async function _sbRenova(){const j=await sbCall(SB.url+'/auth/v1/token?grant_type=refresh_token',{method:'POST',headers:sbH(),body:JSON.stringify({refresh_token:SES.refresh})});SES.access=j.access_token;SES.refresh=j.refresh_token;sesSalva()}
async function rpc(fn,args={}){return CTX.rpc(fn,args)}
const msgErro=e=>/use_base_central/.test(e.message)?'As bases (118, movfin, Anapro e cadastro) agora sobem na Base Central (pdr-aqui.github.io/base-central).':/sem_permissao/.test(e.message)?'Seu login ainda não tem acesso ao Inventário. Peça ao administrador.':/somente_admin/.test(e.message)?'Só o administrador pode fazer isso.':/somente_editor/.test(e.message)?'Seu acesso é só de consulta. Peça ao administrador o papel de editor para registrar tratativas.':/sem_login_supabase/.test(e.message)?'Esse e-mail não tem login no Supabase (Authentication → Users → Add user).':/nao_pode_rebaixar/.test(e.message)?'Você não pode tirar o seu próprio acesso de admin.':/visao_de_outra_pessoa/.test(e.message)?'Essa visão é de outra pessoa; salve uma cópia com outro nome.':/Invalid login|invalid_grant/i.test(e.message)?'E-mail ou senha incorretos.':/Failed to fetch|NetworkError/i.test(e.message)?'Sem conexão com o banco. Confira a internet e tente de novo.':/statement timeout|canceling statement/i.test(e.message)?'O banco demorou demais para responder. Tente de novo em instantes.':/Could not find the function/i.test(e.message)?'O banco ainda não tem esta função (atualização pendente).':e.message;
function gate(m){load(false);RAIZ.innerHTML=`<div class="painel vazio" style="margin:24px">${esc(m||'Seu login ainda não tem acesso ao Inventário. Peça a um administrador.')}</div>`}
async function entra(){const em=$('#ge').value.trim(),se=$('#gs').value;if(!em||!se){$('#gm').textContent='Informe e-mail e senha.';return}
  $('#gg').disabled=true;$('#gm').textContent='';
  try{const j=await sbCall(SB.url+'/auth/v1/token?grant_type=password',{method:'POST',headers:sbH(),body:JSON.stringify({email:em,password:se})});
    SES={email:em,access:j.access_token,refresh:j.refresh_token};sesSalva();try{localStorage.setItem('tab_email',em)}catch(e){}
    $('#gate').classList.remove('on');$('#gs').value='';await inicia()}
  catch(e){SES=null;sesSalva();$('#gm').textContent=msgErro(e)}finally{$('#gg').disabled=false}}
function sair(){CTX.sair()}
const PODE_TRAT=()=>INFO&&['admin','editor'].includes(INFO.eu.papel);

/* ------------------------------------------------ cache local (IndexedDB) */
const idb=()=>new Promise((ok,er)=>{const r=indexedDB.open('tabelao',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>ok(r.result);r.onerror=()=>er(r.error)});
async function idbGet(k){try{const d=await idb();return await new Promise(ok=>{const q=d.transaction('kv').objectStore('kv').get(k);q.onsuccess=()=>ok(q.result);q.onerror=()=>ok(null)})}catch(e){return null}}
async function idbSet(k,v){try{const d=await idb();await new Promise(ok=>{const t=d.transaction('kv','readwrite');t.objectStore('kv').put(v,k);t.oncomplete=ok;t.onerror=ok})}catch(e){}}

/* ------------------------------------------------ dados */
const COLS=['emp','un','bloco','presenca','obs_vinculo','a_n','a_status','a_grupo','a_estagio','a_classif','a_cliente','a_data_venda','a_preco_venda','a_tipologia','a_equipe','a_corretor',
 'e_n_reg','e_n_vig','e_travada','e_situacao','e_status_venda','e_finalidade','e_status_escritura','e_num_venda','e_contrato','e_cliente','e_cpf','e_data_venda','e_valor_venda','e_tipo_venda','e_carteira','e_vendas_vigentes',
 'm_n','m_situacao','m_fase','m_sintese','m_status','m_data_status','m_cliente','m_cpf','m_segundo','m_banco','m_contrato_crm','m_contrato_fin','m_data_minuta','m_data_retirada','m_via_contrato',
 'c_n','c_tipo','c_tipologia','c_especial','c_area','c_cat_uso','c_classif','c_entrega','c_regiao','c_obra','c_endereco','c_valor_tabela','c_na_sv'];
let U=[],F=[],CORTE=null,REBUILD=null;
/* baixa em páginas menores, 4 de cada vez, e tenta de novo a página que falhar (a API do Supabase às vezes engasga) */
async function baixaUnidades(prog){
  const tot=INFO.total||0,P=2500,pags=Math.max(1,Math.ceil(tot/P));let feitas=0;
  const tarefas=[...Array(pags).keys()];const res=new Array(pags);prog(0,tot,'');
  async function pag(i){for(let t=1;;t++){try{return (await rpc('tab_unidades',{p_offset:i*P,p_limit:P})).rows}
    catch(e){if(t>=4||/sem_permissao/.test(e.message))throw e;prog(feitas*P,tot,'o banco demorou; tentando de novo ('+t+'/3)…');await new Promise(r=>setTimeout(r,1500*t))}}}
  async function w(){while(tarefas.length){const i=tarefas.shift();res[i]=await pag(i);feitas++;prog(Math.min(feitas*P,tot),tot,'')}}
  await Promise.all([w(),w(),w(),w()]);const rows=res.flat();
  await idbSet('unidades',{versao:INFO.versao,rows,info:{versao:INFO.versao,corte_118:INFO.corte_118,reconstruido_em:INFO.reconstruido_em}});return rows}
/* aviso discreto de sincronização (canto inferior esquerdo) */
function sync(m){let s=$('#sync');if(!s){s=document.createElement('div');s.id='sync';RAIZ.appendChild(s)}s.innerHTML=m||'';s.style.display=m?'':'none'}

/* ------------------------------------------------ comparação de clientes */
const STOP=new Set(['DE','DA','DO','DAS','DOS','E']);
const nm=s=>String(s||'').replace(/�/g,'?').normalize('NFD').replace(/[̀-ͯ]/g,'').toUpperCase().replace(/[^A-Z? ]/g,' ').replace(/\s+/g,' ').trim();
const toks=s=>nm(s).split(' ').filter(t=>t.length>=2&&!STOP.has(t));
const teq=(a,b)=>a===b||(a.length===b.length&&[...a].every((c,i)=>c===b[i]||c==='?'||b[i]==='?'));
const RANK={IGUAL:6,'IGUAL (grafia)':5,'NOME AMPLIADO':4,'NOME ALTERADO':3,'SÓ 1º NOME':1,'DIFERENTE':0};
function lev1(a,b){if(a===b)return true;if(Math.min(a.length,b.length)<4||Math.abs(a.length-b.length)>1)return false;
  let i=0,j=0,d=0;while(i<a.length&&j<b.length){if(a[i]===b[j]||a[i]==='?'||b[j]==='?'){i++;j++;continue}if(++d>1)return false;
    if(a.length>b.length)i++;else if(b.length>a.length)j++;else{i++;j++}}return d+(a.length-i)+(b.length-j)<=1}
const feq=(a,b)=>teq(a,b)||lev1(a,b);
/* IGUAL · IGUAL (grafia) = 1 letra de diferença · NOME AMPLIADO = um nome contém o outro inteiro (ex.: casou e ganhou "SILVA")
   NOME ALTERADO = mesmo 1º nome e mais um nome em comum, com sobrenome trocado · SÓ 1º NOME · DIFERENTE */
function cmpPar(x,y){const A=toks(x),B=toks(y);if(!A.length||!B.length)return null;
  const exa=A.filter(a=>B.some(b=>teq(a,b))).length;
  if(exa===A.length&&exa===B.length)return 'IGUAL';
  const ab=A.filter(a=>B.some(b=>feq(a,b))).length,ba=B.filter(b=>A.some(a=>feq(a,b))).length,pri=feq(A[0],B[0]);
  if(ab===A.length&&ba===B.length)return 'IGUAL (grafia)';
  if(pri&&(ab===A.length||ba===B.length)&&Math.min(A.length,B.length)>=2)return 'NOME AMPLIADO';
  if(pri&&ab>=2)return 'NOME ALTERADO';
  if(!pri&&ab>=2&&ab>=Math.min(A.length,B.length)-1)return 'NOME ALTERADO';
  if(pri)return 'SÓ 1º NOME';return 'DIFERENTE'}
const partes=s=>String(s||'').split(/\s*[,|;]\s*/).map(x=>x.trim()).filter(Boolean);
function cmpNomes(x,y){let best=null;for(const a of partes(x))for(const b of partes(y)){const r=cmpPar(a,b);if(r&&(best===null||RANK[r]>RANK[best]))best=r}return best}
function cmpPessoa(x,princ,seg){if(seg&&bom(cmpNomes(seg,princ)))seg=null;const a=cmpNomes(x,princ),b=seg?cmpNomes(x,seg):null;
  if(b&&(a===null||RANK[b]>RANK[a])&&RANK[b]>=4)return {r:b,seg:true};return {r:a,seg:false}}
const bom=r=>r&&RANK[r]>=4;
const ns=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toUpperCase().replace(/[^A-Z0-9]+/g,' ').trim();
const generico=s=>/CLIENTE PADR/i.test(nm(s));
const CLI_OK=new Set(['MESMO CLIENTE','MESMO CLIENTE · nome mudou (CPF confirma)','MESMO CONTRATO · casal / outro comprador']);
const CLI_SEM=new Set(['UM SISTEMA SÓ','SEM CLIENTE ATUAL','GENÉRICO no Anapro']);

/* ------------------------------------------------ andar, bloco e final a partir do código da unidade */
function posicao(un,tipo){const r={bloco:'',andar:'—',andarN:999,final:''};let m=String(un||'').match(/^([^-]+)-(.+)$/);
  if(m){r.bloco=m[1]==='U'?'Torre única':'Bloco '+m[1];const x=m[2];
    if((m=x.match(/^(\d{2})(\d{2})$/))){const n=+m[1];r.andarN=n;r.andar=n===0?'Térreo':n+'º andar';r.final=m[2]}
    else if((m=x.match(/^(\d)S(\d{2})$/))){r.andarN=+m[1]?-(+m[1]):-0.5;r.andar=+m[1]?m[1]+'º subsolo':'Subsolo';r.final=m[2]}
    else if((m=x.match(/^0S(\d{2})$/))){r.andarN=-0.5;r.andar='Subsolo';r.final=m[1]}
    else if(/^V|^M0/.test(x)){r.andar='Vaga';r.andarN=900}
    else if(/^S0/.test(x)){r.andar='Subsolo';r.andarN=-0.5}
    else if(/^LO/.test(x)){r.andar='Loja';r.andarN=901}}
  else if((m=String(un).match(/^(\d{1,2})(\d{2})$/))){const n=+m[1];r.andarN=n;r.andar=n===0?'Térreo':n+'º andar';r.final=m[2]}
  else if(/VAGA/i.test(un)){r.andar='Vaga';r.andarN=900}else if(/LOJA/i.test(un)){r.andar='Loja';r.andarN=901}
  if(/VAGA/i.test(tipo||''))r.andar='Vaga',r.andarN=900;if(/LOJA/i.test(tipo||''))r.andar='Loja',r.andarN=901;
  return r}
const anoEntrega=s=>{const t=String(s||'').trim();if(/^\d{5}([.,]\d+)?$/.test(t))return String(new Date((+t.replace(',','.')-25569)*864e5).getUTCFullYear());const m=t.match(/(\d{4})/);return m?m[1]:'—'};

/* ------------------------------------------------ alertas: o que significa e o que fazer */
const NIV=['CRÍTICO','ALTO','MÉDIO','BAIXO','CONFORME','ESTOQUE'];
const ORD={'CRÍTICO':0,'ALTO':1,'MÉDIO':2,'BAIXO':3,'CONFORME':4,'ESTOQUE':5};
const COR={'CRÍTICO':'var(--tb-crit)','ALTO':'var(--tb-alto)','MÉDIO':'var(--tb-med)','BAIXO':'var(--tb-baixo)','CONFORME':'var(--tb-ok)','ESTOQUE':'var(--tb-neu)'};
const CBG={'CRÍTICO':'var(--tb-crit-bg)','ALTO':'var(--tb-alto-bg)','MÉDIO':'var(--tb-med-bg)','BAIXO':'var(--tb-baixo-bg)','CONFORME':'var(--tb-ok-bg)','ESTOQUE':'var(--tb-neu-bg)'};
const NIVTX={'CRÍTICO':'Críticas','ALTO':'Altas','MÉDIO':'Médias','BAIXO':'Baixas','CONFORME':'Conformes','ESTOQUE':'Estoque'};
/* o que cada nível quer dizer e o que fazer (cartões, filtro de gravidade, ficha e "Como ler") */
const NIVD={'CRÍTICO':['Pode gerar venda em duplicidade ou venda sem unidade no Anapro.','Resolver primeiro.'],
 'ALTO':['Os sistemas contam histórias diferentes sobre a venda ou o repasse.','Resolver em seguida.'],
 'MÉDIO':['Comprador, cadastro ou processo desalinhado, sem risco imediato de venda dupla.','Corrigir na rotina.'],
 'BAIXO':['Atraso normal entre os sistemas ou status do Anapro desatualizado, sem risco comercial.','Acompanhar.'],
 'CONFORME':['Os sistemas batem: a mesma venda no 118 e no movfin, ou unidade sem venda em permuta ou fora de venda. Fora de venda com cliente no 118 e no movfin conta como vendida.','Nada a fazer.'],
 'ESTOQUE':['Unidade à venda: disponível ou com venda suspensa no Anapro, sem venda ativa no 118.','Nada a conferir.']};
const VS_DIAS=15;   // venda aprovada no Anapro há até 15 dias sem venda no 118 = prazo normal de lançamento (BAIXO); depois disso, ALTO
const pl=(n,a,b)=>fmt(n)+' '+(n===1?a:b);
const AL={
 TD:['CRÍTICO','Venda ativa no 118 e unidade à venda no Anapro','O 118 tem venda ativa (normal ou quitada), mas o Anapro ainda oferece a unidade como disponível: risco de vender a mesma unidade duas vezes.','Bloquear a unidade no Anapro ou, se a venda caiu, cancelar no 118.'],
 DP:['MÉDIO','Distrato em andamento no 118 e unidade já à venda no Anapro','A venda está em distrato pendente no 118 (ainda não cancelada) e o Anapro já liberou a unidade para venda.','Concluir o distrato no 118 antes de vender de novo.'],
 TF:['CRÍTICO','Venda ativa no 118 e unidade fora do Anapro','O 118 tem venda ativa para uma unidade que não aparece no Anapro (falta a unidade ou o nome do empreendimento/unidade está escrito diferente).','Conferir o nome; incluir a unidade no Anapro ou criar o de-para em Bases e acessos.'],
 VV:['CRÍTICO','Duas ou mais vendas ativas no 118','A mesma unidade tem duas ou mais vendas não canceladas no 118.','Cancelar no 118 a venda que não vale.'],
 TM:['ALTO','Venda ativa no 118 em unidade de permuta no Anapro','O Anapro marca a unidade como permuta e o 118 tem venda ativa que o movfin não confirma (sem movfin ligado pelo contrato ou com situação diferente).','Confirmar se a unidade saiu da permuta; ajustar o Anapro ou o 118.'],
 VS:['ALTO','Vendida no Anapro há mais de '+VS_DIAS+' dias e sem venda ativa no 118','O Anapro aprovou a venda há mais de '+VS_DIAS+' dias e o 118 ainda não tem venda ativa (nenhuma venda ou só canceladas).','Lançar a venda no 118 ou corrigir o status no Anapro.'],
 RC:['ALTO','Repasse ativo no movfin e venda cancelada no 118','O movfin segue com o processo de repasse, mas a venda foi cancelada no 118.','Ver se faltou o distrato no movfin ou se o cancelamento no 118 está errado.'],
 DV:['ALTO','Distrato no movfin e venda ativa no 118','O movfin registrou o distrato do contrato, mas a mesma venda continua ativa no 118.','Cancelar a venda no 118 ou revisar o distrato.'],
 CF:['MÉDIO','Só vendas canceladas no 118 e unidade fora do Anapro','A unidade existe no 118 (só com vendas canceladas) e não aparece no Anapro.','Conferir o cadastro e o de-para do empreendimento.'],
 VA:['MÉDIO','Venda antiga ainda ativa no 118 depois de um cancelamento','A venda mais recente (maior número) foi cancelada, mas uma venda anterior segue sem cancelamento: a unidade aparece liberada no 118.','Cancelar no 118 a venda antiga esquecida, ou reativar a correta.'],
 CD:['MÉDIO','Comprador diferente entre os sistemas','O comprador atual não é a mesma pessoa em pelo menos dois sistemas (nem pelo nome nem pelo CPF), e não dá para confirmar que é a mesma venda. Recompra e transferência assistida não entram.','Descobrir quem é o comprador e corrigir o sistema desatualizado.'],
 NC:['MÉDIO','Mesmo nome e CPF diferente (118 × movfin)','O nome do comprador bate, mas o CPF do 118 é diferente do CPF do movfin, e o movfin não está ligado à mesma venda pelo contrato.','Conferir o CPF correto no contrato.'],
 CS:['MÉDIO','Venda CEF ativa no 118 sem processo no movfin','Venda CEF ativa no 118 (fora da pré-venda) sem processo na movimentação financeira.','Abrir ou localizar o processo no movfin.'],
 VR:['BAIXO','Venda recente no Anapro ainda não lançada no 118','O Anapro aprovou a venda nos últimos '+VS_DIAS+' dias e o 118 ainda não tem venda ativa: costuma ser só o prazo de lançamento.','Acompanhar; passando de '+VS_DIAS+' dias, vira alerta alto.'],
 VC:['BAIXO','Vendida no Anapro depois do corte do 118','A venda é posterior à data do relatório 118 carregado; tende a sumir com a próxima base.','Confirmar quando subir o 118 novo.'],
 TB:['BAIXO','Venda ativa no 118 e unidade fora de venda ou bloqueada no Anapro','O Anapro marca a unidade como fora de venda ou suspensa e o 118 tem venda ativa que o movfin não confirma (sem movfin ligado pelo contrato ou com situação diferente). Não há risco de venda dupla.','Atualizar o status no Anapro.'],
 SC:['BAIXO','Unidade só no cadastro de empreendimentos','A unidade está no cadastro de empreendimentos, mas não aparece no Anapro, no 118 nem no movfin.','Conferir se a unidade existe; incluir no Anapro ou corrigir o cadastro.'],
 TP:['BAIXO','Venda ativa no 118 e ainda em aprovação no Anapro','O 118 já tem a venda, mas o Anapro ainda está em aprovação ou negociação.','Concluir a venda no Anapro.']};
/* nomes antigos (visões salvas, links e atalhos antigos) -> nomes novos */
const ALIAS={'alerta':{'Travada no 118 e disponível no Anapro':[AL.TD[1],AL.DP[1]],'Travada no 118 e fora do Anapro':[AL.TF[1]],'Mais de uma venda vigente no 118':[AL.VV[1]],
  'Travada no 118, bloqueada ou permuta no Anapro':[AL.TB[1],AL.TM[1]],'Vendida no Anapro sem venda ativa no 118':[AL.VS[1],AL.VR[1]],
  'Vendas canceladas no 118 e unidade fora do Anapro':[AL.CF[1]],'Repasse ativo no movfin com venda cancelada no 118':[AL.RC[1]],
  'Distrato no movfin com a mesma venda vigente no 118':[AL.DV[1]],'Travada no 118 e em aprovação no Anapro':[AL.TP[1]],
  'Última venda cancelada, venda anterior ainda ativa no 118':[AL.VA[1]],'Cliente diferente entre os sistemas':[AL.CD[1]],
  'Mesmo nome, CPF diferente (118 × movfin)':[AL.NC[1]],'Venda CEF vigente sem registro no movfin':[AL.CS[1]]},
 'crit':{'INCONCLUSIVO':['ESTOQUE']},'pres':{'':['Só no cadastro']}};
const ALT=Object.fromEntries(Object.entries(AL).map(([k,v])=>[v[1],k]));

/* ------------------------------------------------ derivação: cliente e alertas */
const ANDN={};
function deriva(r){
  const u={};COLS.forEach((c,i)=>u[c]=r[i]);for(const c of ['a_cliente','e_cliente','m_cliente','m_segundo'])if(u[c]&&/^[-–\s.]*$/.test(u[c]))u[c]=null;
  u.ch=u.emp+' · '+u.un;if(!u.presenca)u.presenca='Só no cadastro';u.pos=posicao(u.un,u.c_tipo);u.andar=u.pos.andar;u.blocoT=u.pos.bloco;u.final=u.pos.final;
  u.tip=u.c_especial||u.c_tipologia||u.a_tipologia||'—';u.noCad=u.c_n?'Sim':'Não (fora do cadastro)';ANDN[u.andar]=u.pos.andarN;
  u.ag=u.a_grupo||'— sem Anapro';u.es=u.e_situacao||'— sem 118';u.ms=u.m_situacao||'— sem movfin';
  u.dt={e:iso(u.e_data_venda),a:iso(u.a_data_venda),m:iso(u.m_data_status)};
  const cA=u.a_cliente&&/VENDIDA|EM PROCESSO/.test(u.a_grupo||'')?u.a_cliente:null;
  const cE=u.e_travada?u.e_cliente:null;
  const cM=u.m_cliente&&u.m_situacao&&u.m_situacao!=='DISTRATO'?u.m_cliente:null;
  const p={};
  /* compradores do mesmo contrato: a lista do Anapro (nomes separados por vírgula) e o titular + 2º do movfin.
     Se cada lado bate com uma pessoa diferente do mesmo grupo, é o mesmo contrato (casal/co-compradores), não cliente diferente. */
  const GR=[];const pa=partes(u.a_cliente);if(pa.length>1&&!generico(u.a_cliente))GR.push(pa);
  if(u.m_cliente&&u.m_segundo)GR.push([u.m_cliente,u.m_segundo]);
  const noGr=(g,x)=>g.findIndex(n=>bom(cmpNomes(x,n)));
  const casal=(x,y)=>GR.some(g=>{const i=noGr(g,x),j=noGr(g,y);return i>=0&&j>=0});
  if(cA&&cE){if(generico(cA))p.ae='GENÉRICO';else{const r=cmpNomes(cA,cE);
    p.ae=!bom(r)&&casal(cA,cE)?'OUTRO COMPRADOR do mesmo contrato':r}}
  const cpf=c=>{const d=String(c||'').replace(/\D/g,'');return d.length===10||d.length===9?d.padStart(11,'0'):d.length===11?d:null};
  const ce=cpf(u.e_cpf),cm=cpf(u.m_cpf);
  if(cE&&cM){if(ce&&cm){const r=cmpNomes(cE,cM);
      if(ce===cm)p.em=/^IGUAL/.test(r||'')?'MESMO CPF':'MESMO CPF · nome mudou ('+(r||'?').toLowerCase()+')';
      else if(/^IGUAL/.test(r||''))p.em='CPF DIFERENTE · mesmo nome';
      else if(u.m_segundo&&bom(cmpNomes(cE,u.m_segundo)))p.em='CPF DIFERENTE · 118 = 2º comprador do movfin';
      else if(casal(cE,cM))p.em='CPF DIFERENTE · OUTRO COMPRADOR do mesmo contrato';
      else p.em='CPF DIFERENTE'}
    else{const x=cmpPessoa(cE,cM,u.m_segundo);p.em=x.seg?x.r+' · 2º comprador':!bom(x.r)&&casal(cE,cM)?'OUTRO COMPRADOR do mesmo contrato':x.r}}
  if(cA&&cM){if(generico(cA))p.am='GENÉRICO';else{const x=cmpPessoa(cA,cM,u.m_segundo);p.am=x.seg?x.r+' · 2º comprador':!bom(x.r)&&casal(cA,cM)?'OUTRO COMPRADOR do mesmo contrato':x.r}}
  u.cmp=p;const v=Object.values(p).filter(x=>x&&x!=='GENÉRICO');
  /* mesma venda: o movfin está ligado à venda ativa do 118 pelo contrato. É o que mais importa: com a venda igual, nome/CPF diferente não é problema
     (ex.: OAB digitada no lugar do CPF). Recompra e transferência assistida explicam a troca de comprador. */
  u.mesmaVenda=!!(u.e_travada&&u.m_n&&u.m_via_contrato);
  /* regra do Pedro (10/12): fora de venda no Anapro com cliente no 118 e no movfin = vendida */
  u.fvCli=/^FORA DE VENDA$/i.test((u.a_status||'').trim())&&!!u.e_cliente&&!!u.m_cliente;
  const fin=u.e_finalidade||'';
  u.marca=RECOMP.has(u.emp+' '+u.un)||/RECOMPRA/.test(fin)?'RECOMPRA':/TRANSFER[ÊE]NCIA ASSISTIDA/.test(fin)?'TRANSFERÊNCIA ASSISTIDA':'';
  u.recompra=RECOMP.get(u.emp+' '+u.un)||null;
  const tem=re=>v.some(x=>re.test(x));
  const n=[cA&&!generico(cA),cE,cM].filter(Boolean).length;
  if(n===0)u.cli=generico(cA||'')?'GENÉRICO no Anapro':'SEM CLIENTE ATUAL';
  else if(n===1)u.cli='UM SISTEMA SÓ';
  else if(tem(/^DIFERENTE|^CPF DIFERENTE$/))u.cli='DIFERENTE';
  else if(tem(/CPF DIFERENTE · mesmo nome/))u.cli='MESMO NOME, CPF DIFERENTE';
  else if(tem(/^SÓ 1º NOME/))u.cli='PROVÁVEL MESMO (só o 1º nome bate)';
  else if(tem(/NOME AMPLIADO|NOME ALTERADO|nome mudou/))u.cli=tem(/^MESMO CPF/)?'MESMO CLIENTE · nome mudou (CPF confirma)':'PROVÁVEL MESMO · nome mudou (casamento?)';
  else if(tem(/2º comprador|OUTRO COMPRADOR/))u.cli='MESMO CONTRATO · casal / outro comprador';
  else if(v.length)u.cli='MESMO CLIENTE';else u.cli='GENÉRICO no Anapro';
  if(u.cli==='DIFERENTE'||u.cli==='MESMO NOME, CPF DIFERENTE'){if(u.marca)u.cli=u.marca+' · comprador mudou';else if(u.mesmaVenda)u.cli='MESMA VENDA · nome ou CPF diferente'}
  u.cliNome=cE||cM||cA||u.e_cliente||u.m_cliente||u.a_cliente||'';
  // alertas: [nível, código, detalhe]
  const al=[],ad=(c,d)=>al.push([AL[c][0],c,d||'']);const g=u.a_grupo||'';const aDt=u.dt.a;
  if(u.e_travada&&/DISPONÍVEL/.test(g)){if(u.e_situacao==='DISTRATO PENDENTE')ad('DP',u.e_finalidade?'118: '+u.e_finalidade:'');else ad('TD')}
  if(u.e_travada&&!u.a_n)ad('TF');
  if((u.e_n_vig||0)>1)ad('VV',`${u.e_n_vig} vendas vigentes: ${u.e_vendas_vigentes||''}`);
  /* permuta / fora de venda / venda suspensa com venda ativa no 118: se o 118 e o movfin contam a mesma venda e a situação bate, está conforme */
  const situBate=(u.e_situacao==='QUITADA'&&!u.m_n)||u.mesmaVenda&&((/VENDA VIGENTE|QUITADA/.test(u.e_situacao||'')&&u.m_situacao!=='DISTRATO')||(u.e_situacao==='RETOMADA'&&u.m_situacao==='DISTRATO'));
  const mfx=u.m_n?(u.m_via_contrato?` · movfin: ${u.m_situacao||'—'}`:' · movfin não ligado pelo contrato'):' · sem movfin';
  if(u.e_travada&&/PERMUTA/.test(g)&&!situBate)ad('TM',`Anapro: ${u.a_status||''} · 118: ${u.e_situacao||''}${mfx}`);
  else if(u.e_travada&&/BLOQUEADA/.test(g)&&!situBate&&!u.fvCli)ad('TB',`Anapro: ${u.a_status||''} · 118: ${u.e_situacao||''}${mfx}`);
  if(/VENDIDA/.test(g)&&!u.e_travada){const d=dias(aDt),q=(u.e_n_reg?'O 118 só tem vendas canceladas':'Nenhuma venda no 118')+(aDt?` · venda no Anapro em ${dBR(aDt)}${d!==null?` (há ${pl(d,'dia','dias')})`:''}`:'');
    if(aDt&&CORTE&&aDt>CORTE)ad('VC',`Venda no Anapro em ${dBR(aDt)}; corte do 118 em ${dBR(CORTE)}`);else if(d!==null&&d<=VS_DIAS)ad('VR',q);else ad('VS',q)}
  if(u.e_n_reg&&!u.e_travada&&!u.a_n)ad('CF');
  if(u.m_situacao&&u.m_situacao!=='DISTRATO'&&u.e_n_reg&&!u.e_travada)ad('RC',`Movfin: ${u.m_situacao}${u.m_sintese?' · '+u.m_sintese:''}`);
  if(u.m_situacao==='DISTRATO'&&u.m_via_contrato&&/VENDA VIGENTE|QUITADA/.test(u.e_situacao||''))ad('DV');
  if(u.e_travada&&/EM PROCESSO/.test(g))ad('TP',`Anapro: ${u.a_status||''}`);
  if(!u.e_travada&&(u.e_n_vig||0)>0)ad('VA',u.e_vendas_vigentes?'Ainda ativa(s): '+u.e_vendas_vigentes:'');
  if(u.presenca==='Só no cadastro')ad('SC');
  if(u.cli==='DIFERENTE'){const dif=k=>/^DIFERENTE|^CPF DIFERENTE$/.test(p[k]||''),SX={ae:['Anapro','118'],em:['118','movfin'],am:['Anapro','movfin']};
    const ks=['ae','em','am'].filter(dif),cnt={};ks.forEach(k=>SX[k].forEach(x=>cnt[x]=(cnt[x]||0)+1));const fora=Object.keys(cnt).filter(x=>cnt[x]===ks.length);
    ad('CD',ks.length>1&&fora.length===1?`O ${fora[0]} está diferente dos outros dois`:ks.map(k=>SX[k].join(' × ')).join(' · ')+' não batem')}
  if(u.e_travada&&u.e_situacao==='VENDA VIGENTE'&&u.e_tipo_venda==='CEF'&&!u.m_n&&u.e_status_escritura!=='PRE-VENDA')ad('CS');
  if(u.cli==='MESMO NOME, CPF DIFERENTE')ad('NC');
  al.sort((a,b)=>ORD[a[0]]-ORD[b[0]]);u.al=al;u.crit=al.length?al[0][0]:(!u.e_travada&&/^(DISPONÍVEL|VENDA SUSPENSA)$/i.test((u.a_status||'').trim())?'ESTOQUE':'CONFORME');
  u.alTxt=al.map(a=>AL[a[1]][1]);u.alC=al.map(a=>a[1]);u.pend=al.length>0;
  u.txt=' '+ns([u.emp,u.un,u.un.replace(/-/g,''),u.a_cliente,u.e_cliente,u.m_cliente,u.m_segundo,u.e_num_venda,u.e_contrato,u.m_contrato_crm,u.m_contrato_fin,u.e_cpf,u.m_cpf].join(' '))+' ';
  return u}

/* ------------------------------------------------ tratativas (camada própria; não altera as planilhas) */
const TS={em_tratativa:['Em tratativa','var(--tb-info)'],corrigido:['Corrigido','var(--tb-ok)'],falso_positivo:['Falso positivo','var(--tb-neu)'],aceito:['Aceito como está','var(--tb-neu)']};
let TRAT=new Map();
function tratSit(u){const t=TRAT.get(u.ch);
  if(!u.pend)return t?'Resolvida (o alerta sumiu)':'Sem alerta';
  if(!t)return 'Pendente · sem tratativa';
  if(t.status==='corrigido')return REBUILD&&t.em<REBUILD?'Corrigida, mas o alerta continua':'Corrigida · aguardando nova base';
  return TS[t.status][0]}
const TRAT_ABERTA=new Set(['Pendente · sem tratativa','Corrigida, mas o alerta continua']);
const TRAT_ORD=['Pendente · sem tratativa','Corrigida, mas o alerta continua','Em tratativa','Corrigida · aguardando nova base','Falso positivo','Aceito como está','Resolvida (o alerta sumiu)','Sem alerta'];
const TRAT_COR={'Pendente · sem tratativa':'var(--tb-crit)','Corrigida, mas o alerta continua':'var(--tb-alto)','Em tratativa':'var(--tb-info)','Corrigida · aguardando nova base':'var(--tb-ok)','Falso positivo':'var(--tb-neu)','Aceito como está':'var(--tb-neu)','Resolvida (o alerta sumiu)':'var(--tb-ok)','Sem alerta':'#C9C1C4'};

/* ------------------------------------------------ filtros */
const GRUPOS=[['risco','Gravidade e tratativa',true],['cli','Comprador',true],['uni','Unidade e empreendimento',true],['ana','Anapro (estoque comercial)',false],['erp','118 · UAU (vendas)',false],['mov','Movfin (repasse)',false]];
/* [chave, nome, valor, grupo, ordem, cores, o que é] */
const FAC=[
 ['crit','Gravidade',u=>u.crit,'risco',(a,b)=>ORD[a]-ORD[b],COR,'O nível do alerta mais grave da unidade. Crítico e alto primeiro; estoque é unidade à venda (disponível ou venda suspensa), nada a conferir.'],
 ['trat','Andamento da tratativa',u=>tratSit(u),'risco',(a,b)=>TRAT_ORD.indexOf(a)-TRAT_ORD.indexOf(b),TRAT_COR,'O que a equipe já fez com o alerta, registrado na ficha da unidade. "Pendente" = ninguém registrou nada ainda.'],
 ['alerta','Tipo de alerta',u=>u.alTxt.length?u.alTxt:['(sem alerta)'],'risco',(a,b)=>(ORD[AL[ALT[a]]?.[0]]??9)-(ORD[AL[ALT[b]]?.[0]]??9),null,'Qual divergência entre os sistemas foi encontrada, do mais grave ao mais leve. Uma unidade pode ter mais de um.'],
 ['cli','O comprador é o mesmo nos sistemas?',u=>u.cli,'cli',null,null,'Compara o comprador atual no Anapro, no 118 e no movfin, pelo nome, pelo CPF e pelo 2º comprador. "Um sistema só" e "sem cliente atual" não têm o que comparar.'],
 ['mar','Recompra ou transferência assistida',u=>u.marca||'— nenhuma','cli',null,null,'Unidade que passou por recompra (lista do painel de recompras ou finalidade "recompra" no 118) ou por transferência assistida (finalidade no 118). Nelas, a troca de comprador é esperada e não vira alerta.'],
 ['emp','Empreendimento',u=>u.emp,'uni',null,null,'Nome do empreendimento como está no Anapro (o 118 e o movfin entram pelo de-para).'],
 ['tip','Tipologia',u=>u.tip,'uni',null,null,'Do cadastro de empreendimentos (especial ou planta); sem cadastro, a do Anapro.'],
 ['andar','Andar',u=>u.andar,'uni',(a,b)=>(ANDN[a]??999)-(ANDN[b]??999),null,'Tirado do código da unidade (ex.: 1-0314 = bloco 1, 3º andar, final 14).'],
 ['bloco','Bloco',u=>u.blocoT||'—','uni',null,null,'Tirado do código da unidade, antes do traço.'],
 ['tu','Tipo de unidade',u=>u.c_tipo||'—','uni',null,null,'Tipo pelo cadastro de empreendimentos (vagas e lojas ficam fora do inventário).'],
 ['cat','Categoria de uso',u=>u.c_cat_uso||'—','uni',null,null,'Destinação no cadastro de empreendimentos (HIS, HMP, R2V…).'],
 ['reg','Região',u=>u.c_regiao||'—','uni',null,null,'Região do empreendimento no cadastro.'],
 ['cls','Classificação',u=>u.c_classif||'—','uni',null,null,'Classificação do empreendimento no cadastro.'],
 ['ent','Ano de entrega',u=>anoEntrega(u.c_entrega),'uni',(a,b)=>String(a).localeCompare(String(b)),null,'Ano da data de entrega no cadastro de empreendimentos.'],
 ['cad','Está no cadastro de empreendimentos?',u=>u.noCad,'uni',null,null,'Se a unidade existe no cadastro de empreendimentos (de onde vêm tipologia, região, entrega e valor de tabela).'],
 ['pres','Em quais sistemas aparece',u=>u.presenca,'uni',null,null,'Em quais bases a unidade foi encontrada. "Só no cadastro" não aparece em nenhuma das três bases.'],
 ['ag','Status no Anapro (agrupado)',u=>u.ag,'ana',null,null,'O status do Anapro em 5 grupos: disponível, em processo (aprovação/negociação), vendida, bloqueada e permuta.'],
 ['as','Status no Anapro (como está lá)',u=>u.a_status||'— sem Anapro','ana',null,null,'O status exatamente como vem do Anapro, sem agrupar.'],
 ['sv','Status da venda no 118',u=>u.e_status_venda||'— sem 118','erp',null,null,'Status da venda vigente no 118: Normal, Quitado ou Cancelada. Normal e Quitado = venda ativa.'],
 ['es','Situação da unidade no 118',u=>u.es,'erp',null,null,'Resumo de todas as vendas da unidade no 118: venda vigente, quitada, distrato pendente, retomada ou liberada (só vendas canceladas).'],
 ['ef','Finalidade no 118',u=>u.e_finalidade||'—','erp',null,null,'Campo Finalidade da venda no 118 (ex.: venda aprovada, repasse futuro).'],
 ['ee','Status da escritura no 118',u=>u.e_status_escritura||'—','erp',null,null,'Campo Status escritura no 118 (pré-venda, a repassar, repasse futuro…).'],
 ['tv','Tipo de venda no 118',u=>u.e_tipo_venda||'—','erp',null,null,'CEF (financiamento Caixa), direta etc.'],
 ['car','Carteira no 118',u=>u.e_carteira||'—','erp',null,null,'Carteira da venda no 118.'],
 ['ms','Etapa do repasse (movfin, agrupada)',u=>u.ms,'mov',null,null,'A fase do movfin em grupos: negociação, demanda futura, em repasse, assinado/cartório, finalizado, venda direta, distrato.'],
 ['mf','Fase no movfin',u=>u.m_fase||'—','mov',null,null,'A fase exatamente como vem do movfin.'],
 ['mt','Síntese no movfin',u=>u.m_sintese||'—','mov',null,null,'A síntese (detalhe da fase) como vem do movfin.'],
];
const FI=Object.fromEntries(FAC.map((f,i)=>[f[0],i]));const TI=FI.trat;
const SEL={};let Q='',QTXT='',PER={ref:'e',de:'',ate:''},ORDEM={c:'crit',asc:true},TAB='ov';
const FOPEN=new Set();const GFECH=new Set(GRUPOS.map(g=>g[0]));
function togBlk(h){h.parentElement.classList.toggle('fech')}
const ALLV={};
function valoresFac(k){if(ALLV[k])return ALLV[k];const i=FI[k],t=new Set();for(const u of U){const v=u.fv[i];if(Array.isArray(v))v.forEach(x=>t.add(x));else t.add(v)}return ALLV[k]=[...t]}
const casa=(v,s)=>Array.isArray(v)?v.some(x=>s.has(x)):s.has(v);
function basePassa(u){if(PER.de||PER.ate){const d=u.dt[PER.ref];if(!d||(PER.de&&d<PER.de)||(PER.ate&&d>PER.ate))return false}
  if(Q){for(const t of Q)if(!u.txt.includes(t))return false}return true}
/* um passo só: filtra e conta as opções de cada faceta (cada faceta conta ignorando o próprio filtro) */
let CNT=[];
function filtra(){const act=FAC.map((f,i)=>SEL[f[0]]&&SEL[f[0]].size?i:-1).filter(i=>i>=0);
  const vis=FAC.map((f,i)=>FOPEN.has(f[0])&&!GFECH.has(f[3])?i:-1).filter(i=>i>=0);
  CNT=FAC.map(()=>new Map());const out=[];
  const add=(i,u)=>{const v=u.fv[i],m=CNT[i];if(Array.isArray(v))for(const x of v)m.set(x,(m.get(x)||0)+1);else m.set(v,(m.get(v)||0)+1)};
  for(const u of U){if(!basePassa(u))continue;let nf=0,fi=-1;
    for(const i of act){if(!casa(u.fv[i],SEL[FAC[i][0]])){nf++;fi=i;if(nf>1)break}}
    if(nf>1)continue;
    if(nf===0){out.push(u);for(const i of vis)add(i,u)}else if(vis.includes(fi))add(fi,u)}
  F=out;ordena()}
function ordena(){const c=ORDEM.c,s=ORDEM.asc?1:-1;const key={emp:u=>u.emp+'|'+u.un,un:u=>u.emp+'|'+String(1000+u.pos.andarN).padStart(6,'0')+'|'+u.un,ana:u=>u.ag,cliA:u=>u.a_cliente||'',e:u=>u.es,cliE:u=>u.e_cliente||'',m:u=>u.ms,cliM:u=>u.m_cliente||'',cli:u=>u.cli,crit:u=>ORD[u.crit]+'|'+(u.alC[0]||'')+'|'+u.emp+'|'+u.un,venda:u=>u.e_data_venda||''}[c]||(u=>u.emp);
  const K=new Map(F.map(u=>[u,key(u)]));F.sort((a,b)=>{const x=K.get(a),y=K.get(b);return x<y?-s:x>y?s:0})}
function facetas(){presetsUI();const h=[GFECH.size>=GRUPOS.length?'':'<div class="fdica">Abra um filtro e <b>clique nos itens</b> para mostrar só eles. Pode marcar vários. O número ao lado é quantas unidades têm aquele item.</div>'];
  for(const [g,gt] of GRUPOS){const fs=FAC.filter(f=>f[3]===g);const nsel=fs.filter(f=>SEL[f[0]]&&SEL[f[0]].size).length;
    h.push(`<div class="grp ${GFECH.has(g)?'fech':''}"><h2 onclick="TB.togGrp('${g}')">${gt}${nsel?`<span class="n">${nsel}</span>`:''}</h2>`);
    for(const [k,t,,,ord,cor,desc] of fs){const s=SEL[k]||new Set();const on=FOPEN.has(k)&&!GFECH.has(g);
      h.push(`<div class="fac ${on?'on':''} ${s.size?'tem':''}" data-k="${k}"><h4 onclick="TB.togFac('${k}')" title="${esc(desc||'')}"><span>${t}</span>${s.size?`<span class="s">${s.size} marcado${s.size>1?'s':''}</span>`:''}<i>${on?'▴':'▾'}</i></h4>`);
      if(on){const cont=CNT[FI[k]];const L=[...valoresFac(k)].sort(ord||((a,b)=>(cont.get(b)||0)-(cont.get(a)||0)||String(a).localeCompare(b)));
        h.push(`<div class="bx">${desc?`<p class="fdesc">${esc(desc)}</p>`:''}${L.length>12?`<input class="fsr" placeholder="procurar nesta lista…" oninput="TB.fFac(this)">`:''}
        <div class="ops">${L.map(v=>`<div class="op ${s.has(v)?'on':''} ${cont.get(v)?'':'z'}" data-k="${k}" data-v="${esc(v)}" onclick="TB.marca(this)"${cor&&cor[v]?` style="--c:${cor[v]}"`:''}><span class="bl"></span><span class="l" title="${esc(k==='crit'&&NIVD[v]?v+': '+NIVD[v].join(' '):k==='alerta'&&ALT[v]?AL[ALT[v]][2]:v)}">${esc(v)}</span><span class="n">${fmt(cont.get(v)||0)}</span></div>`).join('')}</div>
        <div class="fbt">${s.size?`<a onclick="TB.limpaFac('${k}')">✕ desmarcar tudo</a><a onclick="TB.invFac('${k}')" title="Mostra todas as opções, menos as marcadas">⇄ trocar: todos menos estes</a>`:`<a onclick="TB.todosFac('${k}')">marcar todos</a>`}</div></div>`)}
      h.push('</div>')}
    h.push('</div>')}
  const sc=$('.tb-side').scrollTop;$('#facs').innerHTML=h.join('');$('.tb-side').scrollTop=sc}
function togFac(k){FOPEN.has(k)?FOPEN.delete(k):FOPEN.add(k);filtra();facetas()}
function togGrp(g){GFECH.has(g)?GFECH.delete(g):GFECH.add(g);filtra();facetas()}
function fFac(i){const t=nm(i.value);i.parentElement.querySelectorAll('.op').forEach(o=>o.style.display=nm(o.textContent).includes(t)?'':'none')}
function marca(i){const k=i.dataset.k,v=i.dataset.v;SEL[k]=SEL[k]||new Set();SEL[k].has(v)?SEL[k].delete(v):SEL[k].add(v);if(!SEL[k].size)delete SEL[k];tudo()}
function limpaFac(k){delete SEL[k];tudo()}
function visiveis(k){const e=RAIZ.querySelector(`.fac[data-k="${k}"]`);return e?[...e.querySelectorAll('.op')].filter(o=>o.style.display!=='none').map(o=>o.dataset.v):null}
function todosFac(k){const vis=visiveis(k),all=valoresFac(k);SEL[k]=new Set(vis&&vis.length<all.length?vis.concat([...(SEL[k]||[])]):all);tudo()}
function invFac(k){const s=SEL[k]||new Set();SEL[k]=new Set(valoresFac(k).filter(v=>!s.has(v)));if(!SEL[k].size)delete SEL[k];tudo()}
function limpa(){for(const k in SEL)delete SEL[k];Q='';QTXT='';$('#q').value='';PER={ref:PER.ref,de:'',ate:''};VATUAL=null;VID=null;VSNAP=null;vsUI();tudo()}
function setFiltro(k,v,ir){for(const x in SEL)delete SEL[x];SELD=null;QD=null;SEL[k]=new Set(Array.isArray(v)?v:[v]);FOPEN.add(k);VATUAL=null;VID=null;VSNAP=null;if(ir)aba(ir,true);tudo()}
function addFiltro(k,v,ir){SEL[k]=new Set(Array.isArray(v)?v:[v]);FOPEN.add(k);VATUAL=null;VID=null;VSNAP=null;if(ir)aba(ir,true);tudo()}
function setPer(q){const ref=$('#pref').value;if(q){const d=new Date(HOJE);let de;if(q==='ano')de=HOJE.getFullYear()+'-01-01';else{d.setDate(d.getDate()-(+q));de=isoD(d)}PER={ref,de,ate:isoD(HOJE),q}}
  else PER={ref,de:$('#pde').value,ate:$('#pate').value};tudo()}
function limpaPer(){PER={ref:PER.ref,de:'',ate:''};tudo()}
function perUI(){$('#pref').value=PER.ref;$('#pde').value=PER.de||'';$('#pate').value=PER.ate||'';$('#perx').textContent=PER.de||PER.ate?'limpar':'';$('#perbd').style.display=PER.de||PER.ate?'':'none';
  RAIZ.querySelectorAll('#pqk button').forEach(b=>b.classList.toggle('on',PER.q===b.dataset.d&&!!PER.de))}
const REFTX={e:'venda no 118',a:'venda no Anapro',m:'status no movfin'};
let tsalva;
function tudo(){filtra();facetas();chips();perUI();vsUI();render();clearTimeout(tsalva);tsalva=setTimeout(salvaEstado,400)}
/* painel de filtros: começa recolhido; a escolha fica salva neste navegador */
function togFiltros(){const ap=$('#q').parentElement.parentElement.parentElement,sd=ap.querySelector('aside');
  if(innerWidth<=900){sd.classList.toggle('on');return}
  if(ap.hasAttribute('data-sf'))ap.removeAttribute('data-sf');else ap.setAttribute('data-sf','');
  try{localStorage.setItem('tab_filtros',ap.hasAttribute('data-sf')?'fechado':'aberto')}catch(e){}}
function chips(){const h=[];for(const [k,t] of FAC){const s=SEL[k];if(!s||!s.size)continue;const all=valoresFac(k);
    if(s.size>6&&s.size>all.length/2){const fora=all.filter(v=>!s.has(v));h.push(`<span class="tb-chip" title="remover filtro" onclick="TB.limpaFac('${k}')"><b>${esc(t)}:</b> todos${fora.length?' menos '+esc(fora.slice(0,3).join(', '))+(fora.length>3?' (+'+(fora.length-3)+')':''):''} ×</span>`)}
    else for(const v of s)h.push(`<span class="tb-chip" title="remover" onclick="TB.tiraChip('${k}',this.dataset.v)" data-v="${esc(v)}"><b>${esc(t)}:</b> ${esc(v)} ×</span>`)}
  if(PER.de||PER.ate)h.push(`<span class="tb-chip" onclick="TB.limpaPer()"><b>Período (${REFTX[PER.ref]}):</b> ${PER.de?dBR(PER.de):'…'} a ${PER.ate?dBR(PER.ate):'…'} ×</span>`);
  if(Q)h.push(`<span class="tb-chip" onclick="TB.limpaBusca()"><b>Busca:</b> ${esc(QTXT)} ×</span>`);
  $('#chips').innerHTML=(VATUAL?`<span class="cnt" style="margin-right:4px">Visão <b>${esc(VATUAL)}</b>${VSNAP&&VSNAP!==snapEst()?' <i style="color:var(--tb-med)">(alterada)</i>':''} ·</span>`:'')+(h.join('')||`<span class="cnt">Sem filtro: todas as <b>${fmt(U.length)}</b> unidades.</span>`);
  $('#bfil').innerHTML='Filtros'+(h.length?`<b>${h.length}</b>`:'');
  $('#cnt').innerHTML=h.length||SELD?`<b>${fmt(F.length)}</b> de ${fmt(U.length)} unidades`:'';$('#blimpa').style.visibility=h.length||VATUAL||SELD?'visible':'hidden'}

/* ------------------------------------------------ estado, visões salvas e link */
const estado=()=>({s:Object.fromEntries(Object.entries(SEL).filter(([,v])=>v.size).map(([k,v])=>[k,[...v]])),q:QTXT||'',p:PER.de||PER.ate?PER:null,o:ORDEM});
function aplicaEstado(e){for(const k in SEL)delete SEL[k];for(let [k,v] of Object.entries(e.s||{}))if(FI[k]!==undefined&&v.length){if(ALIAS[k])v=[...new Set(v.flatMap(x=>ALIAS[k][x]||[x]))];SEL[k]=new Set(v);FOPEN.add(k);GFECH.delete(FAC[FI[k]][3])}
  QTXT=e.q||'';$('#q').value=QTXT;Q=QTXT?[...new Set(ns(QTXT.replace(/[.\-\/](?=\d)/g,'')).split(' ').filter(Boolean))]:'';
  PER=e.p?{...e.p}:{ref:PER.ref,de:'',ate:''};if(e.o)ORDEM={...e.o}}
function salvaEstado(){try{localStorage.setItem('tab_estado',JSON.stringify({...estado(),t:TAB,v:VATUAL,vid:VID,vs:VSNAP}))}catch(e){}}
const PRONTAS=[
 ['Pendências abertas (sem tratativa)',{s:{trat:['Pendente · sem tratativa','Corrigida, mas o alerta continua']},o:{c:'crit',asc:true}}],
 ['Críticas e altas',{s:{crit:['CRÍTICO','ALTO']},o:{c:'crit',asc:true}}],
 ['Risco de venda em duplicidade',{s:{alerta:[AL.TD[1],AL.VV[1]]},o:{c:'emp',asc:true}}],
 ['Venda ativa no 118 e fora do Anapro',{s:{alerta:[AL.TF[1]]},o:{c:'emp',asc:true}}],
 ['Vendidas no Anapro sem venda no 118',{s:{alerta:[AL.VS[1],AL.VR[1],AL.VC[1]]},o:{c:'emp',asc:true}}],
 ['Comprador diferente',{s:{cli:['DIFERENTE','MESMO NOME, CPF DIFERENTE']},o:{c:'emp',asc:true}}],
 ['Em tratativa',{s:{trat:['Em tratativa']},o:{c:'crit',asc:true}}],
 ['Tudo (sem filtro)',{s:{},o:{c:'crit',asc:true}}]];
let VIS=[],VATUAL=null,VID=null,VSNAP=null;
/* atalhos no topo da lateral (pedido do Pedro, 25/11): um clique aplica, outro clique tira */
const VEND_118=['VENDA VIGENTE','QUITADA','RETOMADA'],   /* distrato pendente fica de fora: a unidade está sendo liberada (alerta médio) */
 LIVRE_118=['— sem 118','LIBERADA (só vendas canceladas)','LIBERADA (venda mais recente cancelada)'];
const PRESETS=[
 ['Disponível no Anapro e vendida no 118',{ag:['DISPONÍVEL'],es:VEND_118},'Risco de venda dupla: o Anapro oferece uma unidade que o 118 já vendeu.'],
 ['Vendida no Anapro e livre no 118',{ag:['VENDIDA'],es:LIVRE_118},'O Anapro vendeu e o 118 ainda não tem venda ativa. A maioria é venda recente aguardando lançamento.'],
 ['Comprador diferente entre os sistemas',{cli:['DIFERENTE','MESMO NOME, CPF DIFERENTE']},'O comprador não é a mesma pessoa (nome e CPF) em pelo menos dois sistemas.']];
const presetOn=s=>{const k=Object.keys(SEL);return k.length===Object.keys(s).length&&k.every(x=>s[x]&&s[x].length===SEL[x].size&&s[x].every(v=>SEL[x].has(v)))};
function presetConta(s){const ks=Object.keys(s).map(k=>[FI[k],new Set(s[k])]);let n=0;for(const u of U)if(ks.every(([i,st])=>casa(u.fv[i],st)))n++;return n}
let PREN=null,PREV=null;
function presetsUI(){const el=$('#pre');if(!el)return;if(!U.length){el.innerHTML='';return}
  if(PREV!==U){PREN=PRESETS.map(p=>presetConta(p[1]));PREV=U}
  el.innerHTML='<b>Atalhos</b>'+PRESETS.map((p,i)=>`<button class="${presetOn(p[1])?'on':''}" onclick="TB.aplicaPreset(${i})" title="${esc((p[2]?p[2]+' ':'')+(presetOn(p[1])?'Clique de novo para tirar o filtro.':'Clique para mostrar só estas unidades.'))}"><span class="nm">${i+1}</span><span class="t">${esc(p[0])}</span><span class="q">${fmt(PREN[i])}</span></button>`).join('')}
function aplicaPreset(i){const s=PRESETS[i][1];if(presetOn(s)){limpa();return}
  for(const k in SEL)delete SEL[k];SELD=null;QD=null;for(const k in s){SEL[k]=new Set(s[k])}VATUAL=PRESETS[i][0];VID=null;VSNAP=null;
  if(TAB==='ov')aba('un',true);tudo();vsUI()}
const snapEst=()=>{const e=estado();return JSON.stringify([e.s,e.q,e.p])};
function vsUI(){const o=['<option value="">— escolher uma visão —</option>','<optgroup label="Prontas">',...PRONTAS.map((p,i)=>`<option value="p${i}">${esc(p[0])}</option>`),'</optgroup>'];
  const m=VIS.filter(v=>v.minha),c=VIS.filter(v=>!v.minha);
  if(m.length)o.push('<optgroup label="Minhas">',...m.map(v=>`<option value="v${v.id}">${esc(v.nome)}${v.padrao?' ★':''}${v.compartilhada?' (time)':''}</option>`),'</optgroup>');
  if(c.length)o.push('<optgroup label="Do time">',...c.map(v=>`<option value="v${v.id}">${esc(v.nome)} · ${esc((v.email||'').split('@')[0])}</option>`),'</optgroup>');
  $('#vsel').innerHTML=o.join('');$('#vsel').value=VID||'';const bd=$('#vsbd');if(bd){bd.textContent=VATUAL||'';bd.title=VATUAL||'';bd.style.display=VATUAL?'':'none'}$('#vger').disabled=!(VID&&VID[0]==='v'&&VIS.find(v=>'v'+v.id===VID&&v.minha))}
function aplicaVisaoSel(id){if(!id)return;let nome,f;if(id[0]==='p'){[nome,f]=PRONTAS[+id.slice(1)]}else{const v=VIS.find(x=>'v'+x.id===id);if(!v)return;nome=v.nome;f=v.filtros}
  aplicaEstado(f);VATUAL=nome;VID=id;VSNAP=snapEst();if(f.t)aba(f.t,true);else if(TAB==='ov'&&id!=='p6')aba('un',true);tudo();vsUI()}
async function carregaVisoes(){try{VIS=await rpc('tab_visoes')}catch(e){VIS=[]}vsUI()}
function salvarVisao(){const v=VID&&VID[0]==='v'?VIS.find(x=>'v'+x.id===VID&&x.minha):null;
  abreMd('Salvar visão',`<button class="btn" onclick="TB.confirmaVisao(null)">Salvar nova</button>${v?` <button class="btn sec" onclick="TB.confirmaVisao(${v.id})">Atualizar "${esc(v.nome)}"</button>`:''}`,
   `<p class="note" style="margin:0">Guarda os filtros, o período, a busca e a ordem da tabela. Fica no seu login e abre em qualquer computador.</p>
    <label class="fl">Nome da visão<input type="text" id="vnome" value="${esc(v?v.nome:'')}" placeholder="ex.: Críticas da Zona Leste"></label>
    <label class="ck2"><input type="checkbox" id="vpad" ${v&&v.padrao?'checked':''}>Abrir o Inventário sempre nesta visão (padrão)</label>
    <label class="ck2"><input type="checkbox" id="vcomp" ${v&&v.compartilhada?'checked':''}>Compartilhar com o time (os outros veem, só você edita)</label>
    <label class="ck2"><input type="checkbox" id="vaba" checked>Lembrar a aba atual (${{ov:'Visão geral',un:'Unidades',em:'Empreendimentos'}[TAB]})</label>`,true);setTimeout(()=>$('#vnome').focus(),50)}
async function confirmaVisao(id){const nome=$('#vnome').value.trim();if(!nome)return toast('Dê um nome para a visão',1);
  const f={...estado(),...($('#vaba').checked?{t:TAB}:{})};
  try{const i=await rpc('tab_visao_salvar',{p_id:id,p_nome:nome,p_filtros:f,p_padrao:$('#vpad').checked,p_compartilhada:$('#vcomp').checked});
    VID='v'+i;VATUAL=nome;VSNAP=snapEst();await carregaVisoes();fechaMd();chips();toast('<b>Visão salva:</b> '+esc(nome))}catch(e){toast(esc(msgErro(e)),1)}}
function gerenciaVisao(){const v=VIS.find(x=>'v'+x.id===VID&&x.minha);if(!v)return;
  abreMd('Visão "'+v.nome+'"',`<button class="btn sec" onclick="TB.apagaVisao(${v.id})" style="color:var(--tb-crit)">Apagar</button>`,
   `<p class="note" style="margin:0 0 6px">Para mudar os filtros desta visão, ajuste o que quiser e use <b>Salvar a atual → Atualizar</b>.</p>
    <label class="ck2"><input type="checkbox" ${v.padrao?'checked':''} onchange="TB.flagVisao(${v.id},'padrao',this.checked)">Abrir o Inventário sempre nesta visão (padrão)</label>
    <label class="ck2"><input type="checkbox" ${v.compartilhada?'checked':''} onchange="TB.flagVisao(${v.id},'compartilhada',this.checked)">Compartilhar com o time</label>`,true)}
async function flagVisao(id,c,val){const v=VIS.find(x=>x.id===id);const o={padrao:v.padrao,compartilhada:v.compartilhada,[c]:val};
  try{await rpc('tab_visao_salvar',{p_id:id,p_nome:v.nome,p_filtros:null,p_padrao:o.padrao,p_compartilhada:o.compartilhada});await carregaVisoes();toast('Visão atualizada')}catch(e){toast(esc(msgErro(e)),1)}}
async function apagaVisao(id){const v=VIS.find(x=>x.id===id);if(!confirm('Apagar a visão "'+v.nome+'"?'))return;
  try{await rpc('tab_visao_apagar',{p_id:id});VID=null;VATUAL=null;await carregaVisoes();fechaMd();chips();toast('Visão apagada')}catch(e){toast(esc(msgErro(e)),1)}}
function copiaLink(){const s=btoa(unescape(encodeURIComponent(JSON.stringify({...estado(),t:TAB}))));const url=location.origin+location.pathname+'#/tabelao/v='+encodeURIComponent(s);
  navigator.clipboard.writeText(url).then(()=>toast('<b>Link copiado.</b> Quem abrir (com acesso) vê estes mesmos filtros.'),()=>prompt('Copie o link:',url))}
function leLink(){const m=(CTX.vista()||'').match(/^v=(.+)$/);if(!m)return null;try{return JSON.parse(decodeURIComponent(escape(atob(decodeURIComponent(m[1])))))}catch(e){return null}}

/* ------------------------------------------------ abas */
function aba(t,semRender){TAB=t;CTX.titulo(TELAS[t][0],t);if(RAIZ.offsetParent&&/^#\/tabelao(\/(ov|un|em))?$/.test(location.hash))history.replaceState(null,'','#/tabelao/'+t);RAIZ.querySelectorAll('#tbnav button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));
  RAIZ.querySelectorAll('.pane').forEach(p=>p.classList.toggle('on',p.id==='p-'+t));if(!semRender){render();salvaEstado()}}
function render(){if(TAB==='ov')visao();else if(TAB==='un'){kpis();cab();desenha()}else empreend();
  const ab=U.filter(u=>u.crit==='CRÍTICO'&&TRAT_ABERTA.has(tratSit(u))).length;
  $('#tbnav button[data-t="ov"]').innerHTML='Visão geral'+(ab?`<span class="bd" title="críticas sem tratativa (todas as unidades)">${fmt(ab)}</span>`:'')}

/* ------------------------------------------------ visão geral */
let HIST=null;
function contaNiv(L){const c={};NIV.forEach(n=>c[n]=0);for(const u of L)c[u.crit]++;return c}
function ring(p){const r=46,c=2*Math.PI*r,v=Math.max(0,Math.min(1,p||0));const cor=v>=.95?'var(--tb-ok)':v>=.85?'var(--tb-med)':'var(--tb-crit)';
  return `<svg width="110" height="110" viewBox="0 0 110 110"><circle cx="55" cy="55" r="${r}" fill="none" stroke="var(--tb-neu-bg)" stroke-width="10"/><circle cx="55" cy="55" r="${r}" fill="none" stroke="${cor}" stroke-width="10" stroke-linecap="round" stroke-dasharray="${c*v} ${c}" transform="rotate(-90 55 55)"/><text x="55" y="61" text-anchor="middle" font-family="Space Grotesk" font-weight="700" font-size="21" fill="${cor}">${pc(v,1,1)}</text></svg>`}
function spark(ser){if(!ser||ser.length<2)return '';const W=260,H=46,P=4;const vs=ser.map(s=>s.v);const mx=Math.max(...vs,1),mn=Math.min(...vs,0);
  const x=i=>P+(W-2*P)*i/(ser.length-1),y=v=>H-P-(H-2*P)*(v-mn)/((mx-mn)||1);
  return `<svg class="spark" width="100%" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" style="height:${H}px"><polyline fill="none" stroke="var(--tb-crit)" stroke-width="1.2" stroke-dasharray="3 3" points="${ser.map((s,i)=>x(i)+','+y(s.v)).join(' ')}"/>${ser.map((s,i)=>`<circle cx="${x(i)}" cy="${y(s.v)}" r="2.4" fill="#fff" stroke="var(--tb-crit)" stroke-width="1.2"><title>${esc(s.l)}: ${fmt(s.v)}</title></circle>`).join('')}</svg>`}
function visao(){const el=$('#ov'),n=F.length;
  if(!U.length){el.innerHTML='<div class="vz"><h4>O inventário ainda não tem dados</h4><p>O administrador precisa subir as bases em Bases e acessos.</p></div>';return}
  if(!n){el.innerHTML='<div class="vz"><h4>Nenhuma unidade nesta seleção</h4><p>Os filtros ativos não deixam nenhuma unidade. Tire algum filtro ou limpe todos.</p><button class="btn" onclick="TB.limpa()">Limpar filtros</button></div>';return}
  const L=contaNiv(F),pend=L['CRÍTICO']+L['ALTO']+L['MÉDIO']+L.BAIXO,base=n-L.ESTOQUE,filtrado=F.length!==U.length;
  const ac=new Map();for(const u of F)for(const a of u.al)ac.set(a[1],(ac.get(a[1])||0)+1);
  const alL=[...ac].sort((a,b)=>ORD[AL[a[0]][0]]-ORD[AL[b[0]][0]]||b[1]-a[1]);
  const td=ac.get('TD')||0,tf=ac.get('TF')||0,vv=ac.get('VV')||0;
  // frase de situação: o próximo passo (os números ficam nos cartões logo abaixo)
  const fr=[];const abertas=F.filter(u=>TRAT_ABERTA.has(tratSit(u))),abC=abertas.filter(u=>u.crit==='CRÍTICO').length;
  if(L['CRÍTICO']){const p=[];if(td)p.push(`${pl(td,'unidade','unidades')} com venda ativa no 118 e à venda no Anapro`);if(tf)p.push(`${pl(tf,'unidade','unidades')} com venda ativa no 118 e fora do Anapro`);if(vv)p.push(`${pl(vv,'unidade','unidades')} com duas vendas ativas no 118`);
    fr.push(`<span class="r">Comece pelas <b>${pl(L['CRÍTICO'],'crítica','críticas')}</b></span>: ${p.length?p.join(', '):'risco de venda em duplicidade'}.`)}
  else if(L.ALTO)fr.push(`<span class="g">Nenhuma unidade crítica.</span> Comece pelas <b>${pl(L.ALTO,'alta','altas')}</b>: os sistemas contam histórias diferentes sobre a venda ou o repasse.`);
  else if(L['MÉDIO'])fr.push(`<span class="g">Nenhuma unidade crítica ou alta.</span> Restam <b>${pl(L['MÉDIO'],'média','médias')}</b> para corrigir na rotina.`);
  else fr.push(`<span class="g">Nenhuma pendência que peça ação${L.BAIXO?`; só ${pl(L.BAIXO,'baixa','baixas')} para acompanhar`:''}.</span>`);
  if(pend)fr.push(TRAT.size?`${pl(abertas.length,'pendência','pendências')} ainda sem tratativa${abC?` (${pl(abC,'crítica','críticas')})`:''}.`:'Nenhuma pendência tem tratativa registrada: abra a unidade e marque o que foi feito.');
  // deltas com a atualização anterior (só sem filtros, para não comparar coisas diferentes)
  const ant=HIST&&HIST.anterior,antR=ant&&HIST.serie.find(s=>s.versao===ant.versao);
  const dl=nv=>{if(filtrado||!antR||!antR.resumo||!antR.resumo.niveis||(ant.app&&ant.app!==VERSAO))return '';const d=L[nv]-(antR.resumo.niveis[nv]||0);if(!d)return 'igual à atualização anterior';
    const ruim=nv==='CONFORME'?d<0:d>0;return `<span class="${ruim?'up':'dn'}">${d>0?'+':''}${fmt(d)}</span> desde ${esc(ant.em.slice(0,10))}`};
  const kc=nv=>`<div class="kc${L[nv]?'':' zero'}" style="--c:${COR[nv]}" onclick="TB.setFiltro('crit','${nv}','un')" title="${esc(NIVD[nv][0])} Clique para ver as unidades."><div class="l"><span class="lv ${nv}"></span>${NIVTX[nv]}</div><div class="v">${fmt(L[nv])}<small>${pc(L[nv],n,1)}</small></div><div class="d">${esc(NIVD[nv][1])}${dl(nv)?` · ${dl(nv)}`:''}</div></div>`;
  const ACAO=['CRÍTICO','ALTO','MÉDIO','BAIXO'];
  // concentração por empreendimento
  const E=new Map();for(const u of F){let o=E.get(u.emp);if(!o)E.set(u.emp,o={emp:u.emp,n:0,c:0,a:0,m:0,ok:0});o.n++;if(u.crit==='CRÍTICO')o.c++;else if(u.crit==='ALTO')o.a++;else if(u.crit==='MÉDIO')o.m++;else if(u.crit==='CONFORME')o.ok++}
  const pr=(L['CRÍTICO']+L.ALTO)/n;
  const EL=[...E.values()].map(o=>{o.r=(o.c+o.a)/o.n;o.z=pr>0&&pr<1&&o.n>=20?(o.r-pr)/Math.sqrt(pr*(1-pr)/o.n):0;return o});
  const top=EL.filter(o=>o.c+o.a>0).sort((a,b)=>(b.c-a.c)||(b.a-a.a)).slice(0,8);
  const totCA=L['CRÍTICO']+L.ALTO,top5=EL.filter(o=>o.c+o.a>0).sort((a,b)=>(b.c+b.a)-(a.c+a.a)).slice(0,5).reduce((s,o)=>s+o.c+o.a,0);
  const fora=EL.filter(o=>o.z>3).sort((a,b)=>b.z-a.z);
  const mxE=Math.max(1,...top.map(o=>o.c+o.a));
  // o que funciona
  const comp=F.filter(u=>!CLI_SEM.has(u.cli)),cliOk=comp.filter(u=>CLI_OK.has(u.cli)).length;
  const em=F.filter(u=>u.m_n&&u.e_n_reg),viaC=em.filter(u=>u.m_via_contrato).length;
  const limpos=EL.filter(o=>o.n>=10&&o.c+o.a+o.m===0).length,E10=EL.filter(o=>o.n>=10).length;
  const semCad=F.filter(u=>!u.c_n).length;
  // tratativas
  const TC={};for(const u of F){const s=tratSit(u);TC[s]=(TC[s]||0)+1}
  // bases
  const bases=[['anapro','Anapro'],['erp118','118 · UAU'],['movfin','Movfin'],['cadastro','Cadastro de empreendimentos']].map(([f,t])=>{const c=(INFO.cargas||[]).find(x=>x.fonte===f&&x.status==='ativa');const d=c?dias(c.em):null;return {t,c,d}});
  const velhas=bases.filter(b=>b.d===null||b.d>7);
  // cliente
  const CC=new Map();for(const u of comp)CC.set(u.cli,(CC.get(u.cli)||0)+1);
  const cliL=[...CC].sort((a,b)=>b[1]-a[1]);const corCli=c=>CLI_OK.has(c)?'var(--tb-ok)':/^MESMA VENDA|^RECOMPRA|^TRANSFER/.test(c)?'var(--tb-info)':/^DIFERENTE/.test(c)?'var(--tb-crit)':/^MESMO NOME/.test(c)?'var(--tb-alto)':/^PROVÁVEL/.test(c)?'var(--tb-med)':'var(--tb-neu)';
  // desde a última atualização
  let desde;
  if(!ant)desde=`<div class="si"><div class="ic i">i</div><div class="tx">O histórico começou em ${esc((HIST&&HIST.serie[0]&&HIST.serie[0].em.slice(0,10))||dBR(isoD(HOJE)))}.<small>A comparação aparece a partir da próxima vez que as bases forem atualizadas.</small></div></div>`;
  else{const P=ant.niveis||{};let novas=0,piores=0,melhores=0,resol=0;const sev=x=>({C:4,A:3,M:2,B:1})[x]||0;
    for(const u of F){const a=P[u.ch],now=codNiv(u);
      if(now&&!a)novas++;else if(now&&a&&sev(now)>sev(a))piores++;else if(now&&a&&sev(now)<sev(a))melhores++;else if(!now&&a)resol++}
    desde=`<div class="st">
      <div class="si ck" onclick="TB.mostraDelta('novas')"><div class="ic r">+</div><div class="tx"><b>${fmt(novas)}</b> novas pendências<small>não tinham alerta em ${esc(ant.em)}</small></div></div>
      <div class="si ck" onclick="TB.mostraDelta('piores')"><div class="ic w">↑</div><div class="tx"><b>${fmt(piores)}</b> pioraram de nível</div></div>
      <div class="si ck" onclick="TB.mostraDelta('resol')"><div class="ic k">✓</div><div class="tx"><b>${fmt(resol)}</b> resolvidas<small>tinham alerta e agora batem</small></div></div>
      ${melhores?`<div class="si"><div class="ic k">↓</div><div class="tx"><b>${fmt(melhores)}</b> melhoraram de nível</div></div>`:''}</div>
      ${ant.app&&ant.app!==VERSAO?`<p class="note">A regra dos alertas mudou entre as versões (${esc(ant.app)} → ${VERSAO}); parte da diferença pode vir da regra, não dos dados.</p>`:''}`}
  const ser=(HIST&&HIST.serie||[]).filter(s=>s.resumo&&s.resumo.niveis).map(s=>({l:s.em,v:(s.resumo.niveis['CRÍTICO']||0)+(s.resumo.niveis.ALTO||0)}));
  const linhaAl=([c,q])=>{const [nv,t,sig,ac]=AL[c];return `<div class="ai s" onclick="TB.setFiltro('alerta',${jsq(t)},'un')" title="${esc(sig+' O que fazer: '+ac)}"><div class="t">${esc(t)}<small>${esc(ac)}</small></div><div class="q">${fmt(q)}</div></div>`};
  const gruposAl=ACAO.map(nv=>{const it=alL.filter(([c])=>AL[c][0]===nv);if(!it.length)return '';const tot=F.filter(u=>u.crit===nv).length;
    return `<div class="agh"><span class="lv ${nv}"></span><b>${NIVTX[nv]}</b><small>${pl(tot,'unidade','unidades')} · ${esc(NIVD[nv][1].toLowerCase())}</small></div>${it.map(linhaAl).join('')}`}).join('');
  const conf=base?L.CONFORME/base:0;
  el.innerHTML=`
  <section class="faixa">
    <div class="sit"><div class="sit-tx"><h1>${filtrado?'Situação da seleção':'Situação do inventário'}</h1><p class="lead">${fr.join(' ')}</p></div>
      <div class="saude" title="Conformes ÷ unidades com venda ou em mais de uma base (o estoque fica de fora)"><b style="color:${conf>=.95?'var(--tb-ok)':conf>=.85?'var(--tb-med)':'var(--tb-crit)'}">${pc(conf,1,1)}</b><span>conformidade</span></div></div>
    <div class="kpis">${ACAO.map(kc).join('')}</div>
    <div class="dist" aria-label="Distribuição das unidades por gravidade">
      <div class="stk">${NIV.filter(nv=>L[nv]).map(nv=>`<i style="flex:${L[nv]};background:${CBG[nv]};border-color:${COR[nv]}" title="${NIVTX[nv]}: ${fmt(L[nv])} (${pc(L[nv],n,1)})" onclick="TB.setFiltro('crit','${nv}','un')"></i>`).join('')}</div>
      <div class="lg"><span class="lt">${fmt(n)} unidades ${filtrado?'na seleção':'no inventário'}:</span>${NIV.map(nv=>`<span onclick="TB.setFiltro('crit','${nv}','un')" title="${esc(NIVD[nv][0])}"><span class="lv ${nv}"></span>${NIVTX[nv]} <b>${fmt(L[nv])}</b></span>`).join('')}</div></div>
  </section>

  <h2 class="eb">Por onde começar</h2>
  <div class="g2">
    <div class="cd"><h3>Tipos de alerta <small>${pl(pend,'unidade','unidades')} com alerta</small></h3><p class="sub">Agrupados por gravidade. Clique num tipo para ver as unidades; passe o mouse para ler o que significa.</p>
      <div class="al-l">${gruposAl||'<div class="ins k">Nenhum alerta nesta seleção: os sistemas batem.</div>'}</div></div>
    <div class="cd"><h3>Onde estão as pendências graves <small>críticas e altas por empreendimento</small></h3><p class="sub">Os empreendimentos com mais críticas e altas. Clique para ver as unidades.</p>
      ${top.length?`<table class="et"><thead><tr><th>Empreendimento</th>${L['CRÍTICO']?'<th>Críticas</th>':''}<th>Altas</th><th>% das unid.</th></tr></thead><tbody>${top.map(o=>`<tr class="ck" onclick="TB.setFiltro('emp',${jsq(o.emp)},'un')"><td><b>${esc(o.emp)}</b>${o.z>3?' <span class="tag r" title="taxa muito acima da média da seleção (mais de 3 desvios)">acima do padrão</span>':''}</td>${L['CRÍTICO']?`<td style="color:var(--tb-crit);font-weight:${o.c?700:400}">${fmt(o.c)}</td>`:''}<td style="color:var(--tb-alto)">${fmt(o.a)}</td><td>${pc(o.c+o.a,o.n,1)}</td></tr>`).join('')}</tbody></table>
      <div class="ins ${fora.length?'w':''}">${totCA?`Os 5 empreendimentos com mais pendências graves concentram <b>${pc(top5,totCA)}</b> das críticas e altas. `:''}${fora.length?`${pl(fora.length,'empreendimento','empreendimentos')} com taxa muito acima da média (${pc(pr,1,1)}): ${fora.slice(0,4).map(o=>esc(o.emp)+' '+pc(o.c+o.a,o.n,0)).join(', ')}.`:`Nenhum empreendimento foge muito da média (${pc(pr,1,1)} de críticas e altas).`}</div>`:'<div class="ins k">Nenhuma pendência crítica ou alta nesta seleção.</div>'}
      <p class="mais-l"><a onclick="TB.aba('em')">Ver todos os empreendimentos →</a></p></div>
  </div>

  <h2 class="eb">Acompanhamento</h2>
  <div class="g3">
    <div class="cd"><h3>Tratativas</h3><p class="sub">O que a equipe já fez com as pendências. Registre na ficha de cada unidade.</p>
      <div class="st">${[['Pendente · sem tratativa','r','!'],['Corrigida, mas o alerta continua','w','↺'],['Em tratativa','i','…'],['Corrigida · aguardando nova base','k','✓'],['Falso positivo','n','×'],['Aceito como está','n','='],['Resolvida (o alerta sumiu)','k','✓']].filter(([s],i)=>i<3||TC[s]).map(([s,c,ic])=>`<div class="si ck" onclick="TB.setFiltro('trat',${jsq(s)},'un')"><div class="ic ${c}">${ic}</div><div class="tx"><b>${fmt(TC[s]||0)}</b> ${esc(s.toLowerCase())}${s==='Corrigida, mas o alerta continua'?'<small>marcada como corrigida antes da última atualização e o alerta não sumiu</small>':''}</div></div>`).join('')}</div>
      ${!PODE_TRAT()?'<p class="note">Seu acesso é de consulta: só admin e editor registram tratativas.</p>':''}</div>
    <div class="cd"><h3>Desde a última atualização</h3><p class="sub">Comparação com a montagem anterior do inventário${filtrado?', dentro da seleção':''}.</p>${desde}${ser.length>1?`<p class="note">Críticas + altas a cada atualização:</p>${spark(ser)}`:''}</div>
    <div class="cd"><h3>Bases usadas</h3><p class="sub">O inventário só é tão bom quanto a base mais antiga.</p>
      <div class="st">${bases.map(b=>{const c=b.d===null?'r':b.d<=7?'k':b.d<=30?'w':'r';return `<div class="si"><div class="ic ${c}">${b.d===null?'—':b.d+'d'}</div><div class="tx">${b.t}<small>${b.c?`${esc(b.c.em)} · ${fmt(b.c.linhas)} linhas`:'sem carga'}</small></div></div>`}).join('')}</div>
      <div class="ins ${velhas.length?'w':'k'}">${velhas.length?`${velhas.map(b=>b.t).join(', ')} ${velhas.length>1?'têm':'tem'} mais de 7 dias: alertas podem já ter sido resolvidos (ou criados) depois.`:'Todas as bases têm até 7 dias.'}${semCad?` ${pl(semCad,'unidade está','unidades estão')} fora do cadastro de empreendimentos.`:''}</div></div>
  </div>

  <details class="mais"><summary><h2 class="eb">Qualidade da conciliação</h2><span>comprador entre os sistemas e vínculos · clique para abrir</span></summary>
  <div class="g2">
    <div class="cd"><h3>Comprador entre os sistemas <small>${pl(comp.length,'unidade','unidades')} com comprador em 2+ sistemas</small></h3><p class="sub">Compara o comprador atual de cada sistema (nome, CPF e 2º comprador).</p>
      <div class="stk">${cliL.map(([c,q])=>`<i style="flex:${q};background:color-mix(in srgb,${corCli(c)} 16%,#fff);border-color:${corCli(c)}" title="${esc(c)}: ${fmt(q)}" onclick="TB.setFiltro('cli',${jsq(c)},'un')"></i>`).join('')}</div>
      <div class="lg">${cliL.map(([c,q])=>`<span onclick="TB.setFiltro('cli',${jsq(c)},'un')"><span class="dot" style="background:color-mix(in srgb,${corCli(c)} 16%,#fff);border-color:${corCli(c)}"></span>${esc(c)} <b>${fmt(q)}</b> (${pc(q,comp.length,1)})</span>`).join('')}</div></div>
    <div class="cd"><h3>Como a conciliação está ligando</h3><p class="sub">Quanto do cruzamento bate sem ajuste.</p>
      <div class="st">
        <div class="si"><div class="ic ${base&&L.CONFORME/base>=.9?'k':'w'}">✓</div><div class="tx"><b>${pc(L.CONFORME,base,1)}</b> das unidades conferíveis estão conformes<small>${fmt(L.CONFORME)} de ${fmt(base)} (fora as ${fmt(L.ESTOQUE)} de estoque, sem venda)</small></div></div>
        <div class="si"><div class="ic ${comp.length&&cliOk/comp.length>=.9?'k':'w'}">=</div><div class="tx"><b>${pc(cliOk,comp.length,1)}</b> com o mesmo comprador confirmado<small>nome igual, CPF confirmando mudança de nome ou 2º comprador</small></div></div>
        <div class="si"><div class="ic ${em.length&&viaC/em.length>=.9?'k':'w'}">⇄</div><div class="tx"><b>${pc(viaC,em.length,1)}</b> do movfin ligado ao 118 pelo contrato<small>${fmt(viaC)} de ${fmt(em.length)}; o resto ligou só por empreendimento + unidade</small></div></div>
        <div class="si ck" onclick="TB.aba('em')"><div class="ic k">★</div><div class="tx"><b>${fmt(limpos)}</b> de ${fmt(E10)} empreendimentos sem nenhuma pendência<small>com 10 unidades ou mais na seleção · ver por empreendimento</small></div></div>
      </div></div>
  </div></details>`}
const codNiv=u=>({'CRÍTICO':'C','ALTO':'A','MÉDIO':'M','BAIXO':'B'})[u.crit]||null;
function mostraDelta(tipo){const P=(HIST&&HIST.anterior&&HIST.anterior.niveis)||{};const sev=x=>({C:4,A:3,M:2,B:1})[x]||0,cod=codNiv;
  const L=F.filter(u=>{const a=P[u.ch],n=cod(u);return tipo==='novas'?n&&!a:tipo==='piores'?n&&a&&sev(n)>sev(a):!n&&a});
  const nomes=new Set(L.map(u=>u.ch));SELD=nomes;QD=tipo;aba('un',true);tudo();toast(`<b>${fmt(L.length)}</b> unidades: ${{novas:'novas pendências',piores:'pioraram de nível',resol:'resolvidas'}[tipo]} · use "Limpar filtros" para voltar`)}
let SELD=null,QD=null;

/* ------------------------------------------------ empreendimentos */
let EORD={c:'grav',asc:false};   /* padrão: mais graves primeiro (críticas, depois altas, médias, baixas) */
function empreend(){const el=$('#em');if(!F.length){el.innerHTML='<div class="vz"><h4>Nenhuma unidade nesta seleção</h4><button class="btn" onclick="TB.limpa()">Limpar filtros</button></div>';return}
  const E=new Map();for(const u of F){let o=E.get(u.emp);if(!o)E.set(u.emp,o={emp:u.emp,reg:u.c_regiao||'',n:0,c:0,a:0,m:0,b:0,ok:0,inc:0,ab:0,dif:0,fc:0,tr:0});
    o.n++;o[{'CRÍTICO':'c','ALTO':'a','MÉDIO':'m','BAIXO':'b','CONFORME':'ok','ESTOQUE':'inc'}[u.crit]]++;const s=tratSit(u);if(TRAT_ABERTA.has(s))o.ab++;else if(u.pend)o.tr++;if(u.cli==='DIFERENTE')o.dif++;if(!u.c_n)o.fc++;if(!o.reg&&u.c_regiao)o.reg=u.c_regiao}
  const tot={n:0,c:0,a:0,m:0,b:0,ok:0,inc:0,ab:0,dif:0,fc:0,tr:0};for(const o of E.values())for(const k in tot)tot[k]+=o[k];
  const pr=(tot.c+tot.a)/tot.n;
  const L=[...E.values()].map(o=>{o.pend=o.c+o.a+o.m+o.b;o.grav=o.c*1e9+o.a*1e6+o.m*1e3+o.b;o.taxa=(o.c+o.a)/o.n;o.conf=(o.n-o.inc)?o.ok/(o.n-o.inc):null;o.z=pr>0&&pr<1&&o.n>=20?(o.taxa-pr)/Math.sqrt(pr*(1-pr)/o.n):0;return o});
  const k=EORD.c,s=EORD.asc?1:-1;L.sort((a,b)=>{const x=a[k],y=b[k];return (typeof x==='string'?x.localeCompare(y):(x??-1)-(y??-1))*s||b.c-a.c});
  const C=[['emp','Empreendimento'],['n','Unidades'],['c','Críticas'],['a','Altas'],['m','Médias'],['b','Baixas'],['taxa','% crít.+altas'],['conf','Conformidade'],['ab','Sem tratativa'],['tr','Tratadas'],['dif','Cliente dif.'],['fc','Fora do cadastro'],['pend','Distribuição']];
  const z=v=>v?fmt(v):'<span style="color:#C9C1C4">0</span>';
  el.innerHTML=`<p class="note" style="margin:0 0 10px">${fmt(L.length)} empreendimentos na seleção. Média de críticas + altas: <b>${pc(pr,1,1)}</b>. "Acima do padrão" = taxa mais de 3 desvios acima da média (com 20 unidades ou mais). Clique numa linha para ver as unidades.</p>
  <table class="emt"><thead><tr>${C.map(([c,t])=>`<th class="${EORD.c===c?'s':''}" onclick="TB.ordEm('${c}',${c==='emp'||c==='reg'})">${t}${EORD.c===c?(EORD.asc?' ▴':' ▾'):''}</th>`).join('')}</tr></thead><tbody>
  ${L.map(o=>`<tr onclick="TB.setFiltro('emp',${jsq(o.emp)},'un')"><td><b>${esc(o.emp)}</b>${o.z>3?' <span class="tag r">acima do padrão</span>':o.pend===0&&o.n>=10?' <span class="tag k">sem pendências</span>':''}${o.reg?`<span class="sub">${esc(o.reg)}</span>`:''}</td><td>${fmt(o.n)}</td>
    <td style="color:var(--tb-crit);font-weight:${o.c?700:400}">${z(o.c)}</td><td style="color:var(--tb-alto)">${z(o.a)}</td><td style="color:var(--tb-med)">${z(o.m)}</td><td style="color:var(--tb-baixo)">${z(o.b)}</td><td>${pc(o.c+o.a,o.n,1)}</td>
    <td style="color:${o.conf===null?'var(--tb-graf)':o.conf>=.95?'var(--tb-ok)':o.conf>=.85?'var(--tb-med)':'var(--tb-crit)'}">${o.conf===null?'—':pc(o.conf,1,1)}</td><td>${z(o.ab)}</td><td style="color:var(--tb-info)">${z(o.tr)}</td><td>${z(o.dif)}</td><td>${z(o.fc)}</td>
    <td><div class="tb-mini">${[['c','crit'],['a','alto'],['m','med'],['b','baixo'],['ok','ok'],['inc','neu']].map(([kk,cc])=>o[kk]?`<i style="flex:${o[kk]};background:var(--tb-${cc}${kk==='ok'||kk==='inc'?'-bg':''});${kk==='ok'||kk==='inc'?`outline:1px solid var(--tb-${cc}-bd);outline-offset:-1px`:''}" title="${({c:'críticas',a:'altas',m:'médias',b:'baixas',ok:'conformes',inc:'estoque'})[kk]}: ${fmt(o[kk])}"></i>`:'').join('')}</div></td></tr>`).join('')}
  <tr style="font-weight:700;background:#FBFAFA"><td>Total</td><td>${fmt(tot.n)}</td><td style="color:var(--tb-crit)">${fmt(tot.c)}</td><td style="color:var(--tb-alto)">${fmt(tot.a)}</td><td style="color:var(--tb-med)">${fmt(tot.m)}</td><td style="color:var(--tb-baixo)">${fmt(tot.b)}</td><td>${pc(tot.c+tot.a,tot.n,1)}</td><td>${pc(tot.ok,tot.n-tot.inc,1)}</td><td>${fmt(tot.ab)}</td><td>${fmt(tot.tr)}</td><td>${fmt(tot.dif)}</td><td>${fmt(tot.fc)}</td><td></td></tr></tbody></table>`}

/* ------------------------------------------------ unidades: atalhos e tabela virtual */
function kpis(){const L=contaNiv(F),ab=F.filter(u=>TRAT_ABERTA.has(tratSit(u))).length,s=SEL.crit;
  $('#kp').innerHTML='<span class="kpl">Filtrar por gravidade</span>'+NIV.map(nv=>`<div class="kq ${s&&s.size===1&&s.has(nv)?'on':''}" onclick="TB.addFiltro('crit','${nv}')" title="filtrar"><span class="lv ${nv}"></span>${NIVTX[nv]} <b style="color:${COR[nv]}">${fmt(L[nv])}</b></div>`).join('')+
   `<div class="kq" onclick="TB.addFiltro('trat',['Pendente · sem tratativa','Corrigida, mas o alerta continua'])" title="pendências sem tratativa"><span class="dot" style="background:var(--tb-crit);border-color:var(--tb-crit)"></span>Sem tratativa <b>${fmt(ab)}</b></div>`+
   (SELD?`<div class="kq on" onclick="TB.limpaSeld()">Somente: ${({novas:'novas pendências',piores:'pioraram',resol:'resolvidas'})[QD]} (${fmt(F.length)}) ×</div>`:'')}
const TC=[['emp','Empreendimento','1.4fr','e0'],['un','Unid.','.8fr','e0'],['crit','Gravidade · alerta','1.9fr','c'],
 ['ana','Status','.95fr','a'],['cliA','Cliente','1.2fr','a'],
 ['e','Situação · finalidade','1.3fr','e'],['venda','Venda','.7fr','e'],['cliE','Cliente','1.2fr','e'],
 ['m','Situação','1fr','m'],['cliM','Cliente','1.15fr','m'],
 ['cli','Mesmo comprador?','1fr','c']];
const GRP=[['',3,''],['Anapro',2,'g-a'],['118 · UAU',3,'g-e'],['Movfin',2,'g-m'],['Comprador',1,'g-c']];
const RH=38;
function cab(){document.documentElement.style.setProperty('--gc',TC.map(t=>t[2]).join(' '));
  $('#th').innerHTML=GRP.map(([t,s,c])=>`<div class="gp ${c}" style="--s:${s};${t?'':'border-color:transparent'}">${t}</div>`).join('')+
   TC.map(([k,t])=>`<div class="h ${ORDEM.c===k?'s'+(ORDEM.asc?' asc':''):''}" onclick="TB.porCol('${k}')">${t}</div>`).join('')}
function porCol(k){ORDEM.asc=ORDEM.c===k?!ORDEM.asc:true;ORDEM.c=k;cab();ordena();desenha();salvaEstado()}
const plA=g=>{if(!g)return '<span class="pl">—</span>';const c=/DISPONÍVEL/.test(g)?'d':/VENDIDA/.test(g)?'v':/PROCESSO/.test(g)?'p':'b';return `<span class="pl ${c}">${esc(g)}</span>`};
const plE=s=>{if(!s)return '<span class="pl">—</span>';const c=/VIGENTE|QUITADA/.test(s)?'v':/DISTRATO|RETOMADA/.test(s)?'p':'b';return `<span class="pl ${c}">${esc(s.replace(/\s*\(.*\)$/,''))}</span>`};
const plM=s=>{if(!s)return '<span class="pl">—</span>';const c=/FINALIZADO|DIRETA/.test(s)?'v':/DISTRATO/.test(s)?'d':'inf';return `<span class="pl ${c}">${esc(s)}</span>`};
const clsCli=c=>/^MESMA VENDA|^RECOMPRA|^TRANSFER/.test(c)?'MESMO':/^MESMO NOME/.test(c)?'PROVÁVEL':/^MESMO/.test(c)?'MESMO':/^PROVÁVEL/.test(c)?'PROVÁVEL':/^DIFERENTE/.test(c)?'DIFERENTE':/^GENÉRICO/.test(c)?'GENÉRICO':'UM';
function mtagT(u){return u.marca+(u.recompra?` · comprador anterior: ${u.recompra.ant||'—'}${u.recompra.data?' · recompra em '+dBR(u.recompra.data):''}`:'')}
function mtag(u){return u.marca?`<span class="mk" title="${esc(mtagT(u))}">${u.marca==='RECOMPRA'?'RECOMPRA':'TRANSF. ASSISTIDA'}</span>`:''}
function ttag(u){const t=TRAT.get(u.ch);if(!t)return '';const s=tratSit(u);const c=s==='Corrigida, mas o alerta continua'?'volta':t.status;return `<span class="tt ${c}" title="${esc(s+(t.nota?' · '+t.nota:'')+' · '+t.por)}">${esc(s==='Corrigida, mas o alerta continua'?'corrigida?':TS[t.status][0].toLowerCase())}</span>`}
function linha(u,i){return `<div class="tr ${u.crit}${SELU===u?' sel':''}" style="top:${i*RH}px" onclick="TB.abre(${i})">
  <div class="emp" title="${esc(u.emp)}">${esc(u.emp)}</div><div class="un">${esc(u.un)}<span class="sub" title="${esc(u.andar+' · '+u.tip)}">${esc(u.andar.replace(' andar','').replace('Térreo','térreo'))} · ${esc(u.tip)}</span></div>
  <div title="${esc(u.alTxt.join(' · '))}"><span class="cr ${u.crit}">${u.crit}</span>${ttag(u)}<span class="sub">${u.marca?`<b class="mkt" title="${esc(mtagT(u))}">${u.marca==='RECOMPRA'?'RECOMPRA':'TRANSF. ASSISTIDA'}</b> · `:''}${esc(u.alTxt[0]||(u.crit==='ESTOQUE'?'à venda no Anapro':'sistemas batem'))}${u.alTxt.length>1?' (+'+(u.alTxt.length-1)+')':''}</span></div>
  <div>${plA(u.a_grupo)}</div><div title="${esc(u.a_cliente)}">${esc(u.a_cliente||'')}</div>
  <div title="${esc(u.e_finalidade||'')}">${plE(u.e_situacao)}${(u.e_n_vig||0)>1?' <span class="pl d">'+u.e_n_vig+'×</span>':''}<span class="sub">${esc(u.e_finalidade||'')}</span></div><div>${u.e_num_venda?esc(u.e_num_venda)+'<span class="sub">'+dBR(u.e_data_venda)+'</span>':''}</div><div title="${esc(u.e_cliente)}">${esc(u.e_cliente||'')}</div>
  <div>${plM(u.m_situacao)}<span class="sub" title="${esc(u.m_sintese)}">${esc(u.m_sintese||'')}</span></div><div title="${esc(u.m_cliente)}">${esc(u.m_cliente||'')}</div>
  <div class="cl ${clsCli(u.cli)}" title="${esc(u.cli)}">${esc(u.cli)}</div>
  </div>`}
function desenha(){if(TAB!=='un')return;const tb=$('#tb');$('#sp').style.height=(F.length*RH)+'px';
  if(!F.length){tb.querySelectorAll('.tr').forEach(e=>e.remove());if(!tb.querySelector('.vz'))tb.insertAdjacentHTML('beforeend','<div class="vz"><h4>Nenhuma unidade com esses filtros</h4><p>Tire algum filtro à esquerda ou limpe todos.</p><button class="btn" onclick="TB.limpa()">Limpar filtros</button></div>');return}
  tb.querySelector('.vz')?.remove();
  const a=Math.max(0,Math.floor(tb.scrollTop/RH)-10),b=Math.min(F.length,a+Math.ceil(tb.clientHeight/RH)+20);
  tb.querySelectorAll('.tr').forEach(e=>e.remove());let h='';for(let i=a;i<b;i++)h+=linha(F[i],i);tb.insertAdjacentHTML('beforeend',h)}

/* ------------------------------------------------ ficha da unidade */
let SELU=null,SELI=-1;
const LBL_CMP={ae:'Anapro × 118',em:'118 × movfin',am:'Anapro × movfin'};
function navDr(d){if(SELI<0)return;const i=SELI+d;if(i<0||i>=F.length)return;abre(i);const tb=$('#tb');if(i*RH<tb.scrollTop||i*RH>tb.scrollTop+tb.clientHeight-RH)tb.scrollTop=Math.max(0,i*RH-tb.clientHeight/2)}
function blocoTrat(u){const t=TRAT.get(u.ch),s=tratSit(u),pode=PODE_TRAT();
  if(!u.pend&&!t)return '';
  return `<div class="trt"><h5>Tratativa · ${esc(s)}</h5>
   ${pode?`<div class="tsb">${Object.entries(TS).map(([k,[l,c]])=>`<button class="${t&&t.status===k?'on':''}" style="--c:${c}" onclick="TB.marcaTrat('${k}')">${l}</button>`).join('')}${t?`<button onclick="TB.marcaTrat(null)" title="volta a pendente">Reabrir</button>`:''}</div>
   <textarea id="tnota" placeholder="O que foi feito ou por que (ex.: venda cancelada no 118 em 25/11, chamado 1234)">${esc(t?t.nota||'':'')}</textarea>
   <div class="row" style="justify-content:flex-end"><button class="btn sm" style="flex:none" onclick="TB.marcaTrat(${t?`'${t.status}'`:`'em_tratativa'`})">Salvar nota</button></div>`:`<p class="note">${t?esc(TS[t.status][0])+(t.nota?': '+esc(t.nota):''):'Sem tratativa registrada.'}</p>`}
   <div class="lg2" id="tlog">${t?`Último registro: ${esc(t.por)} em ${esc(dBR(t.em.slice(0,10))+' '+t.em.slice(11))}`:''}</div></div>`}
async function marcaTrat(st){const u=SELU;if(!u)return;const nota=$('#tnota')?$('#tnota').value:'';
  try{const r=await rpc('tab_tratativa_salvar',{p_emp:u.emp,p_un:u.un,p_status:st,p_nota:nota});
    if(st)TRAT.set(u.ch,{status:st,nota:nota.trim(),por:r.por,em:r.em});else TRAT.delete(u.ch);
    u.fv[TI]=tratSit(u);delete ALLV.trat;toast(st?'<b>Tratativa salva:</b> '+esc(TS[st][0]):'<b>Reaberta</b>');
    const i=SELI;filtra();facetas();chips();render();const j=F.indexOf(u);if(j>=0)abre(j);else{abre(Math.min(i,F.length-1))}}
  catch(e){toast(esc(msgErro(e)),1)}}
async function abre(i){const u=F[i];if(!u){fechaDr();return}SELU=u;SELI=i;desenha();
  $('#drt').textContent=u.emp+' · '+u.un;$('#drs').innerHTML=`${i+1} de ${fmt(F.length)} na seleção · presente em: ${esc(u.presenca||'—')}${u.marca?' · '+mtag(u):''}${u.mesmaVenda?' · <span title="o movfin está ligado à venda ativa do 118 pelo contrato">mesma venda no 118 e no movfin</span>':''}${u.obs_vinculo?' · vínculo: '+esc(u.obs_vinculo):''}`;
  const dl=o=>'<dl>'+o.filter(x=>x[1]!==null&&x[1]!==undefined&&x[1]!=='').map(([k,v])=>`<dt>${k}</dt><dd>${esc(v)}</dd>`).join('')+'</dl>';
  $('#drb').innerHTML=`${u.al.length?u.al.map(([n,c,d])=>`<div class="al ${n}"><span class="cr ${n}" title="${esc(NIVD[n].join(' '))}">${n}</span><div class="tx"><b>${esc(AL[c][1])}</b>${d?`<small>${esc(d)}</small>`:''}<small>${esc(AL[c][2])}</small><small><em>O que fazer:</em> ${esc(AL[c][3])}</small></div></div>`).join(''):`<div class="al CONFORME"><span class="cr ${u.crit}">${u.crit}</span><div class="tx">${u.crit==='CONFORME'?'Sem divergência entre os sistemas.':u.presenca==='Só no cadastro'?'Unidade só existe no cadastro de empreendimentos, sem venda: nada para conferir.':'Unidade em estoque: só existe no Anapro e não tem venda, nada para conferir.'}</div></div>`}
  ${blocoTrat(u)}
  <div class="cad">${[['Bloco',u.blocoT],['Andar',u.andar],['Final',u.final],['Tipo',u.c_tipo],['Tipologia',u.c_tipologia],['Especial',u.c_especial],['Área',u.c_area?u.c_area+' m²':''],['Cat. uso',u.c_cat_uso],['Classificação',u.c_classif],['Região',u.c_regiao],['Entrega',u.c_entrega],['% obra',u.c_obra],['Endereço',u.c_endereco]].filter(x=>x[1]).map(([k,v])=>`<div><span>${k}</span><b>${esc(v)}</b></div>`).join('')}${u.c_n?'':'<div class="fora">Unidade fora do cadastro de empreendimentos</div>'}</div>
  <div class="c3">
   <div class="sc" style="border-top-color:#C98088"><h5 style="color:var(--tb-vinho)">Anapro</h5>${u.a_n?dl([['Status',u.a_status],['Estágio',u.a_estagio],['Cliente',u.a_cliente],['Data venda',u.a_data_venda],['Preço venda',u.a_preco_venda],['Classificação',u.a_classif],['Tipologia',u.a_tipologia],['Equipe',u.a_equipe],['Corretor',u.a_corretor],['Linhas',u.a_n>1?u.a_n+' (duplicada)':null]]):'<p class="note">Unidade não existe no Anapro.</p>'}</div>
   <div class="sc" style="border-top-color:var(--tb-vinho)"><h5 style="color:var(--tb-vinho)">118 · UAU</h5>${u.e_n_reg?dl([['Situação',u.e_situacao],['Venda de referência',u.e_num_venda?u.e_num_venda+' · '+dBR(u.e_data_venda):''],['Status da venda',u.e_status_venda],['Finalidade',u.e_finalidade],['Escritura',u.e_status_escritura],['Cliente',u.e_cliente],['CPF',u.e_cpf],['Valor venda',u.e_valor_venda],['Tipo',u.e_tipo_venda],['Carteira',u.e_carteira],['Contrato',u.e_contrato],['Vendas no 118',`${u.e_n_reg} (ativas: ${u.e_n_vig||0})`],['Ativas',u.e_vendas_vigentes]]):'<p class="note">Sem nenhuma venda no 118.</p>'}</div>
   <div class="sc" style="border-top-color:var(--tb-info)"><h5 style="color:var(--tb-info)">Movfin · repasse</h5>${u.m_n?dl([['Situação',u.m_situacao],['Fase',u.m_fase],['Síntese',u.m_sintese],['Data status',u.m_data_status],['Cliente',u.m_cliente],['CPF',u.m_cpf],['2º comprador',u.m_segundo],['Banco',u.m_banco],['Contrato CRM',u.m_contrato_crm+(u.m_via_contrato?' (mesmo do 118)':' (≠ venda do 118)')],['Contrato financ.',u.m_contrato_fin],['Minuta',u.m_data_minuta],['Retirada',u.m_data_retirada],['Registros',u.m_n]]):'<p class="note">Sem registro no movfin.</p>'}</div>
  </div>
  <div class="cmp"><h5>Comprador nos três sistemas · conclusão: <span class="cl ${clsCli(u.cli)}">${esc(u.cli)}</span></h5>
   <table>${Object.entries(u.cmp).map(([k,v])=>`<tr><td style="width:150px">${LBL_CMP[k]}</td><td><b>${esc(v||'sem nome para comparar')}</b></td></tr>`).join('')||'<tr><td>Só um sistema tem cliente atual: não há o que comparar.</td></tr>'}</table>
   <p class="note">${u.m_segundo?'2º comprador no movfin: <b>'+esc(u.m_segundo)+'</b>. ':''}Compara só o cliente atual de cada sistema: Anapro vendida/em aprovação, 118 com venda não cancelada, movfin fora de distrato. CPF decide entre 118 e movfin. "Igual (grafia)" = uma letra de diferença; "Nome ampliado" = um nome contém o outro inteiro (ex.: casou e ganhou um SILVA); "Nome alterado" = mesmo 1º nome e mais um nome em comum.</p></div>
  <div class="raw" id="raw"><p class="note">Carregando linhas originais…</p></div>`;
  $('#dr').classList.add('on');
  if(TRAT.get(u.ch))rpc('tab_tratativa_log',{p_emp:u.emp,p_un:u.un}).then(L=>{if(SELU!==u||!L.length)return;$('#tlog').innerHTML='Histórico: '+L.slice(0,6).map(x=>`${esc(x.em)} · ${esc(x.por.split('@')[0])} · ${esc(TS[x.status]?TS[x.status][0]:x.status)}${x.nota?' — '+esc(x.nota):''}`).join('<br>')}).catch(()=>{});
  try{const d=await rpc('tab_detalhe',{p_emp:u.emp,p_un:u.un});if(SELU!==u)return;
    const rot=f=>Object.fromEntries((INFO.colunas[f]||[]).map(([c,r])=>[c,r]));
    const bloco=(f,t,L)=>{const R=rot(f);return `<details ${L.length?'open':''}><summary>${t} · ${L.length} linha(s)</summary>${L.map(o=>`<div class="tb-kv"><h6>linha ${o.linha} da planilha${o.vinculo?' · vínculo: '+esc(o.vinculo):''}</h6>${Object.keys(R).filter(c=>o[c]!==null&&String(o[c]).trim()!=='').map(c=>`<div>${esc(R[c])}</div><div>${esc(o[c])}</div>`).join('')}</div>`).join('')}</details>`};
    $('#raw').innerHTML='<h5 style="font-size:10.5px;letter-spacing:.1em;text-transform:uppercase;color:var(--tb-graf);margin-bottom:4px">Linhas originais (como vieram das planilhas)</h5>'+bloco('anapro','Anapro',d.anapro)+bloco('erp118','118 · UAU (todas as vendas da unidade)',d.erp118)+bloco('movfin','Movfin · movimentação financeira',d.movfin)+bloco('cadastro','Cadastro de empreendimentos',d.cadastro||[])}
  catch(e){$('#raw').innerHTML='<p class="note">Não foi possível ler as linhas originais: '+esc(msgErro(e))+'</p>'}}
function fechaDr(){$('#dr').classList.remove('on');SELU=null;SELI=-1;desenha()}

/* ------------------------------------------------ relatório da seleção */
function cruz(rows,fr,fc,ordC){const C=new Map(),R=new Map();for(const u of rows){const r=fr(u),c=fc(u);R.set(r,(R.get(r)||0)+1);if(!C.has(c))C.set(c,0);C.set(c,C.get(c)+1)}
  const cols=[...C.keys()].sort(ordC||((a,b)=>C.get(b)-C.get(a)));const rr=[...R.keys()].sort((a,b)=>R.get(b)-R.get(a));
  const m=new Map();for(const u of rows){const k=fr(u)+'\u0001'+fc(u);m.set(k,(m.get(k)||0)+1)}return {cols,rr,R,C,get:(r,c)=>m.get(r+'\u0001'+c)||0}}
function tabCruz(t,x,lim){const rr=lim?x.rr.slice(0,lim):x.rr;const tot=[...x.R.values()].reduce((a,b)=>a+b,0);
  return `<div class="rs"><h4>${t}</h4><table class="rt"><thead><tr><th></th>${x.cols.map(c=>`<th>${esc(c)}</th>`).join('')}<th>Total</th></tr></thead><tbody>
   ${rr.map(r=>`<tr><td>${esc(r)}</td>${x.cols.map(c=>{const v=x.get(r,c);return `<td>${v?fmt(v):'0'}</td>`}).join('')}<td><b>${fmt(x.R.get(r))}</b><small>${pc(x.R.get(r),tot)}</small></td></tr>`).join('')}
   ${lim&&x.rr.length>lim?`<tr><td colspan="${x.cols.length+2}" class="note">… e mais ${x.rr.length-lim} linhas (completo no Excel)</td></tr>`:''}
   <tr class="tot"><td>Total</td>${x.cols.map(c=>`<td>${fmt(x.C.get(c))}</td>`).join('')}<td>${fmt(tot)}</td></tr></tbody></table></div>`}
function descFiltro(){const p=[];if(VATUAL)p.push('visão '+VATUAL);for(const [k,t] of FAC){const s=SEL[k];if(!s||!s.size)continue;const all=valoresFac(k);if(s.size>6&&s.size>all.length/2){const fora=all.filter(v=>!s.has(v));p.push(`${t}: todos menos ${fora.join(', ')||'nenhum'}`)}else p.push(`${t}: ${[...s].join(', ')}`)}
  if(PER.de||PER.ate)p.push(`período (${REFTX[PER.ref]}): ${dBR(PER.de)||'…'} a ${dBR(PER.ate)||'…'}`);if(Q)p.push('busca: '+QTXT);if(SELD)p.push('somente '+QD);return p.length?p.join(' · '):'Todas as unidades (sem filtro)'}
function leitura(){const n=F.length,L=contaNiv(F);const ac=new Map();for(const u of F)for(const a of u.al)ac.set(a[1],(ac.get(a[1])||0)+1);
  const t=[...ac].sort((a,b)=>b[1]-a[1]).slice(0,3).map(([c,q])=>`${AL[c][1]} (${fmt(q)})`);const ab=F.filter(u=>TRAT_ABERTA.has(tratSit(u))).length;
  return `<b>Leitura:</b> ${fmt(n)} unidades; ${fmt(L['CRÍTICO'])} críticas (${pc(L['CRÍTICO'],n,1)}), ${fmt(L.ALTO)} altas e ${fmt(L['MÉDIO'])} de atenção; conformidade de ${pc(L.CONFORME,n-L.ESTOQUE,1)} nas unidades conferíveis. ${t.length?'Alertas mais frequentes: '+t.join('; ')+'. ':''}${fmt(ab)} pendências sem tratativa registrada.`}
function htmlRelatorio(imp){const n=F.length,c=f=>F.filter(f).length;
  const oc=(a,b)=>(ORD[a]??9)-(ORD[b]??9);
  const k=[['CRÍTICO','Críticas'],['ALTO','Altas'],['MÉDIO','Médias'],['BAIXO','Baixas'],['CONFORME','Conformes']].map(([nv,t])=>[COR[nv],c(u=>u.crit===nv),t]).concat([[COR['CRÍTICO'],c(u=>u.cli==='DIFERENTE'),'Cliente diferente']]);
  const al=new Map();for(const u of F)for(const [nv,cc] of u.al)al.set(cc,(al.get(cc)||0)+1);
  const alL=[...al.entries()].sort((a,b)=>ORD[AL[a[0]][0]]-ORD[AL[b[0]][0]]||b[1]-a[1]);
  const cab=t=>imp?`<div class="ph"><img src="assets/logos/metrocasa.png"><h2>${t}</h2><div>Inventário de Unidades · ${esc(new Date().toLocaleString('pt-BR'))}<br>Operações — Pedro Aquino</div></div>`:'';
  const p1=`${cab('Relatório da seleção')}<p class="note" style="margin:0 0 8px"><b>Seleção:</b> ${esc(descFiltro())} · <b>${fmt(n)} unidades</b> · bases: ${esc(baseTxt())}</p>
   <p class="leit">${leitura()}</p>
   <div class="rk">${k.map(([cl,v,t])=>`<div class="k" style="--c:${cl}"><b>${fmt(v)}<small>${pc(v,n,1)}</small></b><span>${t}</span></div>`).join('')}</div>
   <div class="rg"><div class="rs"><h4>Alertas</h4><table class="rt"><thead><tr><th>Alerta</th><th>Nível</th><th>Unidades</th></tr></thead><tbody>${alL.map(([cc,v])=>{const [nv,t]=AL[cc];return `<tr><td>${esc(t)}<br><small style="margin:0">${esc(AL[cc][3])}</small></td><td><span class="cr ${nv}">${nv}</span></td><td><b>${fmt(v)}</b><small>${pc(v,n)}</small></td></tr>`}).join('')||'<tr><td colspan="3">Nenhum alerta.</td></tr>'}</tbody></table></div>
   ${tabCruz('Tratativa × gravidade',cruz(F.filter(u=>u.pend||TRAT.get(u.ch)),u=>tratSit(u),u=>u.crit,oc))}</div>`;
  const p12=`<div class="rg" style="margin-top:14px">${tabCruz('Status Anapro × situação 118',cruz(F,u=>u.ag,u=>u.es))}${tabCruz('Situação 118 × situação movfin',cruz(F,u=>u.es,u=>u.ms))}</div>
   <div class="rg" style="margin-top:14px">${tabCruz('Mesmo comprador? × gravidade',cruz(F,u=>u.cli,u=>u.crit,oc))}${tabCruz('Tipologia × gravidade',cruz(F,u=>u.tip,u=>u.crit,oc))}</div>`;
  const p15=`<div class="rg" style="margin-top:14px">${tabCruz('Região × gravidade',cruz(F,u=>u.c_regiao||'—',u=>u.crit,oc))}${tabCruz('Andar × gravidade',cruz(F,u=>u.andar,u=>u.crit,oc),imp?30:60)}</div>`;
  const p2=`${cab('Por empreendimento')}${tabCruz('Empreendimento × gravidade',cruz(F,u=>u.emp,u=>u.crit,oc),imp?38:200)}`;
  return imp?`<div class="pg">${p1}</div><div class="pg">${cab('Cruzamentos')}${p12}</div><div class="pg">${cab('Região e andar')}${p15}</div><div class="pg">${p2}</div>`:p1+p12+p15+'<div style="height:14px"></div>'+p2}
const baseTxt=()=>['anapro','erp118','movfin','cadastro'].map(f=>{const c=(INFO.cargas||[]).find(x=>x.fonte===f&&x.status==='ativa');return `${{anapro:'Anapro',erp118:'118',movfin:'movfin',cadastro:'cadastro'}[f]} ${c?c.em:'—'}`}).join(' · ');
function abreRelatorio(){abreMd('Relatório da seleção',`<button class="btn sec sm" onclick="TB.imprime()">Imprimir / PDF</button> <button class="btn sm" onclick="TB.exporta()">Exportar Excel</button>`,htmlRelatorio(false))}
function imprime(){$('#prt').innerHTML=htmlRelatorio(true);setTimeout(()=>{document.body.classList.add('tb-prt');window.print();document.body.classList.remove('tb-prt')},300)}
function abreMd(t,a,h,peq){$('#mdt').textContent=t;$('#mda').innerHTML=a||'';$('#mdb').innerHTML=h;$('#mdx').classList.toggle('p',!!peq);$('#mb').classList.add('on')}
function fechaMd(){$('#mb').classList.remove('on')}
function ajuda(){abreMd('Como ler o Inventário','',`<div class="rg"><div>
  <p class="leit">Uma linha por unidade, juntando <b>Anapro</b> (estoque comercial), <b>118 · UAU</b> (vendas) e <b>movfin</b> (movimentação financeira: repasse), mais o cadastro de empreendimentos. Cada unidade recebe a gravidade do seu alerta mais grave. <b>Venda ativa</b> no 118 = venda Normal ou Quitada.</p>
  <table class="rt"><thead><tr><th>Nível</th><th style="text-align:left">Quer dizer</th></tr></thead><tbody>
  ${NIV.map(n=>`<tr><td><span class="cr ${n}">${n}</span></td><td style="text-align:left">${esc(NIVD[n][0])} <b>${esc(NIVD[n][1])}</b></td></tr>`).join('')}</tbody></table>
  <p class="note"><b>Tratativa</b> é a camada de trabalho: marque na ficha da unidade se está em tratativa, corrigida, falso positivo ou aceita. As planilhas não mudam. Se uma unidade marcada como corrigida continuar com alerta depois da próxima atualização das bases, ela volta como "corrigida, mas o alerta continua".</p>
  <p class="note"><b>Vagas e lojas</b> ficam fora do inventário (não entram em nenhuma contagem, tela, relatório ou Excel).</p>
  <p class="note"><b>Atalhos:</b> / busca · ↑ ↓ navegam entre unidades com a ficha aberta · Esc fecha.</p></div>
  <div><h4 style="font-family:'Space Grotesk';margin-bottom:6px">Alertas, do mais grave ao mais leve</h4><table class="rt"><tbody>${Object.values(AL).sort((x,y)=>ORD[x[0]]-ORD[y[0]]).map(([n,t,s,a])=>`<tr><td style="text-align:left"><span class="cr ${n}">${n}</span> <b>${esc(t)}</b><br><span style="color:var(--tb-graf)">${esc(s)}</span><br><em style="font-style:normal">O que fazer:</em> ${esc(a)}</td></tr>`).join('')}</tbody></table></div></div>`)}

/* ------------------------------------------------ overview do inventário (PDF executivo, todas as unidades, sem vagas e lojas) */
/* visão macro (só no overview, pedido do Pedro 10/12): se algum sistema confirma a venda, a unidade está vendida;
   o que fica de fora vira "a verificar". As telas do inventário continuam com os alertas detalhados. */
const POSC=[['Vendida','#5C0A10','confirmada nos sistemas ou venda recente'],
 ['Em aprovação','#C98088','em aprovação no Anapro, proposta na planilha'],['Disponível','#C41420','à venda no Anapro'],['Venda suspensa','#E9C6C9','venda suspensa no Anapro'],
 ['Permuta','#6B6065','unidade de permuta no Anapro'],['Fora de venda','#A99FA3','fora de venda no Anapro, sem cliente'],['Liberar no Anapro','#D98B2B','sem venda ativa: distrato, outra unidade ou nada'],['A verificar','#922F39','unidade fora do Anapro']];
const VORI=[['V118','venda ativa no 118','normal ou quitada'],['VMOV','Anapro + movfin','com processo no movfin; 118 a lançar'],['VBV','venda na planilha de vendas','validada ou em andamento; 118 a lançar'],['VREC','venda recente no Anapro','até '+VS_DIAS+' dias: prazo normal de lançamento no 118'],['VFV','fora de venda com cliente','cliente no 118 e no movfin'],['V1X','venda ativa no 118','pré-venda ou finalidade em branco'],['VMAN','considerada vendida','decisão da Operações']];
const movAtivo=u=>!!u.m_n&&u.m_situacao!=='DISTRATO';
/* base de vendas (planilha, base.mv_vendas) cruzada no banco por tab_vendas_cruz, só para vendida/em aprovação no Anapro sem 118:
   [emp, un, 'tipo|origem|estágio' da mesma unidade, 'EMP UNID' de venda validada do mesmo cliente em outra unidade,
    'nº · status · finalidade · cliente' de venda Normal/Quitado no 118 com finalidade que o inventário não conta] */
let VCZ=null,VCZ_EM=0,VCZ_P=null;
function carregaCruz(forca){if(VCZ_P&&!forca&&Date.now()-VCZ_EM<15*60e3)return VCZ_P;
  VCZ_P=rpc('tab_vendas_cruz').then(R=>{VCZ=new Map(R.map(([e,un,m,o,a])=>{const x=(m||'').split('|');return [e+' · '+un,{t:m?x[0]:null,org:m?x[1]:null,est:m?x[2]:null,outra:o||null,a118:a||null}]}));VCZ_EM=Date.now();return VCZ})
    .catch(()=>{VCZ_P=null;return VCZ});return VCZ_P}
const vRecente=u=>{const a=u.dt.a;if(!a)return false;if(CORTE&&a>CORTE)return true;const d=dias(a);return d!==null&&d<=VS_DIAS};
/* vendida por decisão da Operações (unidade sem venda em nenhum sistema) */
const VEND_MAN=new Map([['CAPAO REDONDO · U-0001','pedido do Pedro 10/12/2026: só no cadastro, considerar vendida']]);
function posMac(u){const g=u.a_grupo||'',s=(u.a_status||'').trim().toUpperCase();
  if(u.e_travada)return 'V118';if(VEND_MAN.has(u.ch))return 'VMAN';if(u.fvCli)return 'VFV';
  if(/VENDIDA|EM PROCESSO/.test(g)){const ap=/EM PROCESSO/.test(g);const z=VCZ&&VCZ.get(u.ch);
    /* Pedro, 10/12/2026: o que está ativo no 118 é vendido, qualquer que seja a finalidade; o que não tem nada vai para liberar */
    if(z&&z.a118)return 'V1X';if(movAtivo(u))return 'VMOV';
    if(z&&z.t==='venda'&&(z.org==='atual'||(!(+u.e_n_reg)&&u.m_situacao!=='DISTRATO')))return 'VBV';
    if(!ap&&vRecente(u))return 'VREC';
    if(VCZ&&z){if(!z.t&&z.outra)return 'VPR';if(ap&&z.t&&z.t!=='descartada')return 'APR';if(!ap&&z.t==='pre_venda'&&z.org==='atual')return 'VBV';if(z.t==='descartada')return 'VDS';if(ap)return 'VER'}
    if(!ap&&((+u.e_n_reg)||u.m_situacao==='DISTRATO'))return 'VDIS';
    return ap?'APR':'VER'}
  if(s==='DISPONÍVEL')return 'DISP';if(s==='VENDA SUSPENSA')return 'SUSP';if(/PERMUTA/.test(g))return 'PERM';if(/BLOQUEADA/.test(g))return 'FORA';return 'SEM'}
const MACN={V118:'Vendida',V1X:'Vendida',VMOV:'Vendida',VBV:'Vendida',VREC:'Vendida',VFV:'Vendida',APR:'Em aprovação',VPR:'Liberar no Anapro',VDIS:'Liberar no Anapro',VDS:'Liberar no Anapro',VMAN:'Vendida',DISP:'Disponível',SUSP:'Venda suspensa',PERM:'Permuta',FORA:'Fora de venda',VER:'Liberar no Anapro',SEM:'A verificar'};
const posCom=u=>MACN[posMac(u)];
/* problemas macro: cada unidade entra no primeiro que bater */
const MACP=[
 ['DUP','Risco de venda em duplicidade','Venda ativa no 118 e a unidade à venda ou fora do Anapro, ou duas vendas ativas no 118.','Bloquear a unidade no Anapro ou cancelar no 118 a venda que não vale.',u=>u.alC.some(c=>c==='TD'||c==='TF'||c==='VV')],
 ['VER','Venda que só existe no Anapro','O Anapro segura a unidade mas não há venda ativa no 118 nem no movfin: a venda foi distratada, a proposta foi descartada, o cliente comprou outra unidade, ou nenhum sistema tem a venda (vendida há mais de '+VS_DIAS+' dias ou em aprovação sem proposta).','Liberar a unidade no Anapro, ou lançar a venda no 118.',u=>['VER','VPR','VDIS','VDS'].includes(posMac(u))],
 ['DIV','118 e movfin não batem','Venda cancelada no 118 com repasse ativo, distrato no movfin com venda ativa no 118, distrato pendente com a unidade à venda, venda antiga esquecida ou permuta com venda não confirmada.','Acertar o 118 ou o movfin para contarem a mesma história.',u=>u.alC.some(c=>['DV','VA','DP','TM'].includes(c))||(u.alC.includes('RC')&&posCom(u)!=='Vendida')],
 ['CLI','Comprador diferente','O comprador não é a mesma pessoa entre os sistemas e não dá para confirmar que é a mesma venda (recompra e transferência assistida não entram).','Conferir o contrato e corrigir o sistema que está errado.',u=>u.alC.some(c=>c==='CD'||c==='NC')],
 ['CAD','Cadastro ou processo incompleto','Unidade fora do Anapro, ou venda CEF ativa no 118 sem processo no movfin.','Incluir a unidade no Anapro ou abrir o processo no movfin.',u=>posMac(u)==='SEM'||u.alC.some(c=>c==='CF'||c==='CS')]];
const probMac=u=>{for(const p of MACP)if(p[4](u))return p[0];return null};
/* relação fechada: cada unidade em uma só linha (posição) e uma só coluna (situação); linhas e colunas somam o total */
const SITS=['Sem diferença','Só diferença de prazo','Com problema'];
const sitMac=u=>posMac(u)==='VMAN'?'Sem diferença':probMac(u)?'Com problema':(u.al.length?'Só diferença de prazo':'Sem diferença');
const SUBN={V118:'Venda ativa no 118',VMOV:'Anapro + movfin (118 a lançar)',VBV:'Venda na planilha de vendas, validada ou em andamento (118 a lançar)',VREC:'Venda recente no Anapro (até '+VS_DIAS+' dias)',VFV:'Fora de venda com cliente no 118 e movfin',V1X:'Venda ativa no 118 como pré-venda ou finalidade em branco',VMAN:'Considerada vendida por decisão da Operações',
 DISP:'Disponível',SUSP:'Venda suspensa',PERM:'Permuta',APR:'Em aprovação com proposta na base de vendas',FORA:'Fora de venda',VER:'Sem venda em nenhum outro sistema',VPR:'Cliente comprou outra unidade',VDIS:'Venda distratada no 118 ou no movfin',VDS:'Proposta descartada na planilha de vendas',SEM:'Fora do Anapro'};
const GRPS=[['Vendida',['V118','V1X','VMOV','VBV','VREC','VFV','VMAN']],['Estoque à venda',['DISP','SUSP']],['Permuta',['PERM']],['Em aprovação',['APR']],['Fora de venda',['FORA']],['Liberar no Anapro',['VPR','VDIS','VDS','VER']],['A verificar',['SEM']]];
function relFechada(A){const PM=new Map(A.map(u=>[u,posMac(u)])),SM=new Map(A.map(u=>[u,sitMac(u)]));
  const lin=(rot,nv,F)=>[rot,nv,F.length,...SITS.map(x=>F.filter(u=>SM.get(u)===x).length)];const L=[];
  for(const [g,cs] of GRPS){L.push(lin(g,0,A.filter(u=>cs.includes(PM.get(u)))));if(cs.length>1)for(const c of cs){const F=A.filter(u=>PM.get(u)===c);if(F.length)L.push(lin(SUBN[c],1,F))}}
  L.push(lin('Total',2,A));
  const soma=L.filter(r=>r[1]===0).reduce((a,r)=>a+r[2],0);if(soma!==A.length)throw new Error('relação não fecha: '+soma+' x '+A.length);
  return L}
const tipoV=u=>u.e_travada?u.e_tipo_venda:(/CEF/i.test(u.a_classif||'')?'CEF':/DIRET/i.test(u.a_classif||'')?'DIRETO':u.e_tipo_venda);
const curtoEmp=e=>String(e).replace(/^CLUBE /,'Cl. ').replace(/^VIVA /,'V. ').replace(/^PRIME /,'P. ').replace(/^ESTACAO /,'Est. ').replace(/ - MODULO /,' · Mód. ');
function htmlOverview(){
  const A=U,n=A.length,LOGO=new URL('assets/logos/metrocasa.png',location.href).href;
  const conta=(F,f)=>{const m=new Map();for(const u of F){const k=f(u);m.set(k,(m.get(k)||0)+1)}return m};
  const vq=(q,b,d)=>`${fmt(q)}<small>${pc(q,b,d??0)}</small>`;
  const PM=new Map(A.map(u=>[u,posMac(u)])),PB=new Map(A.map(u=>[u,probMac(u)]));
  const P=conta(A,posCom),pq=k=>P.get(k)||0,PO=conta(A,u=>PM.get(u)),po=k=>PO.get(k)||0;
  const vend=pq('Vendida'),disp=pq('Disponível'),susp=pq('Venda suspensa'),est=disp+susp,perm=pq('Permuta'),apr=pq('Em aprovação'),fora=pq('Fora de venda'),lib=pq('Liberar no Anapro'),ver=pq('A verificar');
  const PBc=conta(A.filter(u=>PB.get(u)),u=>PB.get(u)),pb=k=>PBc.get(k)||0,nProb=A.filter(u=>PB.get(u)).length,nOk=n-nProb;
  const emps=new Set(A.map(u=>u.emp)).size,data=String(INFO.reconstruido_em||'').slice(0,10);
  const bases=baseTxt();
  const kpi=(v,p,c,r,cr)=>`<div class="kpi${cr?' crit':''}"><div class="kn">${v}${p?`<small>${p}</small>`:''}</div><div class="kc">${c}</div><div class="kr">${r}</div></div>`;
  const pages=[];
  const folha=(sec,tit,corpo)=>pages.push([sec,tit,corpo]);
  // posição por grupo (região, tipologia, entrega)
  const GCOL=[['Vendidas',u=>posCom(u)==='Vendida'],['Estoque',u=>/Disponível|Venda suspensa/.test(posCom(u))],['Permuta',u=>posCom(u)==='Permuta'],['Aprovação / fora de venda',u=>/Em aprovação|Fora de venda/.test(posCom(u))],['Liberar ou verificar',u=>/A verificar|Liberar no Anapro/.test(posCom(u))]];
  const tabGrupo=(rot,f,ord)=>{const G=new Map();for(const u of A){const k=f(u)||'—';if(!G.has(k))G.set(k,[]);G.get(k).push(u)}
    const ks=[...G.keys()].sort(ord||((a,b)=>G.get(b).length-G.get(a).length));
    return `<table class="t"><thead><tr><th class="rot">${rot}</th><th>Unidades<br><u>qtd · % do total</u></th>${GCOL.map(([t])=>`<th>${t}<br><u>qtd · % da linha</u></th>`).join('')}</tr></thead><tbody>
      ${ks.map(k=>{const F=G.get(k);return `<tr><th class="rot">${esc(k)}</th><td>${vq(F.length,n)}</td>${GCOL.map(([,f])=>{const q=F.filter(f).length;return `<td>${vq(q,F.length)}</td>`}).join('')}</tr>`}).join('')}
      <tr class="tot"><th class="rot">Total</th><td>${vq(n,n)}</td>${GCOL.map(([,f])=>{const q=A.filter(f).length;return `<td>${vq(q,n)}</td>`}).join('')}</tr></tbody></table>`};

  /* 1 · capa */
  const lmax=Math.max(...POSC.map(([k])=>pq(k)));
  const estE=[...conta(A.filter(u=>/Disponível|Venda suspensa/.test(posCom(u))),u=>u.emp)].sort((a,b)=>b[1]-a[1]);
  const totE=conta(A,u=>u.emp);
  const pTop=MACP.map(p=>[p[1],pb(p[0])]).sort((a,b)=>b[1]-a[1])[0]||['',0];
  folha('Inventário de unidades · posição '+data,'Como estão as nossas unidades',`
   <div class="capa"><h1>Inventário de Unidades</h1>
    <div class="totb"><div class="tn">${fmt(n)}<small>unidades no inventário</small></div><div class="te"><b>${emps} empreendimentos</b> · sem vagas e lojas · Anapro × 118 × movfin × base de vendas<br>
     = <b>${fmt(vend)}</b> vendidas + <b>${fmt(est)}</b> estoque + <b>${fmt(perm)}</b> permuta + <b>${fmt(apr+fora)}</b> aprovação/fora + <b>${fmt(lib)}</b> liberar no Anapro${ver?` + <b>${fmt(ver)}</b> a verificar`:''}</div></div></div>
   <div class="kpis k6">${kpi(fmt(vend),pc(vend,n),'confirmadas nos sistemas','Vendidas')}${kpi(fmt(est),pc(est,n,1),'disponível '+fmt(disp)+' · suspensa '+fmt(susp),'Estoque à venda')}${kpi(fmt(perm),pc(perm,n,1),'permuta no Anapro','Permuta')}${kpi(fmt(apr+fora),pc(apr+fora,n,1),'em aprovação '+fmt(apr)+' · fora de venda '+fmt(fora),'Aprovação e fora de venda')}${kpi(fmt(lib),pc(lib,n,1),'sem venda ativa em nenhum sistema','Liberar no Anapro',1)}${kpi(fmt(ver),pc(ver,n,1),'unidade fora do Anapro','A verificar',ver>0)}</div>
   <h3>Posição das unidades <span>visão macro: vale o que os sistemas confirmam</span></h3>
   <div class="stk">${POSC.filter(([k])=>pq(k)).map(([k,c])=>{const w=100*pq(k)/n;return `<i style="flex:${pq(k)};background:${c}">${w>=7?`<b>${fmt(pq(k))}</b> ${pc(pq(k),n)}`:''}</i>`}).join('')}</div>
   <table class="t pos"><thead><tr><th class="rot">Posição</th><th>Unidades<br><u>qtd · %</u></th><th class="l" style="width:30%"></th><th class="l">Critério</th></tr></thead><tbody>
    ${POSC.filter(([k])=>pq(k)).map(([k,c,d])=>`<tr><th class="rot"><i class="dot" style="background:${c}"></i>${k}</th><td>${vq(pq(k),n,1)}</td><td class="l"><div class="br"><i style="width:${(100*pq(k)/lmax).toFixed(1)}%;background:${c}"></i></div></td><td class="l nt">${d}</td></tr>`+(k==='Vendida'?VORI.filter(([o])=>o!=='V1X').map(([o,t,cr])=>`<tr class="sub"><th class="rot">· ${t}</th><td>${vq(o==='V118'?po(o)+po('V1X'):po(o),n,1)}</td><td></td><td class="l nt">${esc(o==='V118'?'normal ou quitada, qualquer finalidade':cr)}</td></tr>`).join(''):'')).join('')}
    <tr class="tot"><th class="rot">Total</th><td>${vq(n,n)}</td><td></td><td></td></tr></tbody></table>
   <div class="cols2"><div><h3>Onde está o estoque <span>7 empreendimentos com mais unidades à venda</span></h3>
    <table class="t"><thead><tr><th class="rot">Empreendimento</th><th>Estoque<br><u>qtd · % do estoque</u></th><th>Disponível</th><th>Suspensa</th><th>% das unid.<br><u>do empreend.</u></th></tr></thead><tbody>
    ${estE.slice(0,7).map(([e,q])=>{const F=A.filter(u=>u.emp===e);const d=F.filter(u=>posCom(u)==='Disponível').length;return `<tr><th class="rot">${esc(curtoEmp(e))}</th><td>${vq(q,est)}</td><td>${fmt(d)}</td><td>${fmt(q-d)}</td><td>${pc(q,totE.get(e))}</td></tr>`}).join('')}
    <tr class="tot"><th class="rot">7 maiores</th><td>${vq(estE.slice(0,7).reduce((a,b)=>a+b[1],0),est)}</td><td></td><td></td><td></td></tr></tbody></table></div>
    <div class="leit"><b>Leitura.</b> ${pc(vend,n)} das unidades estão vendidas e ${pc(nOk,n,1)} estão sem problema entre Anapro, 118 e movfin. O estoque está em ${fmt(estE.length)} empreendimentos; os 7 maiores concentram ${pc(estE.slice(0,7).reduce((a,b)=>a+b[1],0),est)} dele. ${nProb?`Das ${fmt(nProb)} unidades com problema, o principal é "${esc(pTop[0])}" (${fmt(pTop[1])}).`:'Nenhuma unidade com problema entre os sistemas.'}</div></div>`);

  /* 1b · relação fechada */
  const RF=relFechada(A),PR=[...conta(A,u=>u.presenca||'—')].sort((a,b)=>b[1]-a[1]);
  folha('Relação fechada · '+fmt(n)+' unidades','Cada unidade em uma só linha',`
   <h3>Do banco ao inventário</h3>
   <table class="t"><thead><tr><th class="rot">Unidades</th><th>Qtd</th></tr></thead><tbody>
    <tr><th class="rot">Unidades cruzadas (Anapro, 118, movfin e cadastro de empreendimentos)</th><td>${fmt(n+VAGAS_FORA)}</td></tr>
    <tr><th class="rot">(−) vagas e lojas</th><td>${fmt(VAGAS_FORA)}</td></tr>
    <tr class="tot"><th class="rot">(=) Unidades no inventário</th><td>${fmt(n)}</td></tr></tbody></table>
   <h3>Posição × situação entre os sistemas <span>linhas e colunas somam ${fmt(n)}</span></h3>
   <table class="t"><thead><tr><th class="rot">Posição</th><th>Unidades<br><u>qtd · % do total</u></th>${SITS.map(x=>`<th>${x}<br><u>qtd · % da linha</u></th>`).join('')}</tr></thead><tbody>
    ${RF.map(r=>`<tr class="${r[1]===1?'sub':r[1]===2?'tot':''}"><th class="rot">${r[1]===1?'· ':''}${esc(r[0])}</th><td>${vq(r[2],n,1)}</td>${[3,4,5].map(i=>`<td${i===5&&r[i]&&r[1]!==2?' class="cr"':''}>${vq(r[i],r[2],1)}</td>`).join('')}</tr>`).join('')}</tbody></table>
   <h3>Em quais sistemas a unidade aparece</h3>
   <table class="t"><thead><tr><th class="rot">Sistemas</th><th>Unidades<br><u>qtd · %</u></th></tr></thead><tbody>
    ${PR.map(([k,q])=>`<tr><th class="rot">${esc(k)}</th><td>${vq(q,n,1)}</td></tr>`).join('')}<tr class="tot"><th class="rot">Total</th><td>${vq(n,n)}</td></tr></tbody></table>
   <p class="nota">Cada unidade está em uma única posição e em uma única situação. Sem diferença = Anapro, 118 e movfin batem. Só diferença de prazo = o sistema ainda não acompanhou (venda recente não lançada no 118, Anapro em aprovação ou fora de venda com venda no 118). Base de vendas cruzada em ${VCZ_EM?new Date(VCZ_EM).toLocaleString('pt-BR').slice(0,17):'— (não carregou)'}. Com problema = algum dos problemas da última página. A relação unidade por unidade sai no botão "Baixar relação (Excel)" do overview.</p>`);

  /* 2 · carteira vendida */
  const V=A.filter(u=>posCom(u)==='Vendida'),nv=V.length,cef=V.filter(u=>tipoV(u)==='CEF').length,dir=V.filter(u=>tipoV(u)==='DIRETO').length;
  const ORDM=['FINALIZADO','ASSINADO / CARTÓRIO','EM REPASSE','DEMANDA FUTURA','NEGOCIAÇÃO','VENDA DIRETA','MIGRAÇÃO','DISTRATO','— sem movfin'];
  const MS=conta(V,u=>u.ms),msK=[...MS.keys()].sort((a,b)=>(ORDM.indexOf(a)+1||99)-(ORDM.indexOf(b)+1||99));
  const sit=u=>u.e_travada?(u.e_situacao||'—'):'— ainda não lançada no 118';
  const ST=conta(V,sit),stK=['VENDA VIGENTE','QUITADA','DISTRATO PENDENTE','RETOMADA'].filter(k=>ST.get(k)).concat([...ST.keys()].filter(k=>!['VENDA VIGENTE','QUITADA','DISTRATO PENDENTE','RETOMADA'].includes(k)));
  const ES=conta(V,u=>u.e_travada?(u.e_status_escritura||'— sem status'):'— ainda não lançada no 118'),esK=[...ES.keys()].sort((a,b)=>ES.get(b)-ES.get(a));
  const tipoCol=(F,lab)=>`<table class="t"><thead><tr><th class="rot">${lab}</th><th>Vendidas<br><u>qtd · %</u></th><th>CEF<br><u>qtd · % da linha</u></th><th>Direto<br><u>qtd · % da linha</u></th></tr></thead><tbody>
    ${F.map(([k,G])=>`<tr><th class="rot">${esc(k)}</th><td>${vq(G.length,nv)}</td><td>${vq(G.filter(u=>tipoV(u)==='CEF').length,G.length)}</td><td>${vq(G.filter(u=>tipoV(u)==='DIRETO').length,G.length)}</td></tr>`).join('')}
    <tr class="tot"><th class="rot">Total</th><td>${vq(nv,nv)}</td><td>${vq(cef,nv)}</td><td>${vq(dir,nv)}</td></tr></tbody></table>`;
  const rec=A.filter(u=>u.marca==='RECOMPRA').length,ta=A.filter(u=>u.marca==='TRANSFERÊNCIA ASSISTIDA').length;
  const emRep=V.filter(u=>/ASSINADO|EM REPASSE|DEMANDA FUTURA|NEGOCIAÇÃO/.test(u.ms)).length;
  folha('Carteira vendida · '+fmt(nv)+' unidades','Vendidas: situação no 118 e etapa do repasse',`
   <div class="kpis k5">${kpi(fmt(nv),pc(nv,n),'das unidades','Vendidas')}${kpi(fmt(ST.get('QUITADA')||0),pc(ST.get('QUITADA')||0,nv),'das vendidas','Quitadas')}${kpi(fmt(cef),pc(cef,nv),'das vendidas · direto '+fmt(dir),'Financiamento CEF')}${kpi(fmt(MS.get('FINALIZADO')||0),pc(MS.get('FINALIZADO')||0,nv),'repasse concluído no movfin','Finalizadas')}${kpi(fmt(emRep),pc(emRep,nv,1),'negociação → assinatura','Repasse em andamento')}</div>
   <h3>Etapa do repasse <span>movfin</span></h3>${tipoCol(msK.map(k=>[k,V.filter(u=>u.ms===k)]),'Etapa no movfin')}
   <div class="cols2"><div><h3>Situação no 118</h3>${tipoCol(stK.map(k=>[k,V.filter(u=>sit(u)===k)]),'Situação')}</div>
    <div><h3>Status da escritura no 118</h3><table class="t"><thead><tr><th class="rot">Escritura</th><th>Vendidas<br><u>qtd · %</u></th></tr></thead><tbody>${esK.map(k=>`<tr><th class="rot">${esc(k)}</th><td>${vq(ES.get(k),nv,1)}</td></tr>`).join('')}<tr class="tot"><th class="rot">Total</th><td>${vq(nv,nv)}</td></tr></tbody></table></div></div>
   <p class="nota">Vendida (visão macro) = venda ativa no 118 (normal ou quitada, inclusive distrato pendente ou retomada) · ou vendida/em aprovação no Anapro com processo no movfin · ou com venda na planilha de vendas (validada, ou proposta em andamento na base atual), sem distrato antigo · ou vendida no Anapro há até ${VS_DIAS} dias (prazo normal de lançamento no 118) · ou fora de venda no Anapro com cliente no 118 e no movfin · ou considerada vendida por decisão da Operações (CAPAO REDONDO U-0001, só no cadastro). CEF/direto pelo 118; sem venda no 118, pela classificação do Anapro. No inventário há ${fmt(rec)} unidades com recompra e ${fmt(ta)} com transferência assistida.</p>`);

  /* 3 · região, tipologia, entrega */
  folha('Distribuição','Região, tipologia e ano de entrega',`
   <h3>Por região</h3>${tabGrupo('Região',u=>u.c_regiao||'— sem cadastro')}
   <h3>Por tipologia</h3>${tabGrupo('Tipologia',u=>u.tip)}
   <h3>Por ano de entrega <span>pelo cadastro de empreendimentos</span></h3>${tabGrupo('Entrega',u=>{const a=anoEntrega(u.c_entrega);return a==='—'?'— sem data':a},(a,b)=>String(a).localeCompare(String(b)))}
   <p class="nota">% do total = participação no inventário; nas demais colunas, % da própria linha. Estoque = disponível + venda suspensa no Anapro, sem venda ativa no 118. Vendida inclui venda ativa no 118 (normal ou quitada) com qualquer finalidade, inclusive pré-venda e finalidade em branco. Liberar no Anapro = o Anapro segura a unidade sem venda ativa no 118 nem no movfin: venda distratada, proposta descartada, cliente em outra unidade ou nenhum sistema com a venda (há mais de ${VS_DIAS} dias ou em aprovação sem proposta). A verificar = unidade fora do Anapro.</p>`);

  /* 4 · por empreendimento */
  const E=[...conta(A,u=>u.emp).keys()].map(e=>{const F=A.filter(u=>u.emp===e),c=f=>F.filter(f).length;
    return {e,reg:(F.find(u=>u.c_regiao)||{}).c_regiao||'—',n:F.length,v:c(u=>posCom(u)==='Vendida'),s:c(u=>/Disponível|Venda suspensa/.test(posCom(u))),p:c(u=>posCom(u)==='Permuta'),
      o:c(u=>/Em aprovação|Fora de venda/.test(posCom(u))),x:c(u=>/A verificar|Liberar no Anapro/.test(posCom(u))),pr:c(u=>PB.get(u))}}).sort((a,b)=>b.s-a.s||b.n-a.n);
  const np=Math.ceil(E.length/46),POR=Math.ceil(E.length/np);
  for(let i=0;i<np;i++){const fat=E.slice(i*POR,(i+1)*POR),ult=i===np-1;
    folha('Por empreendimento'+(np>1?` · ${i+1} de ${np}`:''),'Unidades por empreendimento',`
     <table class="t emp"><thead><tr><th class="rot">Empreendimento</th><th>Região</th><th>Unid.</th><th>Vendidas<br><u>qtd · %</u></th><th>Estoque<br><u>qtd · %</u></th><th>Permuta<br><u>qtd · %</u></th><th>Aprovação /<br>fora de venda</th><th>Liberar ou<br>verificar</th><th>Com problema<br><u>qtd · %</u></th></tr></thead><tbody>
     ${fat.map(o=>`<tr><th class="rot">${esc(curtoEmp(o.e))}</th><td class="nt">${esc(String(o.reg).replace('ZONA ','Z. '))}</td><td>${fmt(o.n)}</td><td>${vq(o.v,o.n)}</td><td${o.s?' class="hl"':''}>${vq(o.s,o.n)}</td><td>${vq(o.p,o.n)}</td><td>${fmt(o.o)}</td><td${o.x?' class="cr"':''}>${fmt(o.x)}</td><td${o.pr?' class="cr"':''}>${vq(o.pr,o.n)}</td></tr>`).join('')}
     ${ult?`<tr class="tot"><th class="rot">Total · ${E.length} empreend.</th><td></td><td>${fmt(n)}</td><td>${vq(vend,n)}</td><td>${vq(est,n)}</td><td>${vq(perm,n)}</td><td>${fmt(apr+fora)}</td><td>${fmt(lib+ver)}</td><td>${vq(nProb,n)}</td></tr>`:''}</tbody></table>
     ${ult?`<p class="nota">Ordenado pelo estoque (disponível + venda suspensa). Com problema = unidades com algum problema entre os sistemas (página seguinte); diferenças só de prazo não contam.</p>`:''}`)}

  /* 5 · o que está errado (visão macro) */
  const PE=[...conta(A.filter(u=>PB.get(u)),u=>u.emp)].sort((a,b)=>b[1]-a[1]).slice(0,12);
  const nBaixo=A.filter(u=>!PB.get(u)&&u.al.length).length;
  folha('Conciliação Anapro × 118 × movfin','O que está errado',`
   <div class="kpis k5">${kpi(pc(nOk,n,1),'',fmt(nOk)+' unidades','Sem problema')}${MACP.slice(0,4).map(p=>kpi(fmt(pb(p[0])),pc(pb(p[0]),n,1),esc(p[1]),{DUP:'Duplicidade',VER:'Só no Anapro',DIV:'118 × movfin',CLI:'Comprador'}[p[0]],pb(p[0])>0&&p[0]==='DUP')).join('')}</div>
   <h3>Problemas encontrados <span>cada unidade entra em um só, pela ordem da tabela</span></h3>
   <table class="t"><thead><tr><th class="rot">Problema</th><th>Unidades<br><u>qtd · %</u></th><th class="l">O que é</th><th class="l">O que fazer</th></tr></thead><tbody>
    ${MACP.map(p=>`<tr><th class="rot wrap">${esc(p[1])}</th><td>${vq(pb(p[0]),n,1)}</td><td class="l nt">${esc(p[2])}</td><td class="l nt">${esc(p[3])}</td></tr>`).join('')}
    <tr class="tot"><th class="rot">Total com problema</th><td>${vq(nProb,n,1)}</td><td></td><td></td></tr></tbody></table>
   ${PE.length?`<h3>Onde estão <span>${PE.length<12?'empreendimentos':'12 empreendimentos'} com mais unidades com problema</span></h3>
   <table class="t"><thead><tr><th class="rot">Empreendimento</th><th>Com problema<br><u>qtd · % das unid.</u></th>${MACP.map(p=>`<th>${{DUP:'Duplicidade',VER:'Só no Anapro',DIV:'118 × movfin',CLI:'Comprador',CAD:'Cadastro'}[p[0]]}</th>`).join('')}</tr></thead><tbody>
    ${PE.map(([e,q])=>{const F=A.filter(u=>u.emp===e);return `<tr><th class="rot">${esc(curtoEmp(e))}</th><td>${vq(q,totE.get(e))}</td>${MACP.map(p=>{const k=F.filter(u=>PB.get(u)===p[0]).length;return `<td${k&&p[0]==='DUP'?' class="cr"':''}>${k?fmt(k):'—'}</td>`}).join('')}</tr>`}).join('')}</tbody></table>`:''}
   <p class="nota"><b>Visão macro:</b> vale o que os sistemas confirmam. Não contam como problema as diferenças só de prazo ou de status (${fmt(nBaixo)} unidades): venda recente ainda não lançada no 118, 118 com venda e Anapro em aprovação ou fora de venda. O detalhe de cada alerta continua no Inventário. <b>Fontes:</b> ${esc(bases)}. Inventário montado em ${esc(INFO.reconstruido_em||'—')}. Uma linha por unidade (empreendimento + unidade); mesma venda no 118 e no movfin = ok, mesmo com nome ou CPF diferente; recompra e transferência assistida não contam como comprador diferente. Vagas e lojas fora da contagem (${fmt(VAGAS_FORA)} unidades).</p>`);
  const tot=pages.length,rod=`Inventário de Unidades · todas as unidades, sem vagas e lojas · posição ${esc(data)}`;
  return pages.map(([sec,tit,corpo],i)=>`<section class="folha"><header class="cab"><div class="marca"><img src="${LOGO}"><span>Operações — Pedro Aquino</span></div><div class="tit"><div class="sec">${esc(sec)}</div><h2>${esc(tit)}</h2></div></header>
    <div class="corpo">${corpo}</div><footer class="rod"><span>${rod}</span><span>${i+1} / ${tot}</span></footer></section>`).join('')}
const CSS_OV=`@font-face{font-family:Inter;font-weight:400;src:url(FONTE/inter-latin-400-normal.woff2) format("woff2")}@font-face{font-family:Inter;font-weight:500;src:url(FONTE/inter-latin-500-normal.woff2) format("woff2")}@font-face{font-family:Inter;font-weight:600;src:url(FONTE/inter-latin-600-normal.woff2) format("woff2")}@font-face{font-family:"Space Grotesk";font-weight:600;src:url(FONTE/space-grotesk-latin-600-normal.woff2) format("woff2")}@font-face{font-family:"Space Grotesk";font-weight:700;src:url(FONTE/space-grotesk-latin-700-normal.woff2) format("woff2")}
:root{--xvinho:#5C0A10;--xvermelho:#C41420;--xrosa:#F8E8E9;--xrl:#EFD2D4;--xtinta:#1A1416;--xgraf:#6B6065;--xneutro:#EDE9EA;--xok:#1F7A5C}
*{box-sizing:border-box;margin:0;padding:0}@page{size:A4;margin:0}
body{font-family:Inter,sans-serif;color:var(--xtinta);background:#D9D4D6;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.barra{position:sticky;top:0;z-index:2;display:flex;gap:10px;align-items:center;justify-content:center;padding:10px;background:#1A1416;color:#fff;font-size:13px}
.barra button{font:600 13px Inter;padding:7px 16px;border-radius:7px;border:0;background:#C41420;color:#fff;cursor:pointer}.barra span{opacity:.75}
.folha{width:210mm;height:297mm;margin:8mm auto;background:#fff;padding:10mm 12mm 8mm;display:flex;flex-direction:column;overflow:hidden;position:relative;page-break-after:always;box-shadow:0 2px 14px rgba(0,0,0,.18)}
.cab{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:.6mm solid var(--xvinho);padding-bottom:2.2mm;margin-bottom:4mm}
.marca{display:flex;flex-direction:column;gap:1.2mm}.marca img{height:8.5mm;width:auto;align-self:flex-start}.marca span{font-size:6.5pt;letter-spacing:.12em;color:var(--xgraf);text-transform:uppercase;font-weight:600}
.tit{text-align:right}.tit .sec{font-size:6.8pt;letter-spacing:.1em;text-transform:uppercase;color:var(--xvermelho);font-weight:700}.tit h2{font-family:"Space Grotesk";font-weight:700;font-size:17pt;color:var(--xvinho);letter-spacing:-.02em}
.corpo{flex:1;min-height:0;overflow:hidden}
.rod{display:flex;justify-content:space-between;border-top:.3mm solid var(--xrl);padding-top:1.6mm;margin-top:3mm;font-size:6.5pt;letter-spacing:.08em;text-transform:uppercase;color:var(--xgraf)}
.capa{border-left:1.6mm solid var(--xvermelho);padding:1mm 0 1mm 4mm;margin-bottom:4.5mm}.capa h1{font-family:"Space Grotesk";font-size:27pt;font-weight:700;color:var(--xvinho);letter-spacing:-.02em;line-height:1.05}
.capa .lead{font-size:9.6pt;line-height:1.45;margin-top:2mm;max-width:165mm}
.kpis{display:grid;gap:2.4mm;margin-bottom:4.5mm}.totb{display:flex;align-items:center;gap:5mm;background:var(--xvinho);color:#fff;padding:2.2mm 4.5mm;margin-top:1.5mm}.totb .tn{font-family:"Space Grotesk";font-weight:700;font-size:24pt;line-height:1;letter-spacing:-.02em;white-space:nowrap}.totb .tn small{display:block;font-family:Inter;font-size:7pt;font-weight:600;letter-spacing:.06em;text-transform:uppercase;opacity:.85;margin-top:1mm}.totb .te{font-size:8pt;line-height:1.55;border-left:.3mm solid rgba(255,255,255,.35);padding-left:5mm}.totb .te b{font-weight:600}.k5{grid-template-columns:repeat(5,1fr)}.k6{grid-template-columns:repeat(6,1fr)}
.kpi{background:var(--xrosa);border-top:.8mm solid var(--xvinho);padding:2.4mm 2.6mm 2mm}.kpi.crit{border-top-color:var(--xvermelho)}.kpi.crit .kn{color:var(--xvermelho)}
.kn{font-family:"Space Grotesk";font-weight:700;font-size:18pt;color:var(--xvinho);letter-spacing:-.02em;font-variant-numeric:tabular-nums;line-height:1.1}.kn small{font-size:.5em;margin-left:1.2mm;color:var(--xgraf);font-weight:600}
.kc{font-size:6.8pt;color:var(--xgraf);margin-top:.8mm;min-height:3mm;line-height:1.3}.kr{font-size:6.5pt;font-weight:700;letter-spacing:.08em;text-transform:uppercase;margin-top:1mm}
h3{font-family:"Space Grotesk";font-weight:700;font-size:10.5pt;color:var(--xvinho);margin:3.2mm 0 1.6mm;letter-spacing:-.01em}h3 span{font-family:Inter;font-weight:500;font-size:7.4pt;color:var(--xgraf);margin-left:2mm;letter-spacing:0}
.stk{display:flex;height:7mm;gap:.4mm;margin-bottom:2.5mm}.stk i{display:flex;align-items:center;justify-content:center;color:#fff;font-style:normal;font-size:6.8pt;white-space:nowrap;overflow:hidden}.stk i b{font-family:"Space Grotesk";margin-right:1mm}
table.t{width:100%;border-collapse:collapse;font-size:8.2pt;font-variant-numeric:tabular-nums}
.t th{font-size:6.3pt;letter-spacing:.08em;text-transform:uppercase;color:var(--xgraf);font-weight:600;border-bottom:.4mm solid var(--xvinho);padding:1.2mm 1.4mm;text-align:center;vertical-align:bottom;line-height:1.25}
.t th u{text-decoration:none;text-transform:none;letter-spacing:0;opacity:.75;font-weight:500}
.t td{text-align:center;padding:1.05mm 1.4mm;border-bottom:.2mm solid var(--xrl)}.t td small{font-size:.67em;color:var(--xgraf);margin-left:1mm}
.t tbody th.rot{font-family:"Space Grotesk";font-weight:600;font-size:8.2pt;text-transform:none;letter-spacing:0;color:var(--xtinta);text-align:left;border-bottom:.2mm solid var(--xrl);padding:1.05mm 1.4mm;max-width:64mm;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;vertical-align:middle}
.t thead th.rot,.t .l{text-align:left}.t tr.sub th.rot{padding-left:5mm;font-weight:400;color:var(--xgraf)}.t tr.sub td{color:var(--xgraf)}.t tbody th.rot.wrap{white-space:normal;max-width:none;width:62mm}.t td.nt{font-size:7.2pt;color:var(--xgraf)}
.t tr.tot td,.t tr.tot th{background:var(--xrosa);font-weight:700;border-top:.4mm solid var(--xvinho);border-bottom:0}
.t td.hl{background:#FBF1F2}.t td.cr{color:var(--xvermelho);font-weight:700}
.t.emp{font-size:7.6pt}.t.emp td,.t.emp tbody th.rot{padding:.72mm 1.2mm;font-size:7.6pt}
.dot{display:inline-block;width:2.6mm;height:2.6mm;border-radius:50%;margin-right:1.6mm;vertical-align:-.3mm}
.br{height:2.6mm;background:var(--xneutro)}.br i{display:block;height:100%}
.nv{font-family:"Space Grotesk";font-weight:700;font-size:6.8pt;padding:.3mm 1.6mm;border-radius:2mm;background:var(--xneutro);color:var(--xgraf)}.nv.r{background:var(--xrosa);color:var(--xvermelho)}
.cols2{display:grid;grid-template-columns:1.15fr 1fr;gap:5mm;align-items:start}
.leit{background:var(--xrosa);border-left:.8mm solid var(--xvinho);padding:3mm 3.4mm;font-size:8.4pt;line-height:1.5;margin-top:9mm}
.nota{font-size:7pt;color:var(--xgraf);line-height:1.45;margin-top:2.6mm}
@media print{body{background:#fff}.barra{display:none}.folha{margin:0;box-shadow:none;height:296.5mm}.folha:last-child{page-break-after:auto}}`;
async function abreOverview(){if(!U.length){toast('O inventário ainda não carregou.');return}
  const w=window.open('','_blank');if(!w){toast('O navegador bloqueou a nova aba. Libere pop-ups para este site e tente de novo.',1);return}
  try{w.document.write('<p style="font:14px Inter,sans-serif;padding:24px">Cruzando com a base de vendas…</p>')}catch(e){}
  await carregaCruz();if(!VCZ)toast('Não consegui ler a base de vendas; o overview sai sem esse cruzamento.',1);
  const fonte=new URL('assets/fonts',location.href).href,data=String(INFO.reconstruido_em||'').slice(0,10).split('/').reverse().join('-');
  w.document.open();w.document.write(`<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><title>Inventario_Overview_${data}</title><style>${CSS_OV.replaceAll('FONTE',fonte)}</style></head><body>
    <div class="barra"><span>Overview do inventário · ${fmt(U.length)} unidades, sem vagas e lojas</span><button onclick="window.print()">Salvar em PDF</button><span>no diálogo, escolha "Salvar como PDF"</span><button id="bxl">Baixar relação (Excel)</button></div>${htmlOverview()}</body></html>`);w.document.close();
  const b=w.document.getElementById('bxl');if(b)b.onclick=()=>exportaOverview()}
/* Excel do overview: todas as unidades, posição macro, relação fechada */
async function exportaOverview(){if(!window.XLSX){toast('Biblioteca do Excel ainda carregando, tente de novo.',1);return}
  await carregaCruz();
  const A=U,n=A.length,wb=XLSX.utils.book_new(),data=String(INFO.reconstruido_em||'').slice(0,10);
  const RF=relFechada(A),pct=(q,b)=>b?q/b:0;
  const r0=[['Inventário de Unidades · relação fechada'],['Posição',data],['Gerado em',new Date().toLocaleString('pt-BR')],['Bases',baseTxt()],['Base de vendas cruzada em',VCZ_EM?new Date(VCZ_EM).toLocaleString('pt-BR'):'não carregou'],[],
   ['Do banco ao inventário','Unidades'],['Unidades cruzadas (Anapro, 118, movfin e cadastro)',n+VAGAS_FORA],['(−) vagas e lojas',VAGAS_FORA],['(=) Unidades no inventário',n],[],
   ['Posição','Unidades','% do total',...SITS],...RF.map(r=>[(r[1]===1?'   · ':'')+r[0],r[2],pct(r[2],n),r[3],r[4],r[5]]),[],
   ['Em quais sistemas a unidade aparece','Unidades','% do total'],...[...new Map(A.map(u=>[u.presenca||'—',0]))].map(([k])=>{const q=A.filter(u=>(u.presenca||'—')===k).length;return [k,q,pct(q,n)]}).sort((a,b)=>b[1]-a[1]),['Total',n,1]];
  const ws0=XLSX.utils.aoa_to_sheet(r0);ws0['!cols']=[{wch:52},{wch:12},{wch:11},{wch:16},{wch:22},{wch:14}];
  for(const k in ws0)if(k[0]!=='!'&&/^C\d+$/.test(k)&&typeof ws0[k].v==='number')ws0[k].z='0.0%';
  XLSX.utils.book_append_sheet(wb,ws0,'Relação fechada');
  const GN=Object.fromEntries(GRPS.flatMap(([g,cs])=>cs.map(c=>[c,g]))),PN=Object.fromEntries(MACP.map(p=>[p[0],p[1]]));
  const rows=A.map(u=>{const pm=posMac(u),pb=probMac(u);return {'Empreendimento':u.emp,'Unidade':u.un,'Região':u.c_regiao||'','Tipologia':u.tip,'Posição':GN[pm],'Detalhe da posição':SUBN[pm],
    'Situação entre os sistemas':sitMac(u),'Problema':pb?PN[pb]:'','Em quais sistemas':u.presenca||'','Anapro · status':u.a_status||'','Anapro · data venda':u.a_data_venda||'','Anapro · cliente':u.a_cliente||'',
    '118 · situação':u.e_situacao||'','118 · nº venda':u.e_num_venda||'','118 · cliente':u.e_cliente||'','Movfin · situação':u.m_situacao||'','Movfin · cliente':u.m_cliente||'',
    ...(z=>({'Base de vendas · mesma unidade':z&&z.t?[z.t==='venda'?'venda validada':z.t==='pre_venda'?'proposta':z.t,z.org==='atual'?'base atual':'histórico',z.est].filter(Boolean).join(' · '):'','Base de vendas · cliente comprou':z&&z.outra||'','118 · venda ativa (pré-venda/finalidade em branco)':z&&z.a118||''}))(VCZ&&VCZ.get(u.ch)),
    'Marca':u.marca||'','Alertas do inventário':u.alTxt.join(' | ')}});
  const ordP=Object.fromEntries(GRPS.flatMap(([,cs])=>cs).map((c,i)=>[SUBN[c],i]));
  rows.sort((a,b)=>ordP[a['Detalhe da posição']]-ordP[b['Detalhe da posição']]||a['Empreendimento'].localeCompare(b['Empreendimento'])||a['Unidade'].localeCompare(b['Unidade']));
  const ws=XLSX.utils.json_to_sheet(rows);ws['!autofilter']={ref:ws['!ref']};ws['!cols']=Object.keys(rows[0]).map(t=>({wch:Math.min(40,Math.max(12,t.length+2))}));XLSX.utils.book_append_sheet(wb,ws,'Unidades');
  const E=[...new Set(A.map(u=>u.emp))].sort();const pe=[['Empreendimento','Unidades',...GRPS.map(g=>g[0]),'Com problema']];
  for(const e of E){const F=A.filter(u=>u.emp===e);pe.push([e,F.length,...GRPS.map(([,cs])=>F.filter(u=>cs.includes(posMac(u))).length),F.filter(u=>probMac(u)).length])}
  pe.push(['Total',n,...GRPS.map(([,cs])=>A.filter(u=>cs.includes(posMac(u))).length),A.filter(u=>probMac(u)).length]);
  XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(pe),'Por empreendimento');
  const nm='Inventario_Overview_'+data.split('/').reverse().join('-')+'_'+n+'_unid.xlsx';XLSX.writeFile(wb,nm);toast('<b>Exportado</b> '+nm)}

/* ------------------------------------------------ exportação */
const EXP=[['Empreendimento','emp'],['Unidade','un'],['Bloco',u=>u.blocoT],['Andar','andar'],['Final','final'],['Tipologia','tip'],['Presença','presenca'],['Gravidade','crit'],['Alertas',u=>u.alTxt.join(' | ')],['Detalhe dos alertas',u=>u.al.map(a=>a[2]).filter(Boolean).join(' | ')],['O que fazer',u=>u.alC.map(c=>AL[c][3]).join(' | ')],
 ['Tratativa',u=>tratSit(u)],['Tratativa · nota',u=>(TRAT.get(u.ch)||{}).nota||''],['Tratativa · por',u=>(TRAT.get(u.ch)||{}).por||''],['Tratativa · em',u=>(TRAT.get(u.ch)||{}).em||''],
 ['Mesmo comprador?','cli'],['Anapro × 118',u=>u.cmp.ae||''],['118 × movfin',u=>u.cmp.em||''],['Anapro × movfin',u=>u.cmp.am||''],
 ['Anapro · status','a_status'],['Anapro · grupo','a_grupo'],['Anapro · estágio','a_estagio'],['Anapro · cliente','a_cliente'],['Anapro · data venda','a_data_venda'],['Anapro · preço venda','a_preco_venda'],['Anapro · classificação','a_classif'],['Anapro · tipologia','a_tipologia'],['Anapro · equipe','a_equipe'],['Anapro · corretor','a_corretor'],['Anapro · linhas','a_n'],
 ['118 · situação','e_situacao'],['118 · StatusVenda','e_status_venda'],['118 · Finalidade','e_finalidade'],['118 · StatusEscritura','e_status_escritura'],['118 · nº venda','e_num_venda'],['118 · contrato (obra+venda)','e_contrato'],['118 · cliente','e_cliente'],['118 · CPF','e_cpf'],['118 · data venda',u=>dBR(u.e_data_venda)],['118 · valor venda','e_valor_venda'],['118 · tipo venda','e_tipo_venda'],['118 · carteira','e_carteira'],['118 · vendas (total)','e_n_reg'],['118 · vendas vigentes','e_n_vig'],['118 · vigentes (detalhe)','e_vendas_vigentes'],
 ['Movfin · situação','m_situacao'],['Movfin · fase','m_fase'],['Movfin · síntese','m_sintese'],['Movfin · status','m_status'],['Movfin · data status','m_data_status'],['Movfin · cliente','m_cliente'],['Movfin · CPF','m_cpf'],['Movfin · 2º comprador','m_segundo'],['Movfin · banco','m_banco'],['Movfin · contrato CRM','m_contrato_crm'],['Movfin · mesmo contrato do 118?',u=>u.m_n?(u.m_via_contrato?'sim':'não'):''],['Movfin · contrato financ.','m_contrato_fin'],['Movfin · data minuta','m_data_minuta'],['Movfin · data retirada','m_data_retirada'],['Movfin · registros','m_n'],['Observação do vínculo','obs_vinculo'],
 ['Cadastro · existe?','noCad'],['Cadastro · tipo','c_tipo'],['Cadastro · planta','c_tipologia'],['Cadastro · especial','c_especial'],['Cadastro · área','c_area'],['Cadastro · cat. uso','c_cat_uso'],['Cadastro · classificação','c_classif'],['Cadastro · região','c_regiao'],['Cadastro · entrega','c_entrega'],['Cadastro · % obra','c_obra'],['Cadastro · endereço','c_endereco'],['Cadastro · valor tabela','c_valor_tabela']];
function exporta(){if(!window.XLSX){toast('Biblioteca do Excel ainda carregando, tente de novo.',1);return}
  if(!F.length)return toast('Nenhuma unidade na seleção para exportar.',1);
  const wb=XLSX.utils.book_new();const n=F.length,c=f=>F.filter(f).length;
  const res=[['Inventário de Unidades · relatório da seleção'],['Gerado em',new Date().toLocaleString('pt-BR')],['Por',SES.email],['Seleção',descFiltro()],['Bases',baseTxt()],['Leitura',leitura().replace(/<[^>]+>/g,'')],[],['Indicador','Unidades','% da seleção'],
   ['Unidades na seleção',n,1],...NIV.map(k=>[k,c(u=>u.crit===k),n?c(u=>u.crit===k)/n:0]),['Cliente diferente',c(u=>u.cli==='DIFERENTE'),n?c(u=>u.cli==='DIFERENTE')/n:0],['Pendências sem tratativa',c(u=>TRAT_ABERTA.has(tratSit(u))),n?c(u=>TRAT_ABERTA.has(tratSit(u)))/n:0]];
  const ws0=XLSX.utils.aoa_to_sheet(res);ws0['!cols']=[{wch:34},{wch:60},{wch:14}];XLSX.utils.book_append_sheet(wb,ws0,'Resumo');
  const rows=F.map(u=>Object.fromEntries(EXP.map(([t,f])=>[t,typeof f==='function'?f(u):(u[f]??'')])));
  const ws=XLSX.utils.json_to_sheet(rows,{header:EXP.map(e=>e[0])});ws['!autofilter']={ref:ws['!ref']};ws['!cols']=EXP.map(([t])=>({wch:Math.min(42,Math.max(10,t.length+2))}));XLSX.utils.book_append_sheet(wb,ws,'Relação');
  const cz=(t,x)=>{const a=[[t,...x.cols,'Total']];for(const r of x.rr)a.push([r,...x.cols.map(c=>x.get(r,c)),x.R.get(r)]);a.push(['Total',...x.cols.map(c=>x.C.get(c)),[...x.R.values()].reduce((a,b)=>a+b,0)]);return a};
  const oc=(a,b)=>(ORD[a]??9)-(ORD[b]??9);
  XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(cz('Empreendimento',cruz(F,u=>u.emp,u=>u.crit,oc))),'Por empreendimento');
  XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(cz('Tratativa',cruz(F.filter(u=>u.pend||TRAT.get(u.ch)),u=>tratSit(u),u=>u.crit,oc))),'Tratativas');
  XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(cz('Anapro \\ 118',cruz(F,u=>u.ag,u=>u.es))),'Anapro x 118');
  XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(cz('118 \\ movfin',cruz(F,u=>u.es,u=>u.ms))),'118 x movfin');
  XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(cz('Tipologia',cruz(F,u=>u.tip,u=>u.crit,oc))),'Por tipologia');
  XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(cz('Andar',cruz(F,u=>u.andar,u=>u.crit,oc))),'Por andar');
  const al=[];for(const u of F)for(const [nv,cc,d] of u.al)al.push({Empreendimento:u.emp,Unidade:u.un,'Nível':nv,Alerta:AL[cc][1],Detalhe:d,'O que fazer':AL[cc][3],Tratativa:tratSit(u),'Cliente 118':u.e_cliente||'','Cliente Anapro':u.a_cliente||'','Cliente movfin':u.m_cliente||''});
  al.sort((a,b)=>ORD[a['Nível']]-ORD[b['Nível']]);XLSX.utils.book_append_sheet(wb,XLSX.utils.json_to_sheet(al.length?al:[{Alerta:'nenhum'}]),'Alertas (1 por linha)');
  const nmA='Inventario_'+isoD(HOJE)+'_'+String(n)+'_unid.xlsx';XLSX.writeFile(wb,nmA);toast('<b>Exportado</b> '+nmA)}

/* ------------------------------------------------ admin: bases e acessos */
// 118 e movfin (desde 09/12/2026) e Anapro e cadastro (desde 10/12/2026) sobem uma vez na Base Central; o Inventário lê de lá e é refeito na publicação
const BC='';const NA_BASE={erp118:'118',movfin:'movfin',anapro:'anapro',cadastro:'cadastro'};
const FONTES=[['anapro','Anapro','Aba "Tabelao de Unidades - Anapro" baixada do Google Sheets (.xlsx ou .csv)'],['erp118','ERP 118','Relatório 118 (ex.: 11831.xlsx), aba Consulta1'],['movfin','Movimentação financeira','MOVIMENTAÇÃO FINANCEIRA.xlsx, 1ª aba'],['cadastro','Cadastro de empreendimentos','Planilha EMPREENDIMENTOS baixada do Google Sheets (.xlsx, aba BASE) ou só a aba BASE em .csv']];
function abreAdmin(){const ult=f=>(INFO.cargas||[]).find(c=>c.fonte===f&&c.status==='ativa');
  const loc=/^(127\.0\.0\.1|localhost)$/.test(location.hostname);
  abreMd('Bases e acessos','',`<div class="up">${FONTES.map(([f,t,d])=>{const u=ult(f);const di=u?dias(u.em):null;return `<div class="upc"><h5>${t}</h5><p>${d}<br><b>No banco:</b> ${u?`${fmt(u.linhas)} linhas · ${esc(u.arquivo||'')} · ${u.em} · ${esc(u.por||'')} <span class="tag ${di<=7?'k':di<=30?'w':'r'}">${di} dia(s)</span>`:'nenhuma carga'}</p>${NA_BASE[f]?`<p class="note" style="margin:6px 0">Sobe uma vez na <b>Base Central</b>, que já refaz o inventário ao publicar.</p><a class="btn sm" href="${BC}#/carga/${NA_BASE[f]}">Atualizar na Base Central</a>`:`<input type="file" id="f_${f}" accept=".xlsx,.xls,.csv"><button class="btn sm" onclick="TB.enviaFonte('${f}')">Enviar e atualizar o inventário</button>`}</div>`}).join('')}</div>
   <p class="note">As quatro bases sobem na Base Central. Cada envio substitui a base anterior inteira daquela fonte e refaz o inventário para todo mundo. As linhas originais ficam guardadas no banco com o número da linha da planilha. As tratativas não se perdem: ficam ligadas a empreendimento + unidade.</p>
   ${loc?`<div class="frm"><button class="btn sec sm" onclick="TB.reconstroi()">Só refazer o inventário</button></div>`:`<div class="frm"><button class="btn sec sm" onclick="TB.reconstroi()">Só refazer o inventário</button></div>`}
   <h4 style="font-family:'Space Grotesk';color:var(--tb-vinho);margin:18px 0 6px">Últimos envios</h4>
   <table class="rt"><thead><tr><th>Fonte</th><th>Arquivo</th><th>Linhas</th><th>Status</th><th>Quando</th><th>Por</th></tr></thead><tbody>${(INFO.cargas||[]).map(c=>`<tr><td>${c.fonte}${c.origem==='base'?' · Base Central':''}</td><td>${esc(c.arquivo||'')}</td><td>${fmt(c.linhas)}</td><td>${c.status}</td><td>${c.em}</td><td>${esc(c.por||'')}</td></tr>`).join('')}</tbody></table>
   <h4 style="font-family:'Space Grotesk';color:var(--tb-vinho);margin:18px 0 6px">De-para de empreendimentos</h4>
   <p class="note">Quando o 118 ou o movfin usam um nome que não existe no Anapro. Com mais de um destino, vale aquele em que a unidade existe.</p>
   <table class="rt"><thead><tr><th>Nome na fonte</th><th>Nome no Anapro</th><th>Obs.</th><th></th></tr></thead><tbody>${(INFO.depara||[]).map(d=>`<tr><td>${esc(d.origem)}</td><td>${esc(d.destino)}</td><td>${esc(d.obs||'')}</td><td><a href="#" onclick='event.preventDefault();salvaDepara(${jsq(d.origem)},${jsq(d.destino)},true)'>remover</a></td></tr>`).join('')}</tbody></table>
   <div class="frm"><input id="dpo" placeholder="nome na fonte (118/movfin)"><input id="dpd" placeholder="nome no Anapro"><button class="btn sm" onclick="TB.salvaDepara(TB.$('#dpo').value,TB.$('#dpd').value,false)">Incluir</button></div>
   <h4 style="font-family:'Space Grotesk';color:var(--tb-vinho);margin:18px 0 6px">Acessos</h4><div id="acc"><p class="note">Carregando…</p></div>
   <div class="frm"><input id="ace" type="email" placeholder="e-mail da pessoa (precisa ter login no Supabase)"><select id="acp" style="flex:0 1 270px"><option value="leitor">leitor · consulta, relatório e exportação</option><option value="editor">editor · também registra tratativas</option><option value="admin">admin · também sobe bases e libera acessos</option></select><button class="btn sm" onclick="TB.salvaAcesso(true)">Liberar</button><button class="btn sec sm" onclick="TB.salvaAcesso(false)">Bloquear</button></div>`);
  rpc('tab_usuarios').then(L=>{$('#acc').innerHTML=`<table class="rt"><thead><tr><th>E-mail</th><th>Papel</th><th>Ativo</th><th>Último acesso</th></tr></thead><tbody>${L.map(x=>`<tr><td>${esc(x.email)}</td><td>${x.papel}</td><td>${x.ativo?'sim':'bloqueado'}</td><td>${esc(x.ultimo_acesso||'—')}</td></tr>`).join('')}</tbody></table>`}).catch(e=>$('#acc').innerHTML='<p class="note">'+esc(msgErro(e))+'</p>')}
async function salvaAcesso(at){const em=$('#ace').value.trim();if(!em)return toast('Informe o e-mail',1);
  try{await rpc('tab_usuario_salvar',{p_email:em,p_papel:$('#acp').value,p_ativo:at});toast(at?'<b>Acesso liberado</b> '+esc(em):'<b>Acesso bloqueado</b> '+esc(em));abreAdmin()}catch(e){toast(esc(msgErro(e)),1)}}
async function salvaDepara(o,d,rem){if(!o||!d)return toast('Informe os dois nomes',1);
  try{await rpc('tab_depara_salvar',{p_origem:o,p_destino:d,p_obs:rem?null:'incluído por '+SES.email,p_remover:!!rem});INFO=await rpc('tab_info');abreAdmin();toast('<b>De-para salvo.</b> Clique em "Só refazer o inventário" para aplicar.')}catch(e){toast(esc(msgErro(e)),1)}}

/* leitura de planilha -> linhas {coluna: texto} */
const snake=s=>String(s??'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'');
const p2=n=>String(n).padStart(2,'0');
function celula(c){if(!c)return null;
  if(c.t==='n'&&c.z&&XLSX.SSF.is_date(c.z)){const d=XLSX.SSF.parse_date_code(c.v);if(!d)return String(c.v);const s=`${d.y}-${p2(d.m)}-${p2(d.d)}`;return (d.H||d.M)?`${s} ${p2(d.H)}:${p2(d.M)}`:s}
  if(c.t==='d'&&c.v instanceof Date){const d=c.v;return `${d.getFullYear()}-${p2(d.getMonth()+1)}-${p2(d.getDate())}`}
  if(c.t==='b')return c.v?'SIM':'NÃO';if(c.t==='e')return null;
  const v=c.v;return v===undefined||v===null?null:String(v)}
async function leArquivo(fonte,nome,buf){
  const map=new Map((INFO.colunas[fonte]||[]).map(([c,r])=>[snake(r),c]));let head,linhas=[];
  if(/\.csv$/i.test(nome)){const txt=new TextDecoder('utf-8').decode(buf);const p=Papa.parse(txt,{skipEmptyLines:false});head=p.data[0];
    for(let i=1;i<p.data.length;i++){const r=p.data[i];if(!r.some(x=>String(x).trim()))continue;linhas.push({i:i+1,v:r})}
    const exato=new Map((INFO.colunas[fonte]||[]).map(([c,r])=>[String(r).trim(),c]));const idx=head.map(h=>exato.get(String(h).trim())||map.get(snake(h))),iLin=head.findIndex(h=>snake(h)==='linha_planilha');
    return {faltam:[...map.values()].filter(c=>!idx.includes(c)),rows:linhas.map(({i,v})=>{const o={linha:iLin>=0?parseInt(v[iLin])||i:i};idx.forEach((c,j)=>{if(c&&v[j]!==undefined&&String(v[j]).trim()!=='')o[c]=String(v[j])});return o})}}
  const wb=XLSX.read(buf,{type:'array',cellNF:true,cellDates:false,dense:false});
  const nomeAba=fonte==='erp118'&&wb.SheetNames.includes('Consulta1')?'Consulta1':fonte==='cadastro'&&wb.SheetNames.includes('BASE')?'BASE':wb.SheetNames[0];const ws=wb.Sheets[nomeAba];
  const rg=XLSX.utils.decode_range(ws['!ref']);head=[];for(let c=rg.s.c;c<=rg.e.c;c++){const x=ws[XLSX.utils.encode_cell({r:rg.s.r,c})];head.push(x?String(x.v):'')}
  const exato=new Map((INFO.colunas[fonte]||[]).map(([c,r])=>[String(r).trim(),c]));
  const usados=new Set(),idx=head.map(h=>{let c=exato.get(String(h).trim())||map.get(snake(h));if(c&&usados.has(c))c=map.has(snake(h)+'_2')&&!usados.has(c+'_2')?c+'_2':null;if(c)usados.add(c);return c});
  for(let r=rg.s.r+1;r<=rg.e.r;r++){const o={linha:r+1};let tem=false;for(let c=rg.s.c;c<=rg.e.c;c++){const col=idx[c-rg.s.c];if(!col)continue;const v=celula(ws[XLSX.utils.encode_cell({r,c})]);if(v!==null&&v.trim()!==''){o[col]=v;tem=true}}if(tem)linhas.push(o)}
  return {faltam:[...map.values()].filter(c=>!idx.includes(c)),rows:linhas,aba:nomeAba}}
async function sobe(fonte,nome,buf){
  load(true,'Lendo '+nome+'…','',2);await new Promise(r=>setTimeout(r,30));
  const L=await leArquivo(fonte,nome,buf);
  if(!L.rows.length)throw new Error('Nenhuma linha encontrada em '+nome);
  if(L.faltam.length>Math.max(3,(INFO.colunas[fonte]||[]).length/3))throw new Error(`O arquivo não parece ser da base ${fonte}: faltam as colunas ${L.faltam.slice(0,8).join(', ')}…`);
  const id=await rpc('tab_carga_iniciar',{p_fonte:fonte,p_arquivo:nome});const T=2000;let env=0;
  for(let i=0;i<L.rows.length;i+=T){await rpc('tab_carga_lote',{p_carga:id,p_linhas:L.rows.slice(i,i+T)});env+=Math.min(T,L.rows.length-i);
    load(true,'Enviando '+nome+'…',`${fmt(env)} de ${fmt(L.rows.length)} linhas`,100*env/L.rows.length)}
  await rpc('tab_carga_concluir',{p_carga:id});return {linhas:L.rows.length,faltam:L.faltam}}
async function reconstroi(){const E=['de-para do 118','de-para do movfin','juntando o Anapro','juntando o 118','juntando o movfin','fechando o inventário','juntando o cadastro de empreendimentos'];
  for(let i=1;i<=E.length;i++){load(true,'Atualizando o inventário…',`${i}/${E.length} · ${E[i-1]}`,100*(i-1)/E.length);await rpc('tab_reconstruir',{p_etapa:i})}
  load(true,'Atualizando o inventário…','pronto',100);INFO=await rpc('tab_info');await recarrega()}
async function enviaFonte(f){const inp=$('#f_'+f);const fl=inp&&inp.files[0];if(!fl)return toast('Escolha o arquivo primeiro',1);
  try{const r=await sobe(f,fl.name,await fl.arrayBuffer());await reconstroi();fechaMd();toast(`<b>${fmt(r.linhas)} linhas enviadas</b>${r.faltam.length?' · colunas ausentes no arquivo: '+esc(r.faltam.join(', ')):''}`)}
  catch(e){load(false);toast('<b>Falhou:</b> '+esc(msgErro(e)),1)}}
async function cargaLocal(){try{for(const [f,arq] of (location.search.includes('so=cadastro')?[['cadastro','empreendimentos.csv']]:[['anapro','anapro.csv'],['cadastro','empreendimentos.csv']])){
    load(true,'Baixando '+arq+'…','',1);const b=await (await fetch('../_carga/'+arq)).arrayBuffer();await sobe(f,arq,b)}
  await reconstroi();fechaMd();toast('<b>Carga inicial concluída</b>')}catch(e){load(false);toast('<b>Falhou:</b> '+esc(msgErro(e)),1)}}

/* ------------------------------------------------ histórico: grava o resumo desta versão e lê a anterior */
async function historico(){if(!INFO.versao||!U.length||UVER!==INFO.versao)return;
  try{const k='tab_hist_'+INFO.versao+'_'+VERSAO;if(!localStorage.getItem(k)){const L=contaNiv(U),ac={},cl={};for(const u of U){for(const c of u.alC)ac[c]=(ac[c]||0)+1;cl[u.cli]=(cl[u.cli]||0)+1}
      const niv={};for(const u of U)if(u.pend)niv[u.ch]=codNiv(u);
      await rpc('tab_hist_salvar',{p_versao:INFO.versao,p_app:VERSAO,p_resumo:{total:U.length,niveis:L,alertas:ac,clientes:cl},p_niveis:niv});localStorage.setItem(k,'1')}
    HIST=await rpc('tab_hist',{p_versao:INFO.versao})}catch(e){HIST=null}}

/* ------------------------------------------------ início */
/* mostra um conjunto de linhas (info = de qual versão do inventário elas são) */
let UVER=null,RECOMP=new Map(),VAGAS_FORA=0;
const ehVaga=u=>[u.un,u.c_tipo,u.tip,u.a_tipologia,u.c_especial,u.c_cat_uso].some(x=>/VAGA|LOJA/i.test(x||''));
function mostra(rows,info){CORTE=info.corte_118||null;RECOMP=new Map(((INFO&&INFO.recompras)||info.recompras||[]).map(r=>[r[0],{ant:r[1],data:r[2]}]));REBUILD=isoHM(info.reconstruido_em);UVER=info.versao;
  U=rows.map(deriva);const nT=U.length;U=U.filter(u=>!ehVaga(u));VAGAS_FORA=nT-U.length;for(const u of U)u.fv=FAC.map(f=>f[2](u));for(const k in ALLV)delete ALLV[k];tudo();carregaCruz()}
async function carregaTrat(){try{TRAT=new Map((await rpc('tab_tratativas')).map(([e,un,s,no,por,em])=>[e+' · '+un,{status:s,nota:no,por,em}]))}catch(e){if(!TRAT)TRAT=new Map()}}
/* abre na hora com a cópia salva no navegador; se o banco tiver versão nova, baixa por trás e troca quando terminar */
async function recarrega(){
  if(!INFO.total){U=[];tudo();return}
  const cache=await idbGet('unidades');const atual=cache&&cache.rows&&cache.versao===INFO.versao;
  if(atual){if(UVER!==INFO.versao){load(true,'Abrindo…','',60);await new Promise(r=>setTimeout(r,20));await carregaTrat();mostra(cache.rows,cache.info||INFO);load(false)}
    else{await carregaTrat();tudo()}
    sync('');historico().then(()=>{if(TAB==='ov')visao()});return}
  const temCopia=U.length||(cache&&cache.rows);
  if(temCopia){
    if(!U.length){load(true,'Abrindo a cópia salva…','',60);await new Promise(r=>setTimeout(r,20));if(!TRAT)TRAT=new Map();mostra(cache.rows,cache.info||{});load(false)}
    const de=(cache&&cache.info&&cache.info.reconstruido_em)||'versão anterior';
    try{const rows=await baixaUnidades((f,t,m)=>sync(`<b>Atualizando o inventário</b> · mostrando a cópia de ${esc(de)} · ${fmt(f)} de ${fmt(t)}${m?' · '+esc(m):''}`));
      await carregaTrat();mostra(rows,INFO);sync('');toast('<b>Inventário atualizado</b> · montado em '+esc(INFO.reconstruido_em||''));
      historico().then(()=>{if(TAB==='ov')visao()})}
    catch(e){sync(`Não deu para baixar a versão nova (${esc(msgErro(e))}). Mostrando a cópia de ${esc(de)}. <a href="#" onclick="TB.recarrega();return false">Tentar de novo</a>`)}
    return}
  try{const rows=await baixaUnidades((f,t,m)=>load(true,'Baixando o inventário do banco…',`${fmt(f)} de ${fmt(t)} unidades${m?' · '+m:''}`,t?100*f/t:0));
    load(true,'Conferindo as unidades…','',95);await new Promise(r=>setTimeout(r,20));await carregaTrat();mostra(rows,INFO);load(false);
    historico().then(()=>{if(TAB==='ov')visao()})}
  catch(e){load(false);toast('<b>Não deu para baixar o inventário:</b> '+esc(msgErro(e))+' <a href="#" style="color:#fff" onclick="TB.recarrega();return false">Tentar de novo</a>',1)}}
async function inicia(){try{if(localStorage.getItem('tab_filtros')==='aberto')$('#q').parentElement.parentElement.parentElement.removeAttribute('data-sf')}catch(e){}load(true,'Conectando…','',2);
  /* se o banco demorar a responder, abre com a cópia salva enquanto espera */
  const pInfo=rpc('tab_info');pInfo.catch(()=>{});let cedo=false;
  const cache=await idbGet('unidades');let cinfo=null;try{cinfo=JSON.parse(localStorage.getItem('tab_info')||'null')}catch(e){}
  if(cache&&cache.rows&&cinfo&&cinfo.eu&&SES&&cinfo.eu.email===SES.email){
    const ok=await Promise.race([pInfo.then(()=>1,()=>1),new Promise(r=>setTimeout(()=>r(0),2500))]);
    if(!ok){cedo=true;INFO=cinfo;cabecalho();estadoInicial(false);load(true,'Abrindo a cópia salva…','',60);await new Promise(r=>setTimeout(r,20));
      TRAT=new Map();mostra(cache.rows,cache.info||cinfo);load(false);sync('<b>Conectando ao banco…</b> o Supabase está lento; mostrando a cópia salva de '+esc((cache.info&&cache.info.reconstruido_em)||'—'))}}
  try{INFO=await pInfo}catch(e){load(false);
    if(/sem_permissao/.test(e.message)){await idbSet('unidades',null);localStorage.removeItem('tab_info');sync('');gate(msgErro(e));return}
    if(e.status===400||e.status===401){SES=null;sesSalva();sync('');gate('Sessão expirada. Entre de novo.');return}
    if(cedo){sync('Sem resposta do banco ('+esc(msgErro(e))+'). Mostrando a cópia salva. <a href="#" onclick="location.reload();return false">Tentar de novo</a>');return}
    toast(esc(msgErro(e)),1);return}
  try{localStorage.setItem('tab_info',JSON.stringify({eu:INFO.eu,versao:INFO.versao,total:INFO.total,corte_118:INFO.corte_118,reconstruido_em:INFO.reconstruido_em,cargas:INFO.cargas,colunas:INFO.colunas,depara:INFO.depara,recompras:INFO.recompras}))}catch(e){}
  cabecalho();
  if(cedo){carregaVisoes();if(INFO.total){sync('<b>Conectado.</b> Conferindo se há versão nova…');await recarrega()}return}
  await carregaVisoes();estadoInicial(true);
  if(!INFO.total){load(false);U=[];tudo();if(INFO.eu.papel==='admin')abreAdmin();else toast('O inventário ainda não tem dados. Peça ao administrador para subir as bases.');return}
  await recarrega()}
function cabecalho(){
  const p={admin:'Administrador',editor:'Editor (registra tratativas)',leitor:'Leitor (consulta)'}[INFO.eu.papel]||INFO.eu.papel;
  $('#whoD').textContent=`Montado em ${String(INFO.reconstruido_em||'—').replace(/\/\d{4}/,'')}${INFO.corte_118?' · 118 até '+dBR(INFO.corte_118).slice(0,5):''}`;$('#whoD').title=`Seu acesso: ${p} · Inventário ${VERSAO}`;
  $('#badm').style.display=INFO.eu.papel==='admin'?'':'none';
}
// abre: link compartilhado > visão padrão > último estado (sem banco ainda, a visão padrão fica de fora)
function estadoInicial(comVisoes){
  const lk=leLink(),pad=comVisoes?VIS.find(v=>v.padrao&&v.minha):null;let ini='ov';
  if(lk){aplicaEstado(lk);ini=lk.t||'un';VATUAL='link compartilhado';history.replaceState(null,'','#/tabelao')}
  else if(pad){aplicaEstado(pad.filtros);ini=pad.filtros.t||'un';VATUAL=pad.nome;VID='v'+pad.id;VSNAP=snapEst()}
  else{try{const e=JSON.parse(localStorage.getItem('tab_estado')||'null');if(e){aplicaEstado(e);ini=e.t||'ov';VATUAL=e.v||null;VID=e.vid||null;VSNAP=e.vs||null}}catch(e){}}
  vsUI();const vv=CTX.vista();aba(TELAS[vv]?vv:ini,true)}
let tq;$('#q').addEventListener('input',e=>{clearTimeout(tq);tq=setTimeout(()=>{QTXT=e.target.value.trim();Q=QTXT?[...new Set(ns(QTXT.replace(/[.\-\/](?=\d)/g,'')).split(' ').filter(Boolean))]:'';VATUAL=null;tudo()},180)});
RAIZ.querySelectorAll('#pqk button').forEach(b=>b.onclick=()=>setPer(b.dataset.d));
document.addEventListener('keydown',e=>{if(!RAIZ.offsetParent)return;const tag=document.activeElement.tagName;const digitando=/INPUT|TEXTAREA|SELECT/.test(tag);
  if(e.key==='/'&&!digitando){e.preventDefault();$('#q').focus()}
  if(e.key==='Escape'){if($('#mb').classList.contains('on'))fechaMd();else fechaDr()}
  if($('#dr').classList.contains('on')&&!digitando&&!$('#mb').classList.contains('on')){if(e.key==='ArrowDown'||e.key==='j'){e.preventDefault();navDr(1)}if(e.key==='ArrowUp'||e.key==='k'){e.preventDefault();navDr(-1)}}});
$('#tb').addEventListener('scroll',()=>requestAnimationFrame(desenha));new ResizeObserver(()=>{if(RAIZ.offsetParent)desenha()}).observe($('#tb'));
// filtro por "somente" (novas/resolvidas desde a última atualização) entra no passo de filtro
const _base=basePassa;basePassa=u=>(!SELD||SELD.has(u.ch))&&_base(u);
const _limpa=limpa;limpa=()=>{SELD=null;QD=null;_limpa()};
cab();aba('ov',true);SES={email:CTX.email};inicia().catch(e=>{load(false);toast(esc(msgErro(e)),1)});
function ordEm(c,d){EORD={c,asc:EORD.c===c?!EORD.asc:d};empreend()}
function limpaBusca(){Q='';QTXT='';$('#q').value='';tudo()}
function limpaSeld(){SELD=null;tudo()}
function tiraChip(k,v){SEL[k].delete(v);if(!SEL[k].size)delete SEL[k];tudo()}

Object.assign(TB,{$,aba,abre,abreAdmin,abreOverview,abreRelatorio,addFiltro,ajuda,apagaVisao,aplicaPreset,aplicaVisaoSel,confirmaVisao,copiaLink,enviaFonte,exporta,fFac,fechaDr,fechaMd,flagVisao,gerenciaVisao,imprime,invFac,limpa,limpaBusca,limpaFac,limpaPer,limpaSeld,marca,marcaTrat,mostraDelta,navDr,ordEm,porCol,recarrega,reconstroi,salvaAcesso,salvaDepara,salvarVisao,setFiltro,setPer,tiraChip,todosFac,togBlk,togFac,togFiltros,togGrp,htmlRelatorio});
for(const k of ['U','F','INFO','TAB'])Object.defineProperty(TB,k,{get:()=>eval(k)});
function abreLink(){const lk=leLink();if(!lk)return;aplicaEstado(lk);VATUAL='link compartilhado';VID=null;VSNAP=null;history.replaceState(null,'','#/tabelao');TAB=lk.t||'un';tudo();aba(TAB)}
return {ir(v){if(TELAS[v]){if(v!==TAB)aba(v);else desenha()}else if(/^v=/.test(v))abreLink()},telas:TELAS};
}};

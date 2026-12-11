/* gerado por modulos/build_esteira_repasse.py a partir de 3_Repasse/Relatorio_Julia/site/index.html — não editar à mão */
window.MODULOS=window.MODULOS||{};
MODULOS["esteira-repasse"]={libs:['mod/lib/xlsx-0.20.3.js'],css:'mod/esteira-repasse.css',
montar(RAIZ,CTX){
RAIZ.innerHTML="\n<div class=\"cab rp-cab nao-imprime\"><div><h1>Esteira de Repasse</h1><p>Recalculada a partir da extração (conteúdo da aba COLAR AQUI)</p></div><div class=\"acoes\"><label class=\"hint\" title=\"Filtra apenas as assinaturas por mês. A esteira ativa não depende do mês.\">Mês das assinaturas <input type=\"month\" id=\"mes\" class=\"mes\"></label>\n  <button class=\"btn\" onclick=\"RP.openPaste()\">Colar dados</button>\n  <button class=\"btn sec\" onclick=\"RP.abreArquivo()\">Abrir extração (.xlsx/.csv)</button>\n  <button class=\"btn sec\" onclick=\"RP.toggleMO()\">Tipo de demanda</button>\n  <input type=\"file\" id=\"file\" accept=\".xlsx,.xlsm,.csv,.txt\" style=\"display:none\">\n  <button class=\"btn sec\" id=\"printBtn\" onclick=\"RP.doPrint()\" style=\"display:none\">Imprimir / PDF</button><span id=\"status\" class=\"msg\"></span><span id=\"bcMsg\" class=\"msg\"></span><span id=\"ajMsg\" class=\"msg\"></span></div></div>\n<div id=\"pasteWrap\" class=\"pastebox nao-imprime\" style=\"display:none\">\n  <textarea id=\"paste\" placeholder=\"Cole aqui os dados da extração (o mesmo conteúdo que você cola na aba COLAR AQUI). Pode ser direto do Excel.\"></textarea>\n  <div style=\"margin-top:8px\">\n    <button class=\"btn\" onclick=\"RP.genPaste()\">Gerar relatório</button>\n    <button class=\"btn sec\" onclick=\"RP.closePaste()\">Cancelar</button>\n    <span class=\"hint\">Copie as células no Excel (Ctrl+C) e cole aqui (Ctrl+V). Funciona com ou sem a linha de cabeçalho.</span>\n  </div>\n</div>\n\n<div id=\"moPanel\" class=\"mopanel nao-imprime\" style=\"display:none\">\n  <h3>Tipo de demanda por empreendimento</h3>\n  <div class=\"mohint\">Todos os produtos (tabela embutida + cadastrados). Troque o tipo de demanda na lista — a coluna <b>Padrão</b> mostra a classificação original; linhas alteradas ficam destacadas e o <b>↺</b> volta ao padrão. As mudanças refletem na hora em todos os indicadores. Fica salvo neste computador.</div>\n  <div class=\"motools\"><input id=\"moFind\" placeholder=\"🔎 filtrar empreendimento…\" oninput=\"RP.renderMO()\"><label class=\"hint\"><input type=\"checkbox\" id=\"moOnlyChg\" onchange=\"RP.renderMO()\"> só alterados</label><span id=\"moInfo\" class=\"hint\"></span></div>\n  <div class=\"mowrap\" id=\"moRows\"></div>\n  <div class=\"mosub\">Novos empreendimentos <span class=\"mtag\">cadastro</span></div>\n  <div class=\"mohint\">Empreendimento que ainda não está na lista embutida? Cadastre aqui informando o <b>nome exatamente como aparece na coluna Empreendimento da extração</b>, a <b>chave</b> (nome curto que aparece nos relatórios — se deixar em branco, é gerada automaticamente) e o tipo de demanda. Ele passa a existir nas seleções acima e a ser classificado imediatamente.</div>\n  <div id=\"neRows\"></div>\n  <button class=\"moadd\" onclick=\"RP.neAdd()\">+ cadastrar novo empreendimento</button>\n  <div class=\"mosub\">Fases cadastradas <span class=\"mtag\">cadastro</span></div>\n  <div class=\"mohint\">Fases que vieram na extração e não estavam na tabela embutida. A categoria escolhida aqui (ou no quadro <b>Qualidade da Base</b>) define em qual etapa a fase entra. O <b>×</b> tira a classificação e a fase volta a ficar fora do relatório.</div>\n  <div id=\"fnRows\"></div>\n</div>\n\n<div class=\"page\" id=\"report\">\n  <div class=\"drop\" id=\"drop\">\n    <div class=\"big\">📋</div>\n    <h3>Cole ou abra a extração de repasse</h3>\n    <p>Forneça <b>apenas os dados da COLAR AQUI</b> — colando (Ctrl+V) ou por arquivo <b>.xlsx / .csv</b>.<br>\n    Toda a lógica (fases, momentos, filtros, tabelas) já está embutida: o relatório é calculado na hora.</p>\n  </div>\n</div>\n\n";
const XLSX=window.XLSX_0203;
const RP=window.RP={};
return (function(){
const $id=i=>RAIZ.querySelector('#'+CSS.escape(i))||document.getElementById(i);


/* ============================================================
   CONFIG EMBUTIDA — tabelas de apoio (PROCVS) + regras da RESULTADO 2
   ============================================================ */
const CFG = {
"mapEmp": {
"RESIDENCIAL METROCASA -  ACLIMAÇÃO": "ACLIMACAO",
"ALTO DA BOA VISTA - VENDAS/COMERCIAL": "ALTO DA BOA VISTA",
"ALTO DE PINHEIROS - VENDAS / COMERCIAL": "ALTO DE PINHEIROS",
"ALTO DO IPIRANGA - VENDAS / COMERCIAL": "ALTO DO IPIRANGA",
"AMADOR BUENO - VENDAS / COMERCIAL": "AMADOR BUENO",
"ARICANDUVA - VENDAS / COMERCIAL": "ARICANDUVA",
"ARTUR ALVIM - VENDAS / COMERCIAL": "ARTUR ALVIM",
"AVENIDA ITAQUERA - VENDAS / COMERCIAL": "AVENIDA ITAQUERA",
"AVENIDA VILA EMA - VENDAS/COMERCIAL": "AVENIDA VILA EMA",
"BARRA FUNDA - VENDAS / COMERCIAL": "BARRA FUNDA",
"BERRINI - VENDAS / COMERCIAL": "BERRINI",
"BOSQUE GIOVANNI GRONCHI - VENDAS/COMERCIAL": "BOSQUE GIOVANNI GRONCHI",
"BUTANTÃ - VENDAS / COMERCIAL": "BUTANTA",
"CAMBUCI - VENDAS / COMERCIAL": "CAMBUCI",
"CAMPO BELO - VENDAS / COMERCIAL": "CAMPO BELO",
"RESIDENCIAL METROCASA - CAMPO LIMPO": "CAMPO LIMPO",
"RESIDENCIAL METROCASA -  CAMPO LIMPO": "CAMPO LIMPO",
"RESIDENCIAL METROCASA -  CANGAÍBA": "CANGAIBA",
"CANGAIBA II - VENDAS / COMERCIAL": "CANGAIBA II",
"CAPÃO REDONDO - VENDAS / COMERCIAL": "CAPAO REDONDO",
"CASA VERDE - VENDAS / COMERCIAL": "CASA VERDE",
"CENTRO - VENDAS / COMERCIAL": "CENTRO",
"CIDADE UNIVERSITÁRIA - VENDAS/COMERCIAL": "CIDADE UNIVERSITARIA",
"CLUBE ANÁLIA FRANCO - VENDAS/COMERCIAL": "CLUBE ANALIA FRANCO",
"CLUBE CANGAÍBA - VENDAS/COMERCIAL": "CLUBE CANGAIBA",
"CLUBE ITAQUERA - VENDAS/COMERCIAL": "CLUBE ITAQUERA",
"CONGONHAS - VENDAS / COMERCIAL": "CONGONHAS",
"CUPECÊ - VENDAS / COMERCIAL": "CUPECE",
"DOM BOSCO - VENDAS / COMERCIAL": "DOM BOSCO",
"ERMELINO MATARAZZO - VENDAS / COMERCIAL": "ERMELINO MATARAZZO",
"ESTAÇÃO GIOVANNI GRONCHI - VENDAS / COMERCIAL": "ESTACAO GIOVANNI GRONCHI",
"ESTACAO ITABERABA - VENDAS / COMERCIAL": "ESTACAO ITABERABA",
"ESTAÇÃO JOÃO DIAS - VENDAS / COMERCIAL": "ESTACAO JOAO DIAS",
"ESTAÇÃO JOÃO PAULO I - VENDAS / COMERCIAL": "ESTACAO JOAO PAULO I",
"ESTAÇÃO LAPA - VENDAS / COMERCIAL": "ESTACAO LAPA",
"ESTAÇÃO MOOCA - VENDAS / COMERCIAL": "ESTACAO MOOCA",
"ESTAÇÃO ORATÓRIO - VENDAS/COMERCIAL": "ESTACAO ORATORIO",
"ESTAÇÃO PATRIARCA - VENDAS / COMERCIAL": "ESTACAO PATRIARCA",
"ESTAÇÃO PENHA - VENDAS / COMERCIAL": "ESTACAO PENHA",
"ESTAÇÃO PERUS - VENDAS/COMERCIAL": "ESTACAO PERUS",
"ESTAÇÃO PIRITUBA - VENDAS / COMERCIAL": "ESTACAO PIRITUBA",
"ESTAÇÃO SACOMÃ - VENDAS / COMERCIAL": "ESTACAO SACOMA",
"ESTACAO VILA DAS BELEZAS - VENDAS/COMERCIAL": "ESTACAO VILA DAS BELEZAS",
"ESTAÇÃO VILA PRUDENTE - VENDAS / COMERCIAL": "ESTACAO VILA PRUDENTE",
"ESTAÇÃO VILA SONIA - VENDAS / COMERCIAL": "ESTACAO VILA SONIA",
"ESTAÇÃO VILA TOLSTÓI - VENDAS/COMERCIAL": "ESTACAO VILA TOLSTOI",
"FREGUESIA DO Ó I - VENDAS / COMERCIAL": "FREGUESIA DO O",
"GIOVANNI GRONCHI - VENDAS / COMERCIAL": "GIOVANNI GRONCHI",
"GUILHERMINA ESPERANÇA - VENDAS / COMERCIAL": "GUILHERMINA ESPERANCA",
"INTERLAGOS - VENDAS / COMERCIAL": "INTERLAGOS",
"RESIDENCIAL METROCASA - IPIRANGA": "IPIRANGA",
"RESIDENCIAL METROCASA -  IPIRANGA": "IPIRANGA",
"IPIRANGA II - VENDAS / COMERCIAL": "IPIRANGA II",
"RESIDENCIAL METROCASA -  ITAQUERA": "ITAQUERA",
"ITAQUERA II - VENDAS / COMERCIAL": "ITAQUERA II",
"ITAQUERA III - VENDAS / COMERCIAL": "ITAQUERA III",
"JAÇANÃ - VENDAS / COMERCIAL": "JACANA",
"JAÇANÃ II - VENDAS / COMERCIAL": "JACANA II",
"JAGUARE - VENDAS / COMERCIAL": "JAGUARE",
"JARAGUÁ - VENDAS / COMERCIAL": "JARAGUA",
"JARDIM BOTÂNICO - VENDAS / COMERCIAL": "JARDIM BOTANICO",
"RESIDENCIAL METROCASA -  LAPA": "LAPA",
"LIBERDADE - VENDAS / COMERCIAL": "LIBERDADE",
"MOOCA - VENDAS / COMERCIAL": "MOOCA",
"MORUMBI - VENDAS / COMERCIAL": "MORUMBI",
"MORUMBI II - VENDAS / COMERCIAL": "MORUMBI II",
"NOVE DE JULHO - VENDAS / COMERCIAL": "NOVE DE JULHO",
"ORATÓRIO - VENDAS/COMERCIAL": "ORATORIO",
"PANAMBY - VENDAS / COMERCIAL": "PANAMBY",
"PARQUE DO CARMO - VENDAS / COMERCIAL": "PARQUE DO CARMO",
"PARQUE ECOLÓGICO - VENDAS/COMERCIAL": "PARQUE ECOLOGICO",
"PARQUE INDEPENDÊNCIA - VENDAS / COMERCIAL": "PARQUE INDEPENDENCIA",
"PARQUE NABUCO - VENDAS/COMERCIAL": "PARQUE NABUCO",
"PARQUE SÃO DOMINGOS - VENDAS / COMERCIAL": "PARQUE SAO DOMINGOS",
"RESIDENCIAL METROCASA -  PATRIARCA": "PATRIARCA",
"PAULISTA - VENDAS / COMERCIAL": "PAULISTA",
"RESIDENCIAL METROCASA -  PENHA": "PENHA",
"PENHA DE FRANÇA - VENDAS/COMERCIAL": "PENHA DE FRANCA",
"PENHA II - VENDAS / COMERCIAL": "PENHA II",
"PIRITUBA - VENDAS / COMERCIAL": "PIRITUBA",
"PIRITUBA II - VENDAS / COMERCIAL": "PIRITUBA II",
"PRAÇA DA ÁRVORE - VENDAS / COMERCIAL": "PRACA DA ARVORE",
"PRIME ALTO DO IPIRANGA - VENDAS/COMERCIAL": "PRIME ALTO DO IPIRANGA",
"PRIME SAPOPEMBA - VENDAS/COMERCIAL": "PRIME SAPOPEMBA",
"PRIME SAÚDE - VENDAS/COMERCIAL": "PRIME SAUDE",
"PRIME VILA EMA - VENDAS/COMERCIAL": "PRIME VILA EMA",
"REAL PARQUE - VENDAS / COMERCIAL": "REAL PARQUE",
"REPÚBLICA - VENDAS / COMERCIAL": "REPUBLICA",
"SABARÁ - VENDAS / COMERCIAL": "SABARA",
"SACOMÃ - VENDAS / COMERCIAL": "SACOMA",
"SACOMÃ II - VENDAS / COMERCIAL": "SACOMA II",
"SANTA CRUZ - VENDAS / COMERCIAL": "SANTA CRUZ",
"SANTANA - VENDAS / COMERCIAL": "SANTANA",
"SANTO AMARO - VENDAS / COMERCIAL": "SANTO AMARO",
"SÃO JOAQUIM - VENDAS / COMERCIAL": "SAO JOAQUIM",
"SÃO MIGUEL - VENDAS / COMERCIAL": "SAO MIGUEL",
"SÃO MIGUEL PAULISTA - VENDAS / COMERCIAL": "SAO MIGUEL PAULISTA",
"SAPOPEMBA - VENDAS / COMERCIAL": "SAPOPEMBA",
"SAÚDE - VENDAS / COMERCIAL": "SAUDE",
"TUCURUVI - VENDAS / COMERCIAL": "TUCURUVI",
"VILA CARRÃO - VENDAS/COMERCIAL": "VILA CARRAO",
"VILA CLARICE - VENDAS / COMERCIAL": "VILA CLARICE",
"VILA DAS BELEZAS - VENDAS / COMERCIAL": "VILA DAS BELEZAS",
"VILA DAS BELEZAS II - VENDAS / COMERCIAL": "VILA DAS BELEZAS II",
"VILA DOS REMÉDIOS - VENDAS / COMERCIAL": "VILA DOS REMEDIOS",
"RESIDENCIAL METROCASA -  VILA EMA": "VILA EMA",
"VILA EMA II - VENDAS / COMERCIAL": "VILA EMA II",
"VILA GUILHERME - VENDAS / COMERCIAL": "VILA GUILHERME",
"RESIDENCIAL METROCASA -  VILA MATILDE": "VILA MATILDE",
"VILA PRUDENTE - VENDAS / COMERCIAL": "VILA PRUDENTE",
"VILA PRUDENTE II - VENDAS / COMERCIAL": "VILA PRUDENTE II",
"VILA RÉ - VENDAS / COMERCIAL": "VILA RE",
"VILA ROMANA - VENDAS / COMERCIAL": "VILA ROMANA",
"VILA SONIA - VENDAS / COMERCIAL": "VILA SONIA",
"VILA SÔNIA II - VENDAS / COMERCIAL": "VILA SONIA II",
"VISTA CUPECE - VENDAS / COMERCIAL": "VISTA CUPECE",
"VIVA CAMPO LIMPO - VENDAS/COMERCIAL": "VIVA CAMPO LIMPO",
"VIVA ITAQUERA - VENDAS / COMERCIAL": "VIVA ITAQUERA",
"VIVA PENHA - VENDAS/COMERCIAL": "VIVA PENHA",
"VIVA PIRITUBA - VENDAS/COMERCIAL": "VIVA PIRITUBA",
"PRIME SANTANA - VENDAS / COMERCIAL": "PRIME SANTANA",
"CLUBE IPIRANGA - VENDAS / COMERCIAL": "CLUBE IPIRANGA",
"ESTAÇÃO SAPOPEMBA - VENDAS / COMERCIAL": "ESTACAO SAPOPEMBA",
"ESTAÇÃO SAPOPEMBA MÓD 1 - VENDAS/COMERCIAL": "ESTACAO SAPOPEMBA MOD 1",
"ESTAÇÃO SAPOPEMBA MÓD 2 - VENDAS/COMERCIAL": "ESTACAO SAPOPEMBA MOD 2",
"CLUBE GUILHERMINA - VENDAS / COMERCIAL": "CLUBE GUILHERMINA",
"CLUBE GUILHERMINA - VENDAS/COMERCIAL": "CLUBE GUILHERMINA",
"CLUBE GUARAPIRANGA - MÓDULO 1 - VENDAS/COMERCIAL": "CLUBE GUARAPIRANGA - MODULO 1",
"CLUBE GUARAPIRANGA - MÓDULO 2 - VENDAS/COMERCIAL": "CLUBE GUARAPIRANGA - MODULO 2",
"CLUBE VILA DAS BELEZAS - MÓDULO 1 - VENDAS/COMERCIAL": "CLUBE VILA DAS BELEZAS - MODULO 1",
"CLUBE VILA DAS BELEZAS - MÓDULO 2 - VENDAS/COMERCIAL": "CLUBE VILA DAS BELEZAS - MODULO 2",
"CLUBE ARICANDUVA - MODULO 1 - VENDAS/COMERCIAL": "CLUBE ARICANDUVA - MODULO 1",
"CLUBE ARICANDUVA - MÓDULO 2 - VENDAS/COMERCIAL": "CLUBE ARICANDUVA - MODULO 2",
"ESTAÇÃO GUAIANASES - VENDAS / COMERCIAL": "ESTACAO GUAIANASES",
"CLUBE JABAQUARA - VENDAS/COMERCIAL": "CLUBE JABAQUARA",
"PRIME CAMPO LIMPO - VENDAS/COMERCIAL": "PRIME CAMPO LIMPO"
},
"mapMom": {
"ACLIMACAO": "Imóvel Pronto",
"ALTO DA BOA VISTA": "Agregação",
"ALTO DE PINHEIROS": "Imóvel Pronto",
"ALTO DO IPIRANGA": "Agregação",
"AMADOR BUENO": "Agregação",
"ARICANDUVA": "Imóvel Pronto",
"ARTUR ALVIM": "Agregação",
"AVENIDA ITAQUERA": "Agregação",
"AVENIDA VILA EMA": "Agregação",
"BARRA FUNDA": "Agregação",
"BERRINI": "Imóvel Pronto",
"BOSQUE GIOVANNI GRONCHI": "Agregação",
"BUTANTA": "Agregação",
"CAMBUCI": "Agregação",
"CAMPO BELO": "Agregação",
"CAMPO LIMPO": "Imóvel Pronto",
"CANGAIBA": "Imóvel Pronto",
"CANGAIBA II": "Agregação",
"CAPAO REDONDO": "Agregação",
"CASA VERDE": "Imóvel Pronto",
"CENTRO": "Imóvel Pronto",
"CIDADE UNIVERSITARIA": "Agregação",
"CLUBE ANALIA FRANCO": "Agregação",
"CLUBE CANGAIBA": "Agregação",
"CLUBE ITAQUERA": "Agregação",
"CONGONHAS": "Imóvel Pronto",
"CUPECE": "Agregação",
"DOM BOSCO": "Imóvel Pronto",
"ERMELINO MATARAZZO": "Agregação",
"ESTACAO GIOVANNI GRONCHI": "Agregação",
"ESTACAO ITABERABA": "Agregação",
"ESTACAO JOAO DIAS": "Agregação",
"ESTACAO JOAO PAULO I": "Agregação",
"ESTACAO LAPA": "Agregação",
"ESTACAO MOOCA": "Agregação",
"ESTACAO ORATORIO": "Agregação",
"ESTACAO PATRIARCA": "Agregação",
"ESTACAO PENHA": "Agregação",
"ESTACAO PERUS": "Agregação",
"ESTACAO PIRITUBA": "Agregação",
"ESTACAO SACOMA": "Agregação",
"ESTACAO VILA DAS BELEZAS": "Agregação",
"ESTACAO VILA PRUDENTE": "Agregação",
"ESTACAO VILA SONIA": "Agregação",
"ESTACAO VILA TOLSTOI": "Agregação",
"FREGUESIA DO O": "Agregação",
"GIOVANNI GRONCHI": "Imóvel Pronto",
"GUILHERMINA ESPERANCA": "Agregação",
"INTERLAGOS": "Imóvel Pronto",
"IPIRANGA": "Imóvel Pronto",
"IPIRANGA II": "Imóvel Pronto",
"ITAQUERA": "Imóvel Pronto",
"ITAQUERA II": "Imóvel Pronto",
"ITAQUERA III": "Transferência",
"JACANA": "Agregação",
"JACANA II": "Agregação",
"JAGUARE": "Agregação",
"JARAGUA": "Imóvel Pronto",
"JARDIM BOTANICO": "Agregação",
"LAPA": "Imóvel Pronto",
"LIBERDADE": "Agregação",
"MOOCA": "Imóvel Pronto",
"MORUMBI": "Imóvel Pronto",
"MORUMBI II": "Imóvel Pronto",
"NOVE DE JULHO": "Imóvel Pronto",
"ORATORIO": "Agregação",
"PANAMBY": "Agregação",
"PARQUE DO CARMO": "Agregação",
"PARQUE ECOLOGICO": "Agregação",
"PARQUE INDEPENDENCIA": "Agregação",
"PARQUE NABUCO": "Agregação",
"PARQUE SAO DOMINGOS": "Imóvel Pronto",
"PATRIARCA": "Imóvel Pronto",
"PAULISTA": "Imóvel Pronto",
"PENHA": "Imóvel Pronto",
"PENHA DE FRANCA": "Agregação",
"PENHA II": "Agregação",
"PIRITUBA": "Imóvel Pronto",
"PIRITUBA II": "Imóvel Pronto",
"PRACA DA ARVORE": "Agregação",
"PRIME ALTO DO IPIRANGA": "Agregação",
"PRIME SAPOPEMBA": "Agregação",
"PRIME SAUDE": "Agregação",
"PRIME VILA EMA": "Agregação",
"REAL PARQUE": "Agregação",
"REPUBLICA": "Agregação",
"SABARA": "Imóvel Pronto",
"SACOMA": "Imóvel Pronto",
"SACOMA II": "Agregação",
"SANTA CRUZ": "Imóvel Pronto",
"SANTANA": "Agregação",
"SANTO AMARO": "Transferência",
"SAO JOAQUIM": "Agregação",
"SAO MIGUEL": "Imóvel Pronto",
"SAO MIGUEL PAULISTA": "Agregação",
"SAPOPEMBA": "Agregação",
"SAUDE": "Imóvel Pronto",
"TUCURUVI": "Agregação",
"VILA CARRAO": "Agregação",
"VILA CLARICE": "Agregação",
"VILA DAS BELEZAS": "Imóvel Pronto",
"VILA DAS BELEZAS II": "Agregação",
"VILA DOS REMEDIOS": "Agregação",
"VILA EMA": "Imóvel Pronto",
"VILA EMA II": "Imóvel Pronto",
"VILA GUILHERME": "Agregação",
"VILA MATILDE": "Imóvel Pronto",
"VILA PRUDENTE": "Imóvel Pronto",
"VILA PRUDENTE II": "Agregação",
"VILA RE": "Agregação",
"VILA ROMANA": "Imóvel Pronto",
"VILA SONIA": "Imóvel Pronto",
"VILA SONIA II": "Imóvel Pronto",
"VISTA CUPECE": "Agregação",
"VIVA CAMPO LIMPO": "Agregação",
"VIVA ITAQUERA": "Agregação",
"VIVA PENHA": "Agregação",
"VIVA PIRITUBA": "Agregação",
"PRIME SANTANA": "Agregação",
"CLUBE IPIRANGA": "Demanda Futura",
"ESTACAO SAPOPEMBA": "Demanda Mínima",
"ESTACAO SAPOPEMBA MOD 1": "Demanda Mínima",
"ESTACAO SAPOPEMBA MOD 2": "Demanda Mínima",
"CLUBE GUILHERMINA": "Demanda Futura",
"CLUBE GUARAPIRANGA - MODULO 2": "Demanda Futura",
"CLUBE JABAQUARA": "Demanda Futura",
"PRIME CAMPO LIMPO": "Demanda Futura"
},
"mapFase": {
"ASSINADO": "# ASSINADO",
"DEMANDA FUTURA": "# DEMANDA FUTURA",
"DISTRATO": "# DISTRATO",
"NEGOCIAÇÃO": "# NEGOCIAÇÃO",
"VENDA DIRETA": "# VENDA DIRETA",
"FINALIZADO": "1-ASSINADO",
"ASSINADO - C/AGENCIA PRESENCIAL": "1-ASSINADO",
"ASSINADO – NO CARTORIO": "1-ASSINADO",
"REGISTRADO": "1-ASSINADO",
"ASSINADO - PEND. ASSESSORIA": "1-ASSINADO",
"ASSINADO - ENTREGUE AO REGISTRO": "1-ASSINADO",
"ASSINADO - P/CONFERIR": "1-ASSINADO",
"ASSINADO - COM VENDEDOR": "1-ASSINADO",
"CONFORME - EMITIDO - PRESENCIAL": "2.0-CONFORME - AGENDADO PRESENCIAL",
"CONFORME - MINUTA ENVIADA": "2.1-CONFORME - MINUTA ENVIADA",
"CONFORME - EMITIDO": "2.1-CONFORME - MINUTA ENVIADA",
"CONFORME - EMITIDO - EM CONFERÊNCIA": "2.1-CONFORME - MINUTA ENVIADA",
"CONFORME - MINUTA LIBERADA": "2.1-CONFORME - MINUTA ENVIADA",
"CONFORME - MINUTA SOLICITADA": "2.2-CONFORME - MINUTA SOLICITADA",
"CONFORME - EMITIR MINUTA": "2.2-CONFORME - MINUTA SOLICITADA",
"CONFORME - EM EDIÇÃO": "2.3-CONFORME - EM EDIÇÃO",
"CONFORME - AGREGAÇÃO": "2.4-CONFORME - AGREGAÇÃO",
"CONFORME - DEMANDA": "2.5-CONFORME - DEMANDA",
"CONFORME - AGENDADO PRESENCIAL": "2-CONFORME - AGENDADO PRESENCIAL",
"NA CEHOP - ANALISE": "3.0-NA CEHOP - ANALISE",
"NA CEHOP - INTERNALIZADO": "3.0-NA CEHOP - ANALISE",
"NA CEHOP - INCONFORME": "3.2-NA CEHOP - INCONFORME",
"SUBIR - SUBIR": "4.0-SUBIR - SUBIR",
"SUBIR - SIOPI": "4.0-SUBIR - SUBIR",
"SUBIR - INTERNALIZADO": "4.1-SUBIR - INTERNALIZADO",
"SUBIR - PEND. FORMULARIOS": "4.2-SUBIR - PEND. FORMULARIOS",
"SUBIR - PEND. DOCUMENTOS": "4.3-SUBIR - PEND. DOCUMENTOS",
"SUBIR - IMÓVEL PRONTO": "4.4-SUBIR - IMÓVEL PRONTO",
"FGTS - DEBITAR": "5.0-FGTS - AGUARD. RESSARCIMENTO",
"FGTS - COM ERRO": "5.0-FGTS - AGUARD. RESSARCIMENTO",
"FGTS - INTERNALIZADO": "5.1-FGTS - INTERNALIZADO",
"FGTS - PEND. AUTORIZAÇÃO": "5-FGTS - AGUARD. RESSARCIMENTO",
"FGTS - AGUARD. RESSARCIMENTO": "5-FGTS - AGUARD. RESSARCIMENTO",
"ENT - RETORNAR CONTATO": "6.1-ENT - RETORNAR CONTATO",
"ENT - DEMANDA MINIMA": "6.2-ENT - DEMANDA MINIMA",
"ENT - AGENDADO PRESENCIAL": "6-ENT - AGENDADO PRESENCIAL",
"ENT - CONTATO S/SUCESSO": "6.1-ENT - RETORNAR CONTATO",
"VENDA NOVA": "7.0-VENDA NOVA",
"REAVALIAR - PEND. DOCS.": "REPASSE FUTURO",
"CONFORME - RESTRIÇÃO": "EM NEGOCIAÇÃO",
"ENT - NEGOCIAÇÃO": "EM NEGOCIAÇÃO",
"REAVALIAR": "REPASSE FUTURO",
"REAVALIAR - INTERNALIZADO": "REPASSE FUTURO",
"REAVALIAR - NEGOCIAÇÃO": "EM NEGOCIAÇÃO",
"REAVALIAR - RESTRIÇÃO": "EM NEGOCIAÇÃO",
"SUBIR - NEGOCIAÇÃO": "EM NEGOCIAÇÃO"
},
"mapBucket": {
"# ASSINADO": "SUBIR",
"# DEMANDA FUTURA": "SUBIR",
"# DISTRATO": "SUBIR",
"# NEGOCIAÇÃO": "SUBIR",
"# VENDA DIRETA": "SUBIR",
"1-ASSINADO": "1 -ASSINADO",
"2.0-CONFORME - AGENDADO PRESENCIAL": "2-CONFORME",
"2.1-CONFORME - MINUTA ENVIADA": "2-CONFORME",
"2.2-CONFORME - MINUTA SOLICITADA": "2-CONFORME",
"2.3-CONFORME - EM EDIÇÃO": "2-CONFORME",
"2.4-CONFORME - AGREGAÇÃO": "2-CONFORME",
"2.5-CONFORME - DEMANDA": "2-CONFORME",
"3.0-NA CEHOP - ANALISE": "3-NA CEHOP",
"3.1-NA CEHOP - INTERNALIZADO": "3-NA CEHOP",
"3.2-NA CEHOP - INCONFORME": "3-NA CEHOP",
"4.0-SUBIR - SUBIR": "4-SUBIR",
"4.1-SUBIR - INTERNALIZADO": "4-SUBIR",
"4.2-SUBIR - PEND. FORMULARIOS": "4-SUBIR",
"4.3-SUBIR - PEND. DOCUMENTOS": "4-SUBIR",
"4.4-SUBIR - IMÓVEL PRONTO": "4-SUBIR",
"5.0-FGTS - AGUARD. RESSARCIMENTO": "5-FGTS",
"5.1-FGTS - INTERNALIZADO": "5-FGTS",
"6.0-ENT - AGENDADO PRESENCIAL": "6-ENTREVISTA",
"6.1-ENT - RETORNAR CONTATO": "6-ENTREVISTA",
"6.2-ENT - DEMANDA MINIMA": "6-ENTREVISTA",
"7.0-VENDA NOVA": "7-VENDA NOVA"
},
"considera": [
"2-CONFORME - AGENDADO PRESENCIAL",
"2.0-CONFORME - AGENDADO PRESENCIAL",
"2.1-CONFORME - MINUTA ENVIADA",
"2.2-CONFORME - MINUTA SOLICITADA",
"2.3-CONFORME - EM EDIÇÃO",
"2.4-CONFORME - AGREGAÇÃO",
"2.5-CONFORME - DEMANDA",
"3.0-NA CEHOP - ANALISE",
"3.1-NA CEHOP - INTERNALIZADO",
"3.2-NA CEHOP - INCONFORME",
"4.0-SUBIR - SUBIR",
"4.1-SUBIR - INTERNALIZADO",
"4.2-SUBIR - PEND. FORMULARIOS",
"4.3-SUBIR - PEND. DOCUMENTOS",
"4.4-SUBIR - IMÓVEL PRONTO",
"5-FGTS - AGUARD. RESSARCIMENTO",
"5.0-FGTS - AGUARD. RESSARCIMENTO",
"5.1-FGTS - INTERNALIZADO",
"6-ENT - AGENDADO PRESENCIAL",
"6.1-ENT - RETORNAR CONTATO",
"6.2-ENT - DEMANDA MINIMA",
"7.0-VENDA NOVA"
]
};
const MOMS_BASE = ["Agregação","Demanda Mínima","Imóvel Pronto","Transferência"];
const momKey = m => m==null ? "(sem classificação)" : m;
const TITULO = "ESTEIRA DE REPASSE";

const T = v => v==null ? "" : String(v).trim();
const U = v => T(v).toUpperCase();   // normaliza (VLOOKUP do Excel ignora maiúsc/minúsc)
// sem acentos, maiúsculo — padrão das CHAVES de empreendimento (ex.: ESTAÇÃO -> ESTACAO)
const SA = v => U(v).normalize("NFD").replace(/[̀-ͯ]/g,"");
// chave de comparação: sem acentos, travessão = hífen, espaços únicos e sem espaço ao redor de "/" e "-"
// (ex.: "ESTAÇÃO SAPOPEMBA - VENDAS/COMERCIAL" == "ESTACAO SAPOPEMBA - VENDAS / COMERCIAL")
const NK = v => SA(String(v==null?"":v).replace(/[–—]/g,"-")).replace(/\s+/g," ").replace(/\s*([\/\-])\s*/g,"$1");
function normCons(c){ var s=T(c); return (s!=="" && U(s).indexOf("MBA")===0) ? "MBA" : s; }  // MBA 1/2/3 -> MBA
// fase-resumo (bucket) derivado do número da fase — cobre as variantes com e sem ".0"
// (ex.: "2-CONFORME - AGENDADO PRESENCIAL" e "2.0-CONFORME - AGENDADO PRESENCIAL" -> 2-CONFORME)
var BUCKET_BY_N={"1":"1 -ASSINADO","2":"2-CONFORME","3":"3-NA CEHOP","4":"4-SUBIR","5":"5-FGTS","6":"6-ENTREVISTA","7":"7-VENDA NOVA"};
function faseBucket(fase){
  if(fase==null) return undefined;
  var s=T(fase);
  if(s.indexOf("#")>=0) return undefined;      // # ASSINADO, # DISTRATO... não entram no funil
  var m=s.match(/^(\d)/);                       // EM NEGOCIAÇÃO / REPASSE FUTURO não têm número
  return m ? BUCKET_BY_N[m[1]] : undefined;
}

// monta as tabelas de lookup a partir da CONFIG embutida
const L = (()=>{
  const nkMap = (o,fv) => { const m=new Map(); for(const k in o) m.set(NK(k), fv?fv(o[k]):o[k]); return m; };
  const exMap = o => { const m=new Map(); for(const k in o) m.set(T(k), o[k]); return m; };
  return {
    mapEmp:  nkMap(CFG.mapEmp, SA),  // rawEmp  -> CHAVE (sem acentos); busca ignora acento/espaços
    mapFase: nkMap(CFG.mapFase),     // rawFase -> FASE final; busca ignora acento/espaços
    mapMom:  exMap(CFG.mapMom),      // CHAVE   -> MOMENTO
    mapBucket: exMap(CFG.mapBucket), // FASE    -> bucket
    considera: new Set(CFG.considera)
  };
})();

// ---- classificação editável: tipo de demanda por empreendimento (override sobre a embutida) ----
var EMB_MOM={}; Object.keys(CFG.mapMom).forEach(function(k){ EMB_MOM[SA(k)]=CFG.mapMom[k]; });
var EMP_ALL=Object.keys(EMB_MOM).sort();
var MOM_TYPES=["Agregação","Demanda Mínima","Demanda Futura","Imóvel Pronto","Transferência"];
var MOM_ESPECIAIS={"Demanda Mínima":1,"Demanda Futura":1,"Transferência":1};
// v3 guarda SÓ o que a usuária mudou (diferente do padrão). A v2 copiava a tabela embutida para o
// navegador, e essa cópia travava mudanças posteriores da tabela. Na migração, descarta as entradas
// que eram só essa cópia automática (valores da tabela antiga) e mantém as alterações reais.
var MO_SEED_V2={"ARICANDUVA":"Transferência","ITAQUERA III":"Transferência","SANTO AMARO":"Transferência","PRIME SANTANA":"Demanda Mínima",
  "CLUBE IPIRANGA":"Demanda Futura","ESTACAO SAPOPEMBA":"Demanda Futura","CLUBE GUILHERMINA":"Demanda Futura"};
function moLoad(){
  try{ var s=localStorage.getItem("momov3");
    if(s===null){
      var old=JSON.parse(localStorage.getItem("momov2")||"[]")||[];
      var keep=old.filter(function(r){ return r && r.emp && MO_SEED_V2[SA(r.emp)]!==r.tipo && EMB_MOM[SA(r.emp)]!==r.tipo; });
      localStorage.setItem("momov3",JSON.stringify(keep)); return keep; }
    return JSON.parse(s)||[];
  }catch(e){ return []; }
}
function moSave(a){ try{ localStorage.setItem("momov3", JSON.stringify(a)); }catch(e){} }
function moMap(){ var m={}; moLoad().forEach(function(r){ if(r.emp) m[SA(r.emp)]=r.tipo; }); return m; }

// ---- novos empreendimentos cadastrados pelo usuário (não estão na lista embutida) ----
// cada item: {raw: nome como aparece na extração, chave: nome curto usado nos relatórios, tipo: tipo de demanda}
function neLoad(){ try{ return JSON.parse(localStorage.getItem("empnovo")||"[]")||[]; }catch(e){ return []; } }
function neSave(a){ try{ localStorage.setItem("empnovo", JSON.stringify(a)); }catch(e){} }
// gera a chave curta a partir do nome bruto (remove prefixo/sufixo padrão e acentos)
function neAutoChave(raw){
  return U(raw).normalize("NFD").replace(/[̀-ͯ]/g,"")
    .replace(/^RESIDENCIAL\s+METROCASA\s*-\s*/,"").replace(/\s*-\s*VENDAS\s*\/?\s*COMERCIAL\s*$/,"")
    .replace(/\s+/g," ").trim();
}
function neChave(r){ var c=T(r.chave); return c ? SA(c) : neAutoChave(r.raw); }
// lookups derivados (recalculados a cada chamada — o cadastro é pequeno)
function neIndex(){
  var byRaw={}, tipo={}, chaves=[];
  neLoad().forEach(function(r){ var k=neChave(r); if(!k) return;
    if(T(r.raw)) byRaw[NK(r.raw)]=k;
    tipo[k]=r.tipo||"Agregação"; if(chaves.indexOf(k)<0) chaves.push(k); });
  return {byRaw:byRaw, tipo:tipo, chaves:chaves};
}
// rawEmp -> chave: tabela embutida primeiro; depois cadastro (nome exato); por fim, se o nome bruto contiver a chave cadastrada
function empChave(rawEmp, ne){
  var u=NK(rawEmp); if(!u) return undefined;
  var k=L.mapEmp.get(u); if(k!=null) return k;
  if(!ne) ne=neIndex();
  if(ne.byRaw[u]) return ne.byRaw[u];
  var un=SA(rawEmp);
  for(var i=0;i<ne.chaves.length;i++){ if(un.indexOf(ne.chaves[i])>=0) return ne.chaves[i]; }
  return undefined;
}
// ---- fases novas classificadas pela usuária (as que não estão na tabela embutida) ----
// guardado como { NK(fase original): {raw, code} } — code é uma das fases finais da tabela (2.1-CONFORME…, 5.0-FGTS…)
function fnLoad(){ try{ return JSON.parse(localStorage.getItem("fasenova")||"{}")||{}; }catch(e){ return {}; } }
function fnSave(o){ try{ localStorage.setItem("fasenova", JSON.stringify(o)); }catch(e){} }
function fnSet(raw, code){ var o=fnLoad(), k=NK(raw); if(code) o[k]={raw:T(raw), code:code}; else delete o[k]; fnSave(o);
  if(RAWROWS) recompute(); if($id("moPanel").style.display==="block") renderFN(); }
// categorias oferecidas na seleção: todas as fases finais da tabela, agrupadas por etapa
var FASE_GROUPS=(function(){
  var codes=[]; Object.keys(CFG.mapFase).forEach(function(k){ var v=CFG.mapFase[k]; if(codes.indexOf(v)<0) codes.push(v); });
  var g={}, ord=[];
  codes.forEach(function(c){ var m=String(c).match(/^(\d)/);
    var lb = m ? (({"1":"1 · Assinado","2":"2 · Conforme","3":"3 · Na Cehop","4":"4 · Subir","5":"5 · FGTS","6":"6 · Entrevista","7":"7 · Venda Nova"})[m[1]]||m[1])
               : (c==="EM NEGOCIAÇÃO" ? "Negociação" : "Fora da esteira (#)");
    if(!g[lb]){ g[lb]=[]; ord.push(lb); } g[lb].push(c); });
  ord.sort(function(a,b){ var na=/^\d/.test(a)?a:"9"+a, nb=/^\d/.test(b)?b:"9"+b; return na<nb?-1:na>nb?1:0; });
  return ord.map(function(lb){ return {lbl:lb, codes:g[lb].sort(function(a,b){ return a<b?-1:a>b?1:0; })}; });
})();
function faseSel(raw, cur){
  return '<select class="mosel qsel" data-raw="'+esc(raw)+'" onchange="RP.fnSet(this.dataset.raw,this.value)">'
    +'<option value="">— escolha a categoria —</option>'
    +FASE_GROUPS.map(function(g){ return '<optgroup label="'+esc(g.lbl)+'">'
      +g.codes.map(function(c){ return '<option'+(c===cur?' selected':'')+'>'+esc(c)+'</option>'; }).join('')+'</optgroup>'; }).join('')
    +'</select>';
}

// lista de empreendimentos disponíveis nas seleções: embutidos + cadastrados
function empAll(){ var s=EMP_ALL.slice(); neIndex().chaves.forEach(function(k){ if(s.indexOf(k)<0) s.push(k); }); return s.sort(); }
function effMom(chave, ov, ne){ if(chave==null) return undefined; var t=SA(chave); if(!ov) ov=moMap();
  if(t in ov) return ov[t]; if(t in EMB_MOM) return EMB_MOM[t]; if(!ne) ne=neIndex(); return ne.tipo[t]; }

function monthYear(v){
  if(v instanceof Date) return [v.getUTCMonth()+1, v.getUTCFullYear()];
  if(typeof v==="number" && XLSX && XLSX.SSF){ const d=XLSX.SSF.parse_date_code(v); if(d) return [d.m,d.y]; }
  const s=T(v); let m=s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/); if(m) return [+m[2],+m[3]];
  m=s.match(/^(\d{4})-(\d{2})-(\d{2})/); if(m) return [+m[2],+m[1]];
  return [null,null];
}

// resolve as colunas da extração (por cabeçalho; se não houver, usa posições fixas da COLAR AQUI)
function resolveCols(row0){
  const idx={emp:null,dt:null,fase:null,status:null,consult:null,ctr:null}; let header=false;
  if(row0){
    row0.forEach((c,i)=>{
      const h=T(c).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/\s+/g,"");
      if(h==="empreendimento"){idx.emp=i; header=true;}
      else if(h==="fase"){idx.fase=i; header=true;}
      else if(h==="status"){idx.status=i;}
      else if(h==="dataassinatura"){idx.dt=i;}
      else if(h==="consultoria"){idx.consult=i;}
      else if(h==="numero_contrato_crm"){idx.ctr=i;}
    });
  }
  if(idx.emp==null) idx.emp=1;        // B
  if(idx.dt==null) idx.dt=20;         // U
  if(idx.fase==null) idx.fase=25;     // Z
  if(idx.status==null) idx.status=27; // AB
  if(idx.consult==null) idx.consult=10; // K
  if(!header) idx.ctr=0;              // A (Numero_Contrato_CRM) — usado para ignorar vendas duplicadas
  return {idx, header};
}

// ---- vendas ignoradas: contratos duplicados/indevidos na extração (ficam fora de TODOS os números) ----
var IGNORAR_CTR={
  "0192V25":"Duplicada do contrato 0192V2 — ESTAÇÃO SAPOPEMBA, unidade 2-0212, LINCOLN HENRIQUE MIRANDA GOMES"
};
var IGNORADAS=[];   // preenchido a cada cálculo (mostrado no quadro Qualidade da Base)

// empreendimentos sempre em Demanda Futura (chave SEM acento, maiúsculo)
const DF_EMP = {"CLUBE IPIRANGA":1, "CLUBE GUARAPIRANGA - MODULO 2":1, "CLUBE CAMPO LIMPO":1, "PRIME CAMPO LIMPO":1, "CLUBE JABAQUARA":1};
function computeRecs(rows, refM, refY){
  const {idx,header}=resolveCols(rows[0]);
  const ov=moMap();   // override de classificação (uma vez)
  const ne=neIndex(); // empreendimentos cadastrados pelo usuário (uma vez)
  const fn=fnLoad();  // fases novas classificadas pelo usuário (uma vez)
  IGNORADAS=[];
  const recs=[];
  for(let i=header?1:0; i<rows.length; i++){
    const row=rows[i]; if(!row) continue;
    const rawEmp=row[idx.emp], dtAssin=row[idx.dt], rawFase=row[idx.fase], statusFull=row[idx.status], consultoria=normCons(row[idx.consult]);
    if(T(rawEmp)==="" && T(rawFase)==="") continue;
    const ctrIgn = idx.ctr!=null ? SA(row[idx.ctr]) : "";
    if(ctrIgn && IGNORAR_CTR[ctrIgn]){ IGNORADAS.push({ctr:ctrIgn, motivo:IGNORAR_CTR[ctrIgn], fase:T(rawFase)}); continue; }
    const chave  = empChave(rawEmp, ne);
    const momento= chave!=null ? effMom(chave, ov, ne) : undefined;
    let fase, faseUser=false;
    if(statusFull && U(statusFull).indexOf("REPASSE FUTURO")>=0) fase="REPASSE FUTURO";
    else { fase = L.mapFase.get(NK(rawFase));
      if(fase==null && fn[NK(rawFase)]){ fase=fn[NK(rawFase)].code; faseUser=true; } }
    // Demanda Futura por empreendimento: vale mesmo com status REPASSE FUTURO.
    // Linhas já assinadas mantêm a fase (não somem da contagem de assinados).
    const dfK = SA(chave!=null ? chave : rawEmp);
    if(DF_EMP[dfK] && !(fase!=null && String(fase).indexOf("ASSIN")>=0)) fase="# DEMANDA FUTURA";
    const bucket = faseBucket(fase);
    const fs = fase==null ? "" : String(fase);
    let cons=0;
    if(fase!=null && fs.indexOf("#")<0){
      if(fs==="1-ASSINADO"){ const my=monthYear(dtAssin); cons=(my[0]===refM && my[1]===refY)?1:(L.considera.has("1-ASSINADO")?1:0); }
      else cons = L.considera.has(fs)?1:0;
    }
    recs.push({chave,momento,fase,bucket,cons,consultoria, empRaw:T(rawEmp), faseRaw:T(rawFase), faseUser});
  }
  return recs;
}

function faseKey(f){
  const m=String(f).match(/^(\d+)([.\-])(\d+)?/);
  if(!m) return [999,999,String(f)];
  const major=+m[1], minor = m[2]==="." ? (m[3]!=null?+m[3]:0) : 99;
  return [major,minor,String(f)];
}

function buildData(recs, refISO){
  const cnt = p => { let n=0; for(const r of recs) if(p(r)) n++; return n; };
  const kpis=[
    {label:"DEMANDA TOTAL",      value: cnt(r=>r.cons===1)},
    {label:"ASSINADO",           value: cnt(r=>r.cons===1 && r.bucket==="1 -ASSINADO")},
    {label:"DEMANDA MÍNIMA",     value: cnt(r=>r.momento==="Demanda Mínima")},
    {label:"REPASSE FUTURO",     value: cnt(r=>r.fase==="REPASSE FUTURO")},
    // ESTEIRA TOTAL = demanda total + repasse futuro
    {label:"ESTEIRA TOTAL",      value: cnt(r=>r.cons===1) + cnt(r=>r.fase==="REPASSE FUTURO")},
    // NA ESTEIRA = tudo em andamento (etapas 2 a 7) → sempre DEMANDA TOTAL − ASSINADO
    {label:"NA ESTEIRA",         value: cnt(r=>r.cons===1 && r.bucket!=="1 -ASSINADO")},
    {label:"ESTEIRA NEGOCIAÇÃO", value: cnt(r=>r.fase==="EM NEGOCIAÇÃO")},
    {label:"TRANSFERÊNCIAS",     value: cnt(r=>r.cons===1 && r.momento==="Transferência")},
    {label:"EMPREENDIMENTOS",    value: new Set(recs.filter(r=>r.cons===1 && r.chave).map(r=>String(r.chave))).size},
  ];
  const fb={}; for(const r of recs) if(r.cons===1 && r.bucket && "123456".indexOf(String(r.bucket)[0])>=0) fb[r.bucket]=(fb[r.bucket]||0)+1;
  const funTot=Object.values(fb).reduce((a,b)=>a+b,0);
  const funil=Object.keys(fb).sort().map(k=>({fase:k, volume:fb[k], pct: funTot?fb[k]/funTot:0}));
  // matriz agrupada por fase-resumo (executiva): 6 grupos + Outros, x tipo de demanda
  const BUCKORDER=["1 -ASSINADO","2-CONFORME","3-NA CEHOP","4-SUBIR","5-FGTS","6-ENTREVISTA","7-VENDA NOVA"];
  const BUCKLBL={"1 -ASSINADO":"1 · Assinado","2-CONFORME":"2 · Conforme","3-NA CEHOP":"3 · Na Cehop","4-SUBIR":"4 · Subir","5-FGTS":"5 · FGTS","6-ENTREVISTA":"6 · Entrevista","7-VENDA NOVA":"7 · Venda Nova","Outros":"Outros"};
  const mat={}; const momSet=new Set();
  for(const r of recs) if(r.cons===1){ const b=(r.bucket&&BUCKORDER.indexOf(r.bucket)>=0)?r.bucket:"Outros"; const mk=momKey(r.momento); momSet.add(mk); (mat[b]=mat[b]||{})[mk]=((mat[b]||{})[mk]||0)+1; }
  // colunas: as 4 padrão (se presentes) + quaisquer outras (ex.: Demanda Futura) — o total sempre fecha
  const MOMS = MOMS_BASE.filter(m=>momSet.has(m)).concat(Array.from(momSet).filter(m=>!MOMS_BASE.includes(m)).sort());
  const ordB = BUCKORDER.filter(b=>mat[b]).concat(mat["Outros"]?["Outros"]:[]);
  const gtot={}; MOMS.forEach(m=>gtot[m]=0);
  const fases=ordB.map(b=>{ const line=[BUCKLBL[b]||b]; let t=0; MOMS.forEach(m=>{const v=(mat[b][m]||0); line.push(v||null); gtot[m]+=v; t+=v;}); line.push(t); return line; });
  fases.push(["Total Geral", ...MOMS.map(m=>gtot[m]), MOMS.reduce((a,m)=>a+gtot[m],0)]);
  // matriz DETALHADA: fases inteiras (2.0, 2.1, ...) x tipo de demanda
  const matD={};
  for(const r of recs) if(r.cons===1){ const f=(r.fase==null?"(sem)":String(r.fase)); const mk=momKey(r.momento); (matD[f]=matD[f]||{})[mk]=((matD[f]||{})[mk]||0)+1; }
  const dKeys=Object.keys(matD).filter(f=>f!=="undefined"&&f!=="null")
    .sort((a,b)=>{const ka=faseKey(a),kb=faseKey(b); return ka[0]-kb[0]||ka[1]-kb[1]||(ka[2]<kb[2]?-1:ka[2]>kb[2]?1:0);});
  const gtotD={}; MOMS.forEach(m=>gtotD[m]=0);
  const fasesDet=dKeys.map(f=>{ const line=[f]; let t=0; MOMS.forEach(m=>{const v=(matD[f][m]||0); line.push(v||null); gtotD[m]+=v; t+=v;}); line.push(t); return line; });
  fasesDet.push(["Total Geral", ...MOMS.map(m=>gtotD[m]), MOMS.reduce((a,m)=>a+gtotD[m],0)]);
  const ac={}; for(const r of recs) if(r.cons===1 && r.bucket==="1 -ASSINADO" && r.chave) ac[r.chave]=(ac[r.chave]||0)+1;
  const assTot=Object.values(ac).reduce((a,b)=>a+b,0);
  const assinados=Object.keys(ac).map(k=>({produto:k, volume:ac[k], pct:assTot?ac[k]/assTot:0})).sort((a,b)=>b.volume-a.volume);
  const rf={}, dfm={};
  // todas as linhas entram (sem chave cadastrada, pelo nome da extração), para o total bater com o card REPASSE FUTURO
  const fk=r=> r.chave!=null ? r.chave : (SA(r.empRaw).replace(/\s*-\s*VENDAS\s*\/\s*COMERCIAL\s*$/,"").trim() || "(sem empreendimento)");
  for(const r of recs){ if(r.fase==="REPASSE FUTURO") rf[fk(r)]=(rf[fk(r)]||0)+1;
                        if(r.fase==="# DEMANDA FUTURA") dfm[fk(r)]=(dfm[fk(r)]||0)+1; }
  const rfTot=Object.values(rf).reduce((a,b)=>a+b,0), dfTot=Object.values(dfm).reduce((a,b)=>a+b,0), grand=rfTot+dfTot;
  const futuro=[{produto:"REPASSE FUTURO", qte:rfTot, pct:grand?rfTot/grand:0, kind:"rfG"}];
  const rfK=Object.keys(rf).sort((a,b)=>rf[b]-rf[a]);
  rfK.slice(0,10).forEach(k=>futuro.push({produto:k, qte:rf[k], pct:rfTot?rf[k]/rfTot:0, kind:"rf"}));
  if(rfK.length>10){ const o=rfK.slice(10).reduce((a,k)=>a+rf[k],0); futuro.push({produto:"+ "+(rfK.length-10)+" outros empreendimentos", qte:o, pct:rfTot?o/rfTot:0, kind:"rf"}); }
  futuro.push({produto:"# DEMANDA FUTURA", qte:dfTot, pct:grand?dfTot/grand:0, kind:"dfG"});
  Object.keys(dfm).sort((a,b)=>dfm[b]-dfm[a]).forEach(k=>futuro.push({produto:k, qte:dfm[k], pct:dfTot?dfm[k]/dfTot:0, kind:"df"}));
  futuro.push({produto:"Total Geral", qte:grand, pct:1, kind:"tot"});

  // ----- distribuição por tipo de demanda (momento) -----
  const demTot = MOMS.reduce((a,m)=>a+gtot[m],0);
  // "Demanda Futura" mostra o mesmo total da tabela Repasse & Demanda Futura (fora da esteira);
  // as linhas na esteira com tipo Demanda Futura continuam contadas na esteira e aparecem como nota.
  const dfEst = gtot["Demanda Futura"]||0;
  const momentos = MOMS.filter(m=>m!=="Demanda Futura").map(m=>({nome:m, total:gtot[m], pct: demTot?gtot[m]/demTot:0}));
  if(dfTot>0 || dfEst>0) momentos.push({nome:"Demanda Futura", total:dfTot, pct:0, fora:true, naEsteira:dfEst});
  momentos.sort((a,b)=>b.total-a.total);

  // ----- responsabilidade por consultoria (ativos x concluídos + fases) -----
  const BUCKS=["2-CONFORME","3-NA CEHOP","4-SUBIR","5-FGTS","6-ENTREVISTA","7-VENDA NOVA"];
  const cmap={};
  for(const r of recs) if(r.cons===1){
    const cn=(r.consultoria==null||String(r.consultoria).trim()==="")?"(sem consultoria)":String(r.consultoria).trim();
    const o=cmap[cn]||(cmap[cn]={nome:cn,ativos:0,concluidos:0,total:0,buckets:{},outros:0});
    o.total++;
    if(r.bucket==="1 -ASSINADO") o.concluidos++;
    else { o.ativos++;
      if(BUCKS.indexOf(r.bucket)>=0) o.buckets[r.bucket]=(o.buckets[r.bucket]||0)+1; else o.outros++; }
  }
  const consultorias=Object.values(cmap).sort((a,b)=>b.total-a.total);
  const temOutros=consultorias.some(c=>c.outros>0);
  const consCols=BUCKS.filter(b=>consultorias.some(c=>c.buckets[b])).concat(temOutros?["Outros"]:[]);
  const consTot={ativos:0,concluidos:0,total:0,buckets:{},outros:0};
  consultorias.forEach(c=>{ consTot.ativos+=c.ativos; consTot.concluidos+=c.concluidos; consTot.total+=c.total; consTot.outros+=c.outros;
    BUCKS.forEach(b=>{ if(c.buckets[b]) consTot.buckets[b]=(consTot.buckets[b]||0)+c.buckets[b]; }); });

  // ----- funil ordenado 6 -> 1, com distribuição por consultoria -----
  const funOrder=["1 -ASSINADO","2-CONFORME","3-NA CEHOP","4-SUBIR","5-FGTS","6-ENTREVISTA","7-VENDA NOVA"];
  const funLbl={"1 -ASSINADO":"1 · Assinado","2-CONFORME":"2 · Conforme","3-NA CEHOP":"3 · Na Cehop","4-SUBIR":"4 · Subir","5-FGTS":"5 · FGTS","6-ENTREVISTA":"6 · Entrevista","7-VENDA NOVA":"7 · Venda Nova"};
  const fmap={}, consAll={};
  for(const r of recs) if(r.cons===1 && funOrder.indexOf(r.bucket)>=0){
    const cn=(r.consultoria==null||String(r.consultoria).trim()==="")?"(sem)":String(r.consultoria).trim();
    const o=fmap[r.bucket]||(fmap[r.bucket]={total:0,cons:{}}); o.total++; o.cons[cn]=(o.cons[cn]||0)+1; consAll[cn]=(consAll[cn]||0)+1;
  }
  const consOrder=Object.keys(consAll).sort((a,b)=>consAll[b]-consAll[a]);
  const funilDet=funOrder.map(b=>({key:b, nome:funLbl[b], total:(fmap[b]?fmap[b].total:0), cons:(fmap[b]?fmap[b].cons:{})}))
    .filter(f=> f.key!=="7-VENDA NOVA" || f.total>0);

  // ----- matriz FASES (inteiras) x TIPO DE DEMANDA x CONSULTORIA -----
  const matC={}, consByMom={};
  for(const r of recs) if(r.cons===1){
    const f=(r.fase==null?"(sem)":String(r.fase));
    const mk=momKey(r.momento);
    const cn=(r.consultoria==null||String(r.consultoria).trim()==="")?"(sem)":String(r.consultoria).trim();
    matC[f]=matC[f]||{}; matC[f][mk]=matC[f][mk]||{};
    matC[f][mk][cn]=(matC[f][mk][cn]||0)+1;
    consByMom[mk]=consByMom[mk]||{}; consByMom[mk][cn]=1;
  }
  const ordCons=(a,b)=>{ const ia=consOrder.indexOf(a), ib=consOrder.indexOf(b); return (ia<0?99:ia)-(ib<0?99:ib) || (a<b?-1:a>b?1:0); };
  const cmoms=MOMS.map(m=>({nome:m, cons:Object.keys(consByMom[m]||{}).sort(ordCons)})).filter(m=>m.cons.length>0);
  const cRows=dKeys.map(f=>{
    const vals=[]; let tot=0;
    cmoms.forEach(m=>{ let mt=0;
      m.cons.forEach(c=>{ const v=((matC[f][m.nome]||{})[c])||0; vals.push(v||null); mt+=v; });
      vals.push(mt||null); tot+=mt; });
    return {fase:f, vals, total:tot};
  });
  const tVals=[]; let tTot=0;
  cmoms.forEach(m=>{ let mt=0;
    m.cons.forEach(c=>{ let s=0; dKeys.forEach(f=>{ s+=((matC[f][m.nome]||{})[c])||0; }); tVals.push(s||null); mt+=s; });
    tVals.push(mt); tTot+=mt; });
  const consMtx={moms:cmoms, rows:cRows, totalVals:tVals, totalGeral:tTot};

  // ----- FASES ORIGINAIS da extração (sem unificar), agrupadas pela etapa -----
  const consName=r=>(r.consultoria==null||T(r.consultoria)==="")?"(sem)":T(r.consultoria);
  const detMap={};
  for(const r of recs) if(r.cons===1){
    const raw=T(r.faseRaw)||"(vazio)", k=String(r.fase)+"\u0001"+raw;
    const o=detMap[k]||(detMap[k]={fase:String(r.fase), raw:raw, bucket:r.bucket||"Outros", m:{}, c:{}, tot:0, user:!!r.faseUser});
    const mk=momKey(r.momento), cn=consName(r);
    o.m[mk]=(o.m[mk]||0)+1; o.tot++;
    o.c[mk]=o.c[mk]||{}; o.c[mk][cn]=(o.c[mk][cn]||0)+1;
  }
  const detRows=Object.values(detMap).sort((a,b)=>{ const ka=faseKey(a.fase),kb=faseKey(b.fase);
    return ka[0]-kb[0]||ka[1]-kb[1]||(ka[2]<kb[2]?-1:ka[2]>kb[2]?1:0)||(a.raw<b.raw?-1:a.raw>b.raw?1:0); });

  // ----- NEGOCIAÇÕES por produto (mesmo critério do KPI: fase final EM NEGOCIAÇÃO) -----
  const ngMap={}, ngCol={}; let ngTot=0;
  for(const r of recs) if(r.fase==="EM NEGOCIAÇÃO"){
    const p=r.chave!=null?String(r.chave):"(sem classificação)", rf2=T(r.faseRaw)||"(vazio)";
    const o=ngMap[p]||(ngMap[p]={produto:p, mom:momKey(r.momento), tot:0, f:{}});
    o.tot++; o.f[rf2]=(o.f[rf2]||0)+1; ngCol[rf2]=(ngCol[rf2]||0)+1; ngTot++;
  }
  const negoc={cols:Object.keys(ngCol).sort((a,b)=>ngCol[b]-ngCol[a]), colTot:ngCol, total:ngTot,
               rows:Object.values(ngMap).sort((a,b)=>b.tot-a.tot||(a.produto<b.produto?-1:1))};

  // ----- QUALIDADE DA BASE: o que não está parametrizado -----
  const diag={empSem:{}, tipoSem:{}, faseSem:{}, vnSemTipo:0, semClassCons:0};
  for(const r of recs){
    if(r.cons===1 && r.momento==null) diag.semClassCons++;
    if(r.vendaNova){ if(!r.momento) diag.vnSemTipo++; continue; }
    if(r.chave==null && r.empRaw) diag.empSem[r.empRaw]=(diag.empSem[r.empRaw]||0)+1;
    else if(r.chave!=null && r.momento==null) diag.tipoSem[r.chave]=(diag.tipoSem[r.chave]||0)+1;
    if(r.fase==null && r.faseRaw) diag.faseSem[r.faseRaw]=(diag.faseSem[r.faseRaw]||0)+1;
  }
  // demandas (CONSIDERAR=1) por produto — usado no painel de configuração
  const empCount={}; for(const r of recs) if(r.cons===1 && r.chave!=null) empCount[r.chave]=(empCount[r.chave]||0)+1;

  return {titulo:TITULO, data:refISO, kpis, fases_header:["FASE",...MOMS,"Total Geral"], MOMS, fases, fasesDet, funil,
          assinados, assinados_total:assTot, futuro, momentos, consultorias, consCols, consTot,
          funilDet, consOrder, consMtx, detRows, negoc, diag, empCount, linhas:recs.length};
}


/* ============================================================
   RENDERIZAÇÃO
   ============================================================ */
const nf = new Intl.NumberFormat("pt-BR");
const fmt = n => (n==null? "" : nf.format(n));
const pct = f => (f==null||f===""?"":new Intl.NumberFormat("pt-BR",{style:"percent",minimumFractionDigits:1,maximumFractionDigits:1}).format(f));
const esc = s => (s==null?"":String(s)).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const titleCase = s => String(s||"").toLowerCase().replace(/(^|\s|-|\/)([a-zà-ú0-9])/g,(m,a,b)=>a+b.toUpperCase())
  .replace(/\b(Ii|Iii|Iv|Vi|Vii)\b/g, r=>r.toUpperCase());   // numeração romana: Penha II, Itaquera III

let DATA=null;

/* ---- explicações ao passar o mouse (data-tip) ---- */
const TP = s => ' data-tip="'+esc(s)+'"';
function mesRef(){ return dataFmt()||"mês de referência"; }
function fCons(){
  return "Filtro CONSIDERAR = 1: fases numeradas 2.x a 7.0 da lista de consideradas + assinados (etapa 1) com DataAssinatura (col. U) em "+mesRef()
    +". Ficam fora: fases com #, EM NEGOCIAÇÃO, REPASSE FUTURO e fases não parametrizadas."
    +(vnIncluded()?"\nInclui os lançamentos manuais de Venda Nova.":"");
}
const ETAPA_LBL={"1 -ASSINADO":"1 · Assinado","2-CONFORME":"2 · Conforme","3-NA CEHOP":"3 · Na Cehop","4-SUBIR":"4 · Subir","5-FGTS":"5 · FGTS","6-ENTREVISTA":"6 · Entrevista","7-VENDA NOVA":"7 · Venda Nova","Outros":"Outros"};
function fasesDaEtapa(b){ return (DATA.detRows||[]).filter(d=>d.bucket===b).map(d=>"• "+d.raw+" ("+fmt(d.tot)+")").join("\n"); }
function negFases(){ return Object.keys(CFG.mapFase).filter(k=>CFG.mapFase[k]==="EM NEGOCIAÇÃO").join(", "); }
function kpiTip(label){
  switch(label){
    case "DEMANDA TOTAL": return "Contagem de linhas da extração com CONSIDERAR = 1.\n\n"+fCons();
    case "ESTEIRA TOTAL": return "Soma: DEMANDA TOTAL + REPASSE FUTURO.";
    case "ASSINADO": return "Linhas na etapa 1 (fases originais ASSINADO - …, FINALIZADO, REGISTRADO) com DataAssinatura (col. U) em "+mesRef()+".\nAssinados de outros meses não contam.";
    case "DEMANDA MÍNIMA": return "Linhas cujo empreendimento está classificado como Demanda Mínima (painel ⚙️ Tipo de demanda).\n\n⚠ SEM o filtro CONSIDERAR: conta todas as fases — inclusive #, negociação, repasse futuro e assinados de outros meses (regra herdada do Excel).";
    case "REPASSE FUTURO": return "Linhas cuja coluna Status (col. AB) contém \"REPASSE FUTURO\", em qualquer fase.\nSem o filtro CONSIDERAR.";
    case "NA ESTEIRA": return "Tudo que está em andamento: linhas com CONSIDERAR = 1 nas etapas 2 a 7 (Conforme, Na Cehop, Subir, FGTS, Entrevista, Venda Nova), incluindo os lançamentos manuais de Venda Nova (se incluídos).\n\nSempre igual a DEMANDA TOTAL − ASSINADO.";
    case "ESTEIRA NEGOCIAÇÃO": return "Linhas cuja fase original é uma de: "+negFases()+" (todas viram EM NEGOCIAÇÃO).\nSem o filtro CONSIDERAR; Status REPASSE FUTURO tem prioridade e não entra aqui.\nDetalhe na tabela Negociações por Produto.";
    case "TRANSFERÊNCIAS": return "Linhas com CONSIDERAR = 1 cujo empreendimento está classificado como Transferência (painel ⚙️).";
    case "EMPREENDIMENTOS": return "Quantidade de empreendimentos (chaves) diferentes com pelo menos 1 linha CONSIDERAR = 1.\nLançamentos manuais de Venda Nova não têm empreendimento e não contam.";
  }
  return "";
}
function momTip(m){
  return m==="(sem classificação)"
    ? "(sem classificação) = linha cujo empreendimento não está parametrizado (nome da extração não encontrado na tabela nem no cadastro), ou Venda Nova manual sem tipo. Veja o quadro Qualidade da Base."
    : "Tipo de demanda \""+m+"\": vem da classificação do empreendimento (painel ⚙️ Tipo de demanda).";
}

function kpiCards(){
  return DATA.kpis.map(k=>{
    const full = k.label==="ESTEIRA TOTAL" ? ' style="grid-column:1/-1"' : "";
    return `<div class="kpi"${full}${TP(kpiTip(k.label))}><span class="kic">${ICONS[k.label.toUpperCase()]||""}</span><div class="ktext"><span class="label">${esc(k.label)}</span><span class="value">${fmt(k.value)}</span></div></div>`;
  }).join("");
}
const ICONS={
 "ESTEIRA TOTAL":'<svg viewBox="0 0 24 24" fill="none" stroke="#C41420" stroke-width="2.4" stroke-linecap="round"><path d="M4 12h16M12 4v16"/></svg>',
 "DEMANDA TOTAL":'<svg viewBox="0 0 24 24" fill="#334155"><rect x="3" y="12" width="4.4" height="9" rx="1"/><rect x="9.8" y="7" width="4.4" height="14" rx="1"/><rect x="16.6" y="3" width="4.4" height="18" rx="1"/></svg>',
 "ASSINADO":'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#3a7d34"/><path d="M7.2 12.4l3.1 3.1 6.4-6.7" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 "DEMANDA MÍNIMA":'<svg viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8.5h14M13.5 4.5l4 4-4 4"/><path d="M20.5 15.5h-14M10.5 11.5l-4 4 4 4"/></svg>',
 "REPASSE FUTURO":'<svg viewBox="0 0 24 24"><rect x="5" y="2" width="14" height="20" rx="1" fill="#1f2430"/><g fill="#fff"><rect x="7.5" y="5" width="2.2" height="2.2"/><rect x="10.9" y="5" width="2.2" height="2.2"/><rect x="14.3" y="5" width="2.2" height="2.2"/><rect x="7.5" y="9" width="2.2" height="2.2"/><rect x="10.9" y="9" width="2.2" height="2.2"/><rect x="14.3" y="9" width="2.2" height="2.2"/><rect x="7.5" y="13" width="2.2" height="2.2"/><rect x="10.9" y="13" width="2.2" height="2.2"/><rect x="14.3" y="13" width="2.2" height="2.2"/><rect x="10.3" y="17.5" width="3.4" height="4.5"/></g></svg>',
 "NA ESTEIRA":'<svg viewBox="0 0 24 24" fill="none" stroke="#20364f" stroke-width="2"><rect x="2.5" y="4" width="19" height="12.5" rx="1.5"/><rect x="8.5" y="8" width="7" height="4.5" rx="0.8" fill="#20364f" stroke="none"/><path d="M8.5 20.5h7M12 16.5v4" stroke-linecap="round"/></svg>',
 "ESTEIRA NEGOCIAÇÃO":'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5" fill="#141414"/><path d="M12 12V2.5A9.5 9.5 0 0 0 4.3 6.7Z" fill="#fff"/></svg>',
 "TRANSFERÊNCIAS":'<svg viewBox="0 0 24 24" fill="none" stroke="#0d9488" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16.5 2.5 20.5 6.5 16.5 10.5"/><path d="M20.5 6.5H9.5a4 4 0 0 0-4 4"/><polyline points="7.5 21.5 3.5 17.5 7.5 13.5"/><path d="M3.5 17.5h11a4 4 0 0 0 4-4"/></svg>',
 "EMPREENDIMENTOS":'<svg viewBox="0 0 24 24"><rect x="2.5" y="9" width="8" height="12" rx="1" fill="#b3141a"/><rect x="12" y="3" width="9" height="18" rx="1" fill="#b3141a"/><g fill="#fff"><rect x="4.4" y="11.4" width="1.6" height="1.6"/><rect x="7" y="11.4" width="1.6" height="1.6"/><rect x="4.4" y="14.8" width="1.6" height="1.6"/><rect x="7" y="14.8" width="1.6" height="1.6"/><rect x="14" y="5.5" width="1.8" height="1.8"/><rect x="17.2" y="5.5" width="1.8" height="1.8"/><rect x="14" y="9" width="1.8" height="1.8"/><rect x="17.2" y="9" width="1.8" height="1.8"/><rect x="14" y="12.5" width="1.8" height="1.8"/><rect x="17.2" y="12.5" width="1.8" height="1.8"/></g></svg>'
};
const eq2=(a,b)=>String(a).toUpperCase()===b;

// paleta em tons de verde (do escuro ao claro) por ordem de volume
var GREENS=["#166534","#15803D","#2FA84F","#43B05C","#66BB6A","#8BCB90","#A9D9AC","#C8E6C9"];
function consColor(nome,i){ return GREENS[(i||0)%GREENS.length]; }
// ---- 7 · Venda Nova (entrada manual da gestora: consultoria + tipo de demanda + qtd) ----
var VN_MOM=["Transferência","Agregação","Demanda Mínima","Demanda Futura","Imóvel Pronto"];
function vnCanon(){ var b=["MBA","GLOBALMINAS","IPRIME","CREDHOME"];
  ((typeof DATA!=="undefined"&&DATA&&DATA.consOrder)||[]).forEach(function(c){ if(c&&c!=="(sem)"&&b.indexOf(c)<0) b.push(c); }); return b; }
function vnKey(iso){ return "vn_"+(iso||((typeof DATA!=="undefined"&&DATA&&DATA.data)||"x")); }
function vnLoad(iso){ try{ return JSON.parse(localStorage.getItem(vnKey(iso))||"[]")||[]; }catch(e){ return []; } }
function vnSave(a){ try{ localStorage.setItem(vnKey(), JSON.stringify(a)); }catch(e){} }
function vnIncKey(iso){ return "vninc_"+(iso||((typeof DATA!=="undefined"&&DATA&&DATA.data)||"x")); }
function vnIncluded(iso){ try{ return localStorage.getItem(vnIncKey(iso))==="1"; }catch(e){ return false; } }
function vnToggle(){ try{ localStorage.setItem(vnIncKey(), vnIncluded()?"":"1"); }catch(e){} recompute(); }
function vnApply(){ if(vnIncluded()) recompute(); }
function vnRecs(iso){
  if(!vnIncluded(iso)) return [];
  var out=[]; vnLoad(iso).forEach(function(r){ var n=Math.max(0,Math.floor(+r.qtd||0)), c=(r.cons||"(sem)"), m=(r.mom||null);
    for(var i=0;i<n;i++) out.push({chave:null, momento:m, fase:"7.0-VENDA NOVA", faseRaw:"VENDA NOVA (lançamento manual)", bucket:"7-VENDA NOVA", cons:1, consultoria:c, vendaNova:true}); });
  return out;
}
function vnAdd(){ var a=vnLoad(); a.push({cons:"",mom:"",qtd:""}); vnSave(a); renderVN(); }
function vnDel(i){ var a=vnLoad(); a.splice(i,1); vnSave(a); renderVN(); vnApply(); }
function vnUpd(i,f,v){ var a=vnLoad(); if(a[i]){ a[i][f]=v; vnSave(a); if(f==="qtd") vnTot(); } }
function vnSetCons(i,v){ vnUpd(i,"cons",v); vnApply(); }
function vnSetMom(i,v){ vnUpd(i,"mom",v); vnApply(); }
function vnSetQtd(i,v){ vnUpd(i,"qtd",v); }
function vnTot(){ var el=$id("vnTot"); if(el){ var t=vnLoad().reduce(function(s,r){return s+(+r.qtd||0);},0); el.textContent=fmt(t); } }
function vnSel(kind,i,opts,val){
  return '<select class="vnsel" onchange="RP.vnSet'+kind+'('+i+',this.value)"><option value="">—</option>'
    +opts.map(function(o){return '<option'+(o===val?" selected":"")+'>'+esc(o)+'</option>';}).join("")+'</select>';
}
function renderVN(){
  var el=$id("vnBlock"); if(!el) return;
  var a=vnLoad(), cons=vnCanon(), t=a.reduce(function(s,r){return s+(+r.qtd||0);},0);
  var inc=vnIncluded();
  var rows=a.map(function(r,i){
    return '<div class="vnrow">'+vnSel("Cons",i,cons,r.cons)+vnSel("Mom",i,VN_MOM,r.mom)
      +'<input type="number" min="0" class="vnqt" placeholder="0" value="'+esc(r.qtd==null?"":r.qtd)+'" oninput="RP.vnSetQtd('+i+',this.value)" onchange="RP.vnApply()">'
      +'<button class="vnx" title="remover" onclick="RP.vnDel('+i+')">&times;</button></div>';
  }).join("");
  el.innerHTML='<div class="vnhead"><span class="vntitle">7 &middot; Venda Nova <span class="mtag">manual</span>'
    +(inc?' <span class="incbadge">✓ na esteira</span>':'')+'</span>'
    +'<span class="vntot">total <b id="vnTot">'+fmt(t)+'</b></span></div>'
    +(a.length?'<div class="vncols"><span>Consultoria</span><span>Tipo de demanda</span><span>Qtd</span><span></span></div>':'<div class="vnempty">Sem lançamentos &mdash; a gestora adiciona as vendas novas, informando consultoria e tipo de demanda.</div>')
    +'<div class="vnrows">'+rows+'</div>'
    +'<div class="vnfoot"><button class="vnadd" onclick="RP.vnAdd()">+ adicionar venda nova</button>'
    +'<button class="vninc'+(inc?' on':'')+'" onclick="RP.vnToggle()">'+(inc?'✓ Incluído na esteira — remover':'➕ Incluir na esteira')+'</button></div>';
}
function funnel(){
  if(!DATA.funilDet || !DATA.funilDet.length) return '<div class="hint">Sem dados de funil.</div>';
  var max=Math.max.apply(null, DATA.funilDet.map(function(f){return f.total;}).concat([1]));
  var stages=DATA.funilDet.map(function(f){
    var w=Math.max(10, f.total/max*100);
    var segs=DATA.consOrder.filter(function(c){return f.cons[c];}).map(function(c){
      var i=DATA.consOrder.indexOf(c), p=f.cons[c]/f.total*100;
      return '<i'+TP("Consultoria "+c+" (col. K) na etapa "+f.nome+": "+fmt(f.cons[c])+" de "+fmt(f.total)+" ("+pct(f.cons[c]/f.total)+").")+' style="width:'+p+'%;background:'+consColor(c,i)+'"></i>';
    }).join("");
    var stTip="Etapa "+f.nome+": "+fmt(f.total)+" linhas com CONSIDERAR = 1 cuja fase começa com "+String(f.key)[0]+"."
      +(f.key==="1 -ASSINADO"?"\nSó assinados com DataAssinatura em "+mesRef()+".":"")
      +"\n\nFases originais incluídas:\n"+fasesDaEtapa(f.key);
    return '<div class="fstage"'+TP(stTip)+'><div class="fname">'+esc(f.nome)+'</div>'
      +'<div class="ftrackwrap"><div class="ftrack" style="width:'+w+'%">'+segs+'</div></div>'
      +'<div class="fqt"><b>'+fmt(f.total)+'</b></div></div>';
  }).join("");
  var legend=DATA.consOrder.map(function(c,i){return '<span class="lg"><i style="background:'+consColor(c,i)+'"></i>'+esc(c)+'</span>';}).join("");
  return '<div class="funnel2">'+stages+'<div id="vnBlock" class="vnblock"></div><div class="flegend">'+legend+'</div></div>';
}
// código curto da fase final (2.1, 4.0, 7.0, 1…) — mostrado ao lado da fase original
const fcode = f => { const m=String(f).match(/^(\d+(?:\.\d+)?)/); return m?m[1]:String(f); };
const cellN = (v,tip) => '<td class="num"'+(v?TP(tip):'')+'>'+(v?fmt(v):'<span class="dash">–</span>')+'</td>';
// agrupa as fases originais pela etapa (1..7) — cada etapa vira uma linha de subtotal
function detGroups(){
  const g=[]; let cur=null;
  (DATA.detRows||[]).forEach(d=>{ if(!cur||cur.bucket!==d.bucket){ cur={bucket:d.bucket, rows:[]}; g.push(cur); } cur.rows.push(d); });
  return g;
}
function faseRowTip(d){
  return "Fase original (col. Z): "+d.raw+"\nClassificada como: "+d.fase+" → etapa "+(ETAPA_LBL[d.bucket]||d.bucket)
    +(d.raw.indexOf("lançamento manual")>=0?"\nOrigem: bloco manual 7 · Venda Nova (não vem da extração).":"")
    +(d.user?"\nCategoria escolhida manualmente (⚙️ Tipo de demanda → Fases cadastradas).":"")
    +"\n"+fmt(d.tot)+" linhas com CONSIDERAR = 1.";
}
// Fases (originais) × Tipo de demanda
function matrixDet(){
  const G=detGroups(), MOMS=DATA.MOMS;
  if(!G.length) return '<div class="hint">Sem tabela de fases.</div>';
  const ab={"Agregação":"Agreg.","Demanda Mínima":"Dem. Mín.","Imóvel Pronto":"Im. Pronto","Transferência":"Transf.","Demanda Futura":"Dem. Fut."};
  const head='<th'+TP("Fase exatamente como vem da extração (col. Z), agrupada pela etapa. O número à esquerda é o código da fase após a PROCVS.")+'>Fase (extração)</th>'
    +MOMS.map(m=>'<th class="num"'+TP(momTip(m))+'>'+esc(ab[m]||m)+'</th>').join("")+'<th class="num">Total</th>';
  const gt={}; MOMS.forEach(m=>gt[m]=0); let gAll=0;
  const body=G.map(g=>{
    const st={}; MOMS.forEach(m=>st[m]=0); let sAll=0;
    const lines=g.rows.map(d=>{ let cells=''; MOMS.forEach(m=>{ const v=d.m[m]||0; st[m]+=v;
        cells+=cellN(v, faseRowTip(d)+"\nTipo de demanda: "+m+" → "+fmt(v)+" linhas."); });
      sAll+=d.tot;
      return '<tr class="fraw"><td class="fase-tag"'+TP(faseRowTip(d))+'><span class="fcode">'+esc(fcode(d.fase))+'</span> '+esc(d.raw)+'</td>'+cells
        +'<td class="num"'+TP(faseRowTip(d))+'><b>'+fmt(d.tot)+'</b></td></tr>'; }).join('');
    MOMS.forEach(m=>gt[m]+=st[m]); gAll+=sAll;
    const lb=ETAPA_LBL[g.bucket]||g.bucket;
    const gTip="Subtotal da etapa "+lb+": soma das fases originais abaixo (CONSIDERAR = 1).";
    return '<tr class="etapa"><td'+TP(gTip)+'>'+esc(lb)+'</td>'+MOMS.map(m=>cellN(st[m], gTip+"\nTipo "+m+": "+fmt(st[m])+".")).join('')
      +'<td class="num"'+TP(gTip)+'>'+fmt(sAll)+'</td></tr>'+lines;
  }).join('');
  const tTip="Total geral = DEMANDA TOTAL (linhas com CONSIDERAR = 1).\n\n"+fCons();
  const foot='<tr class="total"><td'+TP(tTip)+'>Total Geral</td>'+MOMS.map(m=>'<td class="num"'+TP(tTip+"\n\nTipo "+m+".")+'>'+fmt(gt[m])+'</td>').join('')
    +'<td class="num"'+TP(tTip)+'>'+fmt(gAll)+'</td></tr>';
  return '<table class="matrix"><thead><tr>'+head+'</tr></thead><tbody>'+body+foot+'</tbody></table>';
}

// Negociações por produto (fase final EM NEGOCIAÇÃO — mesmo critério do KPI)
function negociacoes(){
  const N=DATA.negoc; if(!N || !N.total) return '<div class="hint">Nenhuma linha em negociação.</div>';
  const base="Fase original → EM NEGOCIAÇÃO ("+negFases()+"). Sem o filtro CONSIDERAR.";
  const head='<th>Produto</th><th'+TP("Tipo de demanda do produto (painel ⚙️).")+'>Tipo</th>'
    +N.cols.map(c=>'<th class="num"'+TP("Fase original na extração: "+c+"\nTotal: "+fmt(N.colTot[c])+" linhas.")+'>'+esc(titleCase(c))+'</th>').join('')
    +'<th class="num"'+TP(base)+'>Total</th><th class="num">%</th>';
  const body=N.rows.map(r=>{
    const pTip="Produto "+r.produto+": "+fmt(r.tot)+" linhas em negociação ("+pct(r.tot/N.total)+" do total "+fmt(N.total)+").\n"+base;
    return '<tr><td'+TP(pTip)+'><b>'+esc(titleCase(r.produto))+'</b></td><td class="pct">'+esc(r.mom)+'</td>'
      +N.cols.map(c=>cellN(r.f[c]||0, "Produto "+r.produto+" · fase original \""+c+"\": "+fmt(r.f[c]||0)+" linhas.\n"+base)).join('')
      +'<td class="num"'+TP(pTip)+'><b>'+fmt(r.tot)+'</b></td><td class="num pct">'+pct(r.tot/N.total)+'</td></tr>';
  }).join('');
  const tTip="Total = card ESTEIRA NEGOCIAÇÃO.\n"+base;
  const foot='<tr class="total"><td'+TP(tTip)+'>Total Geral</td><td></td>'+N.cols.map(c=>'<td class="num">'+fmt(N.colTot[c])+'</td>').join('')
    +'<td class="num"'+TP(tTip)+'>'+fmt(N.total)+'</td><td class="num">100%</td></tr>';
  return '<table class="matrix negtab"><thead><tr>'+head+'</tr></thead><tbody>'+body+foot+'</tbody></table>';
}

// Qualidade da base: o que não está parametrizado (e por isso some ou vira "sem classificação")
function qualidade(){
  const D=DATA.diag; if(!D) return '';
  const e=Object.keys(D.empSem).sort((a,b)=>D.empSem[b]-D.empSem[a]),
        t=Object.keys(D.tipoSem), f=Object.keys(D.faseSem).sort((a,b)=>D.faseSem[b]-D.faseSem[a]);
  if(!e.length && !t.length && !f.length && !D.vnSemTipo && !IGNORADAS.length) return '';
  let h='';
  if(e.length) h+='<h4'+TP("Nome da coluna Empreendimento (col. B) que não existe na tabela embutida nem no cadastro. Essas linhas ficam sem chave: entram nos totais como \"(sem classificação)\", mas não aparecem em Top Assinados, Repasse Futuro nem na contagem de EMPREENDIMENTOS.")+'>Empreendimentos não parametrizados ('+e.length+')</h4><ul>'
    +e.map(x=>'<li>'+esc(x)+' — <b>'+fmt(D.empSem[x])+'</b> linhas<button class="qbtn" data-raw="'+esc(x)+'" onclick="RP.neAddRaw(this.dataset.raw)">cadastrar</button></li>').join('')+'</ul>';
  if(t.length) h+='<h4>Empreendimentos sem tipo de demanda ('+t.length+')</h4><ul>'+t.map(x=>'<li>'+esc(x)+' — '+fmt(D.tipoSem[x])+' linhas</li>').join('')+'</ul>';
  if(f.length) h+='<h4'+TP("Fase original (col. Z) que não existe na tabela de fases. Enquanto não for classificada, essas linhas ficam FORA de todos os indicadores (CONSIDERAR = 0).\nEscolha a categoria ao lado: a fase passa a contar na hora e fica salva neste computador (dá para alterar depois em ⚙️ Tipo de demanda → Fases cadastradas).")+'>Fases não parametrizadas — ficam fora de tudo ('+f.length+')</h4>'
    +'<div class="hint" style="margin-bottom:4px">Escolha em qual categoria cada fase entra. Deixe em branco para manter fora do relatório.</div><ul class="qfases">'
    +f.map(x=>'<li><span>'+esc(x)+' — <b>'+fmt(D.faseSem[x])+'</b> linhas</span>'+faseSel(x,"")+'</li>').join('')+'</ul>';
  if(D.vnSemTipo) h+='<h4>Venda Nova manual sem tipo de demanda: '+fmt(D.vnSemTipo)+'</h4>';
  if(IGNORADAS.length) h+='<h4'+TP("Contratos marcados para ignorar (duplicados ou indevidos). Ficam fora de todos os indicadores e tabelas.")+'>Vendas ignoradas ('+IGNORADAS.length+')</h4><ul>'
    +IGNORADAS.map(x=>'<li><b>'+esc(x.ctr)+'</b> — '+esc(x.motivo)+' <span class="hint">('+esc(x.fase)+')</span></li>').join('')+'</ul>';
  if(D.semClassCons) h+='<div class="hint" style="margin-top:6px">'+fmt(D.semClassCons)+' linhas com CONSIDERAR = 1 aparecem como "(sem classificação)" nas tabelas.</div>';
  return '<div class="section qsec"><div class="section-title">Qualidade da Base <small>itens não parametrizados · não sai na impressão</small></div><div class="qbox">'+h+'</div></div>';
}
function neAddRaw(raw){ var a=neLoad(); if(!a.some(function(r){return NK(r.raw)===NK(raw);})) a.push({raw:raw,chave:"",tipo:"Agregação"}); neSave(a);
  $id("moPanel").style.display="block"; renderMO(); renderNE(); if(RAWROWS) recompute();
  $id("neRows").scrollIntoView({behavior:"smooth",block:"center"}); }
const has2=(v,s)=>String(v==null?"":v).toLowerCase().includes(s);

function topAssinados(){
  const rows=DATA.assinados.filter(a=>a.volume>0);
  if(!rows.length) return '<div class="hint">Sem assinaturas no período.</div>';
  const top=rows.slice(0,10), rest=rows.slice(10);
  const max=Math.max(...top.map(a=>a.volume),1);
  const aTip=a=>"Empreendimento "+a.produto+": "+fmt(a.volume)+" linhas na etapa 1 (assinado) com DataAssinatura (col. U) em "+mesRef()+".\n% = "+fmt(a.volume)+" ÷ "+fmt(DATA.assinados_total)+" assinados no mês (card ASSINADO; linhas sem empreendimento ficam fora).";
  const bars=top.map((a,i)=>`<tr${TP(aTip(a))}><td class="rank ${i===0?'g1':''}">${i+1}</td>
    <td><b>${esc(titleCase(a.produto))}</b><div class="bar bar-ok"><i style="width:${Math.max(3,a.volume/max*100)}%"></i></div></td>
    <td class="num"><b>${fmt(a.volume)}</b></td><td class="num pct">${pct(a.pct)}</td></tr>`).join("");
  const restList = rest.length? `<details><summary>Ver demais ${rest.length} empreendimentos com assinaturas</summary>
    <div class="cols">${rest.map((a,i)=>`<div class="li"${TP(aTip(a))}><span>${11+i}. ${esc(titleCase(a.produto))}</span><span>${fmt(a.volume)}</span></div>`).join("")}</div></details>`:"";
  const zeros=DATA.assinados.filter(a=>a.volume===0).length;
  const zeroNote=zeros?`<div class="hint" style="margin-top:8px">+ ${zeros} empreendimentos sem assinaturas no período.</div>`:"";
  return `<table><thead><tr><th>#</th><th>Empreendimento</th><th class="num">Assinados</th><th class="num">% do total</th></tr></thead>
    <tbody>${bars}</tbody></table>${restList}${zeroNote}`;
}
function futuro(){
  if(!DATA.futuro.length) return '<div class="hint">Sem dados de repasse futuro.</div>';
  const groups=["repasse futuro","# demanda futura","total geral"];
  const RF="Linhas cuja coluna Status (col. AB) contém \"REPASSE FUTURO\" (qualquer fase). Sem o filtro CONSIDERAR.";
  const DF="Linhas com fase original \"DEMANDA FUTURA\" (vira # DEMANDA FUTURA — não entra na esteira). Sem o filtro CONSIDERAR.";
  const fTip=f=>{ switch(f.kind){
    case "rfG": return "Total REPASSE FUTURO = card REPASSE FUTURO (todas as linhas; sem empreendimento cadastrado, pelo nome da extração).\n"+RF+"\n% sobre o Total Geral.";
    case "rf":  return f.produto+": "+fmt(f.qte)+" linhas.\n"+RF+"\n% sobre o total de Repasse Futuro.";
    case "dfG": return "Total # DEMANDA FUTURA.\n"+DF+"\n% sobre o Total Geral.";
    case "df":  return f.produto+": "+fmt(f.qte)+" linhas.\n"+DF+"\n% sobre o total de Demanda Futura.";
    default:    return "Repasse Futuro + # Demanda Futura.";
  }};
  const rows=DATA.futuro.map(f=>{
    const isG=groups.includes(txtLow(f.produto));
    return `<tr class="${isG?'grp':''}"${TP(fTip(f))}><td>${isG?esc(f.produto):esc(titleCase(f.produto))}</td>
      <td class="num">${fmt(f.qte)}</td><td class="num pct">${pct(f.pct)}</td></tr>`;
  }).join("");
  return `<table><thead><tr><th>Empreendimento</th><th class="num">Qtde</th><th class="num">%</th></tr></thead><tbody>${rows}</tbody></table>`;
}
const txtLow=s=>String(s||"").trim().toLowerCase();

function momentoViz(){
  if(!DATA.momentos || !DATA.momentos.length) return '<div class="hint">Sem dados.</div>';
  const max=Math.max.apply(null, DATA.momentos.map(function(m){return m.total;}).concat([1]));
  return '<div class="momo">'+DATA.momentos.map(function(m){
    var w=Math.max(4, m.total/max*100);
    if(m.fora) return '<div class="mrow"'+TP("Demanda Futura: "+fmt(m.total)+" linhas fora da esteira — o mesmo total de # DEMANDA FUTURA da tabela Repasse & Demanda Futura."+(m.naEsteira?"\n"+fmt(m.naEsteira)+" linhas de empreendimentos com tipo Demanda Futura seguem na esteira (contadas na Demanda Total).":""))+'><div class="mtop"><span class="mnm">'+esc(m.nome)+'</span>'
      +'<span class="mval"><b>'+fmt(m.total)+'</b> · fora da esteira</span></div>'
      +'<div class="mbar"><i style="width:'+w+'%"></i></div>'
      +(m.naEsteira?'<div class="mnota">+ '+fmt(m.naEsteira)+' na esteira com tipo Demanda Futura</div>':'')+'</div>';
    return '<div class="mrow"'+TP(momTip(m.nome)+"\n"+fmt(m.total)+" linhas com CONSIDERAR = 1 ("+pct(m.pct)+" da DEMANDA TOTAL).")+'><div class="mtop"><span class="mnm">'+esc(m.nome)+'</span>'
      +'<span class="mval"><b>'+fmt(m.total)+'</b> · '+pct(m.pct)+'</span></div>'
      +'<div class="mbar"><i style="width:'+w+'%"></i></div></div>';
  }).join('')+'</div>';
}

// ---- Resumo do cenário: leitura automática por regras (sem IA) ----
function resumo(){
  var K={}; (DATA.kpis||[]).forEach(function(k){ K[String(k.label).toUpperCase()]=+k.value||0; });
  var tot=K["DEMANDA TOTAL"]||0, ass=K["ASSINADO"]||0, neg=K["ESTEIRA NEGOCIAÇÃO"]||0,
      rf=K["REPASSE FUTURO"]||0, emp=K["EMPREENDIMENTOS"]||0;
  var P=function(a,b){ return b?(a/b*100):0; };
  var f1=function(x){ return new Intl.NumberFormat("pt-BR",{minimumFractionDigits:1,maximumFractionDigits:1}).format(x); };
  var ativo=Math.max(0,tot-ass), out=[];

  // 1) conversão do mês
  var conv=P(ass,tot);
  out.push({t:(conv>=40?"ok":conv>=25?"info":"warn"), ic:"%", tit:"Conversão do mês",
    txt: fmt(ass)+" assinados de "+fmt(tot)+" na esteira (<b>"+f1(conv)+"%</b>). "+fmt(ativo)+" seguem em andamento."});

  // 2) gargalo: maior etapa ativa
  var st=(DATA.funilDet||[]).filter(function(s){ return s.key!=="1 -ASSINADO" && s.total>0; });
  if(st.length){
    var somaAt=st.reduce(function(a,s){return a+s.total;},0);
    var top=st.slice().sort(function(a,b){return b.total-a.total;})[0];
    out.push({t:"warn", ic:"!", tit:"Onde está o gargalo",
      txt:"<b>"+esc(top.nome)+"</b> concentra "+fmt(top.total)+" casos — "+f1(P(top.total,somaAt))+"% de tudo que está em andamento."});
  }

  // 3) pendências (fases com "PEND.")
  var pend=0;
  (DATA.fasesDet||[]).forEach(function(r){ var f=String(r[0]); if(/PEND\./i.test(f)) pend+=(+r[r.length-1]||0); });
  if(pend>0) out.push({t:"warn", ic:"!", tit:"Travado por pendência",
    txt: fmt(pend)+" casos parados aguardando documentos/formulários — "+f1(P(pend,ativo))+"% do que está em andamento."});

  // 4) responsabilidade
  var cs=(DATA.consultorias||[]).slice().sort(function(a,b){return b.total-a.total;});
  if(cs.length){
    var l=cs[0];
    out.push({t:"info", ic:"●", tit:"Responsabilidade",
      txt:"<b>"+esc(l.nome)+"</b> responde por "+f1(P(l.total,tot))+"% da operação ("+fmt(l.total)+" casos: "+fmt(l.ativos)+" ativos, "+fmt(l.concluidos)+" concluídos)."
        +(cs.length>1?" Outras "+(cs.length-1)+" consultoria(s) dividem o restante.":"")});
    var sc=cs.filter(function(c){ return c.ativos>0 && c.concluidos===0; });
    if(sc.length) out.push({t:"warn", ic:"!", tit:"Atenção por consultoria",
      txt: sc.map(function(c){return "<b>"+esc(c.nome)+"</b> ("+fmt(c.ativos)+" ativo"+(c.ativos>1?"s":"")+")";}).join(", ")
        +(sc.length>1?" não concluíram":" não concluiu")+" nenhuma assinatura no mês."});
  }

  // 5) perfil da demanda
  var mo=(DATA.momentos||[]).filter(function(m){return !m.fora;}).sort(function(a,b){return b.total-a.total;});
  if(mo.length) out.push({t:"info", ic:"◧", tit:"Perfil da demanda",
    txt:"<b>"+esc(mo[0].nome)+"</b> domina com "+f1(mo[0].pct*100)+"% ("+fmt(mo[0].total)+")."
      +(mo[1]?" Em seguida, "+esc(mo[1].nome)+" com "+f1(mo[1].pct*100)+"%.":"")});

  // 6) concentração de empreendimentos
  var as=(DATA.assinados||[]).filter(function(a){return a.volume>0;});
  if(as.length>=3){
    var t3=as.slice(0,3).reduce(function(a,x){return a+x.volume;},0), p3=P(t3,ass);
    out.push({t:(p3>=50?"warn":"info"), ic:"◆", tit:"Concentração",
      txt:"Top 3 ("+as.slice(0,3).map(function(x){return esc(titleCase(x.produto));}).join(", ")+") somam <b>"+f1(p3)+"%</b> dos assinados."
        +(p3>=50?" Dependência alta de poucos empreendimentos.":"")+" Total de "+fmt(emp)+" empreendimentos com demanda."});
  }

  // 7) fora da esteira ativa
  var dfTot=0; (DATA.futuro||[]).forEach(function(f){ if(f.kind==="dfG") dfTot=+f.qte||0; });
  var bits=[];
  if(neg>0) bits.push(fmt(neg)+" em negociação");
  if(rf>0) bits.push(fmt(rf)+" em repasse futuro");
  if(dfTot>0) bits.push(fmt(dfTot)+" em demanda futura");
  if(bits.length) out.push({t:"info", ic:"→", tit:"Fora da esteira ativa",
    txt: bits.join(", ")+" — volume que ainda pode entrar no fluxo."});

  // 8) venda nova
  var vn=(DATA.funilDet||[]).filter(function(s){return s.key==="7-VENDA NOVA";})[0];
  if(vn && vn.total>0) out.push({t:"ok", ic:"+", tit:"Entrada nova",
    txt: fmt(vn.total)+(vn.total>1?" vendas novas entraram":" venda nova entrou")+" na esteira no período."});

  return '<div class="rsm">'+out.map(function(o){
    return '<div class="ri '+o.t+'"><span class="rico">'+o.ic+'</span><div><div class="rit">'+esc(o.tit)+'</div><div class="rix">'+o.txt+'</div></div></div>';
  }).join('')+'</div>';
}

function matrixCons(){
  var M=DATA.consMtx; if(!M || !M.moms || !M.moms.length) return '<div class="hint">Sem dados.</div>';
  var ab={"Agregação":"Agregação","Demanda Mínima":"Dem. Mínima","Imóvel Pronto":"Imóvel Pronto","Transferência":"Transf.","Demanda Futura":"Dem. Futura"};
  var h1='<tr><th rowspan="2" class="fx"'+TP("Fase exatamente como vem da extração (col. Z), agrupada pela etapa.")+'>FASE (extração)</th>';
  M.moms.forEach(function(m){ h1+='<th class="grp-h" colspan="'+(m.cons.length+1)+'"'+TP(momTip(m.nome))+'>'+esc(ab[m.nome]||m.nome)+'</th>'; });
  h1+='<th rowspan="2" class="num">Total</th></tr>';
  var h2='<tr class="sub-h">';
  M.moms.forEach(function(m){
    m.cons.forEach(function(c){ h2+='<th class="num"'+TP("Consultoria "+c+" (col. K; MBA 1/2/3 = MBA).")+'>'+esc(c)+'</th>'; });
    h2+='<th class="num tt">Tot</th>';
  });
  h2+='</tr>';
  // uma linha: vals por tipo×consultoria a partir de getter(m,c)
  function line(cls, label, labelTip, get, baseTip){
    var cells='', tot=0;
    M.moms.forEach(function(m){ var mt=0;
      m.cons.forEach(function(c){ var v=get(m.nome,c); mt+=v;
        cells+=cellN(v, baseTip+"\nTipo "+m.nome+" · consultoria "+c+": "+fmt(v)+" linhas."); });
      tot+=mt; cells+='<td class="num tt"'+(mt?TP(baseTip+"\nTipo "+m.nome+" (todas as consultorias): "+fmt(mt)+"."):'')+'>'+(mt?fmt(mt):'<span class="dash">–</span>')+'</td>';
    });
    return '<tr class="'+cls+'"><td class="fase-tag"'+TP(labelTip)+'>'+label+'</td>'+cells+'<td class="num"'+TP(labelTip)+'><b>'+fmt(tot)+'</b></td></tr>';
  }
  var body=detGroups().map(function(g){
    var lb=ETAPA_LBL[g.bucket]||g.bucket, gTip="Subtotal da etapa "+lb+" (CONSIDERAR = 1).";
    var head=line("etapa", esc(lb), gTip, function(m,c){ return g.rows.reduce(function(s,d){ return s+(((d.c[m]||{})[c])||0); },0); }, gTip);
    return head+g.rows.map(function(d){
      return line("fraw", '<span class="fcode">'+esc(fcode(d.fase))+'</span> '+esc(d.raw), faseRowTip(d),
        function(m,c){ return ((d.c[m]||{})[c])||0; }, faseRowTip(d));
    }).join('');
  }).join('');
  var tTip="Total geral = DEMANDA TOTAL.\n\n"+fCons();
  var foot=line("total", "Total Geral", tTip, function(m,c){ return (DATA.detRows||[]).reduce(function(s,d){ return s+(((d.c[m]||{})[c])||0); },0); }, tTip);
  return '<table class="matrix consmtx"><thead>'+h1+h2+'</thead><tbody>'+body+foot+'</tbody></table>';
}

function consultoriaTable(){
  if(!DATA.consultorias || !DATA.consultorias.length) return '<div class="hint">Sem consultorias.</div>';
  var cols=DATA.consCols, maxT=Math.max.apply(null, DATA.consultorias.map(function(c){return c.total;}).concat([1]));
  var sh={"2-CONFORME":"Conforme","3-NA CEHOP":"Na Cehop","4-SUBIR":"Subir","5-FGTS":"FGTS","6-ENTREVISTA":"Entrevista","7-VENDA NOVA":"V.Nova","Outros":"Outros"};
  var head='<tr><th>Consultoria</th><th class="grp-h" colspan="'+cols.length+'">Em andamento (por fase)</th>'
    +'<th class="num">Ativos</th><th class="num">Concluídos</th><th class="num">Total</th></tr>'
    +'<tr class="sub-h"><th></th>'+cols.map(function(b){return '<th class="num">'+(sh[b]||b)+'</th>';}).join('')+'<th></th><th></th><th></th></tr>';
  function cTips(nome){ var q="Consultoria "+nome+" (col. K), linhas com CONSIDERAR = 1";
    return { b:function(b){ return q+" na etapa "+(ETAPA_LBL[b]||b)+".\nFases originais da etapa:\n"+fasesDaEtapa(b); },
             at:q+" fora da etapa 1 (ainda em andamento).", co:q+" na etapa 1 — assinados com DataAssinatura em "+mesRef()+".",
             to:q+": ativos + concluídos." }; }
  var body=DATA.consultorias.map(function(c){
    var tp=cTips(c.nome);
    var cells=cols.map(function(b){ var v=b==="Outros"?c.outros:(c.buckets[b]||0); return cellN(v, tp.b(b)+"\n→ "+fmt(v)+" linhas."); }).join('');
    return '<tr><td class="nm"><b>'+esc(c.nome)+'</b></td>'+cells
      +'<td class="num"'+TP(tp.at)+'>'+fmt(c.ativos)+'</td>'
      +'<td class="num done"'+TP(tp.co)+'>'+fmt(c.concluidos)+'</td>'
      +'<td class="num tot"'+TP(tp.to)+'><b>'+fmt(c.total)+'</b><div class="bar bar-gray"><i style="width:'+Math.max(3,c.total/maxT*100)+'%"></i></div></td></tr>';
  }).join('');
  var t=DATA.consTot, tp=cTips("(todas)");
  var tcells=cols.map(function(b){ var v=b==="Outros"?t.outros:(t.buckets[b]||0); return cellN(v, tp.b(b)); }).join('');
  var foot='<tr class="total"><td'+TP("Total = DEMANDA TOTAL.\n\n"+fCons())+'>Total geral</td>'+tcells+'<td class="num"'+TP(tp.at)+'>'+fmt(t.ativos)+'</td><td class="num done"'+TP(tp.co)+'>'+fmt(t.concluidos)+'</td><td class="num"'+TP(tp.to)+'><b>'+fmt(t.total)+'</b></td></tr>';
  return '<table class="matrix consult"><thead>'+head+'</thead><tbody>'+body+foot+'</tbody></table>';
}

function dataFmt(){
  if(!DATA.data) return "";
  const [y,m]=DATA.data.split("-");
  const meses=["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];
  return `${meses[(+m||1)-1]} de ${y}`;
}

function render(){
  const df=dataFmt();
  const totKpi=DATA.kpis[0]?fmt(DATA.kpis[0].value):"—";
  const empKpi=(DATA.kpis.find(k=>eq2(k.label,"EMPREENDIMENTOS"))||{}).value;
  $id("report").innerHTML=`
  <div class="report-header">
    <div class="brand"><img class="logo-img" src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAwIiBoZWlnaHQ9Ijg2IiB2aWV3Qm94PSIwIDAgNTAwIDg2IiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8cGF0aCBkPSJNMTUuNSA1Mi4wODA2TDIwLjc3NzEgODAuMjkwMUw0My4yMzkzIDg1LjQyOTFMMzcuOTg5IDUyLjIwMUwxNS41IDUyLjA4MDZaTTk2LjEzMTkgNTAuNTUxM0w2NC4zNTYzIDAuMTY1NDk2TDMzLjQ0NjMgMEw2NS40MTY3IDUwLjM4NjhMOTYuMTMxOSA1MC41NTEzWk0wIDUwLjAzNzZMMzIuMDQ0MSA1MC4yMDg4TDQ3LjY3ODkgMjUuOTk0N0wzMS43NDIxIDAuODc3ODQ1TDAgNTAuMDM3NlpNNTUuNTczOSA4NS40OTQ4TDc4LjA4OTcgODAuNTk2Nkw4My42Njc5IDUyLjQ0NTJMNjEuMTc4OSA1Mi4zMjQ4TDU1LjU3MzkgODUuNDk0OFoiIGZpbGw9IiNFQzFDMjQiLz4KPHBhdGggZD0iTTI2Ni4zMTkgMTcuOTAyN0wyNjUuNTE0IDEzLjgzNDRMMjUzLjEwNCAxMy43NjgyTDI1Mi45MDYgNTAuOTQ1MUwyNjYuNzQ0IDUxLjAxOUwyNjYuODQ3IDMxLjY3ODFDMjY2Ljg3MyAyNi43ODYyIDI2OS44MTcgMjQuNjk1NyAyNzMuMjc3IDI0LjcxNDRDMjc1LjYwOSAyNC43MjY5IDI3Ny4yNjEgMjUuMTg2NCAyNzkuNTA3IDI3LjAwNDlMMjg1LjEyNiAxNy4wMjUzQzI4Mi43MzMgMTQuNDU0MiAyNzkuMTMyIDEzLjAwNSAyNzUuMzcgMTIuOTg0OUMyNzEuNzYxIDEyLjk2NTIgMjY4LjI5MyAxNC40NTEzIDI2Ni4zMTkgMTcuOTAyN1pNMTk0LjkwNCAxMi41NTQ2QzE4NC44MjYgMTIuNTAwOCAxNzQuMTg5IDE4LjQ2MzkgMTc0LjExNyAzMi4wMTA2QzE3NC4wNDQgNDUuNTU2MiAxODMuOTQxIDUxLjQwNTIgMTk1LjY3MyA1MS40Njc1QzIwMi4wNjYgNTEuNTAxNiAyMDguMTY5IDQ5LjUwMjIgMjEyLjYyOCA0NS4zODY5TDIwNS45IDM3Ljc0OTdDMjAzLjQ4NCAzOS41NDE4IDIwMC4zOTQgNDAuNzMwNSAxOTYuMzMzIDQwLjcwODRDMTkzLjMyNCA0MC42OTIxIDE4OS4wNDUgMzkuMjM5MSAxODguMDg1IDM1LjkyMzVMMjE0LjAzMSAzNi4wNjIxQzIxNy4yNjkgMjEuNDAzNSAyMDguMDY1IDEyLjYyNDYgMTk0LjkwNCAxMi41NTQ2Wk0xODguMjA4IDI3LjA0MjhDMTg5LjE0MyAyMC45NTIxIDIwMS4zMjUgMjEuMjQzOCAyMDEuNjcgMjcuMTE0OEwxODguMjA4IDI3LjA0MjhaTTM5OS4xMzEgMTguNTM3M0MzOTcuMTkyIDE1LjUxNjcgMzkzLjUxNSAxMy42OTEgMzg4LjI1MiAxMy42NjI3QzM3Ny40MjEgMTMuNjA0NiAzNzAuMTU2IDIxLjk5NTUgMzcwLjA5NyAzMi45ODI5QzM3MC4wMzkgNDMuODIwNyAzNzYuMDg5IDUxLjYwMzggMzg2Ljk5MiA1Mi4zMzk2QzM5MS4xMjcgNTIuNTg3MSAzOTYuMDk3IDUxLjMzNDYgMzk5LjI3NSA0Ny43Mzk4TDM5OS44NTUgNTEuNzMwOUw0MTIuNjQxIDUxLjc5OTVMNDEyLjgzOSAxNC42MjI1TDM5OS44MjggMTQuNTUzTDM5OS4xMzEgMTguNTM3M1pNMzkxLjI2MiA0MS4yMjM2QzM4Ny4xMjUgNDEuMjAxNSAzODMuODMzIDM4LjI0OTUgMzgzLjg2IDMzLjA1NjNDMzgzLjg4OCAyNy44NjM2IDM4Ny4yMTMgMjQuODcxMiAzOTEuMzQ5IDI0Ljg5MzNDMzk2LjIzOCAyNC45MTk3IDM5OS4wMDQgMjguMTY5NiAzOTguOTc3IDMzLjEzNzRDMzk4Ljk1NCAzNy41MDIxIDM5NS45MjYgNDEuMjQ4NiAzOTEuMjYyIDQxLjIyMzZaTTE1NC4zNzEgMTIuNDEyMUMxNDkuMjU3IDEyLjM4NDggMTQ1LjExMiAxMy44NjggMTQyLjAwOCAxNy42ODk3QzE0MC4xNDYgMTQuMjE3NyAxMzYuNTQ2IDEyLjQ2NzcgMTMyLjc4NSAxMi4zNzE4QzEyOC45NTEgMTIuMjc1OSAxMjQuODggMTMuODM1NCAxMjIuNTMyIDE3LjA1OEwxMjEuNTc2IDEzLjA2NDVMMTA5LjkxOCAxMy4wMDIxTDEwOS43MiA1MC4xNzkxTDEyMy40ODMgNTAuMjUyNUwxMjMuNTkyIDI5Ljg1NzdDMTIzLjY4OSAyNS43OTQ3IDEyNi4xOCAyMy45MjcyIDEyOC41MTIgMjMuOTM5N0MxMzAuOTkzIDIzLjk1MzEgMTMyLjQxNSAyNS4zODkzIDEzMi4zOTIgMjkuNjc5N0wxMzIuMjgyIDUwLjI5OTlMMTQ1Ljg5NSA1MC4zNzI5TDE0Ni4wMDQgMjkuOTAzN0MxNDYuMDI1IDI1LjgzODggMTQ4LjUxNiAyNC4yNzIxIDE1MC44NDcgMjQuMjg0NkMxNTIuODc4IDI0LjI5NTYgMTU0LjY3NSAyNS44ODQ4IDE1NC42NTMgMjkuNzk4N0wxNTQuNTQzIDUwLjQxODlMMTY4LjM4MSA1MC40OTI4TDE2OC40OTIgMjkuNzk3M0MxNjguNTU4IDE3LjQ1NTYgMTYyLjQxOCAxMi40NTUzIDE1NC4zNzEgMTIuNDEyMVpNMjQxLjE1NyA0MC4zNDY3QzIzOS4wNTEgNDAuMzM1NyAyMzcuNTUzIDM5LjM0OCAyMzcuNDkyIDM2LjcxNEwyMzcuNTU3IDI0LjUyM0wyNDUuOTggMjQuNTY4MUwyNDYuMDM3IDEzLjk1NThMMjM3LjY5IDEzLjkxMTFMMjM3Ljc0NyAzLjE1MDEyTDIyMy45NzYgNC41ODEwNkwyMjMuOTI2IDEzLjgzNzNMMjE3Ljk4NCAxMy44MDU2TDIxNy45MjggMjQuNDE3OUwyMjMuODcgMjQuNDQ5NkwyMjMuODA1IDM2LjY0MDZDMjIzLjUxNiA0OC4zMDM5IDIzMC4xMTcgNTEuNzI1NiAyMzcuNDg3IDUxLjc2NDlDMjQxLjMyMiA1MS43ODU2IDI0NS4wMTIgNTEuMTI3OSAyNDguMTc5IDQ5LjMzOTZMMjQ1LjIyNSAzOS4wODhDMjQ0LjA5NCAzOS44MzQ5IDI0Mi41MTEgNDAuMzUzOSAyNDEuMTU3IDQwLjM0NjdaTTM1My41MTIgNDAuNzIwOUMzNDguMjQ4IDQwLjY5MjYgMzQ1LjQ4NCAzNy4wNjYxIDM0NS41MDYgMzMuMDAyNkMzNDUuNTMxIDI4LjMzNjEgMzQ4LjQwOSAyNC41MTI5IDM1My42NzMgMjQuNTQxMkMzNTYuMTU2IDI0LjU1NDcgMzU4LjI1NyAyNS4zOTQxIDM2MC4wNTEgMjcuMjg0NkwzNjcuNDY1IDE5LjM0OEMzNjMuNTc1IDE1LjQxMzEgMzU4LjI0NSAxMy41MDI5IDM1Mi45MDYgMTMuNDc0MUMzNDIuNDUxIDEzLjQxOCAzMzIuMDQxIDE5LjMwODIgMzMxLjk2OCAzMi44NTQ4QzMzMS44OTQgNDYuNzc2NiAzNDIuMDkzIDUyLjE3NTEgMzUyLjkyNCA1Mi4yMzMxQzM1OC40OSA1Mi4yNjI5IDM2My44NDEgNDkuOTU4OSAzNjguMyA0NS45OTMyTDM2MC40NDggMzcuNjcyOUMzNTguNTU3IDM5LjY5NDMgMzU2LjA2OSA0MC43MzQzIDM1My41MTIgNDAuNzIwOVpNNDg2Ljk4OSAxNS4wMTkyTDQ4Ni4yOTEgMTkuMDAzNkM0ODQuMzUyIDE1Ljk4MyA0ODAuNjc2IDE0LjE1NzIgNDc1LjQxMiAxNC4xMjg5QzQ2NC41ODEgMTQuMDcwOSA0NTcuMzE3IDIyLjQ2MTcgNDU3LjI1OCAzMy40NDkyQzQ1Ny4yIDQ0LjI4NyA0NjMuMjUgNTIuMDcgNDc0LjE1MiA1Mi44MDU5QzQ3OC4yODggNTMuMDUzNCA0ODMuMjU3IDUxLjgwMDkgNDg2LjQzNiA0OC4yMDYxTDQ4Ny4wMTYgNTIuMTk3MUw0OTkuODAxIDUyLjI2NTdMNTAwIDE1LjA4ODhMNDg2Ljk4OSAxNS4wMTkyWk00NzguNDIzIDQxLjY4OTlDNDc0LjI4NiA0MS42Njc4IDQ3MC45OTMgMzguNzE1OCA0NzEuMDIxIDMzLjUyM0M0NzEuMDQ5IDI4LjMzMDMgNDc0LjM3MyAyNS4zMzggNDc4LjUxIDI1LjM2MDFDNDgzLjM5OSAyNS4zODYgNDg2LjE2NCAyOC42MzY0IDQ4Ni4xMzggMzMuNjA0MUM0ODYuMTE1IDM3Ljk2NzkgNDgzLjA4NyA0MS43MTQ4IDQ3OC40MjMgNDEuNjg5OVpNNDM2LjQ1NyAyNy45OTVDNDM0LjIgMjcuOTA3MiA0MzMuNjggMjYuODUxIDQzMy42ODMgMjYuMTczNkM0MzMuNjkxIDI0LjgxOSA0MzUuMDQ3IDI0LjM3NDMgNDM3LjAwMiAyNC4zODQ4QzQ0MC4wMTEgMjQuMzI1NCA0NDQuMjkyIDI1LjQwMjMgNDQ2LjMxNiAyNi42OTMxTDQ1Mi4yMjYgMTguNDQ2MkM0NDguNjMxIDE1LjcxNjcgNDQzLjA3NSAxMy44ODE0IDQzNy4wNTggMTMuODQ5M0M0MjguMzM0IDEzLjgwMjcgNDE5Ljg5MyAxNi45OTMyIDQxOS44NDUgMjUuOTQ4NkM0MTkuNzk3IDM0Ljk3OTkgNDI4LjUwNiAzNy45NjA3IDQzNS43MjUgMzguMjI2QzQzOC40MzEgMzguNDY1OCA0MzkuNjMgMzkuMDc0MSA0MzkuNjI0IDQwLjI3ODZDNDM5LjYxOCA0MS40ODIyIDQzOC4zMzYgNDIuMDc4NCA0MzUuODU0IDQyLjA2NUM0MzIuODQ3IDQxLjg5ODEgNDI4LjMzNiA0MS41NzI4IDQyMi43MTYgMzcuODU1N0w0MTguMTQ5IDQ3LjkxNTRDNDIyLjM0NSA1MS4wMjMzIDQyOS42MjkgNTIuODY4NyA0MzYuMDk4IDUyLjkwMzNDNDQ1LjA0OCA1Mi45NTEyIDQ1My40MTQgNDkuNTMzOSA0NTMuNDYyIDQwLjM1M0M0NTMuNTE2IDMwLjQ5NDIgNDQ0LjIwMiAyOC4yNjE3IDQzNi40NTcgMjcuOTk1Wk0zMDYuODA1IDEzLjIyNzFDMjk2LjA1MSAxMy4xNjk1IDI4NS41NjYgMTguODMzOCAyODUuNDkyIDMyLjYwNTlDMjg1LjQyIDQ2LjE1MTUgMjk1LjkxNyA1Mi4wNzc3IDMwNi41OTcgNTIuMTM0OEMzMTcuMDUxIDUyLjE5MDkgMzI3LjgzNyA0Ni4zNzggMzI3LjkxIDMyLjgzMjhDMzI3Ljk4MyAxOS4yODYxIDMxNy43ODUgMTMuMjg2MSAzMDYuODA1IDEzLjIyNzFaTTMwNi42NTcgNDAuNzcxM0MzMDEuNzcgNDAuNzQ1NCAyOTkuMDA3IDM2Ljk2NzMgMjk5LjAzIDMyLjY3ODNDMjk5LjA1MyAyOC4zODg0IDMwMS44NTYgMjQuNTY0NyAzMDYuNzQ0IDI0LjU5MTFDMzExLjYzMyAyNC42MTcgMzE0LjM5NSAyOC40NzA0IDMxNC4zNzIgMzIuNzYwM0MzMTQuMzQ4IDM3LjI3NjIgMzExLjMyMSA0MC43OTYyIDMwNi42NTcgNDAuNzcxM1oiIGZpbGw9IiNFQzFDMjQiLz4KPHBhdGggZD0iTTIzMi42NDkgNzIuMTg1NkMyMzEuODQ1IDcyLjE1NDQgMjMxLjY1OSA3MS43Nzc5IDIzMS42NjEgNzEuNTM2MUMyMzEuNjYzIDcxLjA1MzUgMjMyLjE0NyA3MC44OTUyIDIzMi44NDMgNzAuODk5MUMyMzMuOTE2IDcwLjg3ODQgMjM1LjQ0MiA3MS4yNjIyIDIzNi4xNjMgNzEuNzIxM0wyMzguMjY5IDY4Ljc4MjdDMjM2Ljk4OCA2Ny44MDk4IDIzNS4wMDggNjcuMTU2IDIzMi44NjMgNjcuMTQ0NUMyMjkuNzU0IDY3LjEyNzcgMjI2Ljc0NiA2OC4yNjQ2IDIyNi43MjkgNzEuNDU2NUMyMjYuNzEyIDc0LjY3NTIgMjI5LjgxNiA3NS43Mzc4IDIzMi4zODggNzUuODMxM0MyMzMuMzUzIDc1LjkxNjcgMjMzLjc4IDc2LjEzNCAyMzMuNzc3IDc2LjU2MjRDMjMzLjc3NSA3Ni45OTE3IDIzMy4zMTggNzcuMjA0MiAyMzIuNDM0IDc3LjE5OTRDMjMxLjM2MiA3Ny4xMzk5IDIyOS43NTQgNzcuMDIzOCAyMjcuNzUxIDc1LjY5ODlMMjI2LjEyNCA3OS4yODQyQzIyNy42MTkgODAuMzkxMyAyMzAuMjE1IDgxLjA0ODUgMjMyLjUyIDgxLjA2MUMyMzUuNzEgODEuMDc4MiAyMzguNjkxIDc5Ljg2MDggMjM4LjcwOSA3Ni41ODgzQzIzOC43MjggNzMuMDc1OSAyMzUuNDA5IDcyLjI4MDEgMjMyLjY0OSA3Mi4xODU2Wk0xOTUuOTEgNjYuOTQ2OUMxOTQuNTE2IDY2LjkxMjMgMTkyLjg1MiA2Ny4zODU4IDE5MS43MTkgNjguNjkzOUwxOTEuNTEzIDY3LjI0NDhMMTg3LjE0NCA2Ny4yMjEyTDE4Ny4wNzMgODAuNDdMMTkxLjk1MSA4MC40OTU5TDE5MS45ODggNzMuNTIzQzE5MS45OTcgNzEuNzc5OCAxOTMuMSA3MC45ODA2IDE5NC4yOCA3MC45ODczQzE5NS4xOTEgNzAuOTkyMSAxOTYuMTI2IDcxLjU2MDYgMTk2LjExOCA3My4xOTYzTDE5Ni4wNzggODAuNTE4NEwyMDEuMDEgODAuNTQ0OEwyMDEuMDQ5IDczLjE5NjhDMjAxLjA3NCA2OC40NzU3IDE5OC42OTcgNjYuOTg4NiAxOTUuOTEgNjYuOTQ2OVpNMTU0LjEwNSA2Ni43NTAyQzE1MC4yNzIgNjYuNzI5NiAxNDYuNTM2IDY4Ljc0NzYgMTQ2LjUxIDczLjY1NTRDMTQ2LjQ4NCA3OC40ODI2IDE1MC4yMjUgODAuNTk1MiAxNTQuMDMxIDgwLjYxNTNDMTU3Ljc1NyA4MC42MzU1IDE2MS42IDc4LjU2MzIgMTYxLjYyNiA3My43MzZDMTYxLjY1MiA2OC45MDg4IDE1OC4wMTggNjYuNzcwOCAxNTQuMTA1IDY2Ljc1MDJaTTE1NC4wNTIgNzYuNTY1MkMxNTIuMzEgNzYuNTU2MSAxNTEuMzI2IDc1LjIwOTYgMTUxLjMzNCA3My42ODEzQzE1MS4zNDIgNzIuMTUzIDE1Mi4zNDEgNzAuNzkwMiAxNTQuMDgzIDcwLjc5OTNDMTU1LjgyNSA3MC44MDg0IDE1Ni44MDkgNzIuMTgxOCAxNTYuODAxIDczLjcxMDFDMTU2Ljc5MyA3NS4zMiAxNTUuNzE0IDc2LjU3NDQgMTU0LjA1MiA3Ni41NjUyWk0xMTcuMjg2IDc2LjI2MTZDMTE1LjQxIDc2LjI1MTUgMTE0LjQyNiA3NC45NTkyIDExNC40MzMgNzMuNTExQzExNC40NDMgNzEuODQ3OSAxMTUuNDY4IDcwLjQ4NjEgMTE3LjM0NCA3MC40OTYxQzExOC4yMjkgNzAuNTAwOSAxMTguOTc4IDcwLjc5OTMgMTE5LjYxNyA3MS40NzMzTDEyMi4yNTkgNjguNjQ1QzEyMC44NzMgNjcuMjQzMyAxMTguOTczIDY2LjU2MjYgMTE3LjA3MSA2Ni41NTI1QzExMy4zNDUgNjYuNTMyNCAxMDkuNjM1IDY4LjYzMTYgMTA5LjYwOSA3My40NTg3QzEwOS41ODMgNzguNDE5OCAxMTMuMjE4IDgwLjM0MzggMTE3LjA3NyA4MC4zNjQ0QzExOS4wNjEgODAuMzc1IDEyMC45NjggNzkuNTUzOCAxMjIuNTU3IDc4LjE0MUwxMTkuNzU4IDc1LjE3NTZDMTE5LjA4NCA3NS44OTYxIDExOC4xOTggNzYuMjY2NCAxMTcuMjg2IDc2LjI2MTZaTTI3MS40NTMgNzcuMTY2M0MyNzAuNzAzIDc3LjE2MjUgMjcwLjE2OSA3Ni44MTA5IDI3MC4xNDYgNzUuODcyMUwyNzAuMTY5IDcxLjUyNzVMMjczLjE3MSA3MS41NDMzTDI3My4xOTIgNjcuNzYyM0wyNzAuMjE2IDY3Ljc0NjVMMjcwLjIzNyA2My45MTEzTDI2NS4zMjkgNjQuNDIxN0wyNjUuMzExIDY3LjcyMDZMMjYzLjE5NCA2Ny43MDkxTDI2My4xNzQgNzEuNDkwMUwyNjUuMjkxIDcxLjUwMTZMMjY1LjI2OCA3NS44NDYyQzI2NS4xNjYgODAuMDAzMiAyNjcuNTE4IDgxLjIyMjYgMjcwLjE0NSA4MS4yMzY1QzI3MS41MTEgODEuMjQzNyAyNzIuODI2IDgxLjAwODcgMjczLjk1NSA4MC4zNzEyTDI3Mi45MDIgNzYuNzE4M0MyNzIuNDk5IDc2Ljk4NDUgMjcxLjkzNiA3Ny4xNjg3IDI3MS40NTMgNzcuMTY2M1pNNDk1LjA3NiA2OC44NjhMNDk0LjgyNyA3MC4yODg5QzQ5NC4xMzcgNjkuMjEyNSA0OTIuODI3IDY4LjU2MTUgNDkwLjk1MSA2OC41NTE5QzQ4Ny4wOTEgNjguNTMxMyA0ODQuNTAyIDcxLjUyMTIgNDg0LjQ4MSA3NS40MzY1QzQ4NC40NjEgNzkuMjk4NiA0ODYuNjE3IDgyLjA3MjYgNDkwLjUwMiA4Mi4zMzQ2QzQ5MS45NzUgODIuNDIzMyA0OTMuNzQ2IDgxLjk3NjcgNDk0Ljg3OSA4MC42OTU0TDQ5NS4wODYgODIuMTE3N0w0OTkuNjQyIDgyLjE0MjJMNDk5LjcxMyA2OC44OTM1TDQ5NS4wNzYgNjguODY4Wk00OTIuMDI0IDc4LjM3MjdDNDkwLjU1IDc4LjM2NTEgNDg5LjM3NiA3Ny4zMTI2IDQ4OS4zODYgNzUuNDYxOUM0ODkuMzk2IDczLjYxMTMgNDkwLjU4MSA3Mi41NDQ5IDQ5Mi4wNTUgNzIuNTUyNkM0OTMuNzk3IDcyLjU2MTcgNDk0Ljc4MyA3My43MjExIDQ5NC43NzQgNzUuNDkwN0M0OTQuNzY2IDc3LjA0NjQgNDkzLjY4NiA3OC4zODE0IDQ5Mi4wMjQgNzguMzcyN1pNNDU0LjMzNiA3MC4wOTg1TDQ1NC4wNDkgNjguNjQ4OEw0NDkuNjI3IDY4LjYyNTNMNDQ5LjU1NiA4MS44NzRMNDU0LjQ4NyA4MS45MDA0TDQ1NC41MjQgNzUuMDA3N0M0NTQuNTM0IDczLjI2NDUgNDU1LjU4MyA3Mi41MTkgNDU2LjgxNSA3Mi41MjU3QzQ1Ny42NDcgNzIuNTMgNDU4LjIzNiA3Mi42OTQ2IDQ1OS4wMzYgNzMuMzQyMkw0NjEuMDM4IDY5Ljc4NTdDNDYwLjE4NiA2OC44Njk1IDQ1OC45MDIgNjguMzUyOCA0NTcuNTYyIDY4LjM0NTdDNDU2LjI3NiA2OC4zMzg5IDQ1NS4wMzkgNjguODY5IDQ1NC4zMzYgNzAuMDk4NVpNNDE2LjU4OCA2OC4xNTM4QzQxMi43NTUgNjguMTMzMSA0MDkuMDE5IDcwLjE1MTIgNDA4Ljk5MyA3NS4wNTlDNDA4Ljk2NyA3OS44ODYyIDQxMi43MDggODEuOTk4OCA0MTYuNTE0IDgyLjAxODlDNDIwLjI0IDgyLjAzOTEgNDI0LjA4MyA3OS45NjY4IDQyNC4xMDkgNzUuMTM5NkM0MjQuMTM1IDcwLjMxMjkgNDIwLjUwMSA2OC4xNzQ5IDQxNi41ODggNjguMTUzOFpNNDE2LjUzNSA3Ny45Njg4QzQxNC43OTMgNzcuOTU5NyA0MTMuODA5IDc2LjYxMzIgNDEzLjgxNyA3NS4wODQ5QzQxMy44MjUgNzMuNTU2NiA0MTQuODI0IDcyLjE5MzggNDE2LjU2NiA3Mi4yMDI5QzQxOC4zMDggNzIuMjEyIDQxOS4yOTMgNzMuNTg1NCA0MTkuMjg1IDc1LjExMzdDNDE5LjI3NyA3Ni43MjM1IDQxOC4xOTcgNzcuOTc4IDQxNi41MzUgNzcuOTY4OFpNMzgyLjI4OCA3Ny43NTg3QzM4MS41MzggNzcuNzU0OSAzODEuMDA0IDc3LjQwMzMgMzgwLjk4MiA3Ni40NjQ1TDM4MS4wMDUgNzIuMTE5OUwzODQuMDA2IDcyLjEzNTdMMzg0LjAyNiA2OC4zNTQ4TDM4MS4wNTIgNjguMzM4OUwzODEuMDcyIDY0LjUwMzhMMzc2LjE2NSA2NS4wMTQyTDM3Ni4xNDcgNjguMzEzTDM3NC4wMyA2OC4zMDE1TDM3NC4wMDkgNzIuMDgyNUwzNzYuMTI3IDcyLjA5NEwzNzYuMTA0IDc2LjQzODZDMzc2LjAwMiA4MC41OTU3IDM3OC4zNTQgODEuODE1IDM4MC45OCA4MS44MjlDMzgyLjM0NyA4MS44MzYyIDM4My42NjIgODEuNjAxMSAzODQuNzkxIDgwLjk2MzZMMzgzLjczOCA3Ny4zMTA3QzM4My4zMzQgNzcuNTc3NCAzODIuNzcxIDc3Ljc2MTYgMzgyLjI4OCA3Ny43NTg3Wk0zNDMuODQ2IDc1LjExMzJDMzQzLjgzNyA3Ni44NTY0IDM0Mi43MzQgNzcuNTc0NSAzNDEuNTU1IDc3LjU2ODNDMzQwLjY0NCA3Ny41NjM1IDMzOS43MDkgNzYuOTk1MSAzMzkuNzE3IDc1LjM1OTNMMzM5Ljc1NyA2OC4wMzcyTDMzNC44MjUgNjguMDEwOEwzMzQuNzg2IDc1LjM1OThDMzM0Ljc2IDgwLjA3OTUgMzM3LjEzOCA4MS41Njc1IDMzOS45MjUgODEuNjA5N0MzNDEuMzE4IDgxLjY0MzMgMzQyLjk4MyA4MS4xNjk5IDM0NC4xMTUgNzkuODYxN0wzNDQuMzIyIDgxLjMxMDlMMzQ4LjY5MSA4MS4zMzQ0TDM0OC43NjIgNjguMDg1N0wzNDMuODg0IDY4LjA1OThMMzQzLjg0NiA3NS4xMTMyWk0zMDMuNzMzIDY5LjI5MzFMMzAzLjQ0NiA2Ny44NDM0TDI5OS4wMjQgNjcuODE5OUwyOTguOTUzIDgxLjA2ODZMMzAzLjg4NCA4MS4wOTVMMzAzLjkyMSA3NC4yMDIzQzMwMy45MyA3Mi40NTkgMzA0Ljk4IDcxLjcxMzYgMzA2LjIxMyA3MS43MjAzQzMwNy4wNDQgNzEuNzI0NiAzMDcuNjMzIDcxLjg4OTIgMzA4LjQzNCA3Mi41MzY4TDMxMC40MzUgNjguOTgwM0MzMDkuNTgzIDY4LjA2NDEgMzA4LjI5OSA2Ny41NDc0IDMwNi45NTkgNjcuNTQwMkMzMDUuNjczIDY3LjUzMzUgMzA0LjQzNyA2OC4wNjM2IDMwMy43MzMgNjkuMjkzMVoiIGZpbGw9IiM1NzU3NTYiLz4KPC9zdmc+Cg==" alt="Metrocasa Construtora"></div>
    <div class="titleblock"><h1>${esc(titleCase(DATA.titulo.replace(/RELAT[ÓO]RIO\s*-\s*/i,"")))}</h1>
      <div class="sub">Relatório Executivo</div></div>
    <div class="meta"><b>Assinaturas de</b>${df||"—"}
      <div style="margin-top:6px">${totKpi} demandas${empKpi!=null?` · ${fmt(empKpi)} empreendimentos`:""}</div></div>
  </div>
  <div class="body">
    <div class="section"><div class="section-title">Visão Geral da Esteira <small>referência ${df||"—"}</small></div><div class="kpi-grid">${kpiCards()}</div></div>
    ${qualidade()}
    <div class="section"><div class="section-title">Funil da Esteira <small>ordem 1 → 7 · distribuição por consultoria</small></div>${funnel()}</div>
    <div class="section"><div class="section-title">Responsabilidade por Consultoria <small>em andamento por fase · ativos × concluídos (assinados)</small></div>${consultoriaTable()}</div>
    <div class="grid2 det">
      <div class="section"><div class="section-title">Distribuição por Tipo de Demanda</div>${momentoViz()}</div>
      <div class="section"><div class="section-title">Top Assinados <small>${fmt(DATA.assinados_total)} no mês</small></div>${topAssinados()}</div>
    </div>
    <div class="section det page-break"><div class="section-title">Fases × Tipo de Demanda <small>fase original da extração, agrupada por etapa</small></div>${matrixDet()}</div>
    <div class="section det"><div class="section-title">Negociações por Produto <small>${fmt(DATA.negoc.total)} em negociação · fase original × produto</small></div>${negociacoes()}</div>
    <div class="section det"><div class="section-title">Repasse &amp; Demanda Futura</div>${futuro()}</div>
    <div class="section det page-break"><div class="section-title">Fases × Tipo de Demanda × Consultoria <small>fase original da extração · detalhamento por responsável</small></div>${matrixCons()}</div>
    <div class="section"><div class="section-title">Resumo do Cenário <small>leitura automática dos números</small></div>${resumo()}</div>
  </div>
  <div class="report-footer"><span>Metrocasa · Esteira de Repasse — calculado nesta página</span>
    <span>Fonte: extração COLAR AQUI · lógica embutida${df?` · ref. ${df}`:""}</span></div>`;
  try{ renderVN(); }catch(e){}
  try{ if($id("moPanel").style.display==="block") renderMO(); }catch(e){}
  $id("printBtn").style.display="";
}



/* ============================================================
   ENTRADA — colar (Ctrl+V) ou arquivo .xlsx/.csv da extração
   ============================================================ */
function setStatus(m,t){const el=$id("status");el.textContent=m;el.className="msg "+(t||"");}
function pad(n){return String(n).padStart(2,"0");}
function refPicker(){
  const v=$id("mes").value;
  if(v){ const p=v.split("-"); return [+p[1],+p[0]]; }
  const d=new Date(); return [d.getMonth()+1,d.getFullYear()];
}
function openPaste(){$id("pasteWrap").style.display="block";$id("paste").focus();}
function closePaste(){$id("pasteWrap").style.display="none";}

let RAWROWS=null, LASTLABEL="";   // guarda a extração para re-filtrar por mês sem recarregar

function processRows(rows, label){
  const bcA=BC_ARQ; BC_ARQ=null;
  RAWROWS=rows; LASTLABEL=label;
  recompute();
  closePaste();
  BC_VISTA=false; if(bcA) bcGrava(bcA);
}

function recompute(){
  if(!RAWROWS) return;
  const [refM,refY]=refPicker();
  const recs=computeRecs(RAWROWS, refM, refY);
  if(!recs.length) throw new Error("Não encontrei linhas de dados. Verifique se colou as colunas da COLAR AQUI (Empreendimento, Fase, Status, DataAssinatura).");
  const iso=refY+"-"+pad(refM)+"-01";
  DATA=buildData(recs.concat(vnRecs(iso)), iso);
  render();
  setStatus("✔ "+recs.length.toLocaleString("pt-BR")+" linhas · "+LASTLABEL,"ok");
}

// trocar o mês re-filtra as assinaturas na hora (a esteira ativa não muda)
$id("mes").addEventListener("change",function(){
  if(!RAWROWS) return;
  setStatus("Aplicando mês…","");
  setTimeout(function(){ try{ recompute(); }catch(e){ fail(e); } }, 20);
});

// impressão sempre recalculada (reflete o mês selecionado)
function doPrint(){ if(RAWROWS){ try{ recompute(); }catch(e){} } setTimeout(function(){ document.body.classList.add("rp-prt"); window.print(); }, 40); }
window.addEventListener("beforeprint",function(){ if(!RAIZ.offsetParent) return; document.body.classList.add("rp-prt"); if(RAWROWS){ try{ recompute(); }catch(e){} } });
function busy(msg){
  $id("report").innerHTML='<div class="drop"><div class="big">⏳</div><h3>'+msg+'</h3><p>Só um instante…</p></div>';
}
function fail(e){
  setStatus("Erro: "+e.message,"err");
  $id("report").innerHTML='<div class="drop"><div class="big">⚠️</div><h3>Não foi possível gerar o relatório</h3><p>'+esc(e.message)+'</p></div>';
}

// parser de texto (CSV/TSV) — mantém tudo como string, sem SheetJS reinterpretar datas
function parseDelimited(text){
  const lines=String(text).replace(/\r\n/g,"\n").replace(/\r/g,"\n").split("\n");
  while(lines.length && lines[lines.length-1].trim()==="") lines.pop();
  if(!lines.length) return [];
  const f=lines[0];
  const delim=(f.match(/\t/g)||[]).length >= (f.match(/;/g)||[]).length ? "\t" : (f.indexOf(";")>=0?";":",");
  const out=[];
  for(const line of lines){
    const cells=[]; let cur="",q=false;
    for(let i=0;i<line.length;i++){ const ch=line[i];
      if(ch==='"'){ if(q && line[i+1]==='"'){cur+='"';i++;} else q=!q; continue; }
      if(ch===delim && !q){ cells.push(cur); cur=""; continue; }
      cur+=ch;
    }
    cells.push(cur); out.push(cells);
  }
  if(out[0] && typeof out[0][0]==="string") out[0][0]=out[0][0].replace(/^﻿/,"");
  return out;
}

function genPaste(){
  const txt=$id("paste").value;
  if(!T(txt)){ setStatus("Cole os dados primeiro.","err"); return; }
  busy("Processando os dados colados…");
  setTimeout(()=>{ try{ BC_ARQ={nome:"colagem.csv",buf:new TextEncoder().encode(txt).buffer,data:bcDia(Date.now())}; processRows(parseDelimited(txt),"dados colados"); }catch(e){ fail(e); } }, 50);
}

function handleFile(file){
  busy("Processando "+file.name+"…");
  const name=file.name.toLowerCase();
  const asText = name.endsWith(".csv") || name.endsWith(".txt");
  const rd=new FileReader();
  rd.onload=e=>setTimeout(()=>{ try{
    BC_ARQ={nome:file.name.replace(/\.txt$/i,".csv"),buf:asText?new TextEncoder().encode(String(e.target.result)).buffer:e.target.result,data:bcDia(file.lastModified)};
    let rows;
    if(asText){ rows=parseDelimited(String(e.target.result)); }
    else {
      const wb=XLSX.read(new Uint8Array(e.target.result),{type:"array",cellDates:true});
      const ws=wb.Sheets[wb.SheetNames[0]];
      rows=XLSX.utils.sheet_to_json(ws,{header:1,defval:null,raw:true,blankrows:false});
    }
    processRows(rows,file.name);
  }catch(err){ fail(err); } }, 50);
  rd.onerror=()=>setStatus("Erro ao abrir o arquivo.","err");
  if(asText) rd.readAsText(file,"UTF-8"); else rd.readAsArrayBuffer(file);
}

$id("file").addEventListener("change",e=>{ if(e.target.files[0]) handleFile(e.target.files[0]); });
const drop=$id("drop");
["dragenter","dragover"].forEach(ev=>document.addEventListener(ev,e=>{if(!RAIZ.offsetParent) return; e.preventDefault(); if(drop)drop.classList.add("hot");}));
["dragleave","drop"].forEach(ev=>document.addEventListener(ev,e=>{if(!RAIZ.offsetParent) return; e.preventDefault(); if(drop)drop.classList.remove("hot");}));
document.addEventListener("drop",e=>{ if(!RAIZ.offsetParent) return; const f=e.dataTransfer.files[0]; if(f) handleFile(f); });

// ---- painel de classificação (tipo de demanda por empreendimento) ----
function toggleMO(){ var p=$id("moPanel"); var open=p.style.display!=="block"; p.style.display=open?"block":"none"; if(open){ renderMO(); renderNE(); renderFN(); } }
function renderFN(){
  var el=$id("fnRows"); if(!el) return;
  var o=fnLoad(), ks=Object.keys(o).sort();
  if(!ks.length){ el.innerHTML='<div class="vnempty">Nenhuma fase cadastrada.</div>'; return; }
  el.innerHTML='<div class="necols"><span>Fase na extração</span><span>Categoria</span><span></span><span></span></div>'
    +ks.map(function(k){ var r=o[k];
      return '<div class="nerow"><span class="moin" style="border:none">'+esc(r.raw)+'</span>'+faseSel(r.raw,r.code)+'<span></span>'
        +'<button class="vnx" title="remover classificação" data-raw="'+esc(r.raw)+'" onclick="RP.fnSet(this.dataset.raw,\'\')">&times;</button></div>'; }).join("");
}
// padrão = classificação da tabela embutida (ou do cadastro de novos)
function moPadrao(e, ne){ return EMB_MOM[e] || (ne||neIndex()).tipo[e] || "Agregação"; }
function renderMO(){
  var el=$id("moRows"); if(!el) return;
  var ov=moMap(), ne=neIndex(), all=empAll(), cnt=(DATA&&DATA.empCount)||null;
  var q=U(($id("moFind")||{}).value||""), only=($id("moOnlyChg")||{}).checked;
  var nChg=0, rows=[];
  all.forEach(function(e,i){
    var pad=moPadrao(e,ne), cur=(e in ov)?ov[e]:pad, chg=cur!==pad; if(chg) nChg++;
    if(q && U(e).indexOf(q)<0) return; if(only && !chg) return;
    var sel='<select class="mosel" data-emp="'+esc(e)+'" onchange="RP.moSetTipoEmp(this.dataset.emp,this.value)">'
      +MOM_TYPES.map(function(t){return '<option'+(t===cur?" selected":"")+'>'+esc(t)+'</option>';}).join("")+'</select>';
    rows.push('<tr class="'+(chg?'chg':'')+'"><td><b>'+esc(e)+'</b>'+(EMB_MOM[e]?'':' <span class="mtag">cadastro</span>')+'</td><td>'+sel+'</td>'
      +'<td class="pct">'+esc(pad)+'</td>'
      +'<td class="num">'+(cnt?(cnt[e]?fmt(cnt[e]):'<span class="dash">–</span>'):'')+'</td>'
      +'<td>'+(chg?'<button class="morst" title="voltar ao padrão" data-emp="'+esc(e)+'" onclick="RP.moSetTipoEmp(this.dataset.emp,null)">↺</button>':'')+'</td></tr>');
  });
  el.innerHTML='<table class="motab"><thead><tr><th>Empreendimento</th><th>Tipo de demanda</th><th>Padrão</th><th class="num"'
    +TP("Linhas com CONSIDERAR = 1 deste empreendimento na extração carregada.")+'>Demandas</th><th></th></tr></thead><tbody>'
    +(rows.join("")||'<tr><td colspan="5" class="hint">Nenhum empreendimento.</td></tr>')+'</tbody></table>';
  var inf=$id("moInfo"); if(inf) inf.textContent=all.length+" produtos · "+nChg+" alterado(s)";
}
// grava só o que difere do padrão (v=null volta ao padrão)
function moSetTipoEmp(emp, v){
  emp=SA(emp); var a=moLoad().filter(function(r){ return SA(r.emp)!==emp; });
  if(v && v!==moPadrao(emp)) a.push({emp:emp, tipo:v});
  moSave(a); renderMO(); if(RAWROWS) recompute();
}

// ---- cadastro de novos empreendimentos ----
function renderNE(){
  var el=$id("neRows"); if(!el) return;
  var a=neLoad();
  if(!a.length){ el.innerHTML='<div class="vnempty">Nenhum empreendimento cadastrado.</div>'; return; }
  el.innerHTML='<div class="necols"><span>Nome na extração</span><span>Chave (relatório)</span><span>Tipo de demanda</span><span></span></div>'
    +a.map(function(r,i){
      var ph=neAutoChave(r.raw)||"gerada automaticamente";
      return '<div class="nerow">'
        +'<input class="moin" placeholder="ex.: CLUBE GUILHERMINA - VENDAS / COMERCIAL" value="'+esc(r.raw||"")+'" oninput="RP.neSet('+i+',\'raw\',this.value,false)" onchange="RP.neSet('+i+',\'raw\',this.value,true)">'
        +'<input class="moin chv" placeholder="'+esc(ph)+'" value="'+esc(r.chave||"")+'" oninput="RP.neSet('+i+',\'chave\',this.value,false)" onchange="RP.neSet('+i+',\'chave\',this.value,true)">'
        +'<select class="mosel" onchange="RP.neSet('+i+',\'tipo\',this.value,true)">'+MOM_TYPES.map(function(t){return '<option'+(t===r.tipo?" selected":"")+'>'+esc(t)+'</option>';}).join("")+'</select>'
        +'<button class="vnx" title="remover" onclick="RP.neDel('+i+')">&times;</button></div>';
    }).join("");
}
function neAdd(){ var a=neLoad(); a.push({raw:"",chave:"",tipo:"Demanda Futura"}); neSave(a); renderNE(); }
function neDel(i){ var a=neLoad(); a.splice(i,1); neSave(a); renderNE(); renderMO(); if(RAWROWS) recompute(); }
function neSet(i,f,v,commit){ var a=neLoad(); if(!a[i]) return; a[i][f]=v; neSave(a);
  if(commit){ renderNE(); renderMO(); if(RAWROWS) recompute(); } }

// tooltip flutuante: mostra o data-tip do elemento sob o mouse
(function(){
  var tip=document.createElement("div"); tip.id="rp-tip"; RAIZ.appendChild(tip);
  document.addEventListener("mouseover",function(e){ if(!RAIZ.offsetParent) return;
    var t=e.target && e.target.closest ? e.target.closest("[data-tip]") : null;
    if(!t){ tip.style.display="none"; return; }
    tip.textContent=t.getAttribute("data-tip"); tip.style.display="block";
  });
  document.addEventListener("mousemove",function(e){
    if(tip.style.display!=="block") return;
    var x=e.clientX+14, y=e.clientY+16, w=tip.offsetWidth, h=tip.offsetHeight;
    if(x+w>window.innerWidth-8) x=Math.max(8,e.clientX-w-14);
    if(y+h>window.innerHeight-8) y=Math.max(8,e.clientY-h-14);
    tip.style.left=x+"px"; tip.style.top=y+"px";
  });
  document.addEventListener("scroll",function(){ tip.style.display="none"; },true);
})();

// mês de referência padrão = mês atual
(function(){ const d=new Date();
  $id("mes").value=d.getFullYear()+"-"+pad(d.getMonth()+1); })();

function abreArquivo(){ $id("file").click(); }

window.addEventListener("afterprint",function(){ document.body.classList.remove("rp-prt"); });

// ======================= BASE CENTRAL =======================
const BC_FONTE="movfin", BC_COLS=["numero_contrato_crm","empreendimento","consultoria","dataassinatura","fase","status"];
let BC_CARGA=null, BC_ARQ=null, BC_VISTA=false, BC_LENDO=false;
const bcDia=t=>{ const d=new Date(Math.min(t||Date.now(),Date.now())); return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); };
const bcQuando=s=>s?s.slice(8,10)+"/"+s.slice(5,7)+" às "+s.slice(11,16):"";
function bcAviso(t,cls){ const m=$id("bcMsg"); if(m){ m.textContent=t||""; m.className="msg "+(cls||""); } }
async function bcAbre(){
  const f=CTX.fonte(BC_FONTE); if(!f||!f.carga||f.carga===BC_CARGA||BC_LENDO) return;
  if(RAWROWS && !BC_VISTA) return;     // há um arquivo deste computador na tela: não troca sozinha
  BC_LENDO=true; if(!RAWROWS) busy("Abrindo o movfin da Base Central…"); bcAviso("Abrindo o movfin gravado na Base Central…");
  try{
    const m=await CTX.linhas(BC_FONTE,BC_COLS,(n,t)=>bcAviso("Abrindo o movfin gravado na Base Central… "+Math.round(100*n/Math.max(t,1))+"%"));
    if(!m){ bcAviso(""); return; }
    RAWROWS=[m.rotulos].concat(m.rows); LASTLABEL=m.arquivo+" › Base Central";
    BC_CARGA=m.carga; BC_VISTA=true;
    recompute();
    bcAviso("movfin da Base Central · gravado em "+bcQuando(m.em)+" por "+String(m.por||"").split("@")[0],"ok");
  }catch(e){ bcAviso("Não deu para abrir o movfin da Base Central: "+e.message,"err"); }
  finally{ BC_LENDO=false; }
}
async function bcGrava(a,forcar){
  const f=CTX.fonte(BC_FONTE);
  if(!f||!f.pode){ bcAviso("Lido só neste navegador. Para gravar na Base Central (e todo mundo ver), peça o papel de editor da Esteira de Repasse.","err"); return; }
  bcAviso("Gravando na Base Central…");
  try{
    const r=await CTX.gravaBase(BC_FONTE,a,{forcar:!!forcar,prog:(p,t)=>bcAviso(t+"… "+Math.round(p)+"%")});
    if(r.ok&&r.mesmo){ BC_CARGA=f.carga; BC_VISTA=true; bcAviso("Este arquivo é o mesmo movfin que já está gravado na Base Central.","ok"); return; }
    if(!r.ok&&r.motivo==="queda"){
      if(confirm("A extração nova tem "+fmt(r.n)+" linhas; o movfin gravado na Base Central tem "+fmt(r.ant)+". Gravar mesmo assim?")) return bcGrava(a,true);
      bcAviso("Lido só neste navegador: não foi gravado na Base Central (tem menos linhas que o atual).","err"); return; }
    if(!r.ok&&r.motivo==="nao_reconhecido"){ bcAviso("Lido só neste navegador: para gravar na Base Central, suba o arquivo da Movimentação Financeira ou cole com a linha de títulos.","err"); return; }
    if(!r.ok){ bcAviso("Lido só neste navegador: sem permissão para gravar na Base Central.","err"); return; }
    BC_CARGA=r.carga; BC_VISTA=true;
    const ruim=(r.refeitos||[]).filter(x=>!x.ok);
    bcAviso("Gravado na Base Central: "+fmt(r.linhas)+" linhas. Quem abrir a esteira (e o Inventário, a Cobrança e o Recompras) já usa este movfin."+(ruim.length?" O Inventário não terminou de atualizar: "+ruim[0].erro:""),ruim.length?"err":"ok");
  }catch(e){ bcAviso("Lido só neste navegador: não gravou na Base Central ("+e.message+").","err"); }
}

// ======================= AJUSTES NA BASE CENTRAL (11/12/2026) =======================
// Tipo de demanda (momov3), empreendimentos novos (empnovo), fases novas (fasenova) e venda nova do mês (vn_/vninc_)
// ficavam só no navegador. Agora são gravados na Base Central (base.ajustes) e valem para todo mundo:
// ao abrir, o que está no banco vale; quem é editor da esteira grava a cada alteração.
const AJ_AREA="esteira-repasse";
const ajChave=k=>k==="momov3"||k==="empnovo"||k==="fasenova"||/^vn(inc)?_\d{4}-\d{2}/.test(k);
let AJ={pode:false, itens:{}, lido:false, tm:{}};
function ajValor(k){ const s=localStorage.getItem(k); if(s==null) return null; try{ return JSON.parse(s); }catch(e){ return s; } }
function ajLocais(){ const o=[]; for(let i=0;i<localStorage.length;i++){ const k=localStorage.key(i); if(!ajChave(k)) continue;
  const v=ajValor(k); if(v==null||v===""||(Array.isArray(v)&&!v.length)||(typeof v==="object"&&!Array.isArray(v)&&!Object.keys(v).length)) continue; o.push(k); } return o; }
function ajAviso(){ const m=$id("ajMsg"); if(!m) return;
  if(!AJ.lido){ m.innerHTML=""; return; }
  const ks=Object.keys(AJ.itens); let ult=null; ks.forEach(k=>{ const x=AJ.itens[k]; if(x&&x.em&&(!ult||x.em>ult.em)) ult=x; });
  const pend=AJ.pode?ajLocais().filter(k=>!(k in AJ.itens)):[];
  let h=ult?"Ajustes da esteira gravados na Base Central (último: "+esc(String(ult.por||"").split("@")[0])+" em "+ult.em.slice(8,10)+"/"+ult.em.slice(5,7)+" às "+ult.em.slice(11,16)+"), valem para todos."
           :"Ajustes da esteira (tipo de demanda, empreendimentos, fases, venda nova) são gravados na Base Central e valem para todos.";
  if(!AJ.pode) h+=" Você só consulta: o que mudar aqui fica só neste navegador até a próxima abertura.";
  if(pend.length) h+=' Este navegador tem '+pend.length+' ajuste(s) que ainda não estão na Base Central.<button class="btn sm" onclick="RP.ajEnvia()">Enviar para todos</button>';
  m.innerHTML=h; m.className="msg "+(pend.length?"err":"ok");
}
async function ajCarrega(){
  try{
    const r=await CTX.rpc("bc_ajustes_ler",{p_area:AJ_AREA});
    AJ.pode=!!r.pode_gravar; AJ.itens=r.itens||{}; AJ.lido=true;
    Object.keys(AJ.itens).forEach(k=>{ if(!ajChave(k)) return; const v=AJ.itens[k].valor;
      try{ const atual=localStorage.getItem(k), novo=v==null?null:(typeof v==="string"?v:JSON.stringify(v));
        // o que este navegador tinha e a Base Central substitui fica guardado (ajbak_), por segurança
        if(atual!=null && atual!==novo && localStorage.getItem("ajbak_"+k)==null) localStorage.setItem("ajbak_"+k, atual);
        if(novo==null) localStorage.removeItem(k); else localStorage.setItem(k, novo); }catch(e){} });
    if(RAWROWS) recompute();
    if($id("moPanel") && $id("moPanel").style.display==="block") renderMO();
  }catch(e){ AJ.lido=false; const m=$id("ajMsg"); if(m){ m.textContent='Não deu para ler os ajustes da Base Central ('+e.message+'): valem os deste navegador.'; m.className="msg err"; } return; }
  ajAviso();
}
function ajGrava(k){
  if(!AJ.lido||!AJ.pode||!ajChave(k)) return;
  clearTimeout(AJ.tm[k]);
  AJ.tm[k]=setTimeout(async()=>{
    const v=ajValor(k);
    try{ await CTX.rpc("bc_ajuste_salvar",{p_area:AJ_AREA,p_chave:k,p_valor:v});
      AJ.itens[k]={valor:v,por:CTX.email,em:new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,16)}; ajAviso(); }
    catch(e){ CTX.toast("Ajuste não gravado na Base Central: "+esc(e.message)+". Ficou só neste navegador.",1); }
  },500);
}
async function ajEnvia(){
  const ks=ajLocais().filter(k=>!(k in AJ.itens)); if(!ks.length) return ajAviso();
  if(!confirm("Enviar "+ks.length+" ajuste(s) deste navegador para a Base Central? Passam a valer para todos que abrirem a esteira.")) return;
  for(const k of ks){ try{ await CTX.rpc("bc_ajuste_salvar",{p_area:AJ_AREA,p_chave:k,p_valor:ajValor(k)}); }catch(e){ CTX.toast("Não gravou "+esc(k)+": "+esc(e.message),1); return; } }
  CTX.toast("Ajustes enviados: valem para todos.");
  await ajCarrega();
}
{ const _mo=moSave; moSave=function(a){ _mo(a); ajGrava("momov3"); }; }
{ const _ne=neSave; neSave=function(a){ _ne(a); ajGrava("empnovo"); }; }
{ const _fn=fnSave; fnSave=function(o){ _fn(o); ajGrava("fasenova"); }; }
{ const _vs=vnSave; vnSave=function(a){ _vs(a); ajGrava(vnKey()); }; }
{ const _vt=vnToggle; vnToggle=function(){ const k=vnIncKey(); _vt(); ajGrava(k); }; }

Object.assign(RP,{abreArquivo,ajCarrega,ajEnvia,bcAbre,bcGrava,buildData,closePaste,computeRecs,doPrint,fnSet,genPaste,handleFile,moSetTipoEmp,neAdd,neAddRaw,neDel,neSet,openPaste,parseDelimited,processRows,recompute,refPicker,renderMO,toggleMO,vnAdd,vnApply,vnDel,vnSetCons,vnSetMom,vnSetQtd,vnToggle});
Object.defineProperty(RP,'DATA',{get:()=>DATA});Object.defineProperty(RP,'RAWROWS',{get:()=>RAWROWS});
CTX.titulo('Esteira de Repasse');
ajCarrega().finally(bcAbre);
return {ir(){},aoMostrar(){ajCarrega().finally(bcAbre)},telas:{}};
})();
}};

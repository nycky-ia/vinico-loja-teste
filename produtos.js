// Loja de teste Vinico · PREÇOS SIMULADOS
// p = preço em reais. fonte: "etiqueta" = etiqueta da própria loja na foto de 28/11; "mercado" = estimativa pela média de mercado (etiqueta ilegível).
window.PRODUTOS = [
  // Tintos
  { id: "nicola-catena", n: "Nicola Catena Parcela Bonarda", cat: "Tintos", pais: "Argentina", uva: "Bonarda", p: 510, fonte: "etiqueta", corpo: 2, doce: 0, com: ["carne", "queijo"], d: "Bonarda de vinhedo único da família Catena, de Mendoza. Tinto encorpado, de fruta escura e taninos macios." },
  { id: "gran-enemigo", n: "Gran Enemigo Gualtallary", cat: "Tintos", pais: "Argentina", uva: "Cabernet Franc", p: 390, fonte: "etiqueta", corpo: 2, doce: 0, com: ["carne", "queijo"], d: "Cabernet Franc de Gualtallary, em Mendoza, de vinhedo de altitude. Um dos grandes tintos argentinos." },
  { id: "angelica-zapata", n: "Angélica Zapata Malbec Alta", cat: "Tintos", pais: "Argentina", uva: "Malbec", p: 329, fonte: "mercado", corpo: 2, doce: 0, com: ["carne", "queijo"], d: "Malbec clássico da Catena Zapata, com estágio em barrica. Elegante e longo." },
  { id: "nueve-cumbres", n: "Nueve Cumbres Malbec", cat: "Tintos", pais: "Argentina", uva: "Malbec", p: 250, fonte: "etiqueta", corpo: 2, doce: 0, com: ["carne"], d: "Malbec de grande altitude, de Cachi, em Salta, com vinhedos entre 2.550 e 2.600 metros." },
  { id: "casa-geraldo-malbec", n: "Casa Geraldo Reserva Malbec", cat: "Tintos", pais: "Brasil", uva: "Malbec", p: 119, fonte: "mercado", corpo: 1, doce: 0, com: ["carne", "queijo"], d: "Malbec brasileiro da Serra da Mantiqueira, safra 2023. Medalha de ouro no Brazil Wine Challenge 2024." },
  // Laranja
  { id: "carlevana-orange", n: "Carlevana Orange", cat: "Brancos", pais: "Moldávia", uva: "Vinho laranja", p: 243, fonte: "etiqueta", corpo: 1, doce: 0, com: ["queijo", "mar"], d: "Vinho laranja (amber wine) da Moldávia, feito com contato com as cascas. Aromático e diferente." },
  // Brancos
  { id: "go-up-sauvignon", n: "Go Up Sauvignon Blanc Reserva", cat: "Brancos", pais: "Chile", uva: "Sauvignon Blanc", p: 80, fonte: "etiqueta", corpo: 0, doce: 0, com: ["mar"], d: "Sauvignon Blanc chileno, fresco e cítrico. Ótimo com frutos do mar." },
  { id: "quara-torrontes", n: "Quara Estate Torrontés", cat: "Brancos", pais: "Argentina", uva: "Torrontés", p: 72, fonte: "etiqueta", corpo: 0, doce: 1, com: ["mar", "queijo"], d: "Torrontés do Valle de Cafayate, floral e leve." },
  { id: "cuesta-madero", n: "Cuesta del Madero Reserva Chardonnay", cat: "Brancos", pais: "Argentina", uva: "Chardonnay", p: 67, fonte: "etiqueta", corpo: 1, doce: 0, com: ["mar", "queijo"], d: "Chardonnay de Mendoza, macio e frutado." },
  { id: "alturas-chardonnay", n: "Alturas de Chile Chardonnay", cat: "Brancos", pais: "Chile", uva: "Chardonnay", p: 65, fonte: "etiqueta", corpo: 1, doce: 0, com: ["mar", "queijo"], d: "Chardonnay do Vale Central chileno, safra 2024." },
  { id: "telteca-torrontes", n: "Tierra Telteca Torrontés", cat: "Brancos", pais: "Argentina", uva: "Torrontés", p: 65, fonte: "etiqueta", corpo: 0, doce: 1, com: ["mar"], d: "Torrontés de Mendoza, aromático e refrescante." },
  { id: "santa-helena-reserva", n: "Santa Helena Reservado Chardonnay", cat: "Brancos", pais: "Chile", uva: "Chardonnay", p: 62, fonte: "etiqueta", corpo: 1, doce: 0, com: ["mar", "queijo"], d: "Chardonnay do Vale Central, equilibrado para o dia a dia." },
  // Rosés
  { id: "mendel-rosadia", n: "Mendel Rosadía", cat: "Rosés", pais: "Argentina", uva: "Malbec rosé", p: 144, fonte: "etiqueta", corpo: 0, doce: 0, com: ["mar", "queijo"], d: "Rosé de Malbec da Bodega Mendel, em Mendoza. Delicado e de cor clara." },
  { id: "garzon-estate-rose", n: "Garzón Estate Pinot Rosé de Corte", cat: "Rosés", pais: "Uruguai", uva: "Pinot Noir", p: 124, fonte: "etiqueta", corpo: 0, doce: 0, com: ["mar"], d: "Rosé uruguaio da Bodega Garzón, safra 2023. Leve e frutado." },
  { id: "garzon-rose-reserva", n: "Garzón Reserva Pinot Noir Rosé", cat: "Rosés", pais: "Uruguai", uva: "Pinot Noir", p: 114, fonte: "etiqueta", corpo: 0, doce: 0, com: ["mar", "queijo"], d: "Pinot Noir rosé da linha Reserva da Garzón, safra 2023. Fresco e elegante." },
  { id: "jp-chenet-rose", n: "JP. Chenet Grenache-Cinsault Rosé", cat: "Rosés", pais: "França", uva: "Grenache e Cinsault", p: 107, fonte: "etiqueta", corpo: 0, doce: 0, com: ["mar", "queijo"], d: "Rosé francês na garrafa curvada da JP. Chenet. Elegante e fresco." },
  { id: "mediterranico-rose", n: "Mediterranico Rosé Terre Siciliane", cat: "Rosés", pais: "Itália", uva: "Rosé siciliano", p: 106, fonte: "etiqueta", corpo: 0, doce: 0, com: ["mar"], d: "Rosé da Sicília, 12,5%. Leve, para dias de calor." },
  { id: "vina-esmeralda", n: "Viña Esmeralda Rosé", cat: "Rosés", pais: "Espanha", uva: "Rosé mediterrâneo", p: 97, fonte: "etiqueta", corpo: 0, doce: 1, com: ["mar"], d: "Rosé espanhol da Torres, safra 2022. Aromático e refrescante." },
  { id: "mucho-mas-rose", n: "Mucho Más Rosé", cat: "Rosés", pais: "Espanha", uva: "Rosé", p: 90, fonte: "etiqueta", corpo: 0, doce: 1, com: ["queijo", "carne"], d: "Rosé espanhol de Félix Solís, frutado e fácil de beber." },
  { id: "coracao-do-minho", n: "Coração do Minho Rosado", cat: "Rosés", pais: "Portugal", uva: "Vinho Verde rosé", p: 75, fonte: "etiqueta", corpo: 0, doce: 1, com: ["mar"], d: "Vinho Verde rosado português. Leve, com acidez viva." },
  { id: "ciconia-rose", n: "Ciconia Rosé", cat: "Rosés", pais: "Portugal", uva: "Touriga Nacional, Syrah e Aragonez", p: 72, fonte: "etiqueta", corpo: 0, doce: 0, com: ["carne", "queijo"], d: "Rosé do Alentejo, frutado e macio." },
  { id: "casal-mendes-rose", n: "Casal Mendes Rosé", cat: "Rosés", pais: "Portugal", uva: "Rosé", p: 69, fonte: "etiqueta", corpo: 0, doce: 2, com: ["doce", "queijo"], d: "Clássico rosé português, levemente adocicado." },
  { id: "santola-rose", n: "Santola Rosé", cat: "Rosés", pais: "Portugal", uva: "Rosé", p: 65, fonte: "etiqueta", corpo: 0, doce: 1, com: ["mar"], d: "Rosé português leve, 10,5%." },
  // Espumantes
  { id: "alamos-rosado", n: "Alamos Rosado Brut", cat: "Espumantes", pais: "Argentina", uva: "Espumante rosé", p: 119, fonte: "mercado", corpo: 0, doce: 0, com: ["mar", "queijo"], d: "Espumante rosé brut da Alamos, de Mendoza." },
  { id: "vallontano-rose", n: "Vallontano Rosé Brut", cat: "Espumantes", pais: "Brasil", uva: "Espumante rosé", p: 99, fonte: "mercado", corpo: 0, doce: 0, com: ["mar", "queijo"], d: "Espumante rosé do Vale dos Vinhedos, na Serra Gaúcha." },
  { id: "cavalieri-reali", n: "Cavalieri Reali Rosé Brut", cat: "Espumantes", pais: "Itália", uva: "Espumante rosé", p: 89, fonte: "mercado", corpo: 0, doce: 0, com: ["mar"], d: "Espumante rosé italiano, para brindar." },
  { id: "dada-7-rose", n: "Dadá 7 Sweet Rosé", cat: "Espumantes", pais: "Argentina", uva: "Espumante doce", p: 79, fonte: "mercado", corpo: 0, doce: 2, com: ["doce"], d: "Espumante rosé doce da Finca Las Moras. Leve e divertido." },
  { id: "casa-perini-moscatel", n: "Casa Perini Moscatel", cat: "Espumantes", pais: "Brasil", uva: "Moscatel", p: 69, fonte: "mercado", corpo: 0, doce: 2, com: ["doce"], d: "Moscatel espumante da Serra Gaúcha, doce e aromático." },
  // Tábuas (fotos reais do Instagram da Vinico)
  { id: "tabua-dois", n: "Tábua para dois", cat: "Tábuas", pais: "", uva: "Serve 2 pessoas", p: 149, fonte: "simulado", foto: "ig/q-p06.jpg", d: "Frios, queijos, frutas e pastas montados na hora. A medida certa para um jantar a dois com vinho." },
  { id: "tabua-frutas", n: "Tábua de frutas", cat: "Tábuas", pais: "", uva: "Serve 4 a 6 pessoas", p: 159, fonte: "simulado", foto: "ig/q-p10.jpg", d: "Frutas frescas e coloridas, cortadas na hora. Leve, perfeita para acompanhar espumante." },
  { id: "tabua-flores", n: "Tábua com flores e figos", cat: "Tábuas", pais: "", uva: "Serve 4 pessoas", p: 219, fonte: "simulado", foto: "ig/q-p03.jpg", d: "Frios em rosas, figos, queijos, azeitonas e flores. Já chega pronta para presentear." },
  { id: "tabua-grande", n: "Tábua grande de frios", cat: "Tábuas", pais: "", uva: "Serve 8 a 10 pessoas", p: 329, fonte: "simulado", foto: "ig/q-p01.jpg", d: "Frios, queijos, frutas, pães e castanhas, montada para receber os amigos." },
  // Presentes e acessórios
  { id: "mumm-kit", n: "Champagne G.H. Mumm + 2 taças", cat: "Acessórios", pais: "França", uva: "Champagne", p: 562, fonte: "etiqueta", d: "Kit presente com Champagne G.H. Mumm Grand Cordon Brut e duas taças." },
  { id: "saca-rolha-eletrico", n: "Saca-rolha elétrico", cat: "Acessórios", pais: "", uva: "", p: 313, fonte: "etiqueta", d: "Abre a garrafa com um toque. Recarregável." },
  { id: "decanter", n: "Decanter de vidro", cat: "Acessórios", pais: "", uva: "", p: 250, fonte: "etiqueta", d: "Decanter de vidro para oxigenar o vinho antes de servir." },
  { id: "decanter-12", n: "Decanter 1,2 L", cat: "Acessórios", pais: "", uva: "", p: 250, fonte: "etiqueta", d: "Decanter em formato de U, 1,2 litro." },
  { id: "bolsa-termica", n: "Bolsa térmica para garrafa", cat: "Acessórios", pais: "", uva: "", p: 126, fonte: "etiqueta", d: "Bolsa térmica de alça para levar uma garrafa gelada." },
  { id: "cooler-termico", n: "Cooler térmico personalizado", cat: "Acessórios", pais: "", uva: "", p: 107, fonte: "etiqueta", d: "Capa térmica Boccati que mantém o espumante gelado." },
  { id: "kit-4-pecas", n: "Kit sommelier 4 peças", cat: "Acessórios", pais: "", uva: "", p: 104, fonte: "etiqueta", d: "Saca-rolha, tampa, anel e bico dosador em caixa para presente." },
  { id: "ice-bag", n: "Ice bag para garrafa", cat: "Acessórios", pais: "", uva: "", p: 55, fonte: "etiqueta", d: "Bolsa transparente para gelo, com alça." },
  { id: "champanheira", n: "Champanheira", cat: "Acessórios", pais: "", uva: "", p: 54, fonte: "etiqueta", d: "Balde para gelar espumantes e vinhos." },
  { id: "champanheira-argenta", n: "Champanheira Luiz Argenta", cat: "Acessórios", pais: "", uva: "", p: 54, fonte: "etiqueta", d: "Champanheira preta com a marca Luiz Argenta." },
];

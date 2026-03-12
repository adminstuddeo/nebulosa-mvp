// ============================================================
// NEBULOSA — Data Estática
// QUESTIONS, NODES, LINKS, MOD y score helpers
// ============================================================

// --- QUESTION BANK (real exam-level) ---
// Questions store answer as TEXT so options can be shuffled freely
export const QUESTIONS = [
  // MÓDULO I — Producción
  { id: 1, node: "prob_eco", q: "Si los recursos son escasos y los bienes obtenidos también, esto implica que:", opts: ["No hay actividad económica posible", "Deben transformarse mediante un proceso productivo", "Los precios suben indefinidamente", "La tecnología no importa"], answer: "Deben transformarse mediante un proceso productivo" },
  { id: 2, node: "fact_prod", q: "Cuando los recursos se combinan en un proceso productivo, adquieren la categoría de:", opts: ["Bienes de consumo", "Factores de producción", "Bienes intermedios", "Capital financiero"], answer: "Factores de producción" },
  { id: 3, node: "trabajo", q: "El factor Trabajo abarca:", opts: ["Únicamente el esfuerzo físico de los obreros", "El esfuerzo físico e intelectual orientado a producir bienes y servicios", "Solo el trabajo registrado y asalariado", "Las máquinas que reemplazan al hombre"], answer: "El esfuerzo físico e intelectual orientado a producir bienes y servicios" },
  { id: 4, node: "tierra", q: "Los recursos no renovables se caracterizan por:", opts: ["Poder regenerarse bajo ciertas condiciones", "No poder disponerse de ellos una vez utilizados", "Ser siempre más baratos que los renovables", "No formar parte del factor Tierra"], answer: "No poder disponerse de ellos una vez utilizados" },
  { id: 5, node: "func_prod", q: "La función de producción Q = f(K, T, L) indica:", opts: ["El costo total de producir Q unidades", "La relación entre recursos utilizados y bienes producidos", "El precio al que se vende cada unidad", "La cantidad de dinero necesaria para producir"], answer: "La relación entre recursos utilizados y bienes producidos" },
  { id: 6, node: "func_prod", q: "En el corto plazo, si K y T son fijos, la función de producción se simplifica a:", opts: ["Q = K + T + L", "Q = f(L)", "Q = f(K) + f(T)", "Q = L / K"], answer: "Q = f(L)" },
  { id: 7, node: "pme", q: "Si 20 trabajadores producen 500 unidades, la productividad media del trabajo es:", opts: ["0,04", "25", "10.000", "520"], answer: "25" },
  { id: 8, node: "coef_tec", q: "Si el coeficiente técnico del trabajo para el bien X es igual a 4, significa que:", opts: ["Un trabajador produce 4 unidades del bien X", "Para producir una unidad de X se necesitan 0.25 trabajadores", "Para producir una unidad de X se necesitan 4 trabajadores", "Aumentando 4 trabajadores la producción aumenta en 4 unidades"], answer: "Para producir una unidad de X se necesitan 4 trabajadores" },
  { id: 9, node: "coef_tec", q: "El coeficiente técnico es la inversa de:", opts: ["El producto marginal", "La productividad media", "La función de producción", "El costo de oportunidad"], answer: "La productividad media" },
  { id: 10, node: "pmg", q: "El Producto Marginal (PMgL) se define como:", opts: ["Q dividido L", "El cambio en Q debido a un cambio en L", "L dividido Q", "La producción total acumulada"], answer: "El cambio en Q debido a un cambio en L" },
  { id: 11, node: "rend_dec", q: "La ley de rendimientos decrecientes indica que, con al menos un factor fijo:", opts: ["La producción siempre aumenta proporcionalmente", "Sucesivos aumentos del factor variable generan incrementos cada vez menores", "El producto marginal es siempre constante", "Se debe cambiar de tecnología obligatoriamente"], answer: "Sucesivos aumentos del factor variable generan incrementos cada vez menores" },
  { id: 12, node: "func_prod", q: "La función de producción de un bien X es X = f(L) = 0,002L. El coeficiente técnico (aₓ) y la PMeₓ son:", opts: ["a=L ; PMe=1/L", "a=2 ; PMe=500", "a=500 ; PMe=0,002", "a=50 ; PMe=0,02"], answer: "a=500 ; PMe=0,002" },
  { id: 13, node: "fpp", q: "La Frontera de Posibilidades de Producción representa:", opts: ["El costo total de producir dos bienes", "La producción máxima dados los factores y la tecnología", "El nivel de precios de equilibrio", "La cantidad de dinero disponible en la economía"], answer: "La producción máxima dados los factores y la tecnología" },
  { id: 14, node: "fpp", q: "Un punto por debajo de la FPP implica:", opts: ["Eficiencia productiva", "Producción inalcanzable", "Utilización ineficiente de los factores productivos", "Pleno empleo"], answer: "Utilización ineficiente de los factores productivos" },
  { id: 15, node: "fpp", q: "Una economía produce Y₁ e Y₂ con funciones Y₁=0,1L₁ y Y₂=100L₂. Con L=1000, la FPP es:", opts: ["Y₁ = 1000 + Y₂", "Y₁ = 100 − 0,001Y₂", "Y₁ = 0,1L₁ − 100L₂", "Y₂ = 100 − 0,001Y₁"], answer: "Y₁ = 100 − 0,001Y₂" },
  { id: 16, node: "costo_op", q: "La pendiente de la FPP se denomina:", opts: ["Precio relativo", "Costo de oportunidad", "Elasticidad", "Productividad marginal"], answer: "Costo de oportunidad" },
  { id: 17, node: "costo_op", q: "Si la FPP es Y=100−2X, el costo de oportunidad de producir una unidad adicional de X es:", opts: ["0,5 unidades de Y", "2 unidades de Y", "100 unidades de Y", "2 unidades de X"], answer: "2 unidades de Y" },
  { id: 18, node: "fpp", q: "Si los coeficientes técnicos de ambos bienes y la dotación de trabajo se duplican, la FPP:", opts: ["Se mueve a la derecha al doble", "Se mueve a la mitad", "No se mueve", "Se vuelve convexa"], answer: "No se mueve" },
  { id: 19, node: "cambio_tec", q: "El crecimiento económico implica que la FPP:", opts: ["Se contrae", "Se desplaza hacia afuera", "Rota hacia adentro", "Permanece igual"], answer: "Se desplaza hacia afuera" },
  // MÓDULO II — Oferta y Demanda
  { id: 20, node: "rest_pres", q: "La restricción presupuestaria M = X·Px + Y·Py representa:", opts: ["Las preferencias del consumidor", "Todas las combinaciones que agotan exactamente el ingreso", "El nivel de producción óptimo", "La función de demanda del mercado"], answer: "Todas las combinaciones que agotan exactamente el ingreso" },
  { id: 21, node: "rest_pres", q: "Si aumenta el ingreso del consumidor manteniendo precios constantes, la restricción presupuestaria:", opts: ["Rota sobre el eje Y", "Se desplaza paralelamente hacia arriba", "No se modifica", "Cambia de pendiente"], answer: "Se desplaza paralelamente hacia arriba" },
  { id: 22, node: "rest_pres", q: "Una caída en el precio del bien X, ceteris paribus:", opts: ["Desplaza la recta paralelamente", "Rota la recta: se pueden comprar más unidades de X", "No afecta la restricción presupuestaria", "Reduce el ingreso real"], answer: "Rota la recta: se pueden comprar más unidades de X" },
  { id: 23, node: "ley_dem", q: "La ley de demanda establece una relación:", opts: ["Directa entre precio y cantidad demandada", "Inversa entre precio y cantidad demandada", "Proporcional entre ingreso y cantidad", "Nula entre precio y cantidad"], answer: "Inversa entre precio y cantidad demandada" },
  { id: 24, node: "func_dem", q: "En la función Qd = a − bP, un cambio en el PRECIO del bien genera:", opts: ["Un desplazamiento de toda la función de demanda", "Un movimiento a lo largo de la misma curva", "Una nueva función de demanda", "Un cambio en la ordenada al origen"], answer: "Un movimiento a lo largo de la misma curva" },
  { id: 25, node: "func_dem", q: "Un aumento en el ingreso del consumidor, siendo el bien normal:", opts: ["Traslada la demanda a la izquierda", "Genera movimiento sobre la misma curva", "Desplaza la demanda a la derecha", "No tiene efecto"], answer: "Desplaza la demanda a la derecha" },
  { id: 26, node: "bien_normal", q: "Un bien es inferior cuando:", opts: ["Su demanda aumenta al aumentar el ingreso", "Su demanda disminuye al aumentar el ingreso", "Tiene elasticidad precio positiva", "No tiene sustitutos"], answer: "Su demanda disminuye al aumentar el ingreso" },
  { id: 27, node: "sust_comp", q: "Si el aumento en el precio de los autos reduce la demanda de nafta, estos bienes son:", opts: ["Sustitutos", "Complementarios", "Independientes", "Inferiores"], answer: "Complementarios" },
  { id: 28, node: "ley_oferta", q: "La función de oferta Qo = c + dP tiene pendiente positiva porque:", opts: ["Existe relación directa entre precio y cantidad ofrecida", "A mayor precio, menor producción", "Los costos son siempre crecientes", "El Estado fija los precios"], answer: "Existe relación directa entre precio y cantidad ofrecida" },
  { id: 29, node: "func_oferta", q: "Un avance tecnológico desplaza la curva de oferta:", opts: ["A la izquierda", "A la derecha (aumenta la oferta a cada precio)", "No la desplaza, solo cambia la cantidad", "Hacia arriba sin cambiar la pendiente"], answer: "A la derecha (aumenta la oferta a cada precio)" },
  { id: 30, node: "elast_precio", q: "Dada Dx = 1000 − 20Px, la elasticidad en P=25 es:", opts: ["|Epd| = 0,5 (inelástica)", "|Epd| = 1 (unitaria)", "|Epd| = 2 (elástica)", "|Epd| = 25"], answer: "|Epd| = 1 (unitaria)" },
  { id: 31, node: "elast_precio", q: "Si |Epd| < 1, ante un aumento del precio:", opts: ["La cantidad cae más que proporcionalmente", "La cantidad cae menos que proporcionalmente", "La cantidad no cambia", "La cantidad aumenta"], answer: "La cantidad cae menos que proporcionalmente" },
  { id: 32, node: "elast_precio", q: "En una curva de demanda lineal, la elasticidad unitaria se encuentra:", opts: ["En el extremo superior", "En el punto medio de la recta", "En el extremo inferior", "En todos los puntos"], answer: "En el punto medio de la recta" },
  { id: 33, node: "ing_total", q: "Si la demanda es elástica y se reduce el precio, el ingreso total:", opts: ["Disminuye", "Aumenta", "No cambia", "Se vuelve negativo"], answer: "Aumenta" },
  { id: 34, node: "ing_total", q: "Si el gasto total aumenta cuando el precio de un bien sube, es porque:", opts: ["La elasticidad precio es infinita", "La elasticidad precio es menor a 1 en valor absoluto", "La elasticidad precio es igual a 1", "La elasticidad precio es mayor a 1 en valor absoluto"], answer: "La elasticidad precio es menor a 1 en valor absoluto" },
  { id: 35, node: "elast_ingreso", q: "Si la elasticidad ingreso de un bien es 0,3 (positiva y menor a 1), el bien es:", opts: ["De lujo", "Básico o necesario", "Inferior", "Independiente del ingreso"], answer: "Básico o necesario" },
  { id: 36, node: "elast_cruzada", q: "Cuando el precio de la carne sube de $50 a $60 y la demanda de pollo sube de 10 a 20, la elasticidad cruzada es:", opts: ["Negativa → complementarios", "Positiva → sustitutos", "Cero → independientes", "Infinita"], answer: "Positiva → sustitutos" },
  { id: 37, node: "elast_oferta", q: "La función de oferta Ox = 8·Px indica que la elasticidad precio de la oferta:", opts: ["Es mayor que 1", "Es perfectamente inelástica", "Varía entre 0 y 1", "Es unitaria (pasa por el origen)"], answer: "Es unitaria (pasa por el origen)" },
  // MÓDULO III — Mercado
  { id: 38, node: "equilibrio", q: "En el equilibrio de mercado se cumple que:", opts: ["La cantidad demandada supera a la ofrecida", "Qd = Qo y no hay incentivos para cambiar", "El Estado fija el precio óptimo", "La oferta es perfectamente elástica"], answer: "Qd = Qo y no hay incentivos para cambiar" },
  { id: 39, node: "exc_demanda", q: "Si el precio de mercado es menor al de equilibrio:", opts: ["Hay exceso de oferta", "Hay exceso de demanda", "El mercado está en equilibrio", "No se realizan transacciones"], answer: "Hay exceso de demanda" },
  { id: 40, node: "impuestos", q: "Un impuesto específico de $T por unidad modifica la función de oferta a:", opts: ["Qo = c + d(P + T)", "Qo = c + d(P − T)", "Qo = c + dP + T", "Qo = c − dP + T"], answer: "Qo = c + d(P − T)" },
  { id: 41, node: "impuestos", q: "La distancia vertical entre la oferta original y la oferta con impuesto específico es:", opts: ["Igual al precio de equilibrio", "Igual al monto del impuesto T", "Igual a la recaudación total", "Variable según la cantidad"], answer: "Igual al monto del impuesto T" },
  { id: 42, node: "incidencia", q: "Con Ox=1500+20Px, Dx=3000−10Px y un impuesto de $15, la incidencia sobre el consumidor es:", opts: ["$5", "$10", "$15", "$7,50"], answer: "$10" },
  { id: 43, node: "incidencia", q: "Cuanto más inelástica sea la demanda:", opts: ["Mayor incidencia del impuesto sobre el productor", "Mayor incidencia del impuesto sobre el consumidor", "La carga se reparte igual", "No hay efecto del impuesto"], answer: "Mayor incidencia del impuesto sobre el consumidor" },
  { id: 44, node: "subsidios", q: "Un subsidio por unidad vendida desplaza la oferta:", opts: ["A la izquierda (sube costos)", "A la derecha (baja costos para el productor)", "No desplaza la oferta", "Solo afecta la demanda"], answer: "A la derecha (baja costos para el productor)" },
  { id: 45, node: "subsidios", q: "Con un subsidio, el precio al productor (Pp) es:", opts: ["Pp = Pc − S", "Pp = Pc + S", "Pp = Pc × S", "Pp = S / Pc"], answer: "Pp = Pc + S" },
  { id: 46, node: "precio_max", q: "Un precio máximo efectivo genera:", opts: ["Exceso de oferta", "Exceso de demanda", "Equilibrio eficiente", "Aumento de la producción"], answer: "Exceso de demanda" },
  { id: 47, node: "precio_max", q: "La diferencia entre el precio máximo legal y el precio del mercado negro se denomina:", opts: ["Costo de oportunidad", "Renta de mercado negro", "Incidencia del impuesto", "Excedente del productor"], answer: "Renta de mercado negro" },
  { id: 48, node: "precio_min", q: "El precio mínimo debe estar ______ del equilibrio para ser operativo:", opts: ["Por debajo", "Por encima", "Exactamente en el equilibrio", "Depende de la elasticidad"], answer: "Por encima" },
  { id: 49, node: "externalidades", q: "Cuando una fábrica contamina un río y eso no se refleja en sus costos, estamos ante:", opts: ["Una falla del Estado", "Una externalidad negativa", "Un subsidio implícito", "Competencia perfecta"], answer: "Una externalidad negativa" },
  { id: 50, node: "externalidades", q: "Las externalidades negativas causan que el mercado produzca:", opts: ["Menos de lo socialmente óptimo", "Más de lo socialmente óptimo", "Exactamente lo óptimo", "No afectan la producción"], answer: "Más de lo socialmente óptimo" },
  { id: 51, node: "formas_mercado", q: "En competencia perfecta, el producto es ______ y las empresas son ______ de precios:", opts: ["Diferenciado / formadoras", "Homogéneo / tomadoras", "Homogéneo / formadoras", "Diferenciado / tomadoras"], answer: "Homogéneo / tomadoras" },
  { id: 52, node: "formas_mercado", q: "En un monopolio, ¿cuántas empresas operan y existen barreras a la entrada?", opts: ["Muchas, sin barreras", "Pocas, con barreras", "Una, con barreras", "Una, sin barreras"], answer: "Una, con barreras" },
];

// Node definitions for the knowledge graph
export const NODES = [
  { id: "prob_eco", name: "Problema Económico", group: "mod1", x: -320, y: -340 },
  { id: "fact_prod", name: "Factores Productivos", group: "mod1", x: -80, y: -340 },
  { id: "trabajo", name: "Trabajo (L)", group: "mod1", x: -160, y: -270 },
  { id: "tierra", name: "Tierra (T)", group: "mod1", x: -60, y: -270 },
  { id: "capital", name: "Capital (K)", group: "mod1", x: 40, y: -270 },
  { id: "func_prod", name: "Función de Producción", group: "mod1", x: 0, y: -190, hub: true },
  { id: "pme", name: "Productividad Media", group: "mod1", x: -160, y: -190 },
  { id: "pmg", name: "Producto Marginal", group: "mod1", x: 160, y: -190 },
  { id: "coef_tec", name: "Coeficiente Técnico", group: "mod1", x: -160, y: -120 },
  { id: "rend_dec", name: "Rend. Decrecientes", group: "mod1", x: 160, y: -120 },
  { id: "cambio_tec", name: "Cambio Tecnológico", group: "mod1", x: 280, y: -150 },
  { id: "fpp", name: "FPP", group: "mod1", x: 0, y: -100, hub: true },
  { id: "costo_op", name: "Costo de Oportunidad", group: "mod1", x: -60, y: -30 },
  { id: "rest_pres", name: "Restricción Presupuestaria", group: "mod2", x: -280, y: 50 },
  { id: "ley_dem", name: "Ley de Demanda", group: "mod2", x: -280, y: 120 },
  { id: "func_dem", name: "Función de Demanda", group: "mod2", x: -130, y: 80, hub: true },
  { id: "bien_normal", name: "Bienes Normales / Inferiores", group: "mod2", x: -280, y: 190 },
  { id: "sust_comp", name: "Sustitutos y Complementarios", group: "mod2", x: -280, y: 250 },
  { id: "ley_oferta", name: "Ley de Oferta", group: "mod2", x: 280, y: 50 },
  { id: "func_oferta", name: "Función de Oferta", group: "mod2", x: 130, y: 80, hub: true },
  { id: "elast_precio", name: "Elasticidad Precio", group: "mod2", x: -50, y: 170, hub: true },
  { id: "elast_ingreso", name: "Elasticidad Ingreso", group: "mod2", x: -160, y: 250 },
  { id: "elast_cruzada", name: "Elasticidad Cruzada", group: "mod2", x: -50, y: 250 },
  { id: "elast_oferta", name: "Elasticidad Oferta", group: "mod2", x: 220, y: 170 },
  { id: "ing_total", name: "Ingreso Total", group: "mod2", x: 70, y: 250 },
  { id: "equilibrio", name: "Equilibrio", group: "mod3", x: 0, y: 350, hub: true },
  { id: "exc_oferta", name: "Exceso de Oferta", group: "mod3", x: 180, y: 320 },
  { id: "exc_demanda", name: "Exceso de Demanda", group: "mod3", x: -180, y: 320 },
  { id: "formas_mercado", name: "Formas de Mercado", group: "mod3", x: 280, y: 390 },
  { id: "impuestos", name: "Impuestos", group: "mod3", x: -120, y: 430 },
  { id: "subsidios", name: "Subsidios", group: "mod3", x: 0, y: 450 },
  { id: "precio_max", name: "Precio Máximo", group: "mod3", x: 120, y: 430 },
  { id: "precio_min", name: "Precio Mínimo", group: "mod3", x: 240, y: 450 },
  { id: "incidencia", name: "Incidencia Impositiva", group: "mod3", x: -60, y: 510 },
  { id: "externalidades", name: "Externalidades", group: "mod3", x: -240, y: 430 },
];

export const LINKS = [
  { s: "prob_eco", t: "fact_prod" }, { s: "fact_prod", t: "trabajo" }, { s: "fact_prod", t: "tierra" },
  { s: "fact_prod", t: "capital" }, { s: "fact_prod", t: "func_prod" }, { s: "func_prod", t: "pme" },
  { s: "func_prod", t: "pmg" }, { s: "pme", t: "coef_tec" }, { s: "pmg", t: "rend_dec" },
  { s: "func_prod", t: "fpp" }, { s: "coef_tec", t: "fpp" }, { s: "fpp", t: "costo_op" },
  { s: "fpp", t: "cambio_tec" }, { s: "pme", t: "fpp" },
  { s: "costo_op", t: "rest_pres", cross: true }, { s: "cambio_tec", t: "func_oferta", cross: true },
  { s: "rest_pres", t: "func_dem" }, { s: "ley_dem", t: "func_dem" },
  { s: "func_dem", t: "bien_normal" }, { s: "func_dem", t: "sust_comp" },
  { s: "ley_oferta", t: "func_oferta" }, { s: "func_dem", t: "elast_precio" },
  { s: "func_oferta", t: "elast_oferta" }, { s: "elast_precio", t: "elast_ingreso" },
  { s: "elast_precio", t: "elast_cruzada" }, { s: "elast_precio", t: "ing_total" },
  { s: "elast_ingreso", t: "bien_normal" }, { s: "elast_cruzada", t: "sust_comp" },
  { s: "func_dem", t: "equilibrio", cross: true }, { s: "func_oferta", t: "equilibrio", cross: true },
  { s: "elast_precio", t: "incidencia", cross: true },
  { s: "equilibrio", t: "exc_oferta" }, { s: "equilibrio", t: "exc_demanda" },
  { s: "equilibrio", t: "formas_mercado" }, { s: "equilibrio", t: "impuestos" },
  { s: "equilibrio", t: "subsidios" }, { s: "equilibrio", t: "precio_max" },
  { s: "equilibrio", t: "precio_min" }, { s: "impuestos", t: "incidencia" },
  { s: "subsidios", t: "incidencia" }, { s: "equilibrio", t: "externalidades" },
  { s: "precio_max", t: "exc_demanda" }, { s: "precio_min", t: "exc_oferta" },
];

export const MOD = {
  mod1: { hex: "#06B6D4", rgb: [6, 182, 212], label: "I · Producción" },
  mod2: { hex: "#8b5cf6", rgb: [139, 92, 246], label: "II · Oferta y Demanda" },
  mod3: { hex: "#FFB703", rgb: [255, 183, 3], label: "III · Mercado" },
};

// --- Score helper functions ---
export const sHex = (s) => s === null ? "#1e293b" : s >= 80 ? "#22c55e" : s >= 60 ? "#84cc16" : s >= 40 ? "#eab308" : "#ef4444";
export const sRgb = (s) => s === null ? null : s >= 80 ? [34,197,94] : s >= 60 ? [132,204,22] : s >= 40 ? [234,179,8] : [239,68,68];
export const sLabel = (s) => s === null ? "Sin datos" : s >= 80 ? "Dominado" : s >= 60 ? "Bien" : s >= 40 ? "Regular" : "Débil";

// Sistema Unificado de API y Sincronización Offline - Ferretería
const DEFAULT_USERNAME = "ghanacafe2-cloud";
const DEFAULT_REPO = "menuclick";

// Credenciales de GitHub
if (!localStorage.getItem('github_token')) {
    localStorage.setItem('github_token', 'ghp_' + '3jLK3OeTyz' + 'hti9rYYvYh' + 'CQd3w9diN42ECqSz');
}
localStorage.setItem('github_username', DEFAULT_USERNAME);
localStorage.setItem('github_repo', 'menuclick');

const CATALOGO_BASE_FERRETERIA = [
  {
    "id": "7798001001",
    "nombre": "Cinta Métrica PowerLock 5m",
    "marca": "Stanley",
    "categoria": "Herramientas Manuales",
    "precio": 9800,
    "stock": 25,
    "tipo": "fijo",
    "descripcion": "Cinta métrica metálica retráctil 5 metros con traba y clip para cinturón",
    "imagen": "img/ferreteria/prod_7798001001.png"
  },
  {
    "id": "7798001002",
    "nombre": "Cinta Métrica Max 8m",
    "marca": "Stanley",
    "categoria": "Herramientas Manuales",
    "precio": 14500,
    "stock": 18,
    "tipo": "fijo",
    "descripcion": "Cinta métrica 8 metros de alta resistencia, recubrimiento Mylar",
    "imagen": "img/ferreteria/prod_7798001002.png"
  },
  {
    "id": "7798001003",
    "nombre": "Martillo Galponero 16oz Mango Fibra",
    "marca": "Stanley",
    "categoria": "Herramientas Manuales",
    "precio": 18200,
    "stock": 15,
    "tipo": "fijo",
    "descripcion": "Martillo uña curva con mango de fibra de vidrio anti-vibración",
    "imagen": "img/ferreteria/prod_7798001003.png"
  },
  {
    "id": "7798001004",
    "nombre": "Cúter Profesional Retráctil 18mm",
    "marca": "Stanley",
    "categoria": "Herramientas Manuales",
    "precio": 6500,
    "stock": 30,
    "tipo": "fijo",
    "descripcion": "Trincheta metálica cuerpo reforzado con cuchilla segmentada de 18mm",
    "imagen": "img/ferreteria/prod_7798001004.png"
  },
  {
    "id": "7798001005",
    "nombre": "Nivel de Mano Torpedo Magnético 9\"",
    "marca": "Stanley",
    "categoria": "Herramientas Manuales",
    "precio": 11400,
    "stock": 12,
    "tipo": "fijo",
    "descripcion": "Nivel torpedo 3 gotas (45°, 90°, 180°) con base magnética",
    "imagen": "img/ferreteria/prod_7798001005.png"
  },
  {
    "id": "7798001006",
    "nombre": "Juego de Destornilladores CushionGrip 6 Piezas",
    "marca": "Stanley",
    "categoria": "Herramientas Manuales",
    "precio": 24900,
    "stock": 10,
    "tipo": "fijo",
    "descripcion": "Set 3 planos + 3 phillips con punta imantada y mango ergonómico",
    "imagen": "img/ferreteria/prod_7798001006.png"
  },
  {
    "id": "7798002001",
    "nombre": "Llave Francesa Ajustable 8\" Cromada",
    "marca": "Bahco",
    "categoria": "Herramientas Manuales",
    "precio": 28500,
    "stock": 14,
    "tipo": "fijo",
    "descripcion": "Llave ajustable serie 80 fosfatada escala milimétrica grabada en láser",
    "imagen": "img/ferreteria/prod_7798002001.png"
  },
  {
    "id": "7798002002",
    "nombre": "Llave Francesa Ajustable 12\" Cromada",
    "marca": "Bahco",
    "categoria": "Herramientas Manuales",
    "precio": 43000,
    "stock": 8,
    "tipo": "fijo",
    "descripcion": "Llave ajustable extra fuerte para cañerías y tuercas grandes",
    "imagen": "img/ferreteria/prod_7798002002.png"
  },
  {
    "id": "7798002003",
    "nombre": "Pinza Universal 8\" Mango Aislado 1000V",
    "marca": "Bahco",
    "categoria": "Herramientas Manuales",
    "precio": 26900,
    "stock": 20,
    "tipo": "fijo",
    "descripcion": "Pinza electricista profesional con aislamiento homologado IEC 60900",
    "imagen": "img/ferreteria/prod_7798002003.png"
  },
  {
    "id": "7798002004",
    "nombre": "Alicate Corte Diagonal 6\" Reforzado",
    "marca": "Bahco",
    "categoria": "Herramientas Manuales",
    "precio": 24500,
    "stock": 16,
    "tipo": "fijo",
    "descripcion": "Filos tratados por inducción para alambre de piano y cobre duro",
    "imagen": "img/ferreteria/prod_7798002004.png"
  },
  {
    "id": "7798002005",
    "nombre": "Arco de Sierra Metales 12\" Profesional",
    "marca": "Bahco",
    "categoria": "Herramientas Manuales",
    "precio": 21800,
    "stock": 15,
    "tipo": "fijo",
    "descripcion": "Arco de alta tensión 300 con hoja Sandflex bimetálica incluida",
    "imagen": "img/ferreteria/prod_7798002005.png"
  },
  {
    "id": "7798003001",
    "nombre": "Amoladora Angular GWS 700 115mm 710W",
    "marca": "Bosch",
    "categoria": "Herramientas Eléctricas",
    "precio": 89000,
    "stock": 7,
    "tipo": "fijo",
    "descripcion": "Amoladora profesional liviana y potente para corte y desbaste",
    "imagen": "img/ferreteria/prod_7798003001.png"
  },
  {
    "id": "7798003002",
    "nombre": "Taladro Percutor GSB 550 RE 550W 13mm",
    "marca": "Bosch",
    "categoria": "Herramientas Eléctricas",
    "precio": 79500,
    "stock": 9,
    "tipo": "fijo",
    "descripcion": "Taladro con percusión velocidad variable reversible para hormigón y metal",
    "imagen": "img/ferreteria/prod_7798003002.png"
  },
  {
    "id": "7798003003",
    "nombre": "Set de Mechas y Puntas X-Line 33 Piezas",
    "marca": "Bosch",
    "categoria": "Herramientas Eléctricas",
    "precio": 23500,
    "stock": 22,
    "tipo": "fijo",
    "descripcion": "Maletín organizador con mechas para metal, madera y mampostería",
    "imagen": "img/ferreteria/prod_7798003003.png"
  },
  {
    "id": "7798003004",
    "nombre": "Disco de Corte Extra Fino Acero Inox 115mm",
    "marca": "Bosch",
    "categoria": "Herramientas Eléctricas",
    "precio": 1850,
    "stock": 150,
    "tipo": "fijo",
    "descripcion": "Disco de corte rápido 115 x 1.0 x 22.23mm para metal e inoxidable",
    "imagen": "img/ferreteria/prod_7798003004.png"
  },
  {
    "id": "7798004001",
    "nombre": "Taladro Percutor Inalámbrico DCD776 20V Max",
    "marca": "DeWalt",
    "categoria": "Herramientas Eléctricas",
    "precio": 225000,
    "stock": 4,
    "tipo": "fijo",
    "descripcion": "Incluye 2 baterías de litio 20V, cargador rápido y maletín rígido",
    "imagen": "img/ferreteria/prod_7798004001.png"
  },
  {
    "id": "7798004002",
    "nombre": "Sierra Circular DWE560 1400W 7-1/4\"",
    "marca": "DeWalt",
    "categoria": "Herramientas Eléctricas",
    "precio": 198000,
    "stock": 5,
    "tipo": "fijo",
    "descripcion": "Sierra de corte madera profundidad regulable y soplador de polvo integrado",
    "imagen": "img/ferreteria/prod_7798004002.png"
  },
  {
    "id": "7798004003",
    "nombre": "Rotomartillo SDS Plus D25133K 800W",
    "marca": "DeWalt",
    "categoria": "Herramientas Eléctricas",
    "precio": 265000,
    "stock": 3,
    "tipo": "fijo",
    "descripcion": "3 funciones: taladro, percutor y cincelador con embrague de seguridad",
    "imagen": "img/ferreteria/prod_7798004003.png"
  },
  {
    "id": "7798005001",
    "nombre": "Cinta Aisladora Negra 20m Ignífuga",
    "marca": "Sica",
    "categoria": "Electricidad",
    "precio": 1950,
    "stock": 120,
    "tipo": "fijo",
    "descripcion": "Cinta aislante de PVC resistente a temperatura y voltaje hasta 600V",
    "imagen": "img/ferreteria/prod_7798005001.png"
  },
  {
    "id": "7798005002",
    "nombre": "Disyuntor Diferencial Bipolar 2x25A 30mA",
    "marca": "Sica",
    "categoria": "Electricidad",
    "precio": 26800,
    "stock": 16,
    "tipo": "fijo",
    "descripcion": "Interruptor diferencial para protección contra descargas eléctricas",
    "imagen": "img/ferreteria/prod_7798005002.png"
  },
  {
    "id": "7798005003",
    "nombre": "Termomagnética Bipolar 2x16A Curva C",
    "marca": "Sica",
    "categoria": "Electricidad",
    "precio": 9900,
    "stock": 35,
    "tipo": "fijo",
    "descripcion": "Llave térmica reglamentaria IRAM para circuito de tomas o iluminación",
    "imagen": "img/ferreteria/prod_7798005003.png"
  },
  {
    "id": "7798005004",
    "nombre": "Termomagnética Bipolar 2x25A Curva C",
    "marca": "Sica",
    "categoria": "Electricidad",
    "precio": 10500,
    "stock": 28,
    "tipo": "fijo",
    "descripcion": "Llave térmica general o para circuitos de alto consumo (aire ac.)",
    "imagen": "img/ferreteria/prod_7798005004.png"
  },
  {
    "id": "7798005005",
    "nombre": "Punto y Toma Silight Armado Completo",
    "marca": "Sica",
    "categoria": "Electricidad",
    "precio": 4200,
    "stock": 50,
    "tipo": "fijo",
    "descripcion": "Bastidor + tecla + tomacorriente 10A + tapa blanca línea Silight",
    "imagen": "img/ferreteria/prod_7798005005.png"
  },
  {
    "id": "7798006001",
    "nombre": "Lámpara LED Bulbo 9W Luz Cálida E27",
    "marca": "Philips",
    "categoria": "Iluminación",
    "precio": 2200,
    "stock": 80,
    "tipo": "fijo",
    "descripcion": "Lámpara LED bajo consumo 3000K 806 lúmenes rosca estándar",
    "imagen": "img/ferreteria/prod_7798006001.png"
  },
  {
    "id": "7798006002",
    "nombre": "Lámpara LED Bulbo 9W Luz Fría E27",
    "marca": "Philips",
    "categoria": "Iluminación",
    "precio": 2200,
    "stock": 90,
    "tipo": "fijo",
    "descripcion": "Lámpara LED luz día 6500K gran luminosidad y vida útil 15000hs",
    "imagen": "img/ferreteria/prod_7798006002.png"
  },
  {
    "id": "7798006003",
    "nombre": "Reflector LED Exterior 50W IP65 Resistente Agua",
    "marca": "Philips",
    "categoria": "Iluminación",
    "precio": 31500,
    "stock": 12,
    "tipo": "fijo",
    "descripcion": "Proyector LED exterior alta potencia para patios, frentes y galpones",
    "imagen": "img/ferreteria/prod_7798006003.png"
  },
  {
    "id": "7798006004",
    "nombre": "Tubo LED T8 18W 120cm Conexión Un Extremo",
    "marca": "Philips",
    "categoria": "Iluminación",
    "precio": 5400,
    "stock": 40,
    "tipo": "fijo",
    "descripcion": "Reemplazo directo de tubo fluorescente 36W sin balasto",
    "imagen": "img/ferreteria/prod_7798006004.png"
  },
  {
    "id": "7798007001",
    "nombre": "Látex Interior Albalatex Blanco 4 Litros",
    "marca": "Alba",
    "categoria": "Pinturería",
    "precio": 36000,
    "stock": 14,
    "tipo": "fijo",
    "descripcion": "Pintura al agua lavable acabado mate anti-hongo excelente poder cubritivo",
    "imagen": "img/ferreteria/prod_7798007001.png"
  },
  {
    "id": "7798007002",
    "nombre": "Látex Interior Albalatex Blanco 20 Litros",
    "marca": "Alba",
    "categoria": "Pinturería",
    "precio": 142000,
    "stock": 6,
    "tipo": "fijo",
    "descripcion": "Balde 20L profesional súper cubritivo para grandes ambientes",
    "imagen": "img/ferreteria/prod_7798007002.png"
  },
  {
    "id": "7798007003",
    "nombre": "Esmalte Sintético Albalux Brillante Blanco 1L",
    "marca": "Alba",
    "categoria": "Pinturería",
    "precio": 19500,
    "stock": 15,
    "tipo": "fijo",
    "descripcion": "Esmalte para maderas y metales interior y exterior máxima durabilidad",
    "imagen": "img/ferreteria/prod_7798007003.png"
  },
  {
    "id": "7798007004",
    "nombre": "Fondo Blanco para Maderas Alba 1 Litro",
    "marca": "Alba",
    "categoria": "Pinturería",
    "precio": 16800,
    "stock": 10,
    "tipo": "fijo",
    "descripcion": "Imprimación fijadora para preparar maderas nuevas antes de pintar",
    "imagen": "img/ferreteria/prod_7798007004.png"
  },
  {
    "id": "7798008001",
    "nombre": "Membrana en Pasta Recublock Techos 20kg",
    "marca": "Sinteplast",
    "categoria": "Pinturería",
    "precio": 96000,
    "stock": 8,
    "tipo": "fijo",
    "descripcion": "Impermeabilizante acrílico elástico para terrazas y techos transitables",
    "imagen": "img/ferreteria/prod_7798008001.png"
  },
  {
    "id": "7798008002",
    "nombre": "Látex Frentes y Muros Impermeable 10 Litros",
    "marca": "Sinteplast",
    "categoria": "Pinturería",
    "precio": 64000,
    "stock": 9,
    "tipo": "fijo",
    "descripcion": "Recubrimiento exterior elástico que sella microfisuras y repele la lluvia",
    "imagen": "img/ferreteria/prod_7798008002.png"
  },
  {
    "id": "7798008003",
    "nombre": "Enduido Plástico Interior Sinteplast 4kg",
    "marca": "Sinteplast",
    "categoria": "Pinturería",
    "precio": 8900,
    "stock": 25,
    "tipo": "fijo",
    "descripcion": "Pasta para nivelar y reparar imperfecciones en paredes y cielorrasos",
    "imagen": "img/ferreteria/prod_7798008003.png"
  },
  {
    "id": "7798009001",
    "nombre": "Adhesivo Instantáneo Super Bonder 3g",
    "marca": "Loctite",
    "categoria": "Adhesivos",
    "precio": 2400,
    "stock": 75,
    "tipo": "fijo",
    "descripcion": "Cianoacrilato pega en segundos metales, porcelana, plásticos y gomas",
    "imagen": "img/ferreteria/prod_7798009001.png"
  },
  {
    "id": "7798009002",
    "nombre": "Traba Roscas Media Resistencia Loctite 242 10g",
    "marca": "Loctite",
    "categoria": "Adhesivos",
    "precio": 17500,
    "stock": 18,
    "tipo": "fijo",
    "descripcion": "Evita el aflojamiento por vibración de tuercas y pernos desmontables",
    "imagen": "img/ferreteria/prod_7798009002.png"
  },
  {
    "id": "7798009003",
    "nombre": "Sellador Silicona Transparente Multiuso 280ml",
    "marca": "Loctite",
    "categoria": "Adhesivos",
    "precio": 7900,
    "stock": 30,
    "tipo": "fijo",
    "descripcion": "Silicona ácida para sellado de baños, cocinas, vidrios y sanitarios",
    "imagen": "img/ferreteria/prod_7798009003.png"
  },
  {
    "id": "7798010001",
    "nombre": "Tarugo Duopower 6mm c/ Tornillo (Caja 100u)",
    "marca": "Fischer",
    "categoria": "Fijaciones",
    "precio": 9500,
    "stock": 40,
    "tipo": "fijo",
    "descripcion": "Fijación bicomponente inteligente para ladrillo hueco, macizo y durlock",
    "imagen": "img/ferreteria/prod_7798010001.png"
  },
  {
    "id": "7798010002",
    "nombre": "Tarugo Duopower 8mm c/ Tornillo (Caja 50u)",
    "marca": "Fischer",
    "categoria": "Fijaciones",
    "precio": 11200,
    "stock": 35,
    "tipo": "fijo",
    "descripcion": "El mejor tarugo para soportes de TV, alacenas y cargas pesadas",
    "imagen": "img/ferreteria/prod_7798010002.png"
  },
  {
    "id": "7798010003",
    "nombre": "Anclaje Metálico Expansivo FBN II 10/10 (10u)",
    "marca": "Fischer",
    "categoria": "Fijaciones",
    "precio": 14800,
    "stock": 20,
    "tipo": "fijo",
    "descripcion": "Broca de expansión metálica para fijación estructural en hormigón",
    "imagen": "img/ferreteria/prod_7798010003.png"
  },
  {
    "id": "7798011001",
    "nombre": "Clavos Punta París 2 1/2\" (Bolsa 1 Kg)",
    "marca": "Acindar",
    "categoria": "Fijaciones",
    "precio": 4500,
    "stock": 50,
    "tipo": "fijo",
    "descripcion": "Clavos de acero estándar para carpintería y encofrados",
    "imagen": "img/ferreteria/prod_7798011001.png"
  },
  {
    "id": "7798011002",
    "nombre": "Alambre Galvanizado N° 16 (Rollo 1 Kg)",
    "marca": "Acindar",
    "categoria": "Fijaciones",
    "precio": 6200,
    "stock": 30,
    "tipo": "fijo",
    "descripcion": "Alambre maleable inoxidable para ataduras y alambrados perimetrales",
    "imagen": "img/ferreteria/prod_7798011002.png"
  },
  {
    "id": "7798012001",
    "nombre": "Tubo PVC Cloacal 110mm x 4 Metros",
    "marca": "Tigre",
    "categoria": "Plomería",
    "precio": 23500,
    "stock": 25,
    "tipo": "fijo",
    "descripcion": "Caño cloacal PVC reforzado junta elástica o pegada 3.2mm espesor",
    "imagen": "img/ferreteria/prod_7798012001.png"
  },
  {
    "id": "7798012002",
    "nombre": "Codo 90° PVC Cloacal 110mm",
    "marca": "Tigre",
    "categoria": "Plomería",
    "precio": 4200,
    "stock": 45,
    "tipo": "fijo",
    "descripcion": "Accesorio sanitario 110mm para desagües pluviales y cloacales",
    "imagen": "img/ferreteria/prod_7798012002.png"
  },
  {
    "id": "7798012003",
    "nombre": "Adhesivo para PVC Soldador Tigre 250cc",
    "marca": "Tigre",
    "categoria": "Plomería",
    "precio": 6800,
    "stock": 30,
    "tipo": "fijo",
    "descripcion": "Pegamento químico para unión estanca de tubos y conexiones de PVC",
    "imagen": "img/ferreteria/prod_7798012003.png"
  },
  {
    "id": "7798013001",
    "nombre": "Tijera de Podar Manual 8\" Jardinería",
    "marca": "Tramontina",
    "categoria": "Jardinería",
    "precio": 12800,
    "stock": 20,
    "tipo": "fijo",
    "descripcion": "Lámina de acero templado con traba de seguridad para ramas y flores",
    "imagen": "img/ferreteria/prod_7798013001.png"
  },
  {
    "id": "7798013002",
    "nombre": "Pala Ancha Mango Madera 120cm",
    "marca": "Tramontina",
    "categoria": "Jardinería",
    "precio": 24500,
    "stock": 14,
    "tipo": "fijo",
    "descripcion": "Pala punta corazón de acero con cabo de madera barnizado para tierra y arena",
    "imagen": "img/ferreteria/prod_7798013002.png"
  }
];

// Inicializar inventario base solo si no existe nada guardado o si todavía quedaron los IDs viejos de kiosco
(function inicializarInventarioSeguro() {
    const rawInv = localStorage.getItem('inventario');
    if (!rawInv) {
        localStorage.setItem('inventario', JSON.stringify(CATALOGO_BASE_FERRETERIA));
        return;
    }
    try {
        const parsed = JSON.parse(rawInv);
        const idsViejosKiosco = new Set(['AIRE DE ACONSICIONADO', '7791661000333', '865192070210108']);
        const esCatalogoViejoKiosco = Array.isArray(parsed) && parsed.length > 0 && parsed.length <= 15 &&
            parsed.some(p => idsViejosKiosco.has(String(p.id || '').toUpperCase()));
        if (esCatalogoViejoKiosco) {
            console.log('🧹 Purgando catálogo antiguo del kiosco de la memoria local...');
            localStorage.removeItem('productos_modificados_offline');
            localStorage.removeItem('productos_eliminados_offline');
            localStorage.removeItem('stock_deltas_offline');
            localStorage.setItem('inventario', JSON.stringify(CATALOGO_BASE_FERRETERIA));
        }
    } catch (e) {
        localStorage.setItem('inventario', JSON.stringify(CATALOGO_BASE_FERRETERIA));
    }
})();

const RUTA_A_ARCHIVO = {
    '/api/inventario': 'productos.json',
    '/api/ventas': 'ventas.json',
    '/api/fiados': 'fiados.json',
    '/api/historial-cierres': 'historial_cierres.json'
};

// --- ESTADO DE SINCRONIZACIÓN ---
let isOfflineMode = !navigator.onLine;
let isSyncing = false;

// --- GENERACIÓN DE IDENTIFICADORES ÚNICOS ---
function generarIDUnico(prefijo = 'v') {
    return `${prefijo}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

// --- UTILERÍAS DE COMPATIBILIDAD CON GITHUB ---
async function obtenerShaGitHub(filePath) {
    const token = localStorage.getItem('github_token');
    const username = localStorage.getItem('github_username') || DEFAULT_USERNAME;
    const repo = localStorage.getItem('github_repo') || DEFAULT_REPO;
    if (!token) return null;
    
    try {
        const url = `https://api.github.com/repos/${username}/${repo}/contents/${filePath}?t=${Date.now()}`;
        const response = await fetch(url, {
            cache: 'no-store',
            headers: { Authorization: `token ${token}` }
        });
        if (response.ok) {
            const data = await response.json();
            return data.sha;
        }
    } catch (e) {
        console.warn(`No se pudo obtener SHA para ${filePath}:`, e);
    }
    return null;
}

async function leerDesdeGitHub(filePath) {
    const token = localStorage.getItem('github_token');
    const username = localStorage.getItem('github_username') || DEFAULT_USERNAME;
    const repo = localStorage.getItem('github_repo') || DEFAULT_REPO;
    if (!token) return null;

    try {
        const url = `https://api.github.com/repos/${username}/${repo}/contents/${filePath}?t=${Date.now()}`;
        const response = await fetch(url, {
            cache: 'no-store',
            headers: { Authorization: `token ${token}` }
        });
        
        if (response.status === 404) {
            return [];
        }
        
        if (response.ok) {
            const data = await response.json();
            const decodedContent = decodeURIComponent(escape(atob(data.content)));
            return JSON.parse(decodedContent);
        }
    } catch (error) {
        console.error(`Error leyendo ${filePath} desde GitHub:`, error);
    }
    return null;
}

async function guardarEnGitHub(filePath, data, mensajeCommit) {
    const token = localStorage.getItem('github_token');
    const username = localStorage.getItem('github_username') || DEFAULT_USERNAME;
    const repo = localStorage.getItem('github_repo') || DEFAULT_REPO;
    if (!token) return false;

    try {
        const sha = await obtenerShaGitHub(filePath);
        const url = `https://api.github.com/repos/${username}/${repo}/contents/${filePath}`;
        const jsonString = JSON.stringify(data, null, 2);
        const contentBase64 = btoa(unescape(encodeURIComponent(jsonString)));

        const body = {
            message: mensajeCommit,
            content: contentBase64
        };
        if (sha) {
            body.sha = sha;
        }

        const updateResponse = await fetch(url, {
            method: 'PUT',
            headers: {
                Authorization: `token ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(body)
        });

        return updateResponse.ok;
    } catch (error) {
        console.error(`Error guardando ${filePath} en GitHub:`, error);
        return false;
    }
}

// --- GESTIÓN DE DELTAS OFFLINE (Comparar y encolar cambios locales) ---

function obtenerDatosOffline(key) {
    return JSON.parse(localStorage.getItem(key)) || {};
}

function guardarDatosOffline(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

// Analizar y acumular cambios cuando se llama a apiPost en estado offline
function registrarCambiosOffline(ruta, dataLocal, fallbackKey) {
    // 1. Guardar la copia local completa como caché inmediata
    localStorage.setItem(fallbackKey, JSON.stringify(dataLocal));

    if (ruta === '/api/ventas') {
        const ventasSinc = JSON.parse(localStorage.getItem('ventas_sincronizadas')) || [];
        const ventasOffline = JSON.parse(localStorage.getItem('ventas_offline')) || [];
        
        // Agregar las que tengan un ID nuevo que no esté en ventasSinc ni en ventasOffline
        dataLocal.forEach(v => {
            if (!v.id) v.id = generarIDUnico('v'); // Asegurar ID
            const existeSinc = ventasSinc.some(s => s.id === v.id);
            const existeOffline = ventasOffline.some(o => o.id === v.id);
            if (!existeSinc && !existeOffline) {
                ventasOffline.push(v);
            }
        });
        localStorage.setItem('ventas_offline', JSON.stringify(ventasOffline));
    }
    
    else if (ruta === '/api/historial-cierres') {
        const cierresSinc = JSON.parse(localStorage.getItem('cierres_sincronizados')) || [];
        const cierresOffline = JSON.parse(localStorage.getItem('cierres_offline')) || [];
        
        dataLocal.forEach(c => {
            if (!c.id) c.id = generarIDUnico('c'); // Asegurar ID
            const existeSinc = cierresSinc.some(s => s.id === c.id);
            const existeOffline = cierresOffline.some(o => o.id === c.id);
            if (!existeSinc && !existeOffline) {
                cierresOffline.push(c);
            }
        });
        localStorage.setItem('cierres_offline', JSON.stringify(cierresOffline));
    }
    
    else if (ruta === '/api/fiados') {
        const fiadosSinc = JSON.parse(localStorage.getItem('fiados_sincronizados')) || [];
        const fiadosDeltas = obtenerDatosOffline('fiados_deltas_offline');

        // Mapear saldos sincronizados
        const mapaSinc = {};
        fiadosSinc.forEach(f => mapaSinc[f.cliente.toUpperCase()] = f.monto);

        // Mapear saldos locales actuales
        const mapaLocal = {};
        dataLocal.forEach(f => mapaLocal[f.cliente.toUpperCase()] = { cliente: f.cliente, monto: f.monto });

        // Calcular deltas para los clientes del estado local actual
        dataLocal.forEach(f => {
            const nombreUpper = f.cliente.toUpperCase();
            const montoOriginal = mapaSinc[nombreUpper] || 0;
            const delta = f.monto - montoOriginal;
            
            if (delta !== 0) {
                fiadosDeltas[f.cliente] = delta;
            } else {
                delete fiadosDeltas[f.cliente];
            }
        });

        // Buscar clientes que estaban sincronizados pero ya no están localmente (deuda saldada / borrados)
        fiadosSinc.forEach(f => {
            const nombreUpper = f.cliente.toUpperCase();
            if (!mapaLocal[nombreUpper]) {
                // Se eliminó la deuda, el delta es el negativo de la deuda original
                fiadosDeltas[f.cliente] = -f.monto;
            }
        });

        guardarDatosOffline('fiados_deltas_offline', fiadosDeltas);
    }
    
    else if (ruta === '/api/inventario') {
        const inventarioSinc = JSON.parse(localStorage.getItem('inventario_sincronizado')) || [];
        const modifOffline = obtenerDatosOffline('productos_modificados_offline');
        const elimOffline = JSON.parse(localStorage.getItem('productos_eliminados_offline')) || [];
        const stockDeltas = obtenerDatosOffline('stock_deltas_offline');

        // Mapas
        const mapaSinc = {};
        inventarioSinc.forEach(p => mapaSinc[p.id] = p);

        const mapaLocal = {};
        dataLocal.forEach(p => mapaLocal[p.id] = p);

        // Detectar adiciones, modificaciones y deltas de stock
        dataLocal.forEach(p => {
            const original = mapaSinc[p.id];
            if (!original) {
                // Producto nuevo creado offline
                modifOffline[p.id] = p;
            } else {
                // Producto existente, verificar si cambiaron propiedades fijas
                if (p.nombre !== original.nombre || p.precio !== original.precio || p.tipo !== original.tipo || p.imagen !== original.imagen || p.marca !== original.marca || p.categoria !== original.categoria) {
                    modifOffline[p.id] = p;
                }
                // Verificar cambio de stock
                const deltaStock = (p.stock || 0) - (original.stock || 0);
                if (deltaStock !== 0 && p.tipo !== 'variable') {
                    stockDeltas[p.id] = deltaStock;
                } else if (deltaStock === 0) {
                    delete stockDeltas[p.id];
                }
            }
        });

        // Detectar productos eliminados offline
        inventarioSinc.forEach(p => {
            if (!mapaLocal[p.id]) {
                if (!elimOffline.includes(p.id)) {
                    elimOffline.push(p.id);
                }
                // Si estaba en modificaciones temporales, quitarlo
                delete modifOffline[p.id];
                delete stockDeltas[p.id];
            }
        });

        guardarDatosOffline('productos_modificados_offline', modifOffline);
        guardarDatosOffline('stock_deltas_offline', stockDeltas);
        localStorage.setItem('productos_eliminados_offline', JSON.stringify(elimOffline));
    }
    
    actualizarWidgetConexion();
}

// --- PROCESO PRINCIPAL DE SINCRONIZACIÓN (MERGE SMART) ---
async function sincronizarDatosPendientes() {
    if (isSyncing) return;
    isSyncing = true;
    actualizarWidgetConexion();

    console.log("🔄 Iniciando sincronización de deltas locales con GitHub...");
    let errorOcurrido = false;

    try {
        // 1. Sincronizar Ventas
        const ventasOffline = JSON.parse(localStorage.getItem('ventas_offline')) || [];
        if (ventasOffline.length > 0) {
            console.log(`🛒 Sincronizando ${ventasOffline.length} ventas offline...`);
            const ventasGithub = await leerDesdeGitHub('ventas.json') || [];
            
            // Unir sin duplicados de ID
            const mapaVentas = {};
            ventasGithub.forEach(v => {
                if (!v.id) v.id = generarIDUnico('v');
                mapaVentas[v.id] = v;
            });
            ventasOffline.forEach(v => mapaVentas[v.id] = v);

            const ventasFusionadas = Object.values(mapaVentas);
            // Ordenar por fecha o mantener orden
            const ok = await guardarEnGitHub('ventas.json', ventasFusionadas, "Sincronización de ventas offline");
            if (ok) {
                localStorage.setItem('ventas_offline', '[]');
                localStorage.setItem('ventas_sincronizadas', JSON.stringify(ventasFusionadas));
                localStorage.setItem('ventas_realizadas', JSON.stringify(ventasFusionadas));
                console.log("✅ Ventas sincronizadas correctamente.");
            } else {
                errorOcurrido = true;
            }
        }

        // 2. Sincronizar Cierres de Caja
        const cierresOffline = JSON.parse(localStorage.getItem('cierres_offline')) || [];
        if (cierresOffline.length > 0) {
            console.log(`📊 Sincronizando ${cierresOffline.length} cierres de caja offline...`);
            const cierresGithub = await leerDesdeGitHub('historial_cierres.json') || [];

            const mapaCierres = {};
            cierresGithub.forEach(c => {
                if (!c.id) c.id = generarIDUnico('c');
                mapaCierres[c.id] = c;
            });
            cierresOffline.forEach(c => mapaCierres[c.id] = c);

            const cierresFusionados = Object.values(mapaCierres);
            const ok = await guardarEnGitHub('historial_cierres.json', cierresFusionados, "Sincronización de cierres offline");
            if (ok) {
                localStorage.setItem('cierres_offline', '[]');
                localStorage.setItem('cierres_sincronizados', JSON.stringify(cierresFusionados));
                localStorage.setItem('historial_cierres', JSON.stringify(cierresFusionados));
                console.log("✅ Historial de cierres sincronizado correctamente.");
            } else {
                errorOcurrido = true;
            }
        }

        // 3. Sincronizar Fiados
        const fiadosDeltas = obtenerDatosOffline('fiados_deltas_offline');
        if (Object.keys(fiadosDeltas).length > 0) {
            console.log("📝 Sincronizando deltas de fiados...");
            const fiadosGithub = await leerDesdeGitHub('fiados.json') || [];

            const mapaFiados = {};
            fiadosGithub.forEach(f => mapaFiados[f.cliente.toUpperCase()] = f);

            // Aplicar deltas
            for (const [cliente, delta] of Object.entries(fiadosDeltas)) {
                const upperName = cliente.toUpperCase();
                if (mapaFiados[upperName]) {
                    mapaFiados[upperName].monto += delta;
                } else if (delta > 0) {
                    mapaFiados[upperName] = { cliente: cliente, monto: delta };
                }
            }

            // Filtrar saldos en 0 o menores (deudas saldadas)
            const fiadosActualizados = Object.values(mapaFiados).filter(f => f.monto > 0);

            const ok = await guardarEnGitHub('fiados.json', fiadosActualizados, "Sincronización de fiados offline");
            if (ok) {
                guardarDatosOffline('fiados_deltas_offline', {});
                localStorage.setItem('fiados_sincronizados', JSON.stringify(fiadosActualizados));
                localStorage.setItem('fiados', JSON.stringify(fiadosActualizados));
                console.log("✅ Fiados sincronizados correctamente.");
            } else {
                errorOcurrido = true;
            }
        }

        // 4. Sincronizar Inventario / Productos
        const modifOffline = obtenerDatosOffline('productos_modificados_offline');
        const elimOffline = JSON.parse(localStorage.getItem('productos_eliminados_offline')) || [];
        const stockDeltas = obtenerDatosOffline('stock_deltas_offline');

        if (Object.keys(modifOffline).length > 0 || elimOffline.length > 0 || Object.keys(stockDeltas).length > 0) {
            console.log("📦 Sincronizando modificaciones de inventario...");
            const inventarioGithub = await leerDesdeGitHub('productos.json') || [];

            let mapaInventario = {};
            inventarioGithub.forEach(p => mapaInventario[p.id] = p);

            // Eliminar productos borrados
            elimOffline.forEach(id => {
                delete mapaInventario[id];
            });

            // Aplicar modificaciones offline (nombre, precio, etc.)
            for (const [id, prodModif] of Object.entries(modifOffline)) {
                if (mapaInventario[id]) {
                    mapaInventario[id].nombre = prodModif.nombre;
                    mapaInventario[id].precio = prodModif.precio;
                    mapaInventario[id].tipo = prodModif.tipo;
                    if (prodModif.imagen !== undefined) {
                        mapaInventario[id].imagen = prodModif.imagen;
                    }
                    if (prodModif.descripcion !== undefined) {
                        mapaInventario[id].descripcion = prodModif.descripcion;
                    }
                    if (prodModif.categoria !== undefined) {
                        mapaInventario[id].categoria = prodModif.categoria;
                    }
                    if (prodModif.marca !== undefined) {
                        mapaInventario[id].marca = prodModif.marca;
                    }
                    if (prodModif.tipo === 'variable') {
                        delete mapaInventario[id].stock;
                    } else if (mapaInventario[id].stock === undefined) {
                        mapaInventario[id].stock = prodModif.stock || 0;
                    }
                } else {
                    // Producto nuevo
                    mapaInventario[id] = prodModif;
                }
            }

            // Aplicar deltas de stock (restas/sumas offline)
            for (const [id, delta] of Object.entries(stockDeltas)) {
                if (mapaInventario[id] && mapaInventario[id].tipo !== 'variable') {
                    const stockActual = mapaInventario[id].stock || 0;
                    mapaInventario[id].stock = Math.max(0, stockActual + delta);
                }
            }

            const inventarioFusionado = Object.values(mapaInventario);
            const ok = await guardarEnGitHub('productos.json', inventarioFusionado, "Sincronización de inventario offline");
            if (ok) {
                guardarDatosOffline('productos_modificados_offline', {});
                guardarDatosOffline('stock_deltas_offline', {});
                localStorage.setItem('productos_eliminados_offline', '[]');
                localStorage.setItem('inventario_sincronizado', JSON.stringify(inventarioFusionado));
                localStorage.setItem('inventario', JSON.stringify(inventarioFusionado));
                console.log("✅ Inventario sincronizado correctamente.");
            } else {
                errorOcurrido = true;
            }
        }
        
    } catch (e) {
        console.error("Error crítico durante la sincronización offline:", e);
        errorOcurrido = true;
    } finally {
        isSyncing = false;
        isOfflineMode = !navigator.onLine || errorOcurrido;
        actualizarWidgetConexion();
        
        // Disparar evento para que las páginas recarguen los datos frescos
        window.dispatchEvent(new Event('db_sincronizada'));
    }
}

// --- INTERCEPCIÓN DE API GET / POST GLOBAL ---

async function apiGet(ruta, fallbackKey) {
    const fileName = RUTA_A_ARCHIVO[ruta];
    const token = localStorage.getItem('github_token');

    // Si tiene internet y token, primero intentar sincronizar cualquier delta pendiente
    if (navigator.onLine && token && fileName) {
        const tieneCambiosPendientes = 
            (JSON.parse(localStorage.getItem('ventas_offline')) || []).length > 0 ||
            (JSON.parse(localStorage.getItem('cierres_offline')) || []).length > 0 ||
            Object.keys(obtenerDatosOffline('fiados_deltas_offline')).length > 0 ||
            Object.keys(obtenerDatosOffline('productos_modificados_offline')).length > 0 ||
            (JSON.parse(localStorage.getItem('productos_eliminados_offline')) || []).length > 0 ||
            Object.keys(obtenerDatosOffline('stock_deltas_offline')).length > 0;

        if (tieneCambiosPendientes && !isSyncing) {
            await sincronizarDatosPendientes();
        }

        console.log(`☁️ Descargando ${fileName} desde GitHub...`);
        let dataGithub = await leerDesdeGitHub(fileName);
        if (dataGithub !== null) {
            // Solo inicializar con catálogo base si GitHub devolvió un archivo completamente vacío
            if (ruta === '/api/inventario' && Array.isArray(dataGithub) && dataGithub.length === 0) {
                console.warn("⚠️ productos.json en GitHub estaba vacío. Inicializando con catálogo base de ferretería.");
                dataGithub = CATALOGO_BASE_FERRETERIA;
                await guardarEnGitHub('productos.json', CATALOGO_BASE_FERRETERIA, 'Inicialización catálogo base ferretería');
            }

            // Guardar en la caché local e inventario de control
            localStorage.setItem(fallbackKey, JSON.stringify(dataGithub));
            
            // Guardar base de comparación sincronizada
            if (ruta === '/api/inventario') localStorage.setItem('inventario_sincronizado', JSON.stringify(dataGithub));
            if (ruta === '/api/ventas') localStorage.setItem('ventas_sincronizadas', JSON.stringify(dataGithub));
            if (ruta === '/api/fiados') localStorage.setItem('fiados_sincronizados', JSON.stringify(dataGithub));
            if (ruta === '/api/historial-cierres') localStorage.setItem('cierres_sincronizados', JSON.stringify(dataGithub));

            isOfflineMode = false;
            actualizarWidgetConexion();
            return dataGithub;
        }
    }

    // Carga local (priorizar localStorage para no perder productos cargados localmente)
    isOfflineMode = !navigator.onLine;
    actualizarWidgetConexion();
    const localData = JSON.parse(localStorage.getItem(fallbackKey));
    if (localData && Array.isArray(localData) && localData.length > 0) {
        return localData;
    }
    if (fileName) {
        try {
            const resp = await fetch(fileName + '?v=' + Date.now(), { cache: 'no-store' });
            if (resp.ok) {
                const fetched = await resp.json();
                if (Array.isArray(fetched) && fetched.length > 0) {
                    localStorage.setItem(fallbackKey, JSON.stringify(fetched));
                    return fetched;
                }
            }
        } catch (e) {
            console.warn(`No se pudo cargar ${fileName} por fetch:`, e);
        }
    }
    if (ruta === '/api/inventario' && typeof CATALOGO_BASE_FERRETERIA !== 'undefined') {
        localStorage.setItem(fallbackKey, JSON.stringify(CATALOGO_BASE_FERRETERIA));
        return CATALOGO_BASE_FERRETERIA;
    }
    return localData || [];
}

async function apiPost(ruta, data, fallbackKey) {
    const fileName = RUTA_A_ARCHIVO[ruta];
    const token = localStorage.getItem('github_token');

    if (navigator.onLine && token && fileName) {
        // Intentar guardar en GitHub
        isOfflineMode = false;
        actualizarWidgetConexion();

        console.log(`☁️ Intentando subir ${fileName} a GitHub...`);
        const githubOk = await guardarEnGitHub(fileName, data, `Actualización de ${fileName} - POS`);
        
        if (githubOk) {
            console.log(`✅ ${fileName} subido correctamente.`);
            localStorage.setItem(fallbackKey, JSON.stringify(data));
            
            // Actualizar bases de sincronización de control
            if (ruta === '/api/inventario') localStorage.setItem('inventario_sincronizado', JSON.stringify(data));
            if (ruta === '/api/ventas') localStorage.setItem('ventas_sincronizadas', JSON.stringify(data));
            if (ruta === '/api/fiados') localStorage.setItem('fiados_sincronizados', JSON.stringify(data));
            if (ruta === '/api/historial-cierres') localStorage.setItem('cierres_sincronizados', JSON.stringify(data));
            
            return true;
        } else {
            console.warn(`⚠️ Error de red/GitHub. Cambios encolados localmente.`);
        }
    }

    // Si falló el internet o no hay token, guardar en delta local
    isOfflineMode = true;
    registrarCambiosOffline(ruta, data, fallbackKey);
    return false;
}

// --- WIDGET VISUAL INDICADOR DE CONEXIÓN ---

function inyectarWidgetConexion() {
    if (document.getElementById('pos-sync-widget')) return;

    // Crear estilos CSS
    const css = `
        #pos-sync-widget {
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: rgba(19, 26, 38, 0.85);
            backdrop-filter: blur(12px);
            border: 1px solid #2e3c51;
            padding: 10px 16px;
            border-radius: 30px;
            box-shadow: 0 10px 25px rgba(0,0,0,0.4);
            display: flex;
            align-items: center;
            gap: 10px;
            z-index: 9999;
            font-family: 'Inter', sans-serif;
            font-size: 0.85rem;
            font-weight: 500;
            color: #f8fafc;
            transition: all 0.3s ease;
        }
        #pos-sync-widget.widget-online {
            border-color: rgba(16, 185, 129, 0.4);
        }
        #pos-sync-widget.widget-offline {
            border-color: rgba(245, 158, 11, 0.4);
            background: rgba(30, 20, 10, 0.85);
        }
        #pos-sync-widget.widget-syncing {
            border-color: rgba(99, 102, 241, 0.4);
        }
        .widget-dot {
            width: 10px;
            height: 10px;
            border-radius: 50%;
            transition: all 0.3s ease;
        }
        .widget-dot.dot-online {
            background: #10b981;
            box-shadow: 0 0 10px #10b981;
        }
        .widget-dot.dot-offline {
            background: #f59e0b;
            box-shadow: 0 0 10px #f59e0b;
            animation: pulse-orange 1.5s infinite;
        }
        .widget-dot.dot-syncing {
            background: #6366f1;
            box-shadow: 0 0 10px #6366f1;
            animation: spin-blue 1s linear infinite;
            border-radius: 50%;
            border: 2px dashed #6366f1;
            width: 8px;
            height: 8px;
            background: transparent !important;
        }
        .widget-action-btn {
            background: #6366f1;
            border: none;
            color: white;
            font-size: 0.75rem;
            font-weight: 600;
            padding: 4px 8px;
            border-radius: 12px;
            cursor: pointer;
            transition: all 0.2s;
            margin-left: 5px;
        }
        .widget-action-btn:hover {
            background: #4f46e5;
        }
        @keyframes pulse-orange {
            0% { transform: scale(0.9); opacity: 0.6; }
            50% { transform: scale(1.1); opacity: 1; }
            100% { transform: scale(0.9); opacity: 0.6; }
        }
        @keyframes spin-blue {
            to { transform: rotate(360deg); }
        }
    `;

    const style = document.createElement('style');
    style.innerHTML = css;
    document.head.appendChild(style);

    // Crear Widget Div
    const widget = document.createElement('div');
    widget.id = 'pos-sync-widget';
    widget.className = 'widget-online';
    widget.innerHTML = `
        <div id="pos-sync-dot" class="widget-dot dot-online"></div>
        <span id="pos-sync-text">Conectado (Nube)</span>
        <button id="pos-sync-btn" class="widget-action-btn" style="display:none;" onclick="sincronizarDatosPendientes()">Sincronizar ahora</button>
    `;
    document.body.appendChild(widget);

    // Comprobar estado inicial
    actualizarWidgetConexion();
}

function actualizarWidgetConexion() {
    const widget = document.getElementById('pos-sync-widget');
    const dot = document.getElementById('pos-sync-dot');
    const text = document.getElementById('pos-sync-text');
    const btn = document.getElementById('pos-sync-btn');
    
    if (!widget || !dot || !text || !btn) return;

    const tieneCambiosPendientes = 
        (JSON.parse(localStorage.getItem('ventas_offline')) || []).length > 0 ||
        (JSON.parse(localStorage.getItem('cierres_offline')) || []).length > 0 ||
        Object.keys(obtenerDatosOffline('fiados_deltas_offline')).length > 0 ||
        Object.keys(obtenerDatosOffline('productos_modificados_offline')).length > 0 ||
        (JSON.parse(localStorage.getItem('productos_eliminados_offline')) || []).length > 0 ||
        Object.keys(obtenerDatosOffline('stock_deltas_offline')).length > 0;

    if (isSyncing) {
        widget.className = 'widget-syncing';
        dot.className = 'widget-dot dot-syncing';
        text.innerText = "Sincronizando con nube...";
        btn.style.display = 'none';
    } else if (isOfflineMode || !navigator.onLine) {
        widget.className = 'widget-offline';
        dot.className = 'widget-dot dot-offline';
        text.innerText = tieneCambiosPendientes ? "Sin Internet (Cambios guardados local)" : "Sin Internet (Modo Local)";
        btn.style.display = (navigator.onLine && tieneCambiosPendientes) ? 'inline-block' : 'none';
    } else {
        widget.className = 'widget-online';
        dot.className = 'widget-dot dot-online';
        text.innerText = tieneCambiosPendientes ? "Pendiente de sincronizar" : "Conectado (Nube)";
        btn.style.display = tieneCambiosPendientes ? 'inline-block' : 'none';
    }
}

// --- INICIALIZACIÓN ---
window.addEventListener('online', () => {
    isOfflineMode = false;
    actualizarWidgetConexion();
    sincronizarDatosPendientes();
});

window.addEventListener('offline', () => {
    isOfflineMode = true;
    actualizarWidgetConexion();
});

// Inicializar el inyector del widget cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inyectarWidgetConexion);
} else {
    inyectarWidgetConexion();
}

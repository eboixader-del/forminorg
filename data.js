// src/data/compuestos.js
const COMPUESTOS_DATA = [
    // --- ÓXIDOS ---
    { formula: "H2O", sistematica: ["monoxido de dihidrogeno", "oxido de dihidrogeno"], stock: ["oxido de hidrogeno", "agua"], tradicional: ["agua"] },
    { formula: "Fe2O3", sistematica: ["trioxido de dihierro"], stock: ["oxido de hierro (iii)"], tradicional: ["oxido ferrico"] },
    { formula: "FeO", sistematica: ["monoxido de hierro", "oxido de hierro"], stock: ["oxido de hierro (ii)"], tradicional: ["oxido ferroso"] },
    { formula: "CO2", sistematica: ["dioxido de carbono"], stock: ["oxido de carbono (iv)", "oxido de carbono"], tradicional: ["anhidrido carbonico", "oxido carbonico"] },
    { formula: "SO3", sistematica: ["trioxido de azufre"], stock: ["oxido de azufre (vi)"], tradicional: ["anhidrido sulfurico"] },
    { formula: "SO2", sistematica: ["dioxido de azufre"], stock: ["oxido de azufre (iv)"], tradicional: ["anhidrido sulfuroso"] },
    { formula: "Al2O3", sistematica: ["trioxido de dialuminio", "oxido de dialuminio"], stock: ["oxido de aluminio", "oxido de aluminio (iii)"], tradicional: ["oxido aluminico", "aluminia"] },
    { formula: "Cl2O7", sistematica: ["heptaoxido de dicloro"], stock: ["oxido de cloro (vii)"], tradicional: ["anhidrido perclorico", "oxido perclorico"] },
    { formula: "Cl2O", sistematica: ["monoxido de dicloro", "oxido de dicloro"], stock: ["oxido de cloro (i)"], tradicional: ["anhidrido hipocloroso", "oxido hipocloroso"] },
    { formula: "CuO", sistematica: ["monoxido de cobre", "oxido de cobre"], stock: ["oxido de cobre (ii)"], tradicional: ["oxido cuprico"] },
    { formula: "Cu2O", sistematica: ["monoxido de dicobre", "oxido de dicobre"], stock: ["oxido de cobre (i)"], tradicional: ["oxido cuproso"] },
    { formula: "PbO2", sistematica: ["dioxido de plomo"], stock: ["oxido de plomo (iv)"], tradicional: ["oxido plumbico"] },
    { formula: "N2O5", sistematica: ["pentaoxido de dinitrogeno"], stock: ["oxido de nitrogeno (v)"], tradicional: ["anhidrido nitrico", "oxido nitrico"] },
    { formula: "P2O5", sistematica: ["pentaoxido de difosforo"], stock: ["oxido de fosforo (v)"], tradicional: ["anhidrido fosforico"] },

    // --- HIDRUROS (VOLÁTILES, HALUROS y METÁLICOS) ---
    { formula: "NH3", sistematica: ["trihidruro de nitrogeno"], stock: ["hidruro de nitrogeno (iii)"], tradicional: ["amoniaco"] },
    { formula: "CH4", sistematica: ["tetrahidruro de carbono"], stock: ["hidruro de carbono (iv)"], tradicional: ["metano"] },
    { formula: "PH3", sistematica: ["trihidruro de fosforo"], stock: ["hidruro de fosforo (iii)"], tradicional: ["fosfano", "fosfina"] },
    { formula: "AsH3", sistematica: ["trihidruro de arsenico"], stock: ["hidruro de arsenico (iii)"], tradicional: ["arsano", "arsina"] },
    { formula: "SbH3", sistematica: ["trihidruro de antimonio"], stock: ["hidruro de antimonio (iii)"], tradicional: ["estibano", "estibina"] },
    { formula: "LiH", sistematica: ["monohidruro de litio", "hidruro de litio"], stock: ["hidruro de litio"], tradicional: ["hidruro litico", "hidruro de litio"] },
    { formula: "NaH", sistematica: ["monohidruro de sodio", "hidruro de sodio"], stock: ["hidruro de sodio"], tradicional: ["hidruro sodico", "hidruro de sodio"] },
    { formula: "CaH2", sistematica: ["dihidruro de calcio"], stock: ["hidruro de calcio"], tradicional: ["hidruro calcico", "hidruro de calcio"] },
    { formula: "FeH3", sistematica: ["trihidruro de hierro"], stock: ["hidruro de hierro (iii)"], tradicional: ["hidruro ferrico"] },
    { formula: "HCl", sistematica: ["cloruro de hidrogeno", "monocloruro de hidrogeno"], stock: ["cloruro de hidrogeno"], tradicional: ["acido clorhidrico"] },
    { formula: "HBr", sistematica: ["bromuro de hidrogeno", "monobromuro de hidrogeno"], stock: ["bromuro de hidrogeno"], tradicional: ["acido bromhidrico"] },
    { formula: "HI", sistematica: ["yoduro de hidrogeno", "monoyoduro de hidrogeno"], stock: ["yoduro de hidrogeno"], tradicional: ["acido yodhidrico"] },
    { formula: "H2S", sistematica: ["sulfuro de dihidrogeno", "monosulfuro de dihidrogeno"], stock: ["sulfuro de hidrogeno", "sulfuro de hidrogeno (ii)"], tradicional: ["acido sulfhidrico"] },

    // --- SALES BINARIAS ---
    { formula: "NaCl", sistematica: ["monocloruro de sodio", "cloruro de sodio"], stock: ["cloruro de sodio"], tradicional: ["cloruro sodico", "cloruro de sodio"] },
    { formula: "KCl", sistematica: ["monocloruro de potasio", "cloruro de potasio"], stock: ["cloruro de potasio"], tradicional: ["cloruro potasico", "cloruro de potasio"] },
    { formula: "FeCl3", sistematica: ["tricloruro de hierro"], stock: ["cloruro de hierro (iii)"], tradicional: ["cloruro ferrico"] },
    { formula: "CuCl2", sistematica: ["dicloruro de cobre"], stock: ["cloruro de cobre (ii)"], tradicional: ["cloruro cuprico"] },
    { formula: "CaF2", sistematica: ["difluoruro de calcio"], stock: ["fluoruro de calcio"], tradicional: ["fluoruro calcico", "fluoruro de calcio"] },
    { formula: "AlF3", sistematica: ["trifluoruro de aluminio"], stock: ["fluoruro de aluminio"], tradicional: ["fluoruro aluminico", "fluoruro de aluminio"] },
    { formula: "PbS2", sistematica: ["disulfuro de plomo"], stock: ["sulfuro de plomo (iv)"], tradicional: ["sulfuro plumbico"] },
    { formula: "FeS", sistematica: ["monosulfuro de hierro", "sulfuro de hierro"], stock: ["sulfuro de hierro (ii)"], tradicional: ["sulfuro ferroso"] },
    { formula: "AgCl", sistematica: ["monocloruro de plata", "cloruro de plata"], stock: ["cloruro de plata"], tradicional: ["cloruro argintico", "cloruro de plata"] },

    // --- HIDRÓXIDOS ---
    { formula: "NaOH", sistematica: ["monohidroxido de sodio", "hidroxido de sodio"], stock: ["hidroxido de sodio"], tradicional: ["hidroxido sodico", "hidroxido de sodio"] },
    { formula: "KOH", sistematica: ["monohidroxido de potasio", "hidroxido de potasio"], stock: ["hidroxido de potasio"], tradicional: ["hidroxido potasico", "hidroxido de potasio"] },
    { formula: "Ca(OH)2", sistematica: ["dihidroxido de calcio"], stock: ["hidroxido de calcio"], tradicional: ["hidroxido calcico", "hidroxido de calcio"] },
    { formula: "Mg(OH)2", sistematica: ["dihidroxido de magnesio"], stock: ["hidroxido de magnesio"], tradicional: ["hidroxido magnesico", "hidroxido de magnesio"] },
    { formula: "Cu(OH)2", sistematica: ["dihidroxido de cobre"], stock: ["hidroxido de cobre (ii)"], tradicional: ["hidroxido cuprico"] },
    { formula: "Fe(OH)3", sistematica: ["trihidroxido de hierro"], stock: ["hidroxido de hierro (iii)"], tradicional: ["hidroxido ferrico"] },
    { formula: "Al(OH)3", sistematica: ["trihidroxido de aluminio"], stock: ["hidroxido de aluminio"], tradicional: ["hidroxido aluminico", "hidroxido de aluminio"] },
    { formula: "Pb(OH)4", sistematica: ["tetrahidroxido de plomo"], stock: ["hidroxido de plomo (iv)"], tradicional: ["hidroxido plumbico"] },

    // --- OXOÁCIDOS ---
    { formula: "H2SO4", sistematica: ["tetraoxosulfato de dihidrogeno", "tetraoxosulfato (vi) de hidrogeno"], stock: [], tradicional: ["acido sulfurico"] },
    { formula: "H2SO3", sistematica: ["trioxosulfato de dihidrogeno", "trioxosulfato (iv) de hidrogeno"], stock: [], tradicional: ["acido sulfuroso"] },
    { formula: "HNO3", sistematica: ["trioxonitrato de hidrogeno", "trioxonitrato (v) de hidrogeno"], stock: [], tradicional: ["acido nitrico"] },
    { formula: "HNO2", sistematica: ["dioxonitrato de hidrogeno", "dioxonitrato (iii) de hidrogeno"], stock: [], tradicional: ["acido nitroso"] },
    { formula: "HClO", sistematica: ["oxoclorato de hidrogeno", "monooxoclorato de hidrogeno", "monooxoclorato (i) de hidrogeno"], stock: [], tradicional: ["acido hipocloroso"] },
    { formula: "HClO2", sistematica: ["dioxoclorato de hidrogeno", "dioxoclorato (iii) de hidrogeno"], stock: [], tradicional: ["acido cloroso"] },
    { formula: "HClO3", sistematica: ["trioxoclorato de hidrogeno", "trioxoclorato (v) de hidrogeno"], stock: [], tradicional: ["acido clorico"] },
    { formula: "HClO4", sistematica: ["tetraoxoclorato de hidrogeno", "tetraoxoclorato (vii) de hidrogeno"], stock: [], tradicional: ["acido perclorico"] },
    { formula: "H2CO3", sistematica: ["trioxocarbonato de dihidrogeno", "trioxocarbonato (iv) de hidrogeno"], stock: [], tradicional: ["acido carbonico"] },
    { formula: "H3PO4", sistematica: ["tetraoxofosfato de trihidrogeno", "tetraoxofosfato (v) de hidrogeno"], stock: [], tradicional: ["acido fosforico", "acido ortofosforico"] },

    // --- SALES TERNARIAS (OXOSALES) ---
    { formula: "Na2SO4", sistematica: ["tetraoxosulfato de disodio", "tetraoxosulfato (vi) de sodio"], stock: [], tradicional: ["sulfato sodico", "sulfato de sodio"] },
    { formula: "CaSO4", sistematica: ["tetraoxosulfato de calcio", "tetraoxosulfato (vi) de calcio"], stock: [], tradicional: ["sulfato calcico", "sulfato de calcio"] },
    { formula: "CuSO4", sistematica: ["tetraoxosulfato de cobre", "tetraoxosulfato (vi) de cobre (ii)"], stock: [], tradicional: ["sulfato cuprico"] },
    { formula: "KNO3", sistematica: ["trioxonitrato de potasio", "trioxonitrato (v) de potasio"], stock: [], tradicional: ["nitrato potasico", "nitrato de potasio"] },
    { formula: "AgNO3", sistematica: ["trioxonitrato de plata", "trioxonitrato (v) de plata"], stock: [], tradicional: ["nitrato argintico", "nitrato de plata"] },
    { formula: "Fe(NO3)3", sistematica: ["tris[trioxonitrato] de hierro", "trioxonitrato (v) de hierro (iii)"], stock: [], tradicional: ["nitrato ferrico"] },
    { formula: "CaCO3", sistematica: ["trioxocarbonato de calcio", "trioxocarbonato (iv) de calcio"], stock: [], tradicional: ["carbonato calcico", "carbonato de calcio"] },
    { formula: "Na2CO3", sistematica: ["trioxocarbonato de disodio", "trioxocarbonato (iv) de sodio"], stock: [], tradicional: ["carbonato sodico", "carbonato de sodio"] },
    { formula: "NaClO", sistematica: ["oxoclorato de sodio", "oxoclorato (i) de sodio", "monooxoclorato (i) de sodio"], stock: [], tradicional: ["hipoclorito sodico", "hipoclorito de sodio"] },
    { formula: "KClO3", sistematica: ["trioxoclorato de potasio", "trioxoclorato (v) de potasio"], stock: [], tradicional: ["clorato potasico", "clorato de potasio"] },
    { formula: "Fe2(SO4)3", sistematica: ["tris[tetraoxosulfato] de dihierro", "tetraoxosulfato (vi) de hierro (iii)", "tetraoxosulfato de hierro (iii)"], stock: [], tradicional: ["sulfato ferrico"] }
];

window.normalizeString = function(str) {
    if (!str) return '';
    return str
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "") 
        .replace(/\s+/g, ' ')            
        .replace(/\(\s+/g, '(')          
        .replace(/\s+\)/g, ')')          
        .trim();
};

window.getAllValidAnswers = function(compuesto) {
    const validRaw = [
        ...compuesto.sistematica,
        ...compuesto.stock,
        ...compuesto.tradicional
    ];
    return [...new Set(validRaw.filter(x => x).map(window.normalizeString))];
};

window.COMPUESTOS_DATA = COMPUESTOS_DATA;

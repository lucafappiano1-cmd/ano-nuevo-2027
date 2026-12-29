// Datos de la web. Las zonas horarias son IANA: el navegador calcula la hora.
// Países: miembros de la ONU más Vaticano, Palestina, Kosovo, Taiwán y Samoa Americana.
// En países con varias zonas se usa la ciudad indicada. lat: latitud aproximada para el mapa.
// El año se calcula solo: la web cuenta hasta el próximo 1 de enero. Después de que el
// último país (UTC−12) termina su 1 de enero, pasa al año siguiente. Respeta ?ahora= para probar.
window.ANIO = (() => {
  const q = new URLSearchParams(location.search).get("ahora");
  let t = q ? Date.parse(q) : NaN;
  if (isNaN(t)) t = Date.now();
  const y = new Date(t).getUTCFullYear();
  return t < Date.UTC(y, 0, 2, 12) ? y : y + 1;
})();

window.PAISES = [
  {"code":"af","nombre":"Afganistán","en":"Afghanistan","ciudad":"","tz":"Asia/Kabul","lat":34.5},
  {"code":"al","nombre":"Albania","en":"Albania","ciudad":"","tz":"Europe/Tirane","lat":41.3},
  {"code":"de","nombre":"Alemania","en":"Germany","ciudad":"","tz":"Europe/Berlin","lat":52.5},
  {"code":"ad","nombre":"Andorra","en":"Andorra","ciudad":"","tz":"Europe/Andorra","lat":42.5},
  {"code":"ao","nombre":"Angola","en":"Angola","ciudad":"","tz":"Africa/Luanda","lat":-8.8},
  {"code":"ag","nombre":"Antigua y Barbuda","en":"Antigua and Barbuda","ciudad":"","tz":"America/Antigua","lat":17.1},
  {"code":"sa","nombre":"Arabia Saudita","en":"Saudi Arabia","ciudad":"","tz":"Asia/Riyadh","lat":24.6},
  {"code":"dz","nombre":"Argelia","en":"Algeria","ciudad":"","tz":"Africa/Algiers","lat":36.8},
  {"code":"ar","nombre":"Argentina","en":"Argentina","ciudad":"Buenos Aires","tz":"America/Argentina/Buenos_Aires","lat":-34.6,"mapa":1},
  {"code":"am","nombre":"Armenia","en":"Armenia","ciudad":"","tz":"Asia/Yerevan","lat":40.2},
  {"code":"au","nombre":"Australia","en":"Australia","ciudad":"Sídney y Canberra","tz":"Australia/Sydney","lat":-33.9,"mapa":1},
  {"code":"at","nombre":"Austria","en":"Austria","ciudad":"","tz":"Europe/Vienna","lat":48.2},
  {"code":"az","nombre":"Azerbaiyán","en":"Azerbaijan","ciudad":"","tz":"Asia/Baku","lat":40.4},
  {"code":"bs","nombre":"Bahamas","en":"Bahamas","ciudad":"","tz":"America/Nassau","lat":25.1},
  {"code":"bd","nombre":"Bangladés","en":"Bangladesh","ciudad":"","tz":"Asia/Dhaka","lat":23.7},
  {"code":"bb","nombre":"Barbados","en":"Barbados","ciudad":"","tz":"America/Barbados","lat":13.1},
  {"code":"bh","nombre":"Baréin","en":"Bahrain","ciudad":"","tz":"Asia/Bahrain","lat":26.4},
  {"code":"be","nombre":"Bélgica","en":"Belgium","ciudad":"","tz":"Europe/Brussels","lat":50.8},
  {"code":"bz","nombre":"Belice","en":"Belize","ciudad":"","tz":"America/Belize","lat":17.5},
  {"code":"bj","nombre":"Benín","en":"Benin","ciudad":"","tz":"Africa/Porto-Novo","lat":6.5},
  {"code":"by","nombre":"Bielorrusia","en":"Belarus","ciudad":"","tz":"Europe/Minsk","lat":53.9},
  {"code":"bo","nombre":"Bolivia","en":"Bolivia","ciudad":"","tz":"America/La_Paz","lat":-16.5},
  {"code":"ba","nombre":"Bosnia y Herzegovina","en":"Bosnia and Herzegovina","ciudad":"","tz":"Europe/Sarajevo","lat":43.9},
  {"code":"bw","nombre":"Botsuana","en":"Botswana","ciudad":"","tz":"Africa/Gaborone","lat":-24.6},
  {"code":"br","nombre":"Brasil","en":"Brazil","ciudad":"Brasilia, São Paulo y Río","tz":"America/Sao_Paulo","lat":-23.5,"mapa":1},
  {"code":"bn","nombre":"Brunéi","en":"Brunei","ciudad":"","tz":"Asia/Brunei","lat":4.9},
  {"code":"bg","nombre":"Bulgaria","en":"Bulgaria","ciudad":"","tz":"Europe/Sofia","lat":42.7},
  {"code":"bf","nombre":"Burkina Faso","en":"Burkina Faso","ciudad":"","tz":"Africa/Ouagadougou","lat":12.4},
  {"code":"bi","nombre":"Burundi","en":"Burundi","ciudad":"","tz":"Africa/Bujumbura","lat":-3.4},
  {"code":"bt","nombre":"Bután","en":"Bhutan","ciudad":"","tz":"Asia/Thimphu","lat":27.5},
  {"code":"cv","nombre":"Cabo Verde","en":"Cape Verde","ciudad":"","tz":"Atlantic/Cape_Verde","lat":14.9},
  {"code":"kh","nombre":"Camboya","en":"Cambodia","ciudad":"","tz":"Asia/Phnom_Penh","lat":11.6},
  {"code":"cm","nombre":"Camerún","en":"Cameroon","ciudad":"","tz":"Africa/Douala","lat":4},
  {"code":"ca","nombre":"Canadá","en":"Canada","ciudad":"Ottawa y Toronto","tz":"America/Toronto","lat":43.6,"mapa":1},
  {"code":"qa","nombre":"Catar","en":"Qatar","ciudad":"","tz":"Asia/Qatar","lat":25.3},
  {"code":"td","nombre":"Chad","en":"Chad","ciudad":"","tz":"Africa/Ndjamena","lat":12.1},
  {"code":"cz","nombre":"Chequia","en":"Czechia","ciudad":"","tz":"Europe/Prague","lat":50.1},
  {"code":"cl","nombre":"Chile","en":"Chile","ciudad":"Santiago","tz":"America/Santiago","lat":-33.5,"mapa":1},
  {"code":"cn","nombre":"China","en":"China","ciudad":"Pekín","tz":"Asia/Shanghai","lat":31.2,"nota":"Su gran festejo es el Año Nuevo lunar","mapa":1},
  {"code":"cy","nombre":"Chipre","en":"Cyprus","ciudad":"","tz":"Asia/Nicosia","lat":35.2},
  {"code":"co","nombre":"Colombia","en":"Colombia","ciudad":"","tz":"America/Bogota","lat":4.6,"mapa":1},
  {"code":"km","nombre":"Comoras","en":"Comoros","ciudad":"","tz":"Indian/Comoro","lat":-11.7},
  {"code":"kp","nombre":"Corea del Norte","en":"North Korea","ciudad":"","tz":"Asia/Pyongyang","lat":39},
  {"code":"kr","nombre":"Corea del Sur","en":"South Korea","ciudad":"","tz":"Asia/Seoul","lat":37.5},
  {"code":"ci","nombre":"Costa de Marfil","en":"Côte d’Ivoire","ciudad":"","tz":"Africa/Abidjan","lat":5.3},
  {"code":"cr","nombre":"Costa Rica","en":"Costa Rica","ciudad":"","tz":"America/Costa_Rica","lat":9.9},
  {"code":"hr","nombre":"Croacia","en":"Croatia","ciudad":"","tz":"Europe/Zagreb","lat":45.8},
  {"code":"cu","nombre":"Cuba","en":"Cuba","ciudad":"","tz":"America/Havana","lat":23.1},
  {"code":"dk","nombre":"Dinamarca","en":"Denmark","ciudad":"","tz":"Europe/Copenhagen","lat":55.7},
  {"code":"dm","nombre":"Dominica","en":"Dominica","ciudad":"","tz":"America/Dominica","lat":15.3},
  {"code":"ec","nombre":"Ecuador","en":"Ecuador","ciudad":"Quito","tz":"America/Guayaquil","lat":-2.2},
  {"code":"eg","nombre":"Egipto","en":"Egypt","ciudad":"","tz":"Africa/Cairo","lat":30.1,"mapa":1},
  {"code":"sv","nombre":"El Salvador","en":"El Salvador","ciudad":"","tz":"America/El_Salvador","lat":13.7},
  {"code":"ae","nombre":"Emiratos Árabes Unidos","en":"United Arab Emirates","ciudad":"","tz":"Asia/Dubai","lat":25.3,"mapa":1},
  {"code":"er","nombre":"Eritrea","en":"Eritrea","ciudad":"","tz":"Africa/Asmara","lat":15.3},
  {"code":"sk","nombre":"Eslovaquia","en":"Slovakia","ciudad":"","tz":"Europe/Bratislava","lat":48.1},
  {"code":"si","nombre":"Eslovenia","en":"Slovenia","ciudad":"","tz":"Europe/Ljubljana","lat":46},
  {"code":"es","nombre":"España","en":"Spain","ciudad":"Madrid","tz":"Europe/Madrid","lat":40.4},
  {"code":"us","nombre":"Estados Unidos","en":"United States","ciudad":"Washington y Nueva York","tz":"America/New_York","lat":40.7},
  {"code":"us","nombre":"Estados Unidos","en":"United States","ciudad":"Los Ángeles","tz":"America/Los_Angeles","lat":34.1,"mapa":1},
  {"code":"us","nombre":"Estados Unidos","en":"United States","ciudad":"Hawái","tz":"Pacific/Honolulu","lat":21.3,"mapa":1},
  {"code":"ee","nombre":"Estonia","en":"Estonia","ciudad":"","tz":"Europe/Tallinn","lat":59.4},
  {"code":"sz","nombre":"Esuatini","en":"Eswatini","ciudad":"","tz":"Africa/Mbabane","lat":-26.3},
  {"code":"et","nombre":"Etiopía","en":"Ethiopia","ciudad":"","tz":"Africa/Addis_Ababa","lat":9,"nota":"Su año nuevo propio es en septiembre","mapa":1},
  {"code":"ph","nombre":"Filipinas","en":"Philippines","ciudad":"","tz":"Asia/Manila","lat":14.6},
  {"code":"fi","nombre":"Finlandia","en":"Finland","ciudad":"","tz":"Europe/Helsinki","lat":60.2},
  {"code":"fj","nombre":"Fiyi","en":"Fiji","ciudad":"","tz":"Pacific/Fiji","lat":-18.1},
  {"code":"fr","nombre":"Francia","en":"France","ciudad":"","tz":"Europe/Paris","lat":48.9,"mapa":1},
  {"code":"ga","nombre":"Gabón","en":"Gabon","ciudad":"","tz":"Africa/Libreville","lat":0.4},
  {"code":"gm","nombre":"Gambia","en":"Gambia","ciudad":"","tz":"Africa/Banjul","lat":13.5},
  {"code":"ge","nombre":"Georgia","en":"Georgia","ciudad":"","tz":"Asia/Tbilisi","lat":41.7},
  {"code":"gh","nombre":"Ghana","en":"Ghana","ciudad":"","tz":"Africa/Accra","lat":5.5},
  {"code":"gd","nombre":"Granada","en":"Grenada","ciudad":"","tz":"America/Grenada","lat":12.1},
  {"code":"gr","nombre":"Grecia","en":"Greece","ciudad":"","tz":"Europe/Athens","lat":38},
  {"code":"gt","nombre":"Guatemala","en":"Guatemala","ciudad":"","tz":"America/Guatemala","lat":14.6},
  {"code":"gn","nombre":"Guinea","en":"Guinea","ciudad":"","tz":"Africa/Conakry","lat":9.5},
  {"code":"gq","nombre":"Guinea Ecuatorial","en":"Equatorial Guinea","ciudad":"","tz":"Africa/Malabo","lat":3.8},
  {"code":"gw","nombre":"Guinea-Bisáu","en":"Guinea-Bissau","ciudad":"","tz":"Africa/Bissau","lat":11.8},
  {"code":"gy","nombre":"Guyana","en":"Guyana","ciudad":"","tz":"America/Guyana","lat":6.8},
  {"code":"ht","nombre":"Haití","en":"Haiti","ciudad":"","tz":"America/Port-au-Prince","lat":18.5},
  {"code":"hn","nombre":"Honduras","en":"Honduras","ciudad":"","tz":"America/Tegucigalpa","lat":14.1},
  {"code":"hu","nombre":"Hungría","en":"Hungary","ciudad":"","tz":"Europe/Budapest","lat":47.5},
  {"code":"in","nombre":"India","en":"India","ciudad":"","tz":"Asia/Kolkata","lat":22.5,"nota":"Su hora va media hora corrida","mapa":1},
  {"code":"id","nombre":"Indonesia","en":"Indonesia","ciudad":"Yakarta","tz":"Asia/Jakarta","lat":-6.2,"mapa":1},
  {"code":"iq","nombre":"Irak","en":"Iraq","ciudad":"","tz":"Asia/Baghdad","lat":33.4},
  {"code":"ir","nombre":"Irán","en":"Iran","ciudad":"","tz":"Asia/Tehran","lat":35.7,"nota":"Su año nuevo propio es en marzo","mapa":1},
  {"code":"ie","nombre":"Irlanda","en":"Ireland","ciudad":"","tz":"Europe/Dublin","lat":53.3},
  {"code":"is","nombre":"Islandia","en":"Iceland","ciudad":"","tz":"Atlantic/Reykjavik","lat":64.2,"mapa":1},
  {"code":"mh","nombre":"Islas Marshall","en":"Marshall Islands","ciudad":"","tz":"Pacific/Majuro","lat":7.2},
  {"code":"sb","nombre":"Islas Salomón","en":"Solomon Islands","ciudad":"","tz":"Pacific/Guadalcanal","lat":-9.5},
  {"code":"il","nombre":"Israel","en":"Israel","ciudad":"","tz":"Asia/Jerusalem","lat":31.8},
  {"code":"it","nombre":"Italia","en":"Italy","ciudad":"","tz":"Europe/Rome","lat":41.9},
  {"code":"jm","nombre":"Jamaica","en":"Jamaica","ciudad":"","tz":"America/Jamaica","lat":18},
  {"code":"jp","nombre":"Japón","en":"Japan","ciudad":"","tz":"Asia/Tokyo","lat":35.6,"mapa":1},
  {"code":"jo","nombre":"Jordania","en":"Jordan","ciudad":"","tz":"Asia/Amman","lat":31.9},
  {"code":"kz","nombre":"Kazajistán","en":"Kazakhstan","ciudad":"Astaná","tz":"Asia/Almaty","lat":43.3},
  {"code":"ke","nombre":"Kenia","en":"Kenya","ciudad":"","tz":"Africa/Nairobi","lat":-1.3},
  {"code":"kg","nombre":"Kirguistán","en":"Kyrgyzstan","ciudad":"","tz":"Asia/Bishkek","lat":42.9},
  {"code":"ki","nombre":"Kiribati","en":"Kiribati","ciudad":"Kiritimati","tz":"Pacific/Kiritimati","lat":1.9,"nota":"El primero en recibir el año. Su capital, Tarawa, llega 2 horas después","mapa":1},
  {"code":"xk","nombre":"Kosovo","en":"Kosovo","ciudad":"","tz":"Europe/Belgrade","lat":44.8},
  {"code":"kw","nombre":"Kuwait","en":"Kuwait","ciudad":"","tz":"Asia/Kuwait","lat":29.3},
  {"code":"la","nombre":"Laos","en":"Laos","ciudad":"","tz":"Asia/Vientiane","lat":18},
  {"code":"ls","nombre":"Lesoto","en":"Lesotho","ciudad":"","tz":"Africa/Maseru","lat":-29.5},
  {"code":"lv","nombre":"Letonia","en":"Latvia","ciudad":"","tz":"Europe/Riga","lat":57},
  {"code":"lb","nombre":"Líbano","en":"Lebanon","ciudad":"","tz":"Asia/Beirut","lat":33.9},
  {"code":"lr","nombre":"Liberia","en":"Liberia","ciudad":"","tz":"Africa/Monrovia","lat":6.3},
  {"code":"ly","nombre":"Libia","en":"Libya","ciudad":"","tz":"Africa/Tripoli","lat":32.9},
  {"code":"li","nombre":"Liechtenstein","en":"Liechtenstein","ciudad":"","tz":"Europe/Vaduz","lat":47.1},
  {"code":"lt","nombre":"Lituania","en":"Lithuania","ciudad":"","tz":"Europe/Vilnius","lat":54.7},
  {"code":"lu","nombre":"Luxemburgo","en":"Luxembourg","ciudad":"","tz":"Europe/Luxembourg","lat":49.6},
  {"code":"mk","nombre":"Macedonia del Norte","en":"North Macedonia","ciudad":"","tz":"Europe/Skopje","lat":42},
  {"code":"mg","nombre":"Madagascar","en":"Madagascar","ciudad":"","tz":"Indian/Antananarivo","lat":-18.9},
  {"code":"my","nombre":"Malasia","en":"Malaysia","ciudad":"","tz":"Asia/Kuala_Lumpur","lat":3.2},
  {"code":"mw","nombre":"Malaui","en":"Malawi","ciudad":"","tz":"Africa/Blantyre","lat":-15.8},
  {"code":"mv","nombre":"Maldivas","en":"Maldives","ciudad":"","tz":"Indian/Maldives","lat":4.2},
  {"code":"ml","nombre":"Mali","en":"Mali","ciudad":"","tz":"Africa/Bamako","lat":12.7},
  {"code":"mt","nombre":"Malta","en":"Malta","ciudad":"","tz":"Europe/Malta","lat":35.9},
  {"code":"ma","nombre":"Marruecos","en":"Morocco","ciudad":"","tz":"Africa/Casablanca","lat":33.6},
  {"code":"mu","nombre":"Mauricio","en":"Mauritius","ciudad":"","tz":"Indian/Mauritius","lat":-20.2},
  {"code":"mr","nombre":"Mauritania","en":"Mauritania","ciudad":"","tz":"Africa/Nouakchott","lat":18.1},
  {"code":"mx","nombre":"México","en":"Mexico","ciudad":"Ciudad de México","tz":"America/Mexico_City","lat":19.4,"mapa":1},
  {"code":"fm","nombre":"Micronesia","en":"Micronesia","ciudad":"Palikir","tz":"Pacific/Pohnpei","lat":7},
  {"code":"md","nombre":"Moldavia","en":"Moldova","ciudad":"","tz":"Europe/Chisinau","lat":47},
  {"code":"mc","nombre":"Mónaco","en":"Monaco","ciudad":"","tz":"Europe/Monaco","lat":43.7},
  {"code":"mn","nombre":"Mongolia","en":"Mongolia","ciudad":"Ulán Bator","tz":"Asia/Ulaanbaatar","lat":47.9},
  {"code":"me","nombre":"Montenegro","en":"Montenegro","ciudad":"","tz":"Europe/Podgorica","lat":42.4},
  {"code":"mz","nombre":"Mozambique","en":"Mozambique","ciudad":"","tz":"Africa/Maputo","lat":-26},
  {"code":"mm","nombre":"Myanmar","en":"Myanmar","ciudad":"","tz":"Asia/Yangon","lat":16.8},
  {"code":"na","nombre":"Namibia","en":"Namibia","ciudad":"","tz":"Africa/Windhoek","lat":-22.6},
  {"code":"nr","nombre":"Nauru","en":"Nauru","ciudad":"","tz":"Pacific/Nauru","lat":-0.5},
  {"code":"np","nombre":"Nepal","en":"Nepal","ciudad":"","tz":"Asia/Kathmandu","lat":27.7,"nota":"Su hora va 45 minutos corrida","mapa":1},
  {"code":"ni","nombre":"Nicaragua","en":"Nicaragua","ciudad":"","tz":"America/Managua","lat":12.2},
  {"code":"ne","nombre":"Níger","en":"Niger","ciudad":"","tz":"Africa/Niamey","lat":13.5},
  {"code":"ng","nombre":"Nigeria","en":"Nigeria","ciudad":"","tz":"Africa/Lagos","lat":6.5,"mapa":1},
  {"code":"no","nombre":"Noruega","en":"Norway","ciudad":"","tz":"Europe/Oslo","lat":59.9},
  {"code":"nz","nombre":"Nueva Zelanda","en":"New Zealand","ciudad":"Auckland y Wellington","tz":"Pacific/Auckland","lat":-36.9,"mapa":1},
  {"code":"om","nombre":"Omán","en":"Oman","ciudad":"","tz":"Asia/Muscat","lat":23.6},
  {"code":"nl","nombre":"Países Bajos","en":"Netherlands","ciudad":"","tz":"Europe/Amsterdam","lat":52.4},
  {"code":"pk","nombre":"Pakistán","en":"Pakistan","ciudad":"","tz":"Asia/Karachi","lat":24.9},
  {"code":"pw","nombre":"Palaos","en":"Palau","ciudad":"","tz":"Pacific/Palau","lat":7.3},
  {"code":"ps","nombre":"Palestina","en":"Palestine","ciudad":"","tz":"Asia/Hebron","lat":31.5},
  {"code":"pa","nombre":"Panamá","en":"Panama","ciudad":"","tz":"America/Panama","lat":9},
  {"code":"pg","nombre":"Papúa Nueva Guinea","en":"Papua New Guinea","ciudad":"Port Moresby","tz":"Pacific/Port_Moresby","lat":-9.5},
  {"code":"py","nombre":"Paraguay","en":"Paraguay","ciudad":"","tz":"America/Asuncion","lat":-25.3},
  {"code":"pe","nombre":"Perú","en":"Peru","ciudad":"","tz":"America/Lima","lat":-12.1},
  {"code":"pl","nombre":"Polonia","en":"Poland","ciudad":"","tz":"Europe/Warsaw","lat":52.3},
  {"code":"pt","nombre":"Portugal","en":"Portugal","ciudad":"Lisboa","tz":"Europe/Lisbon","lat":38.7},
  {"code":"gb","nombre":"Reino Unido","en":"United Kingdom","ciudad":"","tz":"Europe/London","lat":51.5,"mapa":1},
  {"code":"cf","nombre":"República Centroafricana","en":"Central African Republic","ciudad":"","tz":"Africa/Bangui","lat":4.4},
  {"code":"cg","nombre":"República del Congo","en":"Republic of the Congo","ciudad":"","tz":"Africa/Brazzaville","lat":-4.3},
  {"code":"cd","nombre":"República Democrática del Congo","en":"DR Congo","ciudad":"Kinsasa","tz":"Africa/Kinshasa","lat":-4.3},
  {"code":"do","nombre":"República Dominicana","en":"Dominican Republic","ciudad":"","tz":"America/Santo_Domingo","lat":18.5},
  {"code":"rw","nombre":"Ruanda","en":"Rwanda","ciudad":"","tz":"Africa/Kigali","lat":-1.9},
  {"code":"ro","nombre":"Rumanía","en":"Romania","ciudad":"","tz":"Europe/Bucharest","lat":44.4},
  {"code":"ru","nombre":"Rusia","en":"Russia","ciudad":"Moscú","tz":"Europe/Moscow","lat":55.8,"mapa":1},
  {"code":"ws","nombre":"Samoa","en":"Samoa","ciudad":"","tz":"Pacific/Apia","lat":-13.8,"mapa":1},
  {"code":"as","nombre":"Samoa Americana","en":"American Samoa","ciudad":"","tz":"Pacific/Pago_Pago","lat":-14.3,"nota":"De los últimos lugares habitados en llegar","mapa":1},
  {"code":"kn","nombre":"San Cristóbal y Nieves","en":"Saint Kitts and Nevis","ciudad":"","tz":"America/St_Kitts","lat":17.3},
  {"code":"sm","nombre":"San Marino","en":"San Marino","ciudad":"","tz":"Europe/San_Marino","lat":43.9},
  {"code":"vc","nombre":"San Vicente y las Granadinas","en":"Saint Vincent and the Grenadines","ciudad":"","tz":"America/St_Vincent","lat":13.2},
  {"code":"lc","nombre":"Santa Lucía","en":"Saint Lucia","ciudad":"","tz":"America/St_Lucia","lat":14},
  {"code":"st","nombre":"Santo Tomé y Príncipe","en":"São Tomé and Príncipe","ciudad":"","tz":"Africa/Sao_Tome","lat":0.3},
  {"code":"sn","nombre":"Senegal","en":"Senegal","ciudad":"","tz":"Africa/Dakar","lat":14.7},
  {"code":"rs","nombre":"Serbia","en":"Serbia","ciudad":"","tz":"Europe/Belgrade","lat":44.8},
  {"code":"sc","nombre":"Seychelles","en":"Seychelles","ciudad":"","tz":"Indian/Mahe","lat":-4.7},
  {"code":"sl","nombre":"Sierra Leona","en":"Sierra Leone","ciudad":"","tz":"Africa/Freetown","lat":8.5},
  {"code":"sg","nombre":"Singapur","en":"Singapore","ciudad":"","tz":"Asia/Singapore","lat":1.3},
  {"code":"sy","nombre":"Siria","en":"Syria","ciudad":"","tz":"Asia/Damascus","lat":33.5},
  {"code":"so","nombre":"Somalia","en":"Somalia","ciudad":"","tz":"Africa/Mogadishu","lat":2.1},
  {"code":"lk","nombre":"Sri Lanka","en":"Sri Lanka","ciudad":"","tz":"Asia/Colombo","lat":6.9},
  {"code":"za","nombre":"Sudáfrica","en":"South Africa","ciudad":"","tz":"Africa/Johannesburg","lat":-26.3,"mapa":1},
  {"code":"sd","nombre":"Sudán","en":"Sudan","ciudad":"","tz":"Africa/Khartoum","lat":15.6},
  {"code":"ss","nombre":"Sudán del Sur","en":"South Sudan","ciudad":"","tz":"Africa/Juba","lat":4.8},
  {"code":"se","nombre":"Suecia","en":"Sweden","ciudad":"","tz":"Europe/Stockholm","lat":59.3},
  {"code":"ch","nombre":"Suiza","en":"Switzerland","ciudad":"","tz":"Europe/Zurich","lat":47.4},
  {"code":"sr","nombre":"Surinam","en":"Suriname","ciudad":"","tz":"America/Paramaribo","lat":5.8},
  {"code":"th","nombre":"Tailandia","en":"Thailand","ciudad":"","tz":"Asia/Bangkok","lat":13.8},
  {"code":"tw","nombre":"Taiwán","en":"Taiwan","ciudad":"","tz":"Asia/Taipei","lat":25.1},
  {"code":"tz","nombre":"Tanzania","en":"Tanzania","ciudad":"","tz":"Africa/Dar_es_Salaam","lat":-6.8},
  {"code":"tj","nombre":"Tayikistán","en":"Tajikistan","ciudad":"","tz":"Asia/Dushanbe","lat":38.6},
  {"code":"tl","nombre":"Timor Oriental","en":"Timor-Leste","ciudad":"","tz":"Asia/Dili","lat":-8.6},
  {"code":"tg","nombre":"Togo","en":"Togo","ciudad":"","tz":"Africa/Lome","lat":6.1},
  {"code":"to","nombre":"Tonga","en":"Tonga","ciudad":"","tz":"Pacific/Tongatapu","lat":-21.1},
  {"code":"tt","nombre":"Trinidad y Tobago","en":"Trinidad and Tobago","ciudad":"","tz":"America/Port_of_Spain","lat":10.7},
  {"code":"tn","nombre":"Túnez","en":"Tunisia","ciudad":"","tz":"Africa/Tunis","lat":36.8},
  {"code":"tm","nombre":"Turkmenistán","en":"Turkmenistan","ciudad":"","tz":"Asia/Ashgabat","lat":38},
  {"code":"tr","nombre":"Turquía","en":"Türkiye","ciudad":"","tz":"Europe/Istanbul","lat":41},
  {"code":"tv","nombre":"Tuvalu","en":"Tuvalu","ciudad":"","tz":"Pacific/Funafuti","lat":-8.5},
  {"code":"ua","nombre":"Ucrania","en":"Ukraine","ciudad":"Kiev","tz":"Europe/Kyiv","lat":50.4},
  {"code":"ug","nombre":"Uganda","en":"Uganda","ciudad":"","tz":"Africa/Kampala","lat":0.3},
  {"code":"uy","nombre":"Uruguay","en":"Uruguay","ciudad":"","tz":"America/Montevideo","lat":-34.9},
  {"code":"uz","nombre":"Uzbekistán","en":"Uzbekistan","ciudad":"","tz":"Asia/Tashkent","lat":41.3},
  {"code":"vu","nombre":"Vanuatu","en":"Vanuatu","ciudad":"","tz":"Pacific/Efate","lat":-17.7},
  {"code":"va","nombre":"Vaticano","en":"Vatican City","ciudad":"","tz":"Europe/Vatican","lat":41.9},
  {"code":"ve","nombre":"Venezuela","en":"Venezuela","ciudad":"","tz":"America/Caracas","lat":10.5},
  {"code":"vn","nombre":"Vietnam","en":"Vietnam","ciudad":"","tz":"Asia/Ho_Chi_Minh","lat":10.8},
  {"code":"ye","nombre":"Yemen","en":"Yemen","ciudad":"","tz":"Asia/Aden","lat":12.8},
  {"code":"dj","nombre":"Yibuti","en":"Djibouti","ciudad":"","tz":"Africa/Djibouti","lat":11.6},
  {"code":"zm","nombre":"Zambia","en":"Zambia","ciudad":"","tz":"Africa/Lusaka","lat":-15.4},
  {"code":"zw","nombre":"Zimbabue","en":"Zimbabwe","ciudad":"","tz":"Africa/Harare","lat":-17.8}
];

// Un festejo por región. Cada dato tiene su fuente.
window.FESTEJOS = [
  {
    region: "Oceanía",
    titulo: "Fuegos sobre el puerto de Sídney",
    texto: "Sídney tiene dos shows de fuegos artificiales sobre la bahía: uno a las 9 de la noche y el grande a la medianoche. Junta a más de un millón de personas alrededor del puerto.",
    fuente: "City of Sydney",
    url: "https://news.cityofsydney.nsw.gov.au/articles/what-you-need-to-know-about-sydney-new-years-eve"
  },
  {
    region: "Asia oriental",
    titulo: "108 campanadas en Japón",
    texto: "La noche del 31, los templos budistas tocan su campana 108 veces (joya no kane). Una explicación habitual: son los 108 deseos terrenales que hay que dejar atrás.",
    fuente: "Wikipedia: Joya no Kane",
    url: "https://en.wikipedia.org/wiki/Joya_no_Kane"
  },
  {
    region: "Asia oriental",
    titulo: "China festeja dos veces",
    texto: "El 1 de enero es feriado, pero el festejo grande es el Año Nuevo lunar. En 2027 cae el 6 de febrero y arranca el año de la Cabra.",
    fuente: "Wayne State University",
    url: "https://events.wayne.edu/2027/02/06/chinese-new-year-lunar-new-year-spring-festival-100007"
  },
  {
    region: "Sudeste asiático",
    titulo: "Doce frutas redondas en Filipinas",
    texto: "En la cena de medianoche (Media Noche) se ponen 12 frutas redondas, una por mes, porque parecen monedas. Se usa ropa con lunares y los chicos saltan a las 12 para crecer.",
    fuente: "Western Union",
    url: "https://www.westernunion.com/blog/en/philippines-new-year-traditions/"
  },
  {
    region: "Asia central y Medio Oriente",
    titulo: "Irán y el Nowruz",
    texto: "Más de 300 millones de personas empiezan el año con el Nowruz, que cae en el equinoccio de primavera del hemisferio norte (cerca del 21 de marzo). Se celebra hace más de 3.000 años.",
    fuente: "Naciones Unidas",
    url: "https://www.un.org/en/observances/international-nowruz-day"
  },
  {
    region: "Europa del Este",
    titulo: "Las campanas del Kremlin",
    texto: "En Rusia es la fiesta más grande del año. En Moscú la gente se junta bajo el reloj del Kremlin, Ded Moroz (el Abuelo Frío) trae los regalos y no falta la ensalada Olivier.",
    fuente: "Wikipedia: Novy God",
    url: "https://en.wikipedia.org/wiki/Novy_God"
  },
  {
    region: "Europa",
    titulo: "Las 12 uvas en España",
    texto: "Se come una uva por cada campanada del reloj de la Puerta del Sol, en Madrid. La costumbre se hizo popular en 1909, cuando los viñateros de Alicante tuvieron una cosecha enorme.",
    fuente: "Wikipedia: Twelve Grapes",
    url: "https://en.wikipedia.org/wiki/Twelve_Grapes"
  },
  {
    region: "Europa",
    titulo: "Saltar de la silla en Dinamarca",
    texto: "Los daneses se suben a una silla antes de las 12 y saltan al año nuevo justo con la medianoche. Dicen que olvidarse de saltar trae mala suerte.",
    fuente: "VisitDenmark",
    url: "https://www.visitdenmark.com/node/1955"
  },
  {
    region: "Europa",
    titulo: "El primer pie en Escocia",
    texto: "En Hogmanay importa quién cruza primero la puerta después de las 12 (first-footing). Llega con regalos como carbón, sal, shortbread o whisky, y con las manos vacías da mala suerte.",
    fuente: "Wikipedia: First-foot",
    url: "https://en.wikipedia.org/wiki/First-foot"
  },
  {
    region: "África",
    titulo: "Etiopía vive en otro calendario",
    texto: "El año nuevo etíope, Enkutatash, es el 11 de septiembre (el 12 en años bisiestos). Su calendario va unos siete años y ocho meses atrás del que usamos acá.",
    fuente: "Office Holidays",
    url: "https://www.officeholidays.com/holidays/ethiopia/ethiopian-new-year"
  },
  {
    region: "Sudamérica",
    titulo: "Blanco y siete olas en Brasil",
    texto: "En la playa se va de blanco y se saltan siete olas pidiendo un deseo en cada una. Las dos costumbres vienen de las religiones afrobrasileñas y del culto a Iemanjá.",
    fuente: "Correio Braziliense / BBC Brasil",
    url: "https://www.correiobraziliense.com.br/mundo/2024/12/7023509-a-origem-dos-rituais-de-reveillon-do-brasil.html"
  },
  {
    region: "Sudamérica",
    titulo: "Valija, lentejas y amarillo en Colombia",
    texto: "Se da la vuelta a la cuadra con una valija para viajar, se llevan lentejas en el bolsillo para la plata, se usa ropa interior amarilla y se quema un muñeco: el Año Viejo.",
    fuente: "El Tiempo",
    url: "https://www.eltiempo.com/historias-el-tiempo/agueros-para-el-31-de-diciembre-en-colombia-642194"
  },
  {
    region: "Sudamérica",
    titulo: "Lluvia de papelitos en Buenos Aires",
    texto: "A fin de año, desde las oficinas del centro porteño se tiran papeles por la ventana y las calles quedan cubiertas. La Ciudad pide hace años que se reciclen en vez de tirarlos.",
    fuente: "Infobae",
    url: "https://www.infobae.com/2012/12/28/688826-la-ciudad-contra-la-costumbre-tirar-papelitos-el-centro/"
  },
  {
    region: "Norteamérica",
    titulo: "La bola de Times Square",
    texto: "En Nueva York, una bola luminosa baja sobre Times Square durante el último minuto del año. Se hace desde 1907 y solo se suspendió en 1942 y 1943, por la guerra.",
    fuente: "Smithsonian Magazine",
    url: "https://www.smithsonianmag.com/smart-news/the-first-ever-times-square-ball-drop-was-held-atop-the-new-york-times-headquarters-on-this-day-in-1907-starting-a-cherished-tradition-180985753/"
  }
];

window.CURIOSIDADES = [
  {
    titulo: "Kiribati movió el mapa",
    texto: "A fines de 1994 corrió la línea de cambio de fecha para que todo el país quedara en el mismo día. Así Kiritimati pasó a UTC+14 y se volvió el primer lugar en recibir el año.",
    fuente: "Wikipedia: Time in Kiribati",
    url: "https://en.wikipedia.org/wiki/Time_in_Kiribati"
  },
  {
    titulo: "Samoa se salteó un día",
    texto: "En 2011 pasó del jueves 29 de diciembre al sábado 31: el viernes 30 no existió. Lo hizo para quedar en el mismo día que Australia y Nueva Zelanda.",
    fuente: "Wikipedia: Time in Samoa",
    url: "https://en.wikipedia.org/wiki/Time_in_Samoa"
  },
  {
    titulo: "Vecinas con un día de diferencia",
    texto: "Samoa y Samoa Americana comparten el mismo grupo de islas, pero Samoa recibe el año entre los primeros y Samoa Americana entre los últimos: 24 horas después.",
    calculo: true
  },
  {
    titulo: "Media hora y cuarto de hora",
    texto: "No todos los países corren la hora de a una. India va con media hora (UTC+5:30), Irán también (UTC+3:30) y Nepal con 45 minutos (UTC+5:45).",
    calculo: true
  }
];

// Versión en inglés, en el mismo orden que FESTEJOS y CURIOSIDADES.
window.FESTEJOS_EN = [
  { region: "Oceania", titulo: "Fireworks over Sydney Harbour", texto: "Sydney puts on two fireworks shows over the harbour: one at 9 pm and the big one at midnight. More than a million people gather around the harbour." },
  { region: "East Asia", titulo: "108 bell strikes in Japan", texto: "On the night of the 31st, Buddhist temples ring their bell 108 times (joya no kane). A common explanation: they stand for the 108 earthly desires to leave behind." },
  { region: "East Asia", titulo: "China celebrates twice", texto: "January 1 is a holiday, but the big celebration is Lunar New Year. In 2027 it falls on February 6 and starts the Year of the Goat." },
  { region: "Southeast Asia", titulo: "Twelve round fruits in the Philippines", texto: "At the midnight dinner (Media Noche) families set out 12 round fruits, one per month, because they look like coins. People wear polka dots and kids jump at midnight to grow taller." },
  { region: "Central Asia and Middle East", titulo: "Iran and Nowruz", texto: "More than 300 million people start the year with Nowruz, which falls on the northern spring equinox (around March 21). It has been celebrated for over 3,000 years." },
  { region: "Eastern Europe", titulo: "The Kremlin chimes", texto: "In Russia it is the biggest holiday of the year. In Moscow people gather under the Kremlin clock, Ded Moroz (Grandfather Frost) brings the presents and Olivier salad is a must." },
  { region: "Europe", titulo: "12 grapes in Spain", texto: "People eat one grape for each chime of the Puerta del Sol clock in Madrid. The custom took off in 1909, when grape growers in Alicante had a huge harvest." },
  { region: "Europe", titulo: "Jumping off chairs in Denmark", texto: "Danes stand on a chair before midnight and jump into the new year as the clock strikes twelve. Forgetting to jump is said to bring bad luck." },
  { region: "Europe", titulo: "First-footing in Scotland", texto: "At Hogmanay it matters who crosses the threshold first after midnight. The first-foot brings gifts like coal, salt, shortbread or whisky, and arriving empty-handed is bad luck." },
  { region: "Africa", titulo: "Ethiopia lives on another calendar", texto: "The Ethiopian New Year, Enkutatash, is on September 11 (September 12 in leap years). Its calendar runs about seven years and eight months behind the one most of the world uses." },
  { region: "South America", titulo: "White clothes and seven waves in Brazil", texto: "On the beach people wear white and jump seven waves, making a wish with each one. Both customs come from Afro-Brazilian religions and the worship of Iemanjá." },
  { region: "South America", titulo: "Suitcases, lentils and yellow in Colombia", texto: "People walk around the block with a suitcase to travel, carry lentils in their pockets for money, wear yellow underwear and burn a straw doll: the Old Year." },
  { region: "South America", titulo: "Paper rain in Buenos Aires", texto: "At year's end, office workers in downtown Buenos Aires throw paper out of their windows and the streets end up covered. The city has asked for years that it be recycled instead." },
  { region: "North America", titulo: "The Times Square ball", texto: "In New York, a lit ball descends over Times Square during the last minute of the year. It has happened since 1907 and was only suspended in 1942 and 1943, during the war." }
];

window.CURIOSIDADES_EN = [
  { titulo: "Kiribati moved the map", texto: "In late 1994 it shifted the International Date Line so the whole country would share the same day. That put Kiritimati at UTC+14, the first place to ring in the year." },
  { titulo: "Samoa skipped a day", texto: "In 2011 it went from Thursday, December 29 straight to Saturday the 31st: Friday the 30th never happened. It did so to share the same day as Australia and New Zealand." },
  { titulo: "Neighbors a day apart", texto: "Samoa and American Samoa share the same island group, but Samoa is among the first to ring in the year and American Samoa among the last: 24 hours later." },
  { titulo: "Half hours and quarter hours", texto: "Not every country moves its clock in whole hours. India runs half an hour off (UTC+5:30), so does Iran (UTC+3:30), and Nepal 45 minutes (UTC+5:45)." }
];

// Notas y ciudades en inglés, por código de país o por nombre de ciudad.
window.NOTAS_EN = {
  ki: "The first to ring in the year. Its capital, Tarawa, gets there 2 hours later",
  cn: "Its big celebration is Lunar New Year",
  np: "Its clock runs 45 minutes off",
  ir: "Its own new year is in March",
  et: "Its own new year is in September",
  as: "One of the last inhabited places to get there",
  in: "Its clock runs half an hour off"
};
window.CIUDADES_EN = {
  "Sídney y Canberra": "Sydney and Canberra", "Brasilia, São Paulo y Río": "Brasília, São Paulo and Rio",
  "Ottawa y Toronto": "Ottawa and Toronto", "Pekín": "Beijing", "Kinsasa": "Kinshasa", "Yakarta": "Jakarta",
  "Astaná": "Astana", "Ciudad de México": "Mexico City", "Ulán Bator": "Ulaanbaatar",
  "Auckland y Wellington": "Auckland and Wellington", "Lisboa": "Lisbon", "Moscú": "Moscow", "Kiev": "Kyiv",
  "Washington y Nueva York": "Washington and New York", "Los Ángeles": "Los Angeles", "Hawái": "Hawaii"
};

// Fotos de Wikimedia Commons, en el mismo orden que FESTEJOS y CURIOSIDADES (null = sin foto).
// Cada una con su autor y licencia, como piden las licencias Creative Commons.
(() => {
  const T = "https://thumb.wikimedia.org/wikipedia/commons/thumb/";
  const C = "https://commons.wikimedia.org/wiki/File:";
  const f = (src, archivo, autor, lic) => ({ src, pagina: C + archivo, autor, lic });
  window.FOTOS_FESTEJOS = [
    f(T + "3/35/Sydney_habour_bridge_%26_opera_house_fireworks_new_year_eve_2008.jpg/960px-Sydney_habour_bridge_%26_opera_house_fireworks_new_year_eve_2008.jpg", "Sydney_habour_bridge_%26_opera_house_fireworks_new_year_eve_2008.jpg", "Linh_rOm", "CC BY 2.0"),
    f(T + "2/25/Betsuin_Joya_no_Kane_December_2022.jpg/960px-Betsuin_Joya_no_Kane_December_2022.jpg", "Betsuin_Joya_no_Kane_December_2022.jpg", "AdJHu", "CC BY-SA 4.0"),
    f("https://upload.wikimedia.org/wikipedia/commons/5/55/Red_lanterns%2C_Spring_Festival%2C_Ditan_Park_Beijing.JPG", "Red_lanterns,_Spring_Festival,_Ditan_Park_Beijing.JPG", "Paul Louis", "CC BY-SA 3.0"),
    null,
    f(T + "7/70/HaftSin-Iran.jpg/960px-HaftSin-Iran.jpg", "HaftSin-Iran.jpg", "Babak Habibi", "Dominio público"),
    f(T + "2/26/Spasskaya_Tower_clock.jpg/960px-Spasskaya_Tower_clock.jpg", "Spasskaya_Tower_clock.jpg", "Michael Bridgen", "CC BY-SA 2.0"),
    f(T + "f/fb/Doce_uvas_de_Nochevieja.jpg/960px-Doce_uvas_de_Nochevieja.jpg", "Doce_uvas_de_Nochevieja.jpg", "Lobo", "Dominio público"),
    f(T + "5/5b/CopenhagenNYE.jpg/960px-CopenhagenNYE.jpg", "CopenhagenNYE.jpg", "Stig Nygaard", "CC BY 2.0"),
    f(T + "4/4b/Edinburgh_Hogmanay_2013-14.JPG/960px-Edinburgh_Hogmanay_2013-14.JPG", "Edinburgh_Hogmanay_2013-14.JPG", "Northmetpit", "CC BY-SA 3.0"),
    f(T + "0/05/Ethiopian_New_Year.jpg/960px-Ethiopian_New_Year.jpg", "Ethiopian_New_Year.jpg", "Nati Tad", "CC BY-SA 4.0"),
    f(T + "b/b9/Fireworks_in_Rio_de_Janeiro_-_Copacabana_-_Brazil_-_2012.JPG/960px-Fireworks_in_Rio_de_Janeiro_-_Copacabana_-_Brazil_-_2012.JPG", "Fireworks_in_Rio_de_Janeiro_-_Copacabana_-_Brazil_-_2012.JPG", "Alex Rio Brazil", "CC BY-SA 3.0"),
    f(T + "5/51/Monigotes_de_fin_de_a%C3%B1o_en_Cuenca%2C_Ecuador.jpg/960px-Monigotes_de_fin_de_a%C3%B1o_en_Cuenca%2C_Ecuador.jpg", "Monigotes_de_fin_de_a%C3%B1o_en_Cuenca,_Ecuador.jpg", "Martin.vascovinueza", "CC BY-SA 4.0"),
    f(T + "6/6f/Fin_de_a%C3%B1o_-_Tira_de_papelitos.jpg/960px-Fin_de_a%C3%B1o_-_Tira_de_papelitos.jpg", "Fin_de_a%C3%B1o_-_Tira_de_papelitos.jpg", "Banfield", "CC BY-SA 2.5 AR"),
    f(T + "4/42/Times_Square_New_Year%27s_Eve_Ball_2009.jpg/960px-Times_Square_New_Year%27s_Eve_Ball_2009.jpg", "Times_Square_New_Year%27s_Eve_Ball_2009.jpg", "SimonPix", "CC BY 2.0")
  ];
  // La foto de Colombia es de monigotes en Cuenca, Ecuador: el crédito lo aclara.
  window.FOTOS_FESTEJOS[11].lugar = { es: "Cuenca, Ecuador", en: "Cuenca, Ecuador" };
  window.FOTOS_CURIOSIDADES = [
    f(T + "1/10/Kiritimati_or_Christmas_Island_%2814190109048%29.jpg/960px-Kiritimati_or_Christmas_Island_%2814190109048%29.jpg", "Kiritimati_or_Christmas_Island_(14190109048).jpg", "Calvin Smith", "CC BY 2.0"),
    null,
    f(T + "a/a6/PagoPago_Harbor_NPS.jpg/960px-PagoPago_Harbor_NPS.jpg", "PagoPago_Harbor_NPS.jpg", "Tavita Togia, NPS", "Dominio público"),
    f(T + "8/8d/Ghanta_Ghar_Kathmandu_%28Clock_Tower%29.jpg/960px-Ghanta_Ghar_Kathmandu_%28Clock_Tower%29.jpg", "Ghanta_Ghar_Kathmandu_(Clock_Tower).jpg", "shansubba", "CC BY-SA 4.0")
  ];
  window.FOTOS_CURIOSIDADES[2].lugar = { es: "Pago Pago, Samoa Americana", en: "Pago Pago, American Samoa" };
  window.FOTOS_CURIOSIDADES[3].lugar = { es: "Katmandú, Nepal", en: "Kathmandu, Nepal" };
})();

// China: la fecha del Año Nuevo lunar cambia cada año. Solo 2027 tiene la fecha cargada;
// para otros años se muestra un texto general (agregá el año nuevo acá con su fuente).
if (window.ANIO !== 2027) {
  window.FESTEJOS[2] = { ...window.FESTEJOS[2],
    texto: "El 1 de enero es feriado, pero el festejo grande es el Año Nuevo lunar, que cae entre el 21 de enero y el 20 de febrero según el año.",
    fuente: "Wikipedia: Chinese New Year",
    url: "https://en.wikipedia.org/wiki/Chinese_New_Year" };
  window.FESTEJOS_EN[2] = { ...window.FESTEJOS_EN[2],
    texto: "January 1 is a holiday, but the big celebration is Lunar New Year, which falls between January 21 and February 20 depending on the year." };
}

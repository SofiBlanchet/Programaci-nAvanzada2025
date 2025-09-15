const router = {
    modelo: "RTX2000",
    marca: "TP-Link",
    puertos: 4,
    velocidad: 1000, 
    soportaWifi: true
};

const dispositivoss = [
    {
        tipo: "Router",
        marca: "TP-Link",
        modelo: "RTX2000",
        precio: 4500
    },
    {
        tipo: "Switch",
        marca: "Cisco",
        modelo: "SG200",
        precio: 7000
    },
    {
        tipo: "Firewall",
        marca: "Cisco",
        modelo: "ASA5506",
        precio: 12000
    },
    {
        tipo: "Access Point",
        marca: "Ubiquiti",
        modelo: "UniFi AC Lite",
        precio: 3500
    },
    {
        tipo: "Router",
        marca: "D-Link",
        modelo: "DIR-842",
        precio: 4200
    }
];

const dispositivosCisco = dispositivoss.filter(dispositivo => dispositivo.marca === "Cisco");
console.log(dispositivosCisco);

const servidores = [
    { nombre: "Servidor1", ip: "192.168.1.10" },
    { nombre: "Servidor2", ip: "192.168.1.20" },
    { nombre: "Servidor3", ip: "192.168.1.30" },
    { nombre: "Servidor4", ip: "192.168.1.40" },
    { nombre: "Servidor5", ip: "192.168.1.50" }
];

const direccionesIP=servidores.map(servidor=>servidor.ip);
console.log(direccionesIP);

const paquetesDatos= [
    {id:1, origen: "192.168.1.10", destino: "192.168.1.20", tamaño: 100, prioridad: 3},
    {id:2, origen: "192.168.1.20", destino: "192.168.1.30", tamaño: 200, prioridad: 2},
    {id:3, origen: "192.168.1.30", destino: "192.168.1.40", tamaño: 300, prioridad: 1},
    {id:4, origen: "192.168.1.40", destino: "192.168.1.50", tamaño: 400, prioridad: 3},
    {id:5, origen: "192.168.1.50", destino: "192.168.1.10", tamaño: 500, prioridad: 2}
]

const paquetesFiltrados = paquetesDatos
    .filter(paquete => paquete.tamaño > 1000)   
    .sort((a, b) => b.prioridad - a.prioridad); 

console.log(paquetesFiltrados);

const traficoPorHora = {
    "08:00": 500,
    "09:00": 1200,
    "10:00": 800,
    "11:00": 1500,
    "12:00": 700
};
const totalDatos = Object.values(traficoPorHora).reduce((acum, valor) => acum + valor, 0);
console.log("Total de datos:", totalDatos);

const horaMayor = Object.entries(traficoPorHora).reduce((max, [hora, valor]) => {
    return valor > max.valor ? {hora, valor} : max;
}, {hora: null, valor: -Infinity});

console.log("Hora con mayor tráfico:", horaMayor.hora, "con", horaMayor.valor, "bytes");

const conexiones= [
    {id:1, origen:"192.168.1.5", destino:"192.168.1.10",protocolo:"TCP"},
    {id:2, origen:"192.168.1.10", destino:"192.168.1.5",protocolo:"TCP"},
    {id:3, origen:"192.168.1.5", destino:"192.168.1.10",protocolo:"UDP"},
    {id:4, origen:"192.168.1.10", destino:"192.168.1.5",protocolo:"UDP"},
    {id:5, origen:"192.168.1.5", destino:"192.168.1.10",protocolo:"ICMP"}
]

const conteoPorProtocolo = conexiones.reduce((acc, conexion) => {
    if (acc[conexion.protocolo]) {
        acc[conexion.protocolo] += 1;  
    } else {
        acc[conexion.protocolo] = 1;  
    }
    return acc;
}, {});

console.log(conteoPorProtocolo);

const dispositivos =[
    {id:1, nombre:"PC-Desarrollo", ip: "192.168.1.10",tipo:"Estacion de trabajo"},
    {id:2, nombre:"PC-Contabilidad", ip: "192.168.1.20",tipo:"Servidor"},
    {id:3, nombre:"PC-Ventas", ip: "192.168.1.30",tipo:"Estacion de trabajo"},
    {id:4, nombre:"PC-Marketing", ip: "192.168.1.40",tipo:"Servidor"},
    {id:5, nombre:"PC-Finanzas", ip: "192.168.1.50",tipo:"Estacion de trabajo"}
]

const conexionesActivas = [
    { origen: "192.168.1.10", destino: "192.168.1.20", protocolo: "HTTP", bytes: 8500 },
    { origen: "192.168.1.30", destino: "192.168.1.40", protocolo: "MySQL", bytes: 15000 },
    { origen: "192.168.1.50", destino: "192.168.1.20", protocolo: "FTP", bytes: 5000 }
];

const alertas = conexionesActivas.map(conexion => {
    const origen = dispositivos.find(d => d.ip === conexion.origen);
    const destino = dispositivos.find(d => d.ip === conexion.destino);
    
    const nivel = conexion.bytes > 10000 ? "alto" : "medio";
    
    return {
        dispositivo: origen ? origen.nombre : conexion.origen,
        destino: destino ? destino.nombre : conexion.destino,
        nivel: nivel,
        mensaje: `Tráfico de ${conexion.bytes} bytes vía ${conexion.protocolo} a ${destino ? destino.nombre : conexion.destino}`
    };
});

const alertasAltas = alertas
    .filter(alerta => alerta.nivel === "alto")
    .map(alerta => `ALERTA para ${alerta.dispositivo}: ${alerta.mensaje}`);

console.log(alertasAltas);

const topologiaRed = {
    nodos: [
      { id: "A", tipo: "Router", ubicacion: "Planta 1" },
      { id: "B", tipo: "Switch", ubicacion: "Planta 1" },
      { id: "C", tipo: "Switch", ubicacion: "Planta 2" },
      { id: "D", tipo: "Switch", ubicacion: "Planta 3" },
      { id: "E", tipo: "Router", ubicacion: "Planta 3" }
    ],
    conexiones: [
      { origen: "A", destino: "B", ancho_banda: 1000 },
      { origen: "A", destino: "C", ancho_banda: 1000 },
      { origen: "B", destino: "C", ancho_banda: 100 },
      { origen: "B", destino: "D", ancho_banda: 100 },
      { origen: "C", destino: "D", ancho_banda: 100 },
      { origen: "C", destino: "E", ancho_banda: 1000 },
      { origen: "D", destino: "E", ancho_banda: 1000 }
    ]
  };
  
  const conexionesPorNodo = {};
  topologiaRed.nodos.forEach(nodo => {
    conexionesPorNodo[nodo.id] = 0;
  });
  
  topologiaRed.conexiones.forEach(conexion => {
    conexionesPorNodo[conexion.origen] += 1;
    conexionesPorNodo[conexion.destino] += 1;
  });
  
  const nodosOrdenados = Object.entries(conexionesPorNodo)
    .sort((a, b) => b[1] - a[1]);
  
  const sugerencias = [];
  Object.entries(conexionesPorNodo).forEach(([nodo, cantidad]) => {
    if (cantidad > 2) {
      sugerencias.push(`Nodo ${nodo} tiene ${cantidad} conexiones: considerar aumentar ancho de banda`);
    }
  });
  
  console.log("Conexiones por nodo:", conexionesPorNodo);
  console.log("Nodos ordenados por número de conexiones:", nodosOrdenados);
  console.log("Sugerencias de optimización:", sugerencias);
  
const topologiaRed2 = {   
    nodos: [
      { id: "A", tipo: "Router", ubicacion: "Planta 1" },
      { id: "B", tipo: "Switch", ubicacion: "Planta 1" },
      { id: "C", tipo: "Switch", ubicacion: "Planta 2" },
      { id: "D", tipo: "Switch", ubicacion: "Planta 3" },
      { id: "E", tipo: "Router", ubicacion: "Planta 3" }
    ],
    conexiones: [
      { origen: "A", destino: "B", ancho_banda: 1000 },
      { origen: "A", destino: "C", ancho_banda: 1000 },
      { origen: "B", destino: "C", ancho_banda: 100 },
      { origen: "B", destino: "D", ancho_banda: 100 },
      { origen: "C", destino: "D", ancho_banda: 100 },
      { origen: "C", destino: "E", ancho_banda: 1000 },
      { origen: "D", destino: "E", ancho_banda: 1000 }
    ]
  };
  
  const conexionesPorNodo2 = {};
  topologiaRed.nodos.forEach(nodo => {
    conexionesPorNodo[nodo.id] = 0;
  });
  
  topologiaRed.conexiones.forEach(conexion => {
    conexionesPorNodo[conexion.origen] += 1;
    conexionesPorNodo[conexion.destino] += 1;
  });
  
  const nodosOrdenados2 = Object.entries(conexionesPorNodo)
    .sort((a, b) => b[1] - a[1]);
  
  const sugerencias2 = [];
  Object.entries(conexionesPorNodo).forEach(([nodo, cantidad]) => {
    if (cantidad > 2) {
      sugerencias.push(`Nodo ${nodo} tiene ${cantidad} conexiones: considerar aumentar ancho de banda`);
    }
  });
  
  console.log("Conexiones por nodo:", conexionesPorNodo);
  console.log("Nodos ordenados por número de conexiones:", nodosOrdenados);
  console.log("Sugerencias de optimización:", sugerencias);
  
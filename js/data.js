// Datos de ejemplo: representan lo que una entidad financiera aliada enviaría en una integración futura.
const DATOS = {
  inicial: {
    alertas: [
      { id: 1, monto: 1850, destino: "Cuenta de terceros", fecha: "24/10 09:12", motivo: "Monto mayor al habitual", estado: "pendiente" },
      { id: 2, monto: 420, destino: "Billetera digital", fecha: "22/10 18:40", motivo: "Destinatario nuevo", estado: "resuelta" },
      { id: 3, monto: 960, destino: "Transferencia interbancaria", fecha: "20/10 11:05", motivo: "Horario inusual", estado: "reportada" }
    ],
    cola: [
      { id: 1, caso: "Caso 1042: transferencia de S/ 1 850", riesgo: 3, min: 42, am: true, estado: "sin atender" },
      { id: 2, caso: "Caso 1043: pago en comercio nuevo", riesgo: 2, min: 15, estado: "sin atender" },
      { id: 3, caso: "Caso 1044: retiro nocturno", riesgo: 3, min: 7, am: true, estado: "sin atender" }
    ],
    fam: ["Carmen (hija)"],
    umb: 800, vis: "1", pausa: "0",
    consent: false, rol: false, seg: false, nota: "", big: false, hc: false,
    verif: false, notifs: []
  },
  patrones: [
    // Cada patrón: palabras que busca en el mensaje, qué señal es (t), por qué es sospechosa (e) y qué hacer (a)
    { palabras: ["enlace", "link", "http", "www"], t: "Pide abrir un enlace", e: "El banco no envía enlaces para «verificar» tu cuenta.", a: "No abras el enlace y llama al número oficial de tu banco." },
    { palabras: ["código", "codigo", "clave", "token"], t: "Pide un código o una clave", e: "Nunca compartas códigos ni claves, ni siquiera con el banco.", a: "No lo compartas con nadie, ni por llamada ni por mensaje." },
    { palabras: ["urgente", "inmediat", "hoy mismo", "24 horas", "ahora mismo"], t: "Genera urgencia", e: "Quien estafa te presiona para que no pienses ni consultes.", a: "Detente: no actúes hoy y consulta con alguien de confianza." },
    { palabras: ["bloquead", "suspendid", "premio", "ganaste"], t: "Amenaza o promete un premio", e: "Los bancos no avisan bloqueos ni premios por mensaje con enlaces.", a: "No respondas ni entres a ningún enlace; verifica directamente con tu banco." }
  ],
  tips: [
    { t: "El banco nunca te pide tu clave", d: "Ni por llamada, mensaje ni WhatsApp. Si alguien la pide, corta y llama al número oficial." },
    { t: "Desconfía de la urgencia", d: "Si te apuran para actuar hoy mismo, detente. Un banco real te da tiempo." },
    { t: "No compartas códigos", d: "Los códigos de verificación son solo tuyos, aunque quien llame diga ser del banco." },
    { t: "Consultar no es vergüenza", d: "A cualquiera le pueden escribir. Preguntar a alguien de confianza a tiempo evita pérdidas." }
  ],
  tipsF: [
    "Pregunta con calma: «¿Qué recibiste?» en vez de «¿Por qué hiciste eso?».",
    "Evita culpar o decir «te lo dije».",
    "Ofrece acompañarle a llamar al banco.",
    "Respeta lo que decide compartir contigo."
  ],
  plantillas: [
    { t: "Avisar de una alerta", m: "Hola, vi que el banco envió un aviso de seguridad. ¿Lo revisamos juntos con calma?" },
    { t: "Después de un engaño", m: "Gracias por contármelo. Esto le pasa a mucha gente. Vamos a llamar juntos al banco." },
    { t: "Ofrecer ayuda", m: "¿Te parece si te acompaño a revisar tus mensajes esta semana?" }
  ]
};

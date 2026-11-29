const DATOS = {
  inicial: {
    alertas: [
      { id: 1, monto: 1850, destino: "Cuenta de terceros", fecha: "24/10 09:12", motivo: "Monto mayor al habitual", estado: "pendiente" },
      { id: 2, monto: 420, destino: "Billetera digital", fecha: "22/10 18:40", motivo: "Destinatario nuevo", estado: "resuelta" },
      { id: 3, monto: 960, destino: "Transferencia interbancaria", fecha: "20/10 11:05", motivo: "Horario inusual", estado: "reportada" }
    ],
    cola: [
      { id: 1, caso: "Caso 1042: transferencia de S/ 1,850", riesgo: 3, min: 42, am: true, estado: "sin atender" },
      { id: 2, caso: "Caso 1043: pago en comercio nuevo", riesgo: 2, min: 15, estado: "sin atender" },
      { id: 3, caso: "Caso 1044: retiro nocturno", riesgo: 3, min: 7, am: true, estado: "sin atender" }
    ],
    fam: ["Carmen (hija)"],
    umb: 800, vis: "1", pausa: "0",
    consent: false, rol: false, seg: false, nota: "", tam: 0, hc: false, guia: false, vista: "am"
  },
  patrones: [

    { palabras: ["enlace", "link", "http", "www"], t: "Pide abrir un enlace", e: "El banco no envía enlaces para «verificar» tu cuenta.", a: "No abras el enlace y llama al número oficial de tu banco." },
    { palabras: ["código", "codigo", "clave", "token"], t: "Pide un código o una clave", e: "Nunca compartas códigos ni claves, ni siquiera con el banco.", a: "No lo compartas con nadie, ni por llamada ni por mensaje." },
    { palabras: ["urgente", "inmediat", "hoy mismo", "24 horas", "ahora mismo"], t: "Genera urgencia", e: "Quien estafa te presiona para que no pienses ni consultes.", a: "Detente: no actúes hoy y consulta con alguien de confianza." },
    { palabras: ["yape", "plin", "depósito", "deposita"], t: "Pide un pago por billetera digital", e: "Quien estafa pide pagos rápidos que luego son muy difíciles de recuperar.", a: "No envíes dinero: llama antes a tu familiar al número de siempre." },
    { palabras: ["accidente", "estoy en problemas", "hospital", "detenido"], t: "Dice que un familiar está en apuros", e: "Es un engaño frecuente: se hacen pasar por un familiar para pedir dinero.", a: "Cuelga y llama a tu familiar al número que ya conoces." },
    { palabras: ["bloquead", "suspendid", "premio", "ganaste"], t: "Amenaza o promete un premio", e: "Los bancos no avisan bloqueos ni premios por mensaje con enlaces.", a: "No respondas ni entres a ningún enlace; verifica directamente con tu banco." }
  ],
  tips: [
    { t: "El banco nunca te pide tu clave", d: "Ni por llamada, mensaje ni WhatsApp. Si alguien la pide, corta y llama al número oficial." },
    { t: "Desconfía de la urgencia", d: "Si te apuran para actuar hoy mismo, detente. Un banco real te da tiempo." },
    { t: "No compartas códigos", d: "Los códigos de verificación son solo tuyos, aunque quien llame diga ser del banco." },
    { t: "«Hijo en apuros» por WhatsApp", d: "Si un número desconocido dice ser tu familiar y pide dinero, cuelga y llama al número de siempre." },
    { t: "Yape o Plin: solo a quien conoces", d: "Antes de pagar, confirma el nombre que aparece en pantalla. Un pago engañoso puede ser muy difícil de recuperar." },
    { t: "Consultar no es vergüenza", d: "A cualquiera le pueden escribir. Preguntar a alguien de confianza a tiempo evita pérdidas." }
  ],
  ejemplos: [
    { t: "Aviso falso del banco", m: "URGENTE: su cuenta será bloqueada hoy mismo. Ingrese a http://banco-seguro.example para verificar sus datos." },
    { t: "Piden un código", m: "Hola, soy del banco. Para anular un cargo, dime el código que te llegó por mensaje." },
    { t: "Familiar en apuros", m: "Mamá, tuve un accidente y estoy en problemas. Hazme un Yape ahora mismo, te explico luego." },
    { t: "Mensaje normal", m: "Hola abuela, ¿almorzamos el domingo en casa? Llevo el postre." }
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


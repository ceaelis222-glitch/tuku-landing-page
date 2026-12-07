document.addEventListener("DOMContentLoaded", () => {
  // === PANTALLA 1: Estudiantes y recién egresados ===
  const onlyMetCheckbox = document.getElementById("onlyMetReq");
  const blockedJobCard = document.getElementById("blockedJobCard");
  if (onlyMetCheckbox && blockedJobCard) {
    onlyMetCheckbox.addEventListener("change", () => {
      blockedJobCard.style.display = onlyMetCheckbox.checked ? "none" : "block";
    });
  }

  const applyButtons = document.querySelectorAll(".js-apply-btn");
  const statusPill = document.getElementById("systemStatusPill");
  applyButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.textContent = "Postulación confirmada ✓";
      btn.disabled = true;
      if (statusPill) {
        statusPill.textContent = "Postulación registrada ✓";
        statusPill.classList.add("confirmed");
      }
    });
  });

  const aiBox1 = document.getElementById("aiContent1");
  const toggleAi1 = document.getElementById("toggleAi1");
  const editCriteriaBtn = document.getElementById("editCriteriaBtn");
  if (toggleAi1 && aiBox1) {
    toggleAi1.addEventListener("click", () => {
      const hidden = aiBox1.style.display === "none";
      aiBox1.style.display = hidden ? "block" : "none";
      toggleAi1.textContent = hidden ? "Ocultar sugerencia" : "Mostrar sugerencia";
    });
  }
  if (editCriteriaBtn && aiBox1) {
    editCriteriaBtn.addEventListener("click", () => {
      aiBox1.textContent = "Criterios actualizados: priorizando modalidad híbrida/remota y nivel inicial en Datos y TI.";
    });
  }

  // === PANTALLA 2: Profesionales con experiencia ===
  const removeColBtn = document.getElementById("removeOfferBtn");
  const addOfferBtn = document.getElementById("addOfferBtn");
  const secondOfferCells = document.querySelectorAll(".offer-col-2");
  if (removeColBtn && addOfferBtn) {
    removeColBtn.addEventListener("click", () => {
      secondOfferCells.forEach((cell) => (cell.style.display = "none"));
    });
    addOfferBtn.addEventListener("click", () => {
      secondOfferCells.forEach((cell) => (cell.style.display = "table-cell"));
    });
  }

  const aiBox2 = document.getElementById("aiContent2");
  const acceptAi2 = document.getElementById("acceptAi2");
  const discardAi2 = document.getElementById("discardAi2");
  const adjustAi2 = document.getElementById("adjustAi2");
  if (aiBox2 && acceptAi2 && discardAi2 && adjustAi2) {
    acceptAi2.addEventListener("click", () => {
      aiBox2.textContent = "Ruta agregada a tu agenda: Curso 'Power BI para operaciones' programado con recordatorio.";
    });
    discardAi2.addEventListener("click", () => {
      aiBox2.textContent = "Sugerencia descartada. No volveremos a mostrar esta ruta hasta que ajustes tus metas.";
    });
    adjustAi2.addEventListener("click", () => {
      aiBox2.textContent = "Habilidades ajustadas: mostrando oportunidades en Gestión de Proyectos y Logística.";
    });
  }

  // === PANTALLA 3: Accesibilidad, movilidad y privacidad ===
  const largeTextToggle = document.getElementById("largeTextToggle");
  if (largeTextToggle) {
    largeTextToggle.addEventListener("change", () => {
      document.body.classList.toggle("large-text", largeTextToggle.checked);
    });
  }

  const saveStepBtn = document.getElementById("saveStepBtn");
  const stepLabel = document.getElementById("stepLabel");
  const stepSeg2 = document.getElementById("stepSeg2");
  const stepMsg = document.getElementById("stepFeedback");
  if (saveStepBtn && stepLabel && stepSeg2 && stepMsg) {
    saveStepBtn.addEventListener("click", () => {
      stepLabel.textContent = "PASO 2 DE 3";
      stepSeg2.classList.add("done");
      stepMsg.style.display = "block";
      stepMsg.textContent = "Datos guardados sin repetir información. Puedes volver atrás cuando quieras.";
    });
  }

  const cvPrivacyBtn = document.getElementById("cvPrivacyBtn");
  if (cvPrivacyBtn) {
    let shared = false;
    cvPrivacyBtn.addEventListener("click", () => {
      shared = !shared;
      cvPrivacyBtn.textContent = shared
        ? "Visible solo donde postulo · Cambiar"
        : "Solo yo · Compartir";
    });
  }

  const pauseAi3 = document.getElementById("pauseAi3");
  const aiHelpText3 = document.getElementById("aiHelpText3");
  const reviewBeforeSendBtn = document.getElementById("reviewBeforeSendBtn");
  if (pauseAi3 && aiHelpText3) {
    let paused = false;
    pauseAi3.addEventListener("click", () => {
      paused = !paused;
      pauseAi3.textContent = paused ? "Activar ayuda" : "Pausar ayuda";
      aiHelpText3.style.display = paused ? "none" : "block";
    });
  }
  if (reviewBeforeSendBtn && stepMsg) {
    reviewBeforeSendBtn.addEventListener("click", () => {
      stepMsg.style.display = "block";
      stepMsg.textContent = "Vista previa lista: Nombre y correo solo se envían cuando tú confirmas una postulación.";
    });
  }
});

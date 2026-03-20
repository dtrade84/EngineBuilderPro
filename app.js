// ===== STATE =====
let selectedEngine = ENGINES[0].id;
let selectedParts = []; // array of part IDs
let activeFilter = "all";

// ===== INIT =====
document.addEventListener("DOMContentLoaded", () => {
  renderEngines();
  renderParts();
  initFilters();
});

// ===== ENGINES =====
function renderEngines() {
  const grid = document.getElementById("engineGrid");
  grid.innerHTML = ENGINES.map(engine => `
    <div class="engine-card ${engine.id === selectedEngine ? "active" : ""}"
         onclick="selectEngine('${engine.id}')">
      <div class="engine-name">${engine.name}</div>
      <div class="engine-meta">${engine.displacement} · ${engine.baseHP} HP stock</div>
      <div class="engine-type-badge">${engine.type} · ${engine.notes}</div>
    </div>
  `).join("");
}

function selectEngine(id) {
  selectedEngine = id;
  selectedParts = [];
  renderEngines();
  renderParts();
  updateSummary();
  showToast(`Engine: ${ENGINES.find(e => e.id === id).name}`, "info");
}

// ===== FILTERS =====
function initFilters() {
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.dataset.filter;
      renderParts();
    });
  });
}

// ===== PARTS =====
function renderParts() {
  const grid = document.getElementById("partsGrid");
  let parts = PARTS;

  if (activeFilter !== "all") {
    parts = parts.filter(p => p.type === activeFilter);
  }

  if (parts.length === 0) {
    grid.innerHTML = `<div class="empty-parts">NO PARTS IN THIS CATEGORY</div>`;
    return;
  }

  grid.innerHTML = parts.map(part => {
    const isCompatible = part.compatible_engines.includes(selectedEngine) || part.compatible_engines.includes("*");
    const isSelected = selectedParts.includes(part.id);

    return `
      <div class="part-card ${!isCompatible ? "incompatible" : ""} ${isSelected ? "selected" : ""}"
           id="card-${part.id}">
        <div class="part-card-top">
          <div class="part-type-tag">${part.type.toUpperCase()}</div>
          <div class="part-name">${part.name}</div>
          <div class="part-brand">${part.brand}</div>
          <div class="part-specs">
            ${part.specs.map(s => `<span class="spec-tag ${s.highlight ? "highlight" : ""}">${s.label}</span>`).join("")}
            ${part.hp_gain > 0 ? `<span class="spec-tag highlight">+${part.hp_gain} HP est.</span>` : ""}
          </div>
        </div>
        <div class="part-card-bottom">
          <div class="part-price">$${part.price.toLocaleString()}</div>
          ${isCompatible
            ? `<button class="part-add-btn ${isSelected ? "added" : ""}"
                       onclick="togglePart('${part.id}')">${isSelected ? "✓ ADDED" : "+ ADD"}</button>`
            : `<span class="incompat-badge">INCOMPATIBLE</span>`
          }
        </div>
      </div>
    `;
  }).join("");
}

// ===== TOGGLE PART =====
function togglePart(partId) {
  const part = PARTS.find(p => p.id === partId);
  if (!part) return;

  if (selectedParts.includes(partId)) {
    // Remove part
    selectedParts = selectedParts.filter(id => id !== partId);
    showToast(`Removed: ${part.name}`, "error");
  } else {
    // Check for conflicts
    const conflicts = (part.conflicts || []).filter(cid => selectedParts.includes(cid));
    if (conflicts.length > 0) {
      const conflictNames = conflicts.map(cid => PARTS.find(p => p.id === cid)?.name || cid).join(", ");
      showToast(`Conflicts with: ${conflictNames}`, "error");
      return;
    }
    selectedParts.push(partId);
    showToast(`Added: ${part.name}`, "success");
  }

  renderParts();
  updateSummary();
}

// ===== SUMMARY =====
function updateSummary() {
  const summaryDiv = document.getElementById("buildSummary");
  const totalEl = document.getElementById("buildTotal");
  const statParts = document.getElementById("stat-parts");
  const statTotal = document.getElementById("stat-total");
  const hpBar = document.getElementById("hpBar");
  const hpValue = document.getElementById("hpValue");

  if (selectedParts.length === 0) {
    summaryDiv.innerHTML = `<div class="build-summary-empty">No parts added yet.</div>`;
    totalEl.textContent = "$0.00";
    statParts.textContent = "0 Parts Selected";
    statTotal.textContent = "$0.00";
    hpBar.style.width = "0%";
    hpValue.textContent = "0";
    checkWarnings();
    return;
  }

  let total = 0;
  let totalHP = 0;
  summaryDiv.innerHTML = "";

  selectedParts.forEach(id => {
    const part = PARTS.find(p => p.id === id);
    if (!part) return;
    total += part.price;
    totalHP += part.hp_gain || 0;

    const row = document.createElement("div");
    row.className = "build-item";
    row.innerHTML = `
      <div class="build-item-name">${part.name}</div>
      <div class="build-item-price">$${part.price.toLocaleString()}</div>
      <button class="build-item-remove" onclick="togglePart('${id}')" title="Remove">×</button>
    `;
    summaryDiv.appendChild(row);
  });

  totalEl.textContent = `$${total.toLocaleString()}`;
  statParts.textContent = `${selectedParts.length} Part${selectedParts.length !== 1 ? "s" : ""} Selected`;
  statTotal.textContent = `$${total.toLocaleString()}`;

  // HP bar — cap at 500 gain for display
  const hpPct = Math.min((totalHP / 500) * 100, 100);
  hpBar.style.width = hpPct + "%";
  hpValue.textContent = `+${totalHP}`;

  checkWarnings();
}

// ===== WARNINGS =====
function checkWarnings() {
  const warnings = [];

  selectedParts.forEach(id => {
    const part = PARTS.find(p => p.id === id);
    if (!part) return;

    // Check required parts not in build
    (part.requires || []).forEach(reqId => {
      if (!selectedParts.includes(reqId)) {
        const reqPart = PARTS.find(p => p.id === reqId);
        if (reqPart) {
          warnings.push(`"${part.name}" recommends "${reqPart.name}" for safe operation.`);
        }
      }
    });
  });

  // Check for high boost without upgraded fuel
  const hasBoost = selectedParts.some(id => {
    const p = PARTS.find(p => p.id === id);
    return p && p.type === "forced";
  });
  const hasFuel = selectedParts.some(id => {
    const p = PARTS.find(p => p.id === id);
    return p && p.type === "fuel";
  });
  if (hasBoost && !hasFuel) {
    warnings.push("Forced induction detected — consider upgrading fuel injectors to support boost.");
  }

  // Check forced induction without head upgrade on LS
  const hasHeads = selectedParts.some(id => {
    const p = PARTS.find(p => p.id === id);
    return p && p.type === "heads";
  });
  if (hasBoost && !hasHeads && (selectedEngine === "ls3" || selectedEngine === "ls1")) {
    warnings.push("High-boost builds benefit from CNC ported heads for better flow.");
  }

  const warningsPanel = document.getElementById("warningsPanel");
  const warningsList = document.getElementById("warningsList");

  if (warnings.length === 0) {
    warningsPanel.style.display = "none";
    return;
  }

  warningsPanel.style.display = "block";
  warningsList.innerHTML = warnings.map(w => `
    <div class="warning-item">
      <span class="warning-icon">⚠</span>
      <span>${w}</span>
    </div>
  `).join("");
}

// ===== CLEAR BUILD =====
document.getElementById("clearBuild").addEventListener("click", () => {
  selectedParts = [];
  renderParts();
  updateSummary();
  showToast("Build cleared", "info");
});

// ===== TOAST =====
function showToast(message, type = "info") {
  const container = document.getElementById("toastContainer");
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 2800);
}

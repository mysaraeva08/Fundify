// ===== LOAD DATA =====
let tabungList = JSON.parse(localStorage.getItem("tabungList")) || [];

// RENDER FUNCTION
function renderCards() {
  const listEl = document.getElementById("tabungList");
  listEl.innerHTML = "";

  if(tabungList.length === 0){
    listEl.innerHTML = `<p class="empty">Fundify wants you to save one. Go on and add it!</p>`;
    return;
  }

  tabungList.forEach(tabung => {
    const card = document.createElement("div");
    card.className = "tabung-card";

    card.innerHTML = `
      <div class="tabung-info">
        <h2>${tabung.name}</h2>
        <p>RM ${tabung.saved} / RM ${tabung.target}</p>
      </div>
      <button class="delete">❌</button>
    `;

    // click card → detail
    card.addEventListener("click", (e) => {
      if(!e.target.classList.contains("delete")){
        window.location.href = `detail.html?id=${tabung.id}`;
      }
    });

    // delete button
    card.querySelector(".delete").addEventListener("click", (e) => {
      e.stopPropagation();
      if(confirm(`Delete "${tabung.name}"?`)){
        tabungList = tabungList.filter(t => t.id !== tabung.id);
        localStorage.setItem("tabungList", JSON.stringify(tabungList));
        renderCards();
      }
    });

    listEl.appendChild(card);
  });
}

// INITIAL RENDER
renderCards();

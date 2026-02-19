// LOAD WAREHOUSES INTO DROPDOWN
async function loadWarehouses() {
  const { data, error } = await supabaseClient
    .from("warehouses")
    .select("id, name");

  if (error) return alert(error.message);

  const selects = [
    document.getElementById("warehouseSelect"),
    document.getElementById("warehouseSelectShelf"),
    document.getElementById("warehouseSelectBox")
  ];

  selects.forEach(select => {
    if (!select) return;
    select.innerHTML = '<option value="">Select Warehouse</option>';
    data.forEach(w => {
      select.innerHTML += `<option value="${w.id}">${w.name}</option>`;
    });
  });
}


async function loadRacks(warehouseId, targetSelectId) {
  if (!warehouseId) return;

  const { data, error } = await supabaseClient
    .from("racks")
    .select("id, name")
    .eq("warehouse_id", warehouseId);

  if (error) return alert(error.message);

  const select = document.getElementById(targetSelectId);
  select.innerHTML = '<option value="">Select Rack</option>';

  data.forEach(r => {
    select.innerHTML += `<option value="${r.id}">${r.name}</option>`;
  });
}



async function loadShelves(rackId) {
  if (!rackId) return;

  const { data, error } = await supabaseClient
    .from("shelves")
    .select("id, name")
    .eq("rack_id", rackId);

  if (error) return alert(error.message);

  const select = document.getElementById("shelfSelect");
  select.innerHTML = '<option value="">Select Shelf</option>';

  data.forEach(s => {
    select.innerHTML += `<option value="${s.id}">${s.name}</option>`;
  });
}











async function loadBoxes() {
  const { data, error } = await supabaseClient
    .from("boxes")
    .select("*");

  const container = document.getElementById("boxes");

  if (error) {
    alert(error.message);
    return;
  }

  container.innerHTML = "";

  data.forEach(box => {
    const div = document.createElement("div");
    div.className = "box-card";
    div.innerHTML = `
      <h3>${box.name}</h3>
      <p>Warehouse: ${box.warehouse_id}</p>
      <p>Rack: ${box.rack_id}</p>
      <p>Shelf: ${box.shelf_id}</p>
      <button onclick="openBox('${box.id}')">Open</button>
    `;
    container.appendChild(div);
  });
}

function openBox(id) {
  window.location.href = `box.html?id=${id}`;
}

// NEW: Add Warehouse
async function addWarehouse() {
  const name = document.getElementById("warehouseName").value;

  const { error } = await supabaseClient
    .from("warehouses")
    .insert([{ name }]);

  if (error) alert(error.message);
  else alert("Warehouse Added!");
}

// NEW: Add Rack
async function addRack() {
  const name = document.getElementById("rackName").value;
  const warehouse_id = document.getElementById("warehouseSelect").value;

  const { error } = await supabaseClient
    .from("racks")
    .insert([{ name, warehouse_id }]);

  if (error) alert(error.message);
  else {
    alert("Rack Added!");
    loadWarehouses();
  }
}


// NEW: Add Shelf
async function addShelf() {
  const name = document.getElementById("shelfName").value;
  const warehouse_id = document.getElementById("warehouseSelectShelf").value;
  const rack_id = document.getElementById("rackSelect").value;

  const { error } = await supabaseClient
    .from("shelves")
    .insert([{ name, warehouse_id, rack_id }]);

  if (error) alert(error.message);
  else alert("Shelf Added!");
}


// UPDATED: Add Box (matches your new DB)
async function addBox() {
  const name = document.getElementById("boxName").value;
  const warehouse_id = document.getElementById("warehouseSelectBox").value;
  const rack_id = document.getElementById("rackSelectBox").value;
  const shelf_id = document.getElementById("shelfSelect").value;

  const { error } = await supabaseClient
    .from("boxes")
    .insert([{ name, warehouse_id, rack_id, shelf_id }]);

  if (error) alert(error.message);
  else {
    alert("Box Added!");
    loadBoxes();
  }
}


window.onload = async () => {
  await protectPage();
  await loadWarehouses();
  loadBoxes();

  // Warehouse → Rack (Shelf form)
  document.getElementById("warehouseSelectShelf")?.addEventListener("change", (e) => {
    loadRacks(e.target.value, "rackSelect");
  });

  // Warehouse → Rack (Box form)
  document.getElementById("warehouseSelectBox")?.addEventListener("change", (e) => {
    loadRacks(e.target.value, "rackSelectBox");
  });

  // Rack → Shelf
  document.getElementById("rackSelectBox")?.addEventListener("change", (e) => {
    loadShelves(e.target.value);
  });
};

function getBoxId() {
  const params = new URLSearchParams(window.location.search);
  return params.get("id"); // if opened from a box
}

// LOAD DROPDOWNS
async function loadWarehouses() {
  const { data, error } = await supabaseClient
    .from("warehouses")
    .select("id, name");

  if (error) return alert(error.message);

  const select = document.getElementById("warehouseSelectItem");
  select.innerHTML = '<option value="">Select Warehouse</option>';

  data.forEach(w => {
    select.innerHTML += `<option value="${w.id}">${w.name}</option>`;
  });
}

async function loadRacks(warehouseId) {
  const { data, error } = await supabaseClient
    .from("racks")
    .select("id, name")
    .eq("warehouse_id", warehouseId);

  if (error) return alert(error.message);

  const select = document.getElementById("rackSelectItem");
  select.innerHTML = '<option value="">Select Rack</option>';

  data.forEach(r => {
    select.innerHTML += `<option value="${r.id}">${r.name}</option>`;
  });
}

async function loadShelves(rackId) {
  const { data, error } = await supabaseClient
    .from("shelves")
    .select("id, name")
    .eq("rack_id", rackId);

  if (error) return alert(error.message);

  const select = document.getElementById("shelfSelectItem");
  select.innerHTML = '<option value="">Select Shelf</option>';

  data.forEach(s => {
    select.innerHTML += `<option value="${s.id}">${s.name}</option>`;
  });
}

async function loadBoxes(shelfId) {
  const { data, error } = await supabaseClient
    .from("boxes")
    .select("id, name")
    .eq("shelf_id", shelfId);

  if (error) return alert(error.message);

  const select = document.getElementById("boxSelectItem");
  select.innerHTML = '<option value="">(Optional) Select Box</option>';

  data.forEach(b => {
    select.innerHTML += `<option value="${b.id}">${b.name}</option>`;
  });
}

// LOAD ITEMS (Supports Shelf OR Box)
async function loadItems() {
  const boxId = getBoxId();
  const container = document.getElementById("items");

  let query = supabaseClient.from("items").select("*");

  if (boxId) {
    query = query.eq("box_id", boxId);
  }

  const { data, error } = await query;

  if (error) {
    alert(error.message);
    return;
  }

  container.innerHTML = "";

  data.forEach(item => {
    const div = document.createElement("div");
    div.className = "item-card";
    div.innerHTML = `
      <h4>${item.name}</h4>
      <p>Quantity: ${item.quantity}</p>
      <p>Value: ₹${item.value || 0}</p>
    `;
    container.appendChild(div);
  });
}

// ADD ITEM (Shelf OR Box Supported)
async function addItem() {
  const name = document.getElementById("itemName").value;
  const quantity = parseInt(document.getElementById("quantity").value);
  const value = parseFloat(document.getElementById("value").value);
  const description = document.getElementById("description").value;

  const warehouse_id = document.getElementById("warehouseSelectItem").value;
  const rack_id = document.getElementById("rackSelectItem").value;
  const shelf_id = document.getElementById("shelfSelectItem").value;
  const box_id = document.getElementById("boxSelectItem").value || null;

  if (!shelf_id) {
    alert("Shelf is required (items must be in a shelf or box)");
    return;
  }

  const { error } = await supabaseClient
    .from("items")
    .insert([{
      name,
      quantity,
      value,
      description,
      warehouse_id,
      rack_id,
      shelf_id,
      box_id
    }]);

  if (error) {
    alert(error.message);
  } else {
    alert("Item Added Successfully!");
    loadItems();
  }
}

// EVENT LISTENERS
window.onload = async () => {
  await protectPage();
  await loadWarehouses();
  loadItems();

  document.getElementById("warehouseSelectItem")
    .addEventListener("change", (e) => {
      loadRacks(e.target.value);
    });

  document.getElementById("rackSelectItem")
    .addEventListener("change", (e) => {
      loadShelves(e.target.value);
    });

  document.getElementById("shelfSelectItem")
    .addEventListener("change", (e) => {
      loadBoxes(e.target.value);
    });
};

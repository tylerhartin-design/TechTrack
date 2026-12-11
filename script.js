let assets = JSON.parse(localStorage.getItem("techTrackAssets") || "[]");

const assetForm = document.getElementById("assetForm");
const assetList = document.getElementById("assetList");
const search = document.getElementById("search");

function saveAssets() {
  localStorage.setItem("techTrackAssets", JSON.stringify(assets));
}

if (assets.length === 0) {
  assets = [
    {
      id: 1001,
      name: "Laptop",
      type: "Laptop",
      serial: "LT-1001",
      assigned: "John Smith",
      status: "In Use",
    },
    {
      id: 1002,
      name: "Desktop",
      type: "Desktop Computer",
      serial: "DT-1002",
      assigned: "Sarah Brown",
      status: "Available",
    },
    {
      id: 1003,
      name: "Server",
      type: "Server",
      serial: "SV-1003",
      assigned: "IT Department",
      status: "In Use",
    },
    {
      id: 1004,
      name: "Printer",
      type: "Printer",
      serial: "PR-1004",
      assigned: "Reception",
      status: "Under Maintenance",
    },
    {
      id: 1005,
      name: "Monitor",
      type: "Monitor",
      serial: "MN-1005",
      assigned: "Unassigned",
      status: "Available",
    },
  ];

  localStorage.setItem("techTrackAssets", JSON.stringify(assets));
}

function updateDashboard() {
  document.getElementById("totalAssets").textContent = assets.length;

  document.getElementById("inUse").textContent = assets.filter(
    (a) => a.status === "In Use",
  ).length;

  document.getElementById("available").textContent = assets.filter(
    (a) => a.status === "Available",
  ).length;

  document.getElementById("maintenance").textContent = assets.filter(
    (a) => a.status === "Under Maintenance",
  ).length;
}

function displayAssets() {
  const query = search.value.toLowerCase();

  assetList.innerHTML = "";

  const filteredAssets = assets.filter((asset) =>
    [asset.name, asset.type, asset.serial, asset.assigned].some((value) =>
      value.toLowerCase().includes(query),
    ),
  );

  filteredAssets.forEach((asset) => {
    const row = document.createElement("tr");

    const values = [
      asset.name,
      asset.type,
      asset.serial,
      asset.assigned || "Unassigned",
    ];

    values.forEach((value) => {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.appendChild(cell);
    });

    const statusCell = document.createElement("td");
    const statusSelect = document.createElement("select");

    statusSelect.className = "status-select";

    ["Available", "In Use", "Under Maintenance"].forEach((status) => {
      const option = document.createElement("option");
      option.value = status;
      option.textContent = status;
      option.selected = asset.status === status;
      statusSelect.appendChild(option);
    });

    statusSelect.addEventListener("change", () => {
      asset.status = statusSelect.value;
      saveAssets();
      updateDashboard();
    });

    statusCell.appendChild(statusSelect);
    row.appendChild(statusCell);

    const actionCell = document.createElement("td");

    const editButton = document.createElement("button");
    editButton.textContent = "Edit";
    editButton.className = "action-button";

    editButton.addEventListener("click", () => {
      editAsset(asset.id);
    });

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "action-button delete-button";

    deleteButton.addEventListener("click", () => {
      deleteAsset(asset.id);
    });

    actionCell.append(editButton, deleteButton);
    row.appendChild(actionCell);

    assetList.appendChild(row);
  });
}

assetForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("deviceName").value.trim();
  const type = document.getElementById("deviceType").value;
  const serial = document.getElementById("serialNumber").value.trim();
  const assigned = document.getElementById("assignedTo").value.trim();
  const status = document.getElementById("deviceStatus").value;

  if (!name || !type || !serial) {
    alert("Please complete all required fields.");
    return;
  }

  if (assets.some((a) => a.serial.toLowerCase() === serial.toLowerCase())) {
    alert("This serial number already exists.");
    return;
  }

  const newAsset = {
    id: Date.now(),
    name,
    type,
    serial,
    assigned,
    status,
  };

  assets.push(newAsset);

  saveAssets();
  updateDashboard();
  displayAssets();

  assetForm.reset();

  alert("Equipment added successfully!");
});

function editAsset(id) {
  const asset = assets.find((a) => a.id === id);

  if (!asset) return;

  const newName = prompt("Update device name:", asset.name);

  if (newName === null) return;

  if (!newName.trim()) {
    alert("Device name cannot be empty.");
    return;
  }

  asset.name = newName.trim();

  saveAssets();
  displayAssets();
}

function deleteAsset(id) {
  if (!confirm("Are you sure you want to delete this equipment?")) {
    return;
  }

  assets = assets.filter((a) => a.id !== id);

  saveAssets();
  updateDashboard();
  displayAssets();
}

search.addEventListener("input", displayAssets);

updateDashboard();
displayAssets();

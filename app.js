let vehicles = JSON.parse(localStorage.getItem("vehicles")) || [];
let editIndex = -1; // -1 means no vehicle is being edited

function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const errorMsg = document.getElementById("error-msg");

    if (username === "admin" && password === "123") {
        window.location.href = "dashboard.html";
    } else {
        errorMsg.textContent = "Invalid username or password.";
    }
}

function addVehicle() {
    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const plate = document.getElementById("plate").value.toUpperCase(); // convert to uppercase
    const type = document.getElementById("type").value;

    if (name === "" || phone === "" || plate === "") {
        alert("Please fill all fields");
        return;
    }

    // --- Check if plate already exists ---
    const exists = vehicles.some(v => v.plate.toUpperCase() === plate);
    if (exists) {
        alert("This plate is already in the parking lot!");
        return;
    }

    const timeIn = new Date().toLocaleTimeString();
    vehicles.push({ name, phone, plate, type, timeIn }); 
    localStorage.setItem("vehicles", JSON.stringify(vehicles));
    displayVehicles();

    // Clear inputs
    document.getElementById("name").value = "";
    document.getElementById("phone").value = "";
    document.getElementById("plate").value = "";
}

function displayVehicles() {
    const tbody = document.getElementById("table-body");
    if (!tbody) return;
    tbody.innerHTML = "";

    vehicles.forEach((v, index) => {
        const tr = document.createElement("tr");

        // ⭐ DOUBLE CLICK TO EDIT THE ROW
        tr.addEventListener("dblclick", function () {
            editIndex = index;      // set row to edit
            displayVehicles();      // rerender the table
        });

        let rowContent;

        if (index === editIndex) {
            // --- EDIT MODE ---
            rowContent = `
                <td><input type="text" id="edit-name-${index}" value="${v.name}"></td>
                <td><input type="text" id="edit-phone-${index}" value="${v.phone}"></td>
                <td><input type="text" id="edit-plate-${index}" value="${v.plate}"></td>
                <td>
                    <select id="edit-type-${index}">
                        <option value="Car" ${v.type === "Car" ? "selected" : ""}>Car</option>
                        <option value="Motorcycle" ${v.type === "Motorcycle" ? "selected" : ""}>Motorcycle</option>
                    </select>
                </td>
                <td>${v.timeIn}</td>
                <td>
                    <button onclick="updateVehicle(${index})">Update</button>
                    <button onclick="cancelEdit()">Cancel</button>
                </td>
            `;
        } else {
            // --- NORMAL MODE ---
            rowContent = `
                <td>${v.name}</td>
                <td>${v.phone}</td>
                <td>${v.plate}</td>
                <td>${v.type}</td>
                <td>${v.timeIn}</td>
                <td>
                    <button onclick="editVehicle(${index})">Edit</button>
                    <button onclick="removeVehicle(${index})">Remove</button>
                </td>
            `;
        }

        tr.innerHTML = rowContent;
        tbody.appendChild(tr);
    });
}


function editVehicle(index) {
    editIndex = index;
    displayVehicles();
}

function cancelEdit() {
    editIndex = -1;
    displayVehicles();
}

function updateVehicle(index) {
    const name = document.getElementById(`edit-name-${index}`).value;
    const phone = document.getElementById(`edit-phone-${index}`).value;
    const plate = document.getElementById(`edit-plate-${index}`).value.toUpperCase();
    const type = document.getElementById(`edit-type-${index}`).value;

    if (name === "" || phone === "" || plate === "") {
        alert("Please fill all fields");
        return;
    }

    // Check for duplicate plate during update, excluding the current vehicle being edited
    const exists = vehicles.some((v, i) => i !== index && v.plate.toUpperCase() === plate);
    if (exists) {
        alert("This plate is already in the parking lot!");
        return;
    }

    vehicles[index] = { ...vehicles[index], name, phone, plate, type };
    localStorage.setItem("vehicles", JSON.stringify(vehicles));
    editIndex = -1;
    displayVehicles();
}

function removeVehicle(index) {
    const v = vehicles[index];
    const timeOut = new Date().toLocaleTimeString();
    alert(
        `Name: ${v.name}\nPhone: ${v.phone}\nPlate: ${v.plate}\nType: ${v.type}\nTime In: ${v.timeIn}\nTime Out: ${timeOut}\nFee: $1`
    );
    vehicles.splice(index, 1);
    localStorage.setItem("vehicles", JSON.stringify(vehicles));
    displayVehicles();
}

document.addEventListener("DOMContentLoaded", displayVehicles);
function displayVehicles() {
    const tbody = document.getElementById("table-body");
    if (!tbody) return;
    tbody.innerHTML = "";

    vehicles.forEach((v, index) => {
        const tr = document.createElement("tr");

        // ⭐ Double-click row → go to edit mode
        tr.addEventListener("dblclick", () => {
            editIndex = index;   // switch to edit mode
            displayVehicles();   // re-render
        });

        let rowContent;

        if (index === editIndex) {
            // --- EDIT MODE ---
            rowContent = `
                <td><input type="text" id="edit-name-${index}" value="${v.name}"></td>
                <td><input type="text" id="edit-phone-${index}" value="${v.phone}"></td>
                <td><input type="text" id="edit-plate-${index}" value="${v.plate}"></td>
                <td>
                    <select id="edit-type-${index}">
                        <option value="Car" ${v.type === "Car" ? "selected" : ""}>Car</option>
                        <option value="Motorcycle" ${v.type === "Motorcycle" ? "selected" : ""}>Motorcycle</option>
                    </select>
                </td>
                <td>${v.timeIn}</td>
                <td>
                    <button onclick="updateVehicle(${index})">Update</button>
                    <button onclick="cancelEdit()">Cancel</button>
                </td>
            `;
        } else {
            // --- NORMAL MODE ---
            rowContent = `
                <td>${v.name}</td>
                <td>${v.phone}</td>
                <td>${v.plate}</td>
                <td>${v.type}</td>
                <td>${v.timeIn}</td>
                <td>
                    <button onclick="editVehicle(${index})">Edit</button>
                    <button onclick="removeVehicle(${index})">Remove</button>
                </td>
            `;
        }

        tr.innerHTML = rowContent;
        tbody.appendChild(tr);
    });
}

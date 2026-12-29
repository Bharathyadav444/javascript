let data = [];
let editIndex = -1;

function submitForm(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let email = document.getElementById("email").value.trim();
    let city = document.getElementById("city").value.trim();
    let state = document.getElementById("state").value.trim();
    let password = document.getElementById("password").value;
    let gender = document.getElementById("gender").value;
    let dob = document.getElementById("dob").value;

   
    if (
        name === "" ||
        phone === "" ||
        email === "" ||
        city === "" ||
        state === "" ||
        password === "" ||
        gender === "" ||
        dob === ""
    ) {
        alert("Please fill all the fields");
        return;
    }

   
    let user = {
        name: name,
        phone: phone,
        email: email,
        city: city,
        state: state,
        gender: gender,
        dob: dob
    };

    if (editIndex === -1) {

       
        data.push(user);

    } else {

       
        data[editIndex] = user;

        editIndex = -1;
    }

    
    document.getElementById("submitBtn").textContent = "Submit";

    
    displayData();

   
    console.log(data);

   
    document.getElementById("myForm").reset();
}



function displayData() {

    const tableBody = document.getElementById("tableBody");

    tableBody.innerHTML = "";

    data.forEach((user, index) => {

        const row = tableBody.insertRow();

        [
            user.name,
            user.phone,
            user.email,
            user.city,
            user.state,
            user.gender,
            user.dob
        ].forEach(value => {

            const cell = row.insertCell();
            cell.textContent = value;

        });

       
        const actionCell = row.insertCell();

       
        const editButton = document.createElement("button");

        editButton.textContent = "Edit";
        editButton.type = "button";
        editButton.className = "edit-btn";

        editButton.addEventListener("click", function() {
            editRow(index);
        });

        actionCell.appendChild(editButton);

       
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.type = "button";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            deleteRow(index);
        });

        actionCell.appendChild(deleteButton);

    });
}



function editRow(index) {

    let user = data[index];

    document.getElementById("name").value = user.name;
    document.getElementById("phone").value = user.phone;
    document.getElementById("email").value = user.email;
    document.getElementById("city").value = user.city;
    document.getElementById("state").value = user.state;
    document.getElementById("gender").value = user.gender;
    document.getElementById("dob").value = user.dob;

    document.getElementById("password").value = "";

   
    editIndex = index;

  
    document.getElementById("submitBtn").textContent = "Update";

    
    document.getElementById("myForm").scrollIntoView({
        behavior: "smooth"
    });
}



function deleteRow(index) {

    data.splice(index, 1);

    
    if (editIndex === index) {
        editIndex = -1;
        document.getElementById("myForm").reset();
        document.getElementById("submitBtn").textContent = "Submit";
    } else if (editIndex > index) {
        editIndex--;
    }

    displayData();
}



document.getElementById("myForm")
    .addEventListener("submit", submitForm);
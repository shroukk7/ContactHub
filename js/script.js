var contactModal = document.getElementById("contactModal");
var modalTitle = document.getElementById("modalTitle");

var fullName = document.getElementById("fullName");
var phone = document.getElementById("phone");
var email = document.getElementById("email");
var address = document.getElementById("address");
var group = document.getElementById("group");
var notes = document.getElementById("notes");
var favCheck = document.getElementById("favCheck");
var emergencyCheck = document.getElementById("emergencyCheck");

var saveBtn = document.getElementById("saveBtn"); 
var updateBtn = document.getElementById("updateBtn");

var searchField = document.getElementById("searchField");

var contactsList = document.getElementById("contactsList");
var favoritesList = document.getElementById("favoritesList");
var emergencyList = document.getElementById("emergencyList");

var emptyContacts = document.getElementById("emptyContacts");
var emptyContactsText = emptyContacts.querySelector(".addContactText");
var favoritesEmpty = document.getElementById("favoritesEmpty");
var emergencyEmpty = document.getElementById("emergencyEmpty");

var totalCount = document.getElementById("totalCount");
var favCount = document.getElementById("favCount");
var emergencyCount = document.getElementById("emergencyCount");
var contactsCountText = document.getElementById("contactsCountText");

var avatarColors = ["blue", "green", "purple", "orange", "pink", "teal"];

var currentContactIndex;

var allContacts = [];

allContacts = JSON.parse(localStorage.getItem("allContacts")) || [];
displayAll();

function isFormValid() {
  var nameOk = validate("name", fullName);
  var phoneOk = validate("phone", phone);
  var emailOk = validate("email", email);
  var addressOk = validate("address", address);

  if (!nameOk || !phoneOk || !emailOk || !addressOk) {
    if (!fullName.value.trim()) {
      Swal.fire({
        icon: "error",
        title: "Missing Name",
        text: "Please enter a name for the contact!",
        confirmButtonColor: "#6a32fc",
      });
    } else if (!nameOk) {
      Swal.fire({
        icon: "error",
        title: "Invalid Name",
        text: "Name should contain only letters and spaces (2-50 characters)",
        confirmButtonColor: "#6a32fc",
      });
    } else if (!phone.value.trim()) {
      Swal.fire({
        icon: "error",
        title: "Missing Phone",
        text: "Please enter a phone number for the contact!",
        confirmButtonColor: "#6a32fc",
      });
    } else if (!phoneOk) {
      Swal.fire({
        icon: "error",
        title: "Invalid Phone",
        text: "Please enter a valid Egyptian phone number",
        confirmButtonColor: "#6a32fc",
      });
    } else if (!emailOk) {
      Swal.fire({
        icon: "error",
        title: "Invalid Email",
        text: "Please enter a valid email address",
        confirmButtonColor: "#6a32fc",
      });
    } else {
      Swal.fire({
        icon: "error",
        title: "Invalid Address",
        text: "Address can only contain letters, numbers, spaces and , . - / # (max 100 characters)",
        confirmButtonColor: "#6a32fc",
      });
    }
    return false;
  }
  return true;
}

function getInitials() {
  var words = fullName.value.trim().split(/\s+/);
  var initials = words[0][0];
  if (words.length > 1) {
    initials += words[1][0];
  }
  return initials.toUpperCase();
}

function onAddContactClick() {
  if (!isFormValid()) return;

  var contact = {
    name: fullName.value.trim(),
    phone: phone.value.trim(),
    email: email.value.trim(),
    address: address.value.trim(),
    group: group.value,
    notes: notes.value.trim(),
    favorite: favCheck.checked,
    emergency: emergencyCheck.checked,
    initials: getInitials(),
    color: avatarColors[Math.floor(Math.random() * avatarColors.length)],
  };

  allContacts.push(contact);
  handleLocalStorage();
  searchField.value = ""; // so the new contact is not hidden by old search text
  displayAll();
  bootstrap.Modal.getOrCreateInstance(contactModal).hide();

  Swal.fire({
    title: "Added",
    text: "Contact has been added successfully.",
    icon: "success",
    showConfirmButton: false,
    timer: 2000,
  });
}

function updateContact(index) {
  clearInputs();
  currentContactIndex = index;

  var c = allContacts[index];
  fullName.value = c.name;
  phone.value = c.phone;
  email.value = c.email;
  address.value = c.address;
  group.value = c.group;
  notes.value = c.notes;
  favCheck.checked = c.favorite;
  emergencyCheck.checked = c.emergency;

  toggleActionButtons(true);
  bootstrap.Modal.getOrCreateInstance(contactModal).show();
}

function onUpdateContactClick() {
  if (!isFormValid()) return;

  var c = allContacts[currentContactIndex];
  c.name = fullName.value.trim();
  c.phone = phone.value.trim();
  c.email = email.value.trim();
  c.address = address.value.trim();
  c.group = group.value;
  c.notes = notes.value.trim();
  c.favorite = favCheck.checked;
  c.emergency = emergencyCheck.checked;
  c.initials = getInitials();

  handleLocalStorage();
  displayAll();
  bootstrap.Modal.getOrCreateInstance(contactModal).hide();

  Swal.fire({
    title: "Updated",
    text: "Contact has been updated successfully.",
    icon: "success",
    showConfirmButton: false,
    timer: 2000,
  });
}

function toggleActionButtons(isUserUpdate) {
  if (isUserUpdate) {
    saveBtn.classList.add("d-none");
    updateBtn.classList.remove("d-none");
    modalTitle.innerHTML = "Edit Contact";
  } else {
    saveBtn.classList.remove("d-none");
    updateBtn.classList.add("d-none");
    modalTitle.innerHTML = "Add New Contact";
  }
}

function displayContacts(contactsArr) {
  var temp = "";
  for (var i = 0; i < contactsArr.length; i++) {
    var c = contactsArr[i];
    var index = allContacts.indexOf(c);

    temp += `<div class="card contact-card">
      <div class="contact-body">
        <div class="d-flex gap-3">
          <div class="avatar-wrap">
            <div class="avatar av-${c.color}">${c.initials}</div>
            ${c.favorite ? '<span class="avatar-badge fav-badge"><i class="fa-solid fa-star"></i></span>' : ""}
            ${c.emergency ? '<span class="avatar-badge emg-badge"><i class="fa-solid fa-heart-pulse"></i></span>' : ""}
          </div>
          <div>
            <h3 class="contact-name mb-2">${c.name}</h3>
            <div class="info-row">
              <span class="info-icon phone-icon"><i class="fa-solid fa-phone"></i></span>
              ${c.phone}
            </div>
          </div>
        </div>

        ${
          c.email
            ? `<div class="info-row mt-3">
                 <span class="info-icon email-icon"><i class="fa-solid fa-envelope"></i></span>
                 ${c.email}
               </div>`
            : ""
        }
        ${
          c.address
            ? `<div class="info-row mt-3">
                 <span class="info-icon address-icon"><i class="fa-solid fa-location-dot"></i></span>
                 ${c.address}
               </div>`
            : ""
        }

        <div class="d-flex gap-2 mt-3">
          ${c.group ? `<span class="tag group-tag group-${c.group.toLowerCase()}">${c.group}</span>` : ""}
          ${c.emergency ? '<span class="tag emg-tag"><i class="fa-solid fa-heart-pulse"></i> Emergency</span>' : ""}
        </div>
      </div>

      <div class="contact-footer d-flex justify-content-between">
        <div class="d-flex gap-2">
          <a href="tel:${c.phone}" class="action-btn call-btn"><i class="fa-solid fa-phone"></i></a>
          ${
            c.email
              ? `<a href="mailto:${c.email}" class="action-btn mail-btn"><i class="fa-solid fa-envelope"></i></a>`
              : ""
          }
        </div>
        <div class="d-flex gap-2">
          <button type="button" onclick="toggleFavorite(${index})" class="action-btn star-btn ${c.favorite ? "active" : ""}"><i class="fa-solid fa-star"></i></button>
          <button type="button" onclick="toggleEmergency(${index})" class="action-btn heart-btn ${c.emergency ? "active" : ""}"><i class="fa-solid fa-heart-pulse"></i></button>
          <button type="button" onclick="updateContact(${index})" class="action-btn"><i class="fa-solid fa-pen"></i></button>
          <button type="button" onclick="deleteContact(${index})" class="action-btn"><i class="fa-solid fa-trash"></i></button>
        </div>
      </div>
    </div>`;
  }

  contactsList.innerHTML = temp;

  totalCount.innerHTML = allContacts.length;
  contactsCountText.innerHTML = `Manage and organize your ${allContacts.length} contacts`;

  if (contactsArr.length > 0) {
    emptyContacts.classList.add("d-none");
  } else {
    emptyContacts.classList.remove("d-none");
  }

  if (allContacts.length > 0) {
    emptyContactsText.innerHTML = "Try a different search";
  } else {
    emptyContactsText.innerHTML = 'Click "Add Contact" to get started';
  }
}

function displayFavorites() {
  var temp = "";
  var count = 0;

  for (var i = 0; i < allContacts.length; i++) {
    if (allContacts[i].favorite) {
      count++;
      temp += `<div class="mini-card d-flex align-items-center">
        <div class="mini-avatar av-${allContacts[i].color}">${allContacts[i].initials}</div>
        <div>
          <p class="mini-name mb-0">${allContacts[i].name}</p>
          <p class="mini-phone mb-0">${allContacts[i].phone}</p>
        </div>
        <a href="tel:${allContacts[i].phone}" class="mini-call green ms-auto"><i class="fa-solid fa-phone"></i></a>
      </div>`;
    }
  }

  favoritesList.innerHTML = temp;
  favCount.innerHTML = count;

  if (count > 0) {
    favoritesEmpty.classList.add("d-none");
  } else {
    favoritesEmpty.classList.remove("d-none");
  }
}

function displayEmergency() {
  var temp = "";
  var count = 0;

  for (var i = 0; i < allContacts.length; i++) {
    if (allContacts[i].emergency) {
      count++;
      temp += `<div class="mini-card d-flex align-items-center">
        <div class="mini-avatar av-${allContacts[i].color}">${allContacts[i].initials}</div>
        <div>
          <p class="mini-name mb-0">${allContacts[i].name}</p>
          <p class="mini-phone mb-0">${allContacts[i].phone}</p>
        </div>
        <a href="tel:${allContacts[i].phone}" class="mini-call red ms-auto"><i class="fa-solid fa-phone"></i></a>
      </div>`;
    }
  }

  emergencyList.innerHTML = temp;
  emergencyCount.innerHTML = count;

  if (count > 0) {
    emergencyEmpty.classList.add("d-none");
  } else {
    emergencyEmpty.classList.remove("d-none");
  }
}

function displayAll() {
  filterContacts();
  displayFavorites();
  displayEmergency();
}

function toggleFavorite(index) {
  allContacts[index].favorite = !allContacts[index].favorite;
  handleLocalStorage();
  displayAll();
}

function toggleEmergency(index) {
  allContacts[index].emergency = !allContacts[index].emergency;
  handleLocalStorage();
  displayAll();
}

function deleteContact(index) {
  Swal.fire({
    icon: "warning",
    title: "Delete Contact?",
    text: `Are you sure you want to delete ${allContacts[index].name}? This action cannot be undone.`,
    showCancelButton: true,
    confirmButtonText: "Yes, delete it!",
    confirmButtonColor: "#e11d48",
  }).then(function (result) {
    if (result.isConfirmed) {
      allContacts.splice(index, 1);
      handleLocalStorage();
      displayAll();

      Swal.fire({
        title: "Deleted!",
        text: "Contact has been deleted.",
        icon: "success",
        showConfirmButton: false,
        timer: 2000,
      });
    }
  });
}

function clearInputs() {
  fullName.value = "";
  phone.value = "";
  email.value = "";
  address.value = "";
  group.value = "";
  notes.value = "";
  favCheck.checked = false;
  emergencyCheck.checked = false;

  fullName.classList.remove("is-invalid");
  phone.classList.remove("is-invalid");
  email.classList.remove("is-invalid");
  address.classList.remove("is-invalid");

  toggleActionButtons(false);
}

function handleLocalStorage() {
  localStorage.setItem("allContacts", JSON.stringify(allContacts));
}

function filterContacts() {
  var newArr = [];
  var term = searchField.value.trim().toLowerCase();

  for (var i = 0; i < allContacts.length; i++) {
    if (
      allContacts[i].name.toLowerCase().includes(term) ||
      allContacts[i].phone.includes(term) ||
      allContacts[i].email.toLowerCase().includes(term)
    ) {
      newArr.push(allContacts[i]);
    }
  }

  displayContacts(newArr);
}

var regex = {
  name: /^[A-Za-z ]{2,50}$/,
  phone: /^(\+20|0)1[0125][0-9]{8}$/,
  email: /^([A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})?$/,
  address: /^[A-Za-z0-9 ,.\-\/#]{0,100}$/,
};

function validate(regexParam, inputName) {
  if (regex[regexParam].test(inputName.value.trim())) {
    inputName.classList.remove("is-invalid");
    return true;
  } else {
    inputName.classList.add("is-invalid");
    return false;
  }
}
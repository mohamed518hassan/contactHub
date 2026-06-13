const totalContacts = document.getElementById("totalContacts");
const favoriteContacts = document.getElementById("favoriteContacts");
const emergencyContacts = document.getElementById("emergencyContacts");

const img = document.getElementById("photoInput");
const fullName = document.getElementById("fullName");
const phoneNumber = document.getElementById("phoneNumber");
const emailAddress = document.getElementById("emailAddress");
const address = document.getElementById("address");
const group = document.getElementById("group");
const nots = document.getElementById("nots");
const isFavorite = document.getElementById("isFavorite");
const isEmergency = document.getElementById("isEmergency");
const contactsSection = document.querySelector(".contacts-section");
const uploadBtn = document.getElementById("uploadBtn");
const avatarContainer = document.getElementById("avatarContainer");
const defaultIcon = document.getElementById("defaultIcon");
const searchInput = document.getElementById("searchInput");
const contactsList = JSON.parse(localStorage.getItem("contacts")) || [];
let currentIndex = -1;
displayContacts();
displaySideCards();
updateDashboardStats();


document.getElementById("sub").addEventListener("click", () => {
  addContact();
});
searchInput.addEventListener("input", function () {
  searchContacts(this.value);
});

function addContact() {
  if (
    validateInput(fullName) &&
    validateInput(phoneNumber) &&
    validateInput(emailAddress) &&
    !inDuplicate(phoneNumber.value)
  ) {
    const contact = {
      img: img.files[0] ? img.files[0].name : "",
      FullName: fullName.value,
      phoneNumber: phoneNumber.value,
      emailAddress: emailAddress.value,
      Address: address.value,
      group: group.value,
      Nots: nots.value,
      isFavorite: isFavorite.checked,
      isEmergency: isEmergency.checked,
    };

    console.log(contact);
    if (currentIndex === -1) {
      contactsList.push(contact);
    } else {
      contactsList[currentIndex] = contact;
      currentIndex = -1;
    } clearContact();
    saveLocalStorage("contacts", contactsList);
    closeModal();
    displayContacts();
    displaySideCards();
    updateDashboardStats();

  }
}

function clearContact() {
  fullName.value = null;
  phoneNumber.value = null;
  emailAddress.value = null;
  address.value = null;
  group.value = null;
  nots.value = null;
  isFavorite.checked = false;
  isEmergency.checked = false;
}

function updateDashboardStats() {
  totalContacts.textContent = contactsList.length;

  favoriteContacts.textContent = contactsList.filter(
    contact => contact.isFavorite
  ).length;

  emergencyContacts.textContent = contactsList.filter(
    contact => contact.isEmergency
  ).length;
}

if (uploadBtn && img) {
  uploadBtn.addEventListener("click", () => {
    img.click();
  });
}

if (img) {
  img.addEventListener("change", function () {
    const file = this.files[0];
    if (file) {
      const reader = new FileReader();
      reader.addEventListener("load", function () {
        if (defaultIcon) {
          defaultIcon.style.setProperty("display", "none", "important");
        }
        const existingImg = avatarContainer.querySelector("img");
        if (existingImg) {
          existingImg.remove();
        }
        const newImg = document.createElement("img");
        newImg.src = reader.result;
        newImg.style.width = "100%";
        newImg.style.height = "100%";
        newImg.style.borderRadius = "50%";
        newImg.style.objectFit = "cover";
        avatarContainer.appendChild(newImg);
      });
      reader.readAsDataURL(file);
    }
  });
}


function displayContacts(list = contactsList) {
  if (contactsList.length === 0) {
    contactsSection.innerHTML = `<p class="alert alert-danger text-center">No contacts found</p>`;
    return;
  }
  let cartona = "";
  for (let index = 0; index < list.length; index++) {
    const contact = list[index];
    cartona += `                  <div class="col-md-6">
                    <div class="card bg-white text-start shadow-sm contact-card">
                      <div class="card-body p-4 pb-3 d-flex flex-column gap-3">
                        <div class="d-flex align-items-center gap-3">
                          <div class="avatar-mh d-flex align-items-center justify-content-center">
                            ${contact.img}
                          </div>

                          <div class="d-flex flex-column gap-1">
                            <h5
                              class="card-title mb-0 fw-bold text-dark card-name"
                            >
                              ${contact.FullName}
                            </h5>
                            <div
                              class="phone-badge d-inline-flex align-items-center gap-2 w-fit"
                            >
                              <i class="fa-solid fa-phone phone-icon"></i>
                              <span class="text-secondary">${contact.phoneNumber}</span>
                            </div>
                          </div>
                        </div>

                        <div class="d-flex align-items-center gap-3">
                          <div
                            class="icon-box-purple d-flex align-items-center justify-content-center"
                          >
                            <i class="fa-solid fa-envelope fs-6"></i>
                          </div>
                          <span class="text-secondary small fw-medium"
                            >${contact.emailAddress}</span>
                        </div>

                        <div class="d-flex align-items-center gap-3">
                          <div
                            class="icon-box-green d-flex align-items-center justify-content-center"
                          >
                            <i class="fa-solid fa-location-dot fs-6"></i>
                          </div>
                          <span class="text-secondary small fw-medium"
                            >${contact.Address}</span
                          >
                        </div>

                        <div class="mt-1">
                          <span class="tag-school">${contact.group}</span>
                        </div>
                      </div>

                      <hr class="my-0 border-light-subtle" />

                      <div
                        class="px-4 py-3 bg-white d-flex justify-content-between align-items-center card-footer-custom"
                      >
                        <div class="d-flex gap-2">
                          <button
                            class="btn-action-green d-flex align-items-center justify-content-center"
                          >
                            <i class="fa-solid fa-phone"></i>
                          </button>
                          <button
                            class="btn-action-purple d-flex align-items-center justify-content-center"
                          >
                            <i class="fa-solid fa-envelope"></i>
                          </button>
                        </div>

                       <div class="d-flex gap-3 fs-5 footer-icons">

  <i
    class="${contact.isFavorite
        ? 'fa-solid fa-star text-warning'
        : 'fa-regular fa-star'
      }"
    onclick="toggleFavorite(${index})"
  ></i>

  <i
    class="${contact.isEmergency
        ? 'fa-solid fa-heart text-danger'
        : 'fa-regular fa-heart'
      }"
    onclick="toggleEmergency(${index})"
  ></i>

<i
  class="fa-regular fa-pen-to-square"
  onclick="editContact(${index})"
></i>

<i
  class="fa-regular fa-trash-can"
  onclick="deleteContact(${index})"
></i>
</div>
                      </div>
                    </div>
                  </div>`;
  }
  document.getElementById("rowDataContacts").innerHTML = cartona;
}

function deleteContact(index) {
  Swal.fire({
    title: "Delete Contact?",
    text: "You won't be able to undo this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      contactsList.splice(index, 1);

      saveLocalStorage("contacts", contactsList);

      displayContacts();
      displaySideCards();
      updateDashboardStats();

      Swal.fire(
        "Deleted!",
        "Contact deleted successfully",
        "success"
      );
    }
  });
}

function editContact(index) {
  currentIndex = index;

  fullName.value =
    contactsList[index].FullName;

  phoneNumber.value =
    contactsList[index].phoneNumber;

  emailAddress.value =
    contactsList[index].emailAddress;

  address.value =
    contactsList[index].Address;

  group.value =
    contactsList[index].group;

  nots.value =
    contactsList[index].Nots;

  isFavorite.checked =
    contactsList[index].isFavorite;

  isEmergency.checked =
    contactsList[index].isEmergency;

  const modal = new bootstrap.Modal(
    document.getElementById("exampleModal")
  );

  modal.show();
}

function saveLocalStorage(name, list) {
  localStorage.setItem(name, JSON.stringify(list));
}
function searchContacts(term) {

  const filteredContacts = contactsList.filter(contact =>
    contact.FullName.toLowerCase().includes(term.toLowerCase()) ||
    contact.phoneNumber.includes(term) ||
    contact.emailAddress.toLowerCase().includes(term.toLowerCase())
  );

  displayContacts(filteredContacts);
}


function validateInput(input) {
  const regex = {
    fullName: /^[a-zA-Z\s\'\-]{2,50}$/,
    phoneNumber: /^01[0125][0-9]{8}$/,
    emailAddress: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
  };

  const message = {
    fullName: "Name must be between 2 and 50 characters.",
    phoneNumber: "Phone must be a valid Egyptian number (11 digits).",
    emailAddress: "Example: Mohamed@gmail.com",
  };

  if (input.value.trim() === "") {
    Swal.fire({
      title: `Missing ${input.id}`,
      text: `Please enter a ${input.id} for the contact!`,
      icon: "error",
    });
    return false;
  }

  if (!regex[input.id].test(input.value)) {
    Swal.fire({
      title: `Invalid ${input.id}`,
      text: `${message[input.id]}`,
      icon: "error",
    });
    return false;
  }

  return true;
}


function inDuplicate(phone) {
  const duplicate = contactsList.findIndex(
    (con) => con.phoneNumber === phone
  );

  if (
    duplicate !== -1 &&
    duplicate !== currentIndex
  ) {
    Swal.fire({
      title: "Duplicate Number",
      text: "This phone number already exists!",
      icon: "error",
    });

    return true;
  }

  return false;
}

function closeModal() {
  const exampleModal =
    document.getElementById("exampleModal");

  const modalInstance =
    bootstrap.Modal.getInstance(exampleModal);

  if (modalInstance) {
    modalInstance.hide();
  }
}

function toggleFavorite(index) {
  contactsList[index].isFavorite =
    !contactsList[index].isFavorite;

  saveLocalStorage("contacts", contactsList);
  displayContacts();
  displaySideCards();
  updateDashboardStats();
}

function toggleEmergency(index) {
  contactsList[index].isEmergency =
    !contactsList[index].isEmergency;

  saveLocalStorage("contacts", contactsList);
  displayContacts();
  displaySideCards();
  updateDashboardStats();
}

function displaySideCards() {

  let favoriteCartona = "";
  let emergencyCartona = "";

  contactsList.forEach(contact => {

    if (contact.isFavorite) {
      favoriteCartona += `
                  <div
                    class="card-Favorites d-flex align-items-center rounded-4 border p-2 ps-3 pe-3"
                  >
                    <div
                      class="card-favortes2 d-flex align-items-center gap-1 me-5"
                    >
                      <div
                        class="avatar-mh d-flex align-items-center justify-content-center m-1"
                      >
                              ${contact.FullName.charAt(0)}

                      </div>

                      <div>
                        <h5 class="mb-0 fw-normal avatar-mh-name">${contact.FullName}</h5>
                        <small class="text-muted">${contact.phoneNumber}</small>
                      </div>
                    </div>
                    <button
                      class="btn-action-green d-flex align-items-center justify-content-center"
                    >
                      <i class="fa-solid fa-phone"></i>
                    </button>
                  </div>
`;
    }

    if (contact.isEmergency) {
      emergencyCartona += `

      

                  <div
                    class="card-Emergency d-flex align-items-center rounded-4 border p-2 ps-3 pe-3"
                  >
                    <div
                      class="card-Emergency2 d-flex align-items-center gap-1 me-5"
                    >
                      <div
                        class="avatar-mh d-flex align-items-center justify-content-center m-1"
                      >
                        m
                      </div>

                      <div>
                        <h5 class="mb-0 fw-normal avatar-mh-name">${contact.FullName}</h5>
                        <small class="text-muted">${contact.phoneNumber}</small>
                      </div>
                    </div>
                    <button
                      class="btn-action-green d-flex align-items-center justify-content-center"
                    >
                      <i class="fa-solid fa-phone"></i>
                    </button>
                  </div>

        
        `;
    }

  });

  document.getElementById("favoritesBody").innerHTML =
    favoriteCartona || "No favorites yet";

  document.getElementById("emergencyBody").innerHTML =
    emergencyCartona || "No emergency contacts";
}





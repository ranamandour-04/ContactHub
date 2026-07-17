// * ====================> variables
var fullnameInput = document.getElementById("nameInput");
var phoneNumberInput = document.getElementById("numberInput");
var emailInput = document.getElementById("emailInput");
var addressInput = document.getElementById("addressInput");
var groupInput = document.getElementById("groupInput");
var notesInput = document.getElementById("notesInput");
var favoriteContactInput = document.getElementById("favoriteContactInput");
var emergencyContactInput = document.getElementById("emergencyContactInput");
var globalIndex;
// ^ containers
var contactContainer = document.getElementById("contactContainer");
var favoriteCardId = document.getElementById("favoriteCardId");
var emergencyCardId = document.getElementById("emergencyCardId");
// ^ buttons
var saveContactBtn = document.getElementById("saveContactBtn");
var updateContactBtn = document.getElementById("updateContactBtn");
// ^ summary cards variables
var summaryContainer = document.getElementById("summaryContainer");
var totalContactsId = document.getElementById("totalContactsId");
var totalCountId = document.getElementById("totalCountId");
var emergencyCountId = document.getElementById("emergencyCountId");
var favoriteCountId = document.getElementById("favoriteCountId");
var favoriteCount = 0;
var emergencyCount = 0;
var searchInput = document.getElementById("searchInput");
// ^ Regex
var nameRegex = /^[A-Za-z ]{3,50}$/;
var phoneNumberRegex = /^(01)[0|1|2|5][0-9]{8}$/;
var emailRegex = /^[a-zA-Z_]+[A-Za-z0-9_\.]+@[a-zA-Z0-9]+\.(com|org|net|eg)$/;
var addressRegex = /[A-Za-z0-9 ]{10,}/;
var notesRegex = /[A-Za-z0-9 ]{20,}/;
// ^ initializations
var allContacts = JSON.parse(localStorage.getItem("allContacts")) || [];
displayCounts();
displayAllContacts();
// ^ event handling
saveContactBtn.addEventListener("click", addContact);
updateContactBtn.addEventListener("click", updateContact);
// * ====================> Functions
function addContact() {
  saveContactBtn.classList.remove("d-none");
  updateContactBtn.classList.add("d-none");
  if (fullnameInput.value === "") {
    Swal.fire({
      icon: "error",
      title: "Missing Name",
      text: "Please enter a name for the contact!",
    });
    return;
  }
  if (phoneNumberInput.value === "") {
    Swal.fire({
      icon: "error",
      title: "Missing Phone Number",
      text: "Please enter a Number for the contact!",
    });
    return;
  }
  var isValid =
    validate(nameRegex, fullnameInput) &&
    validate(phoneNumberRegex, phoneNumberInput);

  if (isValid) {
    var newContact = {
      name: fullnameInput.value,
      phoneNumber: phoneNumberInput.value,
      email: emailInput.value,
      address: addressInput.value,
      group: groupInput.value,
      notes: notesInput.value,
      favorite: favoriteContactInput.checked,
      emergency: emergencyContactInput.checked,
    };

    allContacts.push(newContact);
    localStorage.setItem("allContacts", JSON.stringify(allContacts));

    clearform();
    cancelForm();
    //   * success Alter
    Swal.fire({
      position: "center",
      icon: "success",
      title: "Contact Added Successfully",
      showConfirmButton: false,
      timer: 1500,
    });
    // displayContact(allContacts.length);
    contactContainer.innerHTML = "";
    displayAllContacts();
    displayCounts();
  }
}
function displayContact(index) {
  var emailClass = "d-flex";
  var addressClass = "d-flex";
  var friendsClass =
    (familyClass =
    workClass =
    schoolClass =
    otherClass =
      "d-none");
  if (allContacts[index].email === "") {
    emailClass = "d-none";
  }
  if (allContacts[index].address === "") {
    addressClass = "d-none";
  }
  if (allContacts[index].group.toLowerCase() === "friends") {
    friendsClass = "d-flex";
  } else if (allContacts[index].group.toLowerCase() === "family") {
    familyClass = "d-flex";
  } else if (allContacts[index].group.toLowerCase() === "work") {
    workClass = "d-flex";
  } else if (allContacts[index].group.toLowerCase() === "school") {
    schoolClass = "d-flex";
  } else if (allContacts[index].group.toLowerCase() === "other") {
    otherClass = "d-flex";
  }
  var contactCard = ` <div class="col-12 col-md-6">
                <div class="contact-card h-100">
                  <header>
                    <div class="d-flex gap-3 align-items-center">
                      <div class="contact-img position-relative">
                        <span>${allContacts[index].name[0].toUpperCase()}</span>
                        <div
                          class="favorite-tag position-absolute yellow-bg ${allContacts[index].favorite ? "d-flex" : "d-none"} "
                        >
                          <i class="fa-solid fa-star fs-10"></i>
                        </div>
                        <div
                          class="emergency-tag dark-pink-bg position-absolute ${allContacts[index].emergency ? "d-flex" : "d-none"} "
                        >
                          <i class="fa-solid fa-heart-pulse fs-10"></i>
                        </div>
                      </div>
                      <div>
                        <h3 class="black-c fw-semibold">${allContacts[index].name}</h3>
                        <div class="d-flex align-items-center gap-2 mt-2">
                          <i
                            class="fa-solid fa-phone dark-blue lighter-blue-bg fs-10 number-icon d-flex align-items-center justify-content-center"
                          ></i>
                          <p class="light-grey fs-14">${allContacts[index].phoneNumber}</p>
                        </div>
                      </div>
                    </div>
                    <div class="body d-flex flex-column gap-2 mt-3">
                      <div class="d-flex gap-2 align-items-center ${emailClass}">
                        <i
                          class="fa-solid fa-envelope email-icon light-purple-bg dark-purple-c d-flex align-items-center justify-content-center fs-10"
                        ></i>
                        <p class="light-grey">${allContacts[index].email}</p>
                      </div>
                      <div class="d-flex gap-2 align-items-center mb-2 ${addressClass}">
                        <i
                          class="fa-solid fa-location-dot address-icon light-green-bg green-c d-flex align-items-center justify-content-center fs-10"
                        ></i>
                        <p class="light-grey">${allContacts[index].address}</p>
                      </div>
                      <div class="d-flex gap-2">
                        <div
                          class="group green-c light-green-bg w-fit py-1 px-2 fs-12 rounded-2 fw-semibold ${friendsClass} " id="friendID"
                        >
                          Friends
                        </div>
                        <div
                          class="group dark-blue lighter-blue-bg w-fit py-1 px-2 fs-12 rounded-2 fw-semibold ${familyClass}"
                        >
                          Family
                        </div>
                        <div
                          class="group dark-purple-c light-purple-bg w-fit py-1 px-2 fs-12 rounded-2 fw-semibold ${workClass}"
                        >
                          Work
                        </div>
                        <div
                          class="group lighter-yellow-bg dark-orange w-fit py-1 px-2 fs-12 rounded-2 fw-semibold ${schoolClass}"
                        >
                          School
                        </div>
                        <div
                          class="group w-fit py-1 px-2 fs-12 rounded-2 fw-semibold ${otherClass} black-c lighter-grey-bg"
                        >
                          other
                        </div>
                        <div
                          class="pink-c light-pink-bg w-fit py-1 px-2 fs-12 rounded-2 fw-semibold align-items-center ${allContacts[index].emergency ? "d-flex" : "d-none"}"
                        >
                          <i class="fa-solid fa-heart-pulse fs-10 me-1"></i>
                          Emergency
                        </div>
                      </div>
                    </div>
                  </header>
                  <footer
                    class="d-flex justify-content-between align-items-center"
                  >
                    <div class="d-flex gap-2">
                     <button type="button" class="phone-btn">
                     <a href="tel:${allContacts[index].phoneNumber}">
                      <i
                        class="fa-solid fa-phone green-c light-green-bg number-icon d-flex align-items-center justify-content-center fs-14"

                      ></i>
                     </a>
                      </button>
                     <button type="button" class="email-btn ">
                      <a href="mailto:${allContacts[index].email}">
                      <i
                        class="fa-solid fa-envelope email-icon light-purple-bg dark-purple-c d-flex align-items-center justify-content-center fs-14"
                      ></i>
                      </a>
                      </button>
                    </div>
                    <div class="light-grey d-flex gap-2">
                      <button type="button" class="dark-grey m-0 w-fit" onclick="togglefavorites(${index})">
                       <i
                        class="fa-regular fa-star ${allContacts[index].favorite ? "d-none" : "d-flex"}  align-items-center justify-content-center"
                        ></i>
                        <i class="fa-solid fa-star star-fill ${allContacts[index].favorite ? "d-flex" : "d-none"} align-items-center justify-content-center"></i>
                       
                      </button>

                      <button type="button" class="dark-grey m-0 w-fit" onclick="toggleEmergency(${index})" >
                        <i
                        class="fa-regular fa-heart heart-stroke  ${allContacts[index].emergency ? "d-none" : "d-flex"} 
                        align-items-center justify-content-center"
                      ></i>
                      <i class="fa-solid fa-heart-pulse heart-fill  ${allContacts[index].emergency ? "d-flex" : "d-none"} align-items-center justify-content-center "></i>
                      </button>
                      <button
                        type="button"
                        class="dark-grey update-btn"
                        data-bs-toggle="modal"
                        data-bs-target="#staticBackdrop"
                        onclick='getContactInfo(${index})'
                      >
                         <i
                        class="fa-solid fa-pencil d-flex align-items-center justify-content-center"
                      ></i>
                      </button>
                      <button type="button" onclick="deleteContact(${index},'${allContacts[index].name}')"  class="dark-grey trash-btn"><i
                        class="fa-solid fa-trash d-flex align-items-center justify-content-center"
                      ></i></button>
                    </div>
                  </footer>
                </div>
              </div>`;

  contactContainer.innerHTML += contactCard;
}
function displayAllContacts() {
  var emergencyCount = 0;
  var favoriteCount = 0;
  if (allContacts.length > 0) {
    contactContainer.innerHTML = "";
    emergencyCardId.innerHTML = "";
    favoriteCardId.innerHTML = "";
    for (var i = 0; i < allContacts.length; i++) {
      displayContact(i);
      if (allContacts[i].emergency) {
        updateEmergency(i);
        emergencyCount++;
      }
      if (allContacts[i].favorite) {
        updateFavorites(i);
        favoriteCount++;
      }
    }
  } else {
    contactContainer.innerHTML = ` <p class="text-center dark-grey">No contacts found</p>
              <p class="text-center light-grey">Click "Add Contact" to get started</p>`;
  }
  if (emergencyCount === 0) {
    emergencyCardId.innerHTML = `<p class="light-grey text-center my-5">
                      No emergency contacts
                    </p>`;
  }
  if (favoriteCount === 0) {
    favoriteCardId.innerHTML = `<p class="light-grey text-center my-5">
                      No favorites contacts
                    </p>`;
  }
}
function deleteContact(index, name) {
  var contactName = name.split(" ");
  Swal.fire({
    title: "Delete Contact?",
    text: `Are you sure you want to delete ${contactName[0]}? This action cannot be undone.`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d63030",
    cancelButtonColor: "#656464",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      allContacts.splice(index, 1);
      localStorage.setItem("allContacts", JSON.stringify(allContacts));
      displayCounts();
      contactContainer.innerHTML = "";
      displayAllContacts();
      Swal.fire({
        title: "Done!",
        text: "Contact has been deleted successfully.",
        icon: "success",
        showConfirmButton: false,
        timer: 1500,
      });
    }
  });
}
function displayCounts() {
  if (allContacts.length !== 0) {
    totalCountId.innerHTML = allContacts.length;
    totalContactsId.innerHTML = allContacts.length;
    emergencyCount = allContacts.filter(
      (contact) => contact.emergency === true,
    ).length;
    emergencyCountId.innerHTML = emergencyCount;
    favoriteCount = allContacts.filter(
      (contact) => contact.favorite === true,
    ).length;
    favoriteCountId.innerHTML = favoriteCount;
  } else {
    totalCountId.innerHTML = 0;
    totalContactsId.innerHTML = 0;
    emergencyCountId.innerHTML = 0;
    favoriteCountId.innerHTML = 0;
  }
}
function searchContact() {
  contactContainer.innerHTML = "";
  var searchKeyword = searchInput.value;
  for (var i = 0; i < allContacts.length; i++) {
    if (
      allContacts[i].name.toLowerCase().includes(searchKeyword.toLowerCase()) ||
      allContacts[i].email.includes(searchKeyword) ||
      allContacts[i].phoneNumber.includes(searchKeyword)
    ) {
      displayContact(i);
    }
  }
}
function getContactInfo(index) {
  document.getElementById("staticBackdropLabel").innerText = "Edit Contact";
  saveContactBtn.classList.add("d-none");
  updateContactBtn.classList.remove("d-none");
  clearform();
  fullnameInput.value = allContacts[index].name;
  phoneNumberInput.value = allContacts[index].phoneNumber;
  emailInput.value = allContacts[index].email;
  addressInput.value = allContacts[index].address;
  groupInput.value = allContacts[index].group;
  notesInput.value = allContacts[index].notes;
  emergencyContactInput.checked = allContacts[index].emergency;
  favoriteContactInput.checked = allContacts[index].favorite;
  globalIndex = index;
}
function updateContact() {
  if (fullnameInput.value === "") {
    Swal.fire({
      icon: "error",
      title: "Missing Name",
      text: "Please enter a name for the contact!",
    });
    return 0;
  }
  if (phoneNumberInput.value === "") {
    Swal.fire({
      icon: "error",
      title: "Missing Phone Number",
      text: "Please enter a Number for the contact!",
    });
    return 0;
  }
  var isValid =
    validate(nameRegex, fullnameInput) &&
    validate(phoneNumberRegex, phoneNumberInput);

  if (isValid) {
    var updatedContact = {
      name: fullnameInput.value,
      phoneNumber: phoneNumberInput.value,
      email: emailInput.value,
      address: addressInput.value,
      group: groupInput.value,
      notes: notesInput.value,
      favorite: favoriteContactInput.checked,
      emergency: emergencyContactInput.checked,
    };
    allContacts.splice(globalIndex, 1, updatedContact);
    localStorage.setItem("allContacts", JSON.stringify(allContacts));
    clearform();
    cancelForm();
    //   * success Alter
    Swal.fire({
      position: "center",
      icon: "success",
      title: "Contact Updated Successfully",
      showConfirmButton: false,
      timer: 1500,
    });

    cancelForm();
    contactContainer.innerHTML = "";
    displayAllContacts();
    displayCounts();
  }
}
function validate(regex, input) {
  if (regex.test(input.value)) {
    input.nextElementSibling.classList.add("invisible");
    input.classList.remove("is-invalid");
    input.classList.add("is-valid");
    return true;
  } else {
    input.nextElementSibling.classList.remove("invisible");
    input.classList.remove("is-valid");
    input.classList.add("is-invalid");
    return false;
  }
}
function toggleEmergency(index) {
  allContacts[index].emergency = !allContacts[index].emergency;
  localStorage.setItem("allContacts", JSON.stringify(allContacts));
  displayAllContacts();
  displayCounts();
}
function togglefavorites(index) {
  allContacts[index].favorite = !allContacts[index].favorite;
  localStorage.setItem("allContacts", JSON.stringify(allContacts));
  displayAllContacts();
  displayCounts();
}
function updateEmergency(index) {
  emergencyCardId.innerHTML += `<div class="col-6 col-xl-12">
                        <div
                          class="emergency-contact my-2 p-3 d-flex justify-content-between align-items-center"
                        >
                          <div class="d-flex gap-2 align-items-center">
                            <div class="contact-img position-relative">
                              <span>${allContacts[index].name[0]}</span>
                            </div>
                            <div>
                              <h4 class="black-c fw-semibold m0">${allContacts[index].name}</h4>
                              <p class="light-grey fs-14">${allContacts[index].phoneNumber}</p>
                            </div>
                          </div>
                          <div>
                            <i
                              class="fa-solid fa-phone pink-c light-pink-bg number-icon d-flex align-items-center justify-content-center fs-14"
                            ></i>
                          </div>
                        </div>
                      </div>`;
}
function updateFavorites(index) {
  favoriteCardId.innerHTML += ` <div class="col-6 col-xl-12">
                      <div
                        class="favorite-contact my-2 p-3 d-flex justify-content-between align-items-center"
                      >
                        <div class="d-flex gap-2 align-items-center">
                          <div class="contact-img position-relative">
                            <span>${allContacts[index].name[0]}</span>
                          </div>
                          <div>
                            <h4 class="black-c fw-semibold m0">${allContacts[index].name}</h4>
                            <p class="light-grey fs-14">${allContacts[index].phoneNumber}</p>
                          </div>
                        </div>
                        <div>
                          <i
                            class="fa-solid fa-phone green-c light-green-bg number-icon d-flex align-items-center justify-content-center fs-14"
                          ></i>
                        </div>
                      </div>
                    </div>`;
}
function cancelForm() {
  cancelModal.click();
}
function clearform() {
  fullnameInput.classList.remove("is-valid");
  phoneNumberInput.classList.remove("is-valid");
  emailInput.classList.remove("is-valid");
  fullnameInput.value = "";
  phoneNumberInput.value = "";
  emailInput.value = "";
  addressInput.value = "";
  groupInput.value = "";
  notesInput.value = "";
  favoriteContactInput.checked = false;
  emergencyContactInput.checked = false;
}

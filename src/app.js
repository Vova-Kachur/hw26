import * as basicLightbox from "basiclightbox";

const inputName = document.querySelector(".main-name");
const inputSurname = document.querySelector(".main-surname");
const inputPhone = document.querySelector(".main-phone");
const inputEmail = document.querySelector(".main-email");
const listRef = document.querySelector(".phoneList");
const btnRef = document.querySelector(".submit");

const instance = basicLightbox.create(`
  <div class="backdrop">
    <div class="new__container">
       <input type="text" class="modal-name" placeholder="Ім'я:">
       <input type="text" class="modal-surname" placeholder="Прізвище:">
       <input type="tel" class="modal-phone" placeholder="Телефон:">
       <input type="email" class="modal-email" placeholder="Електронна адреса:">
       <div class="modal__box">
         <a href="#" class="close">Закрити</a>
         <button type="submit" class="save">Зберегти зміни</button>
       </div>
    </div>
  </div>
`);

const modal = instance.element();

const bookArray = JSON.parse(localStorage.getItem("information")) || [];
renderArray();

btnRef.addEventListener("click", (event) => {
  event.preventDefault();

  const nameValue = inputName.value.trim();
  const surnameValue = inputSurname.value.trim();
  const phoneValue = inputPhone.value.trim();
  const emailValue = inputEmail.value.trim();

  if (!nameValue || !surnameValue || !phoneValue || !emailValue) {
    alert("Заповни всі поля!");
    return;
  }

  bookArray.push({
    name: nameValue,
    surname: surnameValue,
    phone: phoneValue,
    email: emailValue,
  });

  localStorage.setItem("information", JSON.stringify(bookArray));

  inputName.value = "";
  inputSurname.value = "";
  inputPhone.value = "";
  inputEmail.value = "";

  renderArray();
});

function renderArray() {
  if (bookArray.length === 0) {
    listRef.innerHTML = `<p>Контактів поки немає</p>`;
    return;
  }

  const markup = bookArray
    .map((item, index) => {
      return `
        <li class="list__item">
          <h2 class="list__text">${item.name}</h2>
          <h2 class="list__text">${item.surname}</h2>
          <p class="list__desc">📞 ${item.phone}</p>
          <a href="mailto:${item.email}" class="list__link">${item.email}</a>
          <div class="actions">
            <a class="delete" data-action="${index}" href="#">Видалити</a>
            <button class="change" data-action="${index}">Змінити</button>
          </div>
        </li>
      `;
    })
    .join("");

  listRef.innerHTML = markup;
}

listRef.addEventListener("click", (event) => {
  event.preventDefault();

  const index = event.target.dataset.action;
  const contact = bookArray[index];

  if (event.target.classList.contains("change")) {
    instance.show();

    modal.querySelector(".modal-name").value = contact.name;
    modal.querySelector(".modal-surname").value = contact.surname;
    modal.querySelector(".modal-phone").value = contact.phone;
    modal.querySelector(".modal-email").value = contact.email;

    const saveBtn = modal.querySelector(".save");

    saveBtn.onclick = (e) => {
      e.preventDefault();

      const modalName = modal.querySelector(".modal-name").value.trim();
      const modalSurname = modal.querySelector(".modal-surname").value.trim();
      const modalPhone = modal.querySelector(".modal-phone").value.trim();
      const modalEmail = modal.querySelector(".modal-email").value.trim();

      if (!modalName || !modalSurname || !modalPhone || !modalEmail) {
        alert("Заповни всі поля!");
        return;
      }

      bookArray[index] = {
        name: modalName,
        surname: modalSurname,
        phone: modalPhone,
        email: modalEmail,
      };

      localStorage.setItem("information", JSON.stringify(bookArray));
      renderArray();
      instance.close();
    };
  }

  if (event.target.classList.contains("delete")) {
    bookArray.splice(index, 1);
    localStorage.setItem("information", JSON.stringify(bookArray));
    renderArray();
  }
});

modal.addEventListener("click", (event) => {
  if (event.target.classList.contains("close")) {
    event.preventDefault();
    instance.close();
  }
});
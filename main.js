    const contactForm = document.getElementById('contactForm');
    const contactList = document.getElementById('contactList');
    const firstName = document.getElementById('firstName');
    const lastName = document.getElementById('lastName');
    const phone = document.getElementById('phone');
    const email = document.getElementById('email');
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const cancelBtn = document.getElementById('cancelBtn');

    let contacts = JSON.parse(localStorage.getItem('contacts')) || [];
    let editIndex = null; 

    function saveToStorage() {
      localStorage.setItem('contacts', JSON.stringify(contacts));
    }

    function renderContacts() {
      contactList.innerHTML = '';
      contacts.forEach((c, i) => {
        const li = document.createElement('li');
        li.innerHTML = `
          <span><b>${escapeHtml(c.firstName)} ${escapeHtml(c.lastName)}</b> | 📞 ${escapeHtml(c.phone)} | ✉️ ${escapeHtml(c.email)}</span>
          <span>
            <button data-action="edit" data-index="${i}" class="edit-btn">Редагувати</button>
            <button data-action="delete" data-index="${i}" class="delete-btn">Видалити</button>
          </span>
        `;
        contactList.appendChild(li);
      });
    }

    function escapeHtml(str = '') {
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
    }

    contactList.addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      const action = btn.dataset.action;
      const index = Number(btn.dataset.index);
      console.log('button click', action, index); 
      if (action === 'edit') startEdit(index);
      if (action === 'delete') deleteContact(index);
    });

    function startEdit(index) {
      const c = contacts[index];
      if (!c) return;
      firstName.value = c.firstName;
      lastName.value = c.lastName;
      phone.value = c.phone;
      email.value = c.email;
      editIndex = index;
      submitBtn.textContent = 'Зберегти';
      cancelBtn.style.display = 'inline-block';
    }

    function deleteContact(index) {
      if (!confirm('Видалити контакт?')) return;
      contacts.splice(index, 1);
      saveToStorage();
      renderContacts();
      if (editIndex !== null && editIndex === index) {
        resetFormState();
      }
    }

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const newContact = {
        firstName: firstName.value.trim(),
        lastName: lastName.value.trim(),
        phone: phone.value.trim(),
        email: email.value.trim()
      };
      if (!newContact.firstName || !newContact.lastName) {
        alert('Імʼя та прізвище обовʼязкові');
        return;
      }
      if (editIndex === null) {
        contacts.push(newContact);
      } else {
        contacts[editIndex] = newContact;
      }
      saveToStorage();
      renderContacts();
      resetFormState();
      contactForm.reset();
    });

    cancelBtn.addEventListener('click', () => {
      resetFormState();
      contactForm.reset();
    });

    function resetFormState() {
      editIndex = null;
      submitBtn.textContent = 'Додати';
      cancelBtn.style.display = 'none';
    }

    renderContacts();
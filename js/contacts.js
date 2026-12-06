/**
 * SOMELIA SR MVP — Client RegEx Feedback Form Validation (contacts.html)
 */
(function initSomeliaSrContacts() {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('sr-contact-form');
    if (!form) return;

    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const phoneInput = document.getElementById('contact-phone');
    const msgInput = document.getElementById('contact-message');
    const agreeInput = document.getElementById('contact-agree');

    const nameErr = document.getElementById('contact-name-error');
    const emailErr = document.getElementById('contact-email-error');
    const phoneErr = document.getElementById('contact-phone-error');
    const msgErr = document.getElementById('contact-message-error');
    const agreeErr = document.getElementById('contact-agree-error');

    const modal = document.getElementById('sr-contact-modal');
    const modalClose = document.getElementById('sr-contact-modal-close');
    const summaryEl = document.getElementById('sr-contact-summary');

    const RE_NAME = /^[a-zA-Zа-яА-ЯіІїЇєЄґҐ'’\-\s]{3,60}$/;
    const RE_EMAIL = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const RE_PHONE = /^\+380\d{9}$/;

    function setState(input, errEl, ok, msg) {
      if (!input) return ok;
      input.classList.toggle('border-red-500', !ok);
      input.classList.toggle('border-emerald-500', ok);
      input.setAttribute('aria-invalid', String(!ok));
      if (errEl) {
        errEl.textContent = ok ? '' : msg;
        errEl.classList.toggle('hidden', ok);
      }
      return ok;
    }

    function checkName() {
      const v = (nameInput.value || '').trim();
      const words = v.split(/\s+/).filter(Boolean);
      const ok = RE_NAME.test(v) && words.length >= 2 && !/(.)\1{2,}/iu.test(v);
      return setState(nameInput, nameErr, ok, "Введіть ім'я та прізвище (мін. 2 слова без цифр).");
    }

    function checkEmail() {
      const v = (emailInput.value || '').trim();
      return setState(emailInput, emailErr, RE_EMAIL.test(v), 'Введіть коректну email-адресу (напр. name@example.com).');
    }

    function checkPhone() {
      let v = (phoneInput.value || '').replace(/[\s\-()]/g, '');
      if (/^0\d{9}$/.test(v)) {
        v = '+38' + v;
        phoneInput.value = v;
      }
      return setState(phoneInput, phoneErr, RE_PHONE.test(v), 'Формат телефону: +380XXXXXXXXX (або 0XXXXXXXXX).');
    }

    function checkMsg() {
      const v = (msgInput.value || '').trim();
      return setState(msgInput, msgErr, v.length >= 10, 'Повідомлення має містити щонайменше 10 символів.');
    }

    function checkAgree() {
      const ok = Boolean(agreeInput && agreeInput.checked);
      if (agreeErr) {
        agreeErr.textContent = ok ? '' : 'Підтвердіть згоду на обробку звернення.';
        agreeErr.classList.toggle('hidden', ok);
      }
      return ok;
    }

    if (nameInput) nameInput.addEventListener('blur', checkName);
    if (emailInput) emailInput.addEventListener('blur', checkEmail);
    if (phoneInput) phoneInput.addEventListener('blur', checkPhone);
    if (msgInput) msgInput.addEventListener('blur', checkMsg);
    if (agreeInput) agreeInput.addEventListener('change', checkAgree);

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const ok = checkName() & checkEmail() & checkPhone() & checkMsg() & checkAgree();
      if (!ok) return;

      if (summaryEl) {
        summaryEl.textContent = nameInput.value.trim() + ' • ' + emailInput.value.trim() + ' • ' + phoneInput.value.trim();
      }
      if (window.SomeliaAnalytics) {
        window.SomeliaAnalytics.trackEvent('contact_submit', { status: 'valid' });
      }
      if (modal) {
        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
      }
      form.reset();
      [nameInput, emailInput, phoneInput, msgInput].forEach(function (inp) {
        if (inp) inp.classList.remove('border-emerald-500', 'border-red-500');
      });
    });

    if (modalClose && modal) {
      modalClose.addEventListener('click', function () {
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
      });
    }
  });
})();

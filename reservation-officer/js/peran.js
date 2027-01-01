/* tombol profil + menu ganti peran (komponen bersama: ../js/core/role.js) */
document.getElementById('peran').outerHTML = RoleMenu.html('ro', '../', `<i class="av"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/></svg></i><span class="n-rolemenu__label" style="margin:0">Profil Reservation Officer</span>`);

function tampilHalaman(idHalaman) {
  var semuaHalaman = document.querySelectorAll('.halaman');
  for (var i = 0; i < semuaHalaman.length; i++) {
    semuaHalaman[i].classList.remove('aktif');
  }
  document.getElementById(idHalaman).classList.add('aktif');
  window.scrollTo(0, 0);
}

function kirimKomentar() {
  var nama     = document.getElementById('nama').value;
  var komentar = document.getElementById('komentar').value;

  if (nama == '' || komentar == '') {
    alert('Harap isi nama dan komentar!');
    return;
  }

  var daftar = document.getElementById('daftar-komentar');

  var item = document.createElement('div');
  item.classList.add('komentar-item');
  item.innerHTML = '<p class="komentar-nama">' + nama + '</p>' +
    '<p class="komentar-teks">' + komentar + '</p>';

  daftar.appendChild(item);

  document.getElementById('nama').value     = '';
  document.getElementById('komentar').value = '';
}

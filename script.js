function kirimData() {
    // 1. Mengakses elemen menggunakan DOM (Modul 11) [cite: 277]
    const nama = document.getElementById("nama").value;
    const nim = document.getElementById("nim").value;
    const alamat = document.getElementById("alamat").value;
    const angkatan = document.getElementById("angkatan").value;
    const tanggal = document.getElementById("tanggal").value;
    
    // Memilih elemen radio yang sedang diceklis (Modul 11) [cite: 280]
    const radioPeminatan = document.querySelector("input[name='peminatan']:checked");
    const peminatan = radioPeminatan ? radioPeminatan.value : "";

    // 2. Validasi input agar tidak kosong
    if (!nama || !nim || !peminatan || !angkatan || !tanggal) {
        Swal.fire({
            icon: 'error',
            title: 'Oops...',
            text: 'Harap lengkapi semua field pendaftaran!',
            background: '#1a1a2e',
            color: '#fff'
        });
        return;
    }

    // 3. Mendapatkan Jam Pengisian secara real-time
    const sekarang = new Date();
    const jam = sekarang.getHours().toString().padStart(2, '0');
    const menit = sekarang.getMinutes().toString().padStart(2, '0');
    const detik = sekarang.getSeconds().toString().padStart(2, '0');
    const waktuPengisian = `${jam}:${menit}:${detik}`;

    // 4. Alert Berhasil (SweetAlert2)
    Swal.fire({
        icon: 'success',
        title: 'Pendaftaran Berhasil!',
        text: 'Data anda telah tersimpan di sistem.',
        background: '#1a1a2e',
        color: '#fff',
        timer: 2000,
        showConfirmButton: false
    });

    // 5. Menampilkan Tabel Hasil di bawah form
    const containerHasil = document.getElementById("containerHasil");
    const tabelWrapper = document.getElementById("tabelWrapper");

    containerHasil.style.display = "block";
    tabelWrapper.innerHTML = `
        <table>
            <thead>
                <tr>
                    <th>Informasi</th>
                    <th>Detail Pengisian Mahasiswa</th>
                </tr>
            </thead>
            <tbody>
                <tr><td><b>Nama</b></td><td>${nama}</td></tr>
                <tr><td><b>NIM</b></td><td>${nim}</td></tr>
                <tr><td><b>Peminatan</b></td><td>${peminatan}</td></tr>
                <tr><td><b>Alamat</b></td><td>${alamat}</td></tr>
                <tr><td><b>Angkatan</b></td><td>${angkatan}</td></tr>
                <tr><td><b>Tanggal Input</b></td><td>${tanggal}</td></tr>
                <tr><td><b>Jam Submit</b></td><td style="color: #7d7dff; font-weight: bold;">${waktuPengisian} WIB</td></tr>
            </tbody>
        </table>
    `;
}
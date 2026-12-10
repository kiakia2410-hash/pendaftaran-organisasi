
// Mengambil elemen formulir dan notifikasi
const form = document.getElementById("formDaftar");
const notification = document.getElementById("notification");

// Event ketika formulir dikirim
form.addEventListener("submit", function(event) {

    // Mencegah halaman melakukan refresh
    event.preventDefault();

    // Mengambil nilai input
    const nama = document.getElementById("nama").value.trim();
    const nim = document.getElementById("nim").value.trim();
    const email = document.getElementById("email").value.trim();
    const prodi = document.getElementById("prodi").value;
    const alasan = document.getElementById("alasan").value.trim();

    // Menyembunyikan notifikasi sebelumnya
    notification.style.display = "none";
    notification.classList.remove("error");

    // Validasi kolom wajib
    if (!nama || !nim || !email || !prodi || !alasan) {
        tampilkanPesan("Semua kolom wajib diisi!", true);
        return;
    }

    // Validasi format email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        tampilkanPesan("Format email tidak valid! Contoh: nama@email.com", true);
        return;
    }

    // Menampilkan pesan pendaftaran berhasil
    tampilkanPesan(
        "Pendaftaran berhasil! Terima kasih, " + nama +
        ", sudah mendaftar sebagai anggota HIMA Informatika.",
        false
    );

    // Mengosongkan formulir
    form.reset();

    // Mengarahkan tampilan ke notifikasi
    notification.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});

// Fungsi untuk menampilkan notifikasi
function tampilkanPesan(pesan, isError) {
    notification.textContent = pesan;
    notification.style.display = "block";

    if (isError) {
        notification.classList.add("error");
    } else {
        notification.classList.remove("error");
    }
}

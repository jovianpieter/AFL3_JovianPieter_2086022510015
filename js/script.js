// Menunggu sampai seluruh elemen HTML di halaman selesai dimuat
document.addEventListener("DOMContentLoaded", function() {

    // =========================================================
    // 1. LOGIKA UNTUK HALAMAN CONTACT (Validasi Form & Alert)
    // =========================================================
    const contactForm = document.getElementById("contactForm");

    // Mengecek apakah form kontak ada di halaman ini
    if (contactForm) {
        contactForm.addEventListener("submit", function(event) {
            // Mencegah browser me-refresh halaman secara otomatis saat tombol diklik
            event.preventDefault();

            // Mengambil nilai dari inputan pengguna dan menghilangkan spasi berlebih (.trim)
            const name = document.getElementById("inputName").value.trim();
            const email = document.getElementById("inputEmail").value.trim();
            const topic = document.getElementById("inputTopic").value; // Dropdown
            const message = document.getElementById("inputMessage").value.trim();

            // A. Validasi Input Kosong (Memunculkan Alert jika ada yang belum diisi)
            if (name === "" || email === "" || topic === "" || message === "") {
                alert("Peringatan: Harap isi semua kolom, termasuk pilihan Topik Diskusi sebelum mengirim pesan.");
                return; // Menghentikan proses agar form tidak terkirim
            }

            // B. Validasi Format Email Sederhana (Harus ada @ dan .)
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email)) {
                alert("Peringatan: Format email tidak valid. Pastikan penulisan email sudah benar.");
                return;
            }

            // C. Jika semua validasi lolos (Memberikan feedback Alert Berhasil)
            alert("Pesan Berhasil Dikirim!\n\nTerima kasih, " + name + ".\nPesan Anda mengenai topik '" + topic + "' telah kami terima dan akan segera direspons.");
            
            // Mereset (mengosongkan) form kembali setelah berhasil dikirim
            contactForm.reset();
        });
    }

    // =========================================================
    // 2. LOGIKA UNTUK HALAMAN GALLERY (Interaksi Modal Dinamis)
    // =========================================================
    const galleryModal = document.getElementById('galleryModal');
    
    // Mengecek apakah elemen modal galeri ada di halaman ini
    if (galleryModal) {
        // Event listener bawaan Bootstrap: berjalan saat modal akan ditampilkan
        galleryModal.addEventListener('show.bs.modal', function (event) {
            // Menangkap elemen (card gambar) yang baru saja diklik pengguna
            const button = event.relatedTarget;
            
            // Mencari tag <img> di dalam card yang diklik tersebut
            const imgElement = button.querySelector('img');
            
            // Mengambil sumber gambar besar dan judul dari atribut data-bs yang kita buat di HTML
            const imgSrc = imgElement.getAttribute('data-bs-imgsrc');
            const imgTitle = imgElement.getAttribute('data-bs-title');
            
            // Mencari elemen target di dalam Modal
            const modalImage = document.getElementById('modalDynamicImage');
            const modalTitle = document.getElementById('modalDynamicTitle');
            
            // Mengganti isi Modal dengan gambar dan judul yang sesuai
            modalImage.src = imgSrc;
            modalTitle.textContent = imgTitle;
        });
    }

});
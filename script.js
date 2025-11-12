// Tunggu hingga theme_engine.js selesai memuat
document.addEventListener('DOMContentLoaded', () => {
    
    // Ambil wadah chat
    const chatBox = document.getElementById('chat-box');

    // Observer untuk mendeteksi elemen baru (pesan baru)
    const observer = new MutationObserver(mutations => {
        mutations.forEach(mutation => {
            // Jika ada node baru yang ditambahkan (yaitu pesan baru)
            mutation.addedNodes.forEach(node => {
                // Pastikan itu adalah elemen pesan yang valid
                if (node.nodeType === 1 && node.classList.contains('chat-message')) {
                    
                    // 1. Terapkan state awal (tersembunyi dan bergeser)
                    node.classList.add('initial-state');

                    // 2. Paksa reflow browser (agar transisi bekerja)
                    void node.offsetWidth; 

                    // 3. Hapus state awal setelah penundaan singkat untuk memicu animasi CSS
                    setTimeout(() => {
                        node.classList.remove('initial-state');
                    }, 10); // Penundaan sangat singkat

                    // 4. (Opsional) Batasi jumlah pesan agar tidak menumpuk
                    while (chatBox.children.length > 20) {
                        chatBox.removeChild(chatBox.children[0]);
                    }
                }
            });
        });
    });

    // Mulai mengamati perubahan pada chat-box
    observer.observe(chatBox, { childList: true });
});
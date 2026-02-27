const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors()); 
app.use(express.json()); 

const PAKASIR_SLUG = "pstar7";
const PAKASIR_API_KEY = "ButOHor71fHbztLYe0sJJzuNtfVlHHCD"; 

// Data produk sementara
const produkPanel = {
    "panel-4gb": { nama: "Panel Pterodactyl 4GB", harga: 15000 },
    "panel-8gb": { nama: "Panel Pterodactyl 8GB", harga: 25000 }
};

// Endpoint untuk checkout
app.post('/api/checkout', (req, res) => {
    const { id_produk, nama_pembeli, whatsapp_pembeli } = req.body;
    
    const produk = produkPanel[id_produk];
    if (!produk) {
        return res.status(400).json({ error: "Produk tidak ditemukan" });
    }

    try {
        const invoice_id = `INV-${Date.now()}`;
        
        // ✅ PERBAIKAN DI SINI: Hapus "app." jadi langsung pakasir.com
        const checkoutUrl = `https://pakasir.com/pay/${PAKASIR_SLUG}/${produk.harga}?order_id=${invoice_id}`;

        console.log(`[+] Pesanan masuk dari: ${nama_pembeli} (${whatsapp_pembeli})`);
        console.log(`[+] Mengarahkan ke: ${checkoutUrl}`);

        res.json({
            status: "success",
            pesan: "Transaksi berhasil dibuat!",
            invoice_id: invoice_id,
            checkout_url: checkoutUrl 
        });

    } catch (error) {
        console.error("Gagal memproses pesanan:", error);
        res.status(500).json({ error: "Sistem error saat membuat pesanan." });
    }
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`🚀 Backend Webstore berjalan di http://localhost:${PORT}`);
});

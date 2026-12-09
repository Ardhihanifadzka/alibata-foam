document.addEventListener('alpine:init', () => {
    // 1. Logika untuk Section 3: Sebaran Penjualan (Peta)
    Alpine.data('sebaranApp', () => ({
        selectedKey: 'bogor',
        regions: {
            bogor: { x: 27.6, y: 73.2, label: 'Bogor (Pusat)', labelClass: '-translate-x-1/2 mt-2', badge: 'Pusat Produksi', eta: 'Parung, Bogor • Jawa Barat', title: 'Parung, Bogor (Pusat Produksi)', desc: 'Titik pusat produksi dan pengiriman utama kasur Alibata Foam sejak 2022 untuk kebutuhan satuan, grosir, maupun ukuran custom.', products: 'Classic Bed, Family Bed, Flip Bed & Custom' },
            jabodetabek: { x: 27.0, y: 69.8, label: 'Jabodetabek', labelClass: '-translate-x-full -translate-y-1/2 pr-2.5', badge: 'Jalur Utama', eta: 'Jakarta, Bogor, Depok, Tangerang, Bekasi', title: 'Jabodetabek', desc: 'Jangkauan pengiriman rutin di kawasan metropolitan Jabodetabek langsung dari pusat produksi di Bogor.', products: 'Family Bed, Flip Bed & Classic Bed' },
            jabar: { x: 31.8, y: 73.8, label: 'Jawa Barat', labelClass: '-translate-x-1/2 mt-2', badge: 'Area Sebaran', eta: 'Berbagai kota & kabupaten di Jawa Barat', title: 'Jawa Barat', desc: 'Menjangkau berbagai wilayah di Jawa Barat dengan rute distribusi yang terhubung langsung dari Bogor.', products: 'Classic Bed & Family Bed' },
            jateng: { x: 38.2, y: 74.8, label: 'Jawa Tengah', labelClass: '-translate-x-1/2 mt-2', badge: 'Area Sebaran', eta: 'Wilayah Jawa Tengah', title: 'Jawa Tengah', desc: 'Pengiriman terjadwal menuju kota dan kabupaten di Jawa Tengah melalui jalur darat.', products: 'Family Bed & Flip Bed' },
            jatim: { x: 45.2, y: 76.2, label: 'Jawa Timur', labelClass: '-translate-x-1/2 mt-2', badge: 'Area Sebaran', eta: 'Wilayah Jawa Timur', title: 'Jawa Timur', desc: 'Distribusi produk kasur Alibata ke berbagai daerah di Jawa Timur.', products: 'Classic Bed, Family Bed & Flip Bed' },
            bali: { x: 51.8, y: 78.2, label: 'Bali', labelClass: '-translate-x-1/2 mt-2', badge: 'Luar Pulau', eta: 'Pulau Bali', title: 'Bali', desc: 'Melayani pengiriman produk kasur busa Alibata ke wilayah Bali sesuai jadwal ekspedisi.', products: 'Family Bed & Flip Bed' },
            palembang: { x: 23.0, y: 57.5, label: 'Palembang', labelClass: '-translate-x-full -translate-y-1/2 pr-2.5', badge: 'Luar Pulau', eta: 'Palembang & sekitarnya', title: 'Palembang', desc: 'Salah satu titik tujuan pengiriman utama di bagian selatan Sumatra untuk kasur busa Alibata.', products: 'Classic Bed (Kasur Palembang)' },
            sumatra: { x: 15.6, y: 41.2, label: 'Sumatra', labelClass: '-translate-x-full -translate-y-1/2 pr-2.5', badge: 'Luar Pulau', eta: 'Berbagai wilayah di Sumatra', title: 'Sumatra', desc: 'Jalur pengiriman antarpulau ke berbagai kota di Pulau Sumatra.', products: 'Classic Bed & Flip Bed' },
            kalimantan: { x: 43.5, y: 42.0, label: 'Kalimantan', labelClass: '-translate-x-1/2 -translate-y-full -mt-2', badge: 'Luar Pulau', eta: 'Berbagai wilayah di Kalimantan', title: 'Kalimantan', desc: 'Pengiriman ke wilayah Kalimantan menggunakan rute kargo yang disesuaikan dengan tujuan.', products: 'Family Bed & Classic Bed' }
        },
        get active() { return this.regions[this.selectedKey] || this.regions.bogor;
        },
        
        selectRegion(key) {
            if (this.regions[key]) this.selectedKey = key;
        }
        
    }));

    // 2. Logika untuk Section 5: Bedah Isi Kasur
    Alpine.data('bedahKasurApp', () => ({
        pressedTop: false,
        activePoint: 'kulitan_atas',
        points: {
            quilting_kiri: { kode: 'Titik 1 • Permukaan Atas', nama: 'Kain Quilting & Dakron', karakter: 'Sentuhan luar berpola & empuk awal', deskripsi: 'Permukaan kain quilting berpola di bagian atas kasur yang memberi kesan rapi dan lembut saat mulai disentuh.' },
            dagingan_empuk: { kode: 'Titik 2 • Lapisan Empuk Atas', nama: 'Busa Dagingan / Super Soft', karakter: 'Empuk & membal saat ditekan', deskripsi: 'Lapisan busa empuk di bagian atas-internal yang memberi efek empuk ketika disentuh lalu kembali ke bentuk semula.' },
            kulitan_atas: { kode: 'Titik 3 • Lapisan Kulitan Atas', nama: 'Busa Kulitan Atas', karakter: 'Meratakan permukaan lapisan atas', deskripsi: 'Lapisan busa di bagian atas yang membantu meratakan bidang tidur dan menopang lapisan empuk di atasnya.' },
            rebonded: { kode: 'Titik 4 • Inti Tengah Kasur', nama: 'Busa Rebonded', karakter: 'Padat, berbintik & kokoh tanpa per', deskripsi: 'Inti busa rebonded berwarna bintik padat di tengah kasur yang menopang bobot tubuh dengan stabil dan tahan lama.' },
            tulangan_kiri: { kode: 'Titik 5 • Sisi Kiri Kasur', nama: 'Busa Tulangan Samping (Kiri)', karakter: 'Penopang tepi sisi kiri', deskripsi: 'Bagian busa penopang di sisi kiri kasur untuk menjaga bentuk tepi agar tidak mudah melesak.' },
            dagingan_samping: { kode: 'Titik 6 • Sisi Dalam Kasur', nama: 'Busa Dagingan (Samping)', karakter: 'Pengisi ruang sisi kasur', deskripsi: 'Lapisan busa pengisi di sisi kasur yang membantu menyatukan struktur tepi dengan bagian dalam kasur.' },
            tulangan_kanan: { kode: 'Titik 7 • Sisi Kanan Kasur', nama: 'Busa Tulangan Samping (Kanan)', karakter: 'Penopang tepi sisi kanan', deskripsi: 'Bagian busa penopang di sisi kanan kasur untuk menjaga kekokohan tepi kasur.' },
            kulitan_bawah: { kode: 'Titik 8 • Dasar Kasur', nama: 'Busa Kulitan Bawah', karakter: 'Lapisan dasar penopang bawah', deskripsi: 'Lapisan busa di bagian bawah kasur yang menjadi alas dasar saat kasur diletakkan di lantai atau dipan.' }
        },
        get current() { return this.points[this.activePoint] || this.points.kulitan_atas; }
    }));

    // 3. Logika untuk Section 8: Kalkulator Harga
    Alpine.data('kalkulatorApp', () => ({
        jenisKasur: 'classic',
        tambahBantal: false,
        jumlahBantal: 1,
        ukuran: 'single',
        customLebar: 90,
        customPanjang: 200,
        hargaBantal: 45000,
        seriMeta: {
            classic: { nama: 'Classic Bed', minSizeKey: 'single', minSizeName: 'Single', minLebar: 90, minPanjang: 200, baseHarga: 200000 },
            family: { nama: 'Family Bed', minSizeKey: 'double', minSizeName: 'Double', minLebar: 160, minPanjang: 200, baseHarga: 350000 },
            flip: { nama: 'Flip Bed', minSizeKey: 'super_single', minSizeName: 'Super Single', minLebar: 120, minPanjang: 200, baseHarga: 500000 }
        },
        sizeCatalog: [
            { key: 'single', nama: 'Single', dimensi: '90 × 200 cm', rank: 1, mult: 1.0 },
            { key: 'super_single', nama: 'Super Single', dimensi: '120 × 200 cm', rank: 2, mult: 1.25 },
            { key: 'double', nama: 'Double', dimensi: '160 × 200 cm', rank: 3, mult: 1.5 },
            { key: 'luxury', nama: 'Luxury', dimensi: '180 × 200 cm', rank: 4, mult: 1.85 }
        ],
        minRankByJenis: { classic: 1, flip: 2, family: 3 },
        init() {
            window.addEventListener('pilih-kasur', (event) => { 
                if (this.seriMeta[event.detail]) {
                    this.selectJenis(event.detail); 
                }
            });
        },
        isSizeDisabled(sizeKey) {
            const item = this.sizeCatalog.find(s => s.key === sizeKey);
            if (!item) return false;
            return item.rank < (this.minRankByJenis[this.jenisKasur] || 1);
        },
        selectJenis(jenis) {
            if (!this.seriMeta[jenis]) return;
            this.jenisKasur = jenis;
            const meta = this.seriMeta[jenis];
            if (this.ukuran === 'custom') {
                this.customLebar = Math.max(Number(this.customLebar) || meta.minLebar, meta.minLebar);
                this.customPanjang = Math.max(Number(this.customPanjang) || meta.minPanjang, meta.minPanjang);
            } else if (this.isSizeDisabled(this.ukuran)) {
                this.ukuran = meta.minSizeKey;
            }
        },
        selectSize(sizeKey) { if (this.isSizeDisabled(sizeKey)) return; this.ukuran = sizeKey; },
        selectCustom() {
            this.ukuran = 'custom';
            const meta = this.seriMeta[this.jenisKasur];
            this.customLebar = Math.max(Number(this.customLebar) || meta.minLebar, meta.minLebar);
            this.customPanjang = Math.max(Number(this.customPanjang) || meta.minPanjang, meta.minPanjang);
        },
        enforceMinCustom() {
            const meta = this.seriMeta[this.jenisKasur];
            if (Number(this.customLebar) < meta.minLebar) this.customLebar = meta.minLebar;
            if (Number(this.customPanjang) < meta.minPanjang) this.customPanjang = meta.minPanjang;
        },
        get activeMeta() { return this.seriMeta[this.jenisKasur] || this.seriMeta.classic; },
        get totalHarga() {
            const meta = this.activeMeta;
            let hargaKasur = meta.baseHarga;
            if (this.ukuran === 'custom') {
                const w = Math.max(Number(this.customLebar) || meta.minLebar, meta.minLebar);
                const l = Math.max(Number(this.customPanjang) || meta.minPanjang, meta.minPanjang);
                const rasioLuas = (w * l) / (meta.minLebar * meta.minPanjang);
                hargaKasur = Math.round((meta.baseHarga * rasioLuas) / 1000) * 1000;
            } else {
                const selected = this.sizeCatalog.find(s => s.key === this.ukuran);
                const minItem = this.sizeCatalog.find(s => s.key === meta.minSizeKey);
                const relMult = selected && minItem ? (selected.mult / minItem.mult) : 1;
                hargaKasur = Math.round((meta.baseHarga * relMult) / 1000) * 1000;
            }
            const totalBantal = this.tambahBantal ? Math.max(1, Number(this.jumlahBantal) || 1) * this.hargaBantal : 0;
            return hargaKasur + totalBantal;
        },
        formatRupiah(angka) { return 'Rp ' + Number(angka || 0).toLocaleString('id-ID'); }
    }));
});
const API_URL = 'http://localhost:5000/api/books';
let kitapListesi = [];
let guncellemeModu = false;
const darkModeToggle = document.getElementById('darkModeToggle');
const body = document.body;

if (localStorage.getItem('karanlikMod') === 'aktif') {
    body.classList.add('dark-mode');
    darkModeToggle.innerHTML = '☀️ Aydınlık Mod';
}

darkModeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');

    if (body.classList.contains('dark-mode')) {
        localStorage.setItem('karanlikMod', 'aktif');
        darkModeToggle.innerHTML = '☀️ Aydınlık Mod';
    } else {
        localStorage.setItem('karanlikMod', 'pasif');
        darkModeToggle.innerHTML = '🌙 Karanlık Mod';
    }
});


let aktifSayfa = 1;
const sayfaBasinaKitap = 10;

document.getElementById('listeKutucugu').addEventListener('change', function (olay) {
    const listeAlani = document.getElementById('listeAlani');
    if (olay.target.checked === true) {
        listeAlani.classList.remove('gizli');
        kitaplariGetir();
    } else {
        listeAlani.classList.add('gizli');
    }
});

async function kitaplariGetir() {
    const cevap = await fetch(API_URL);
    kitapListesi = await cevap.json();
    kitapListesi.sort((a, b) => a.id - b.id);

    
    const toplamSayfa = Math.ceil(kitapListesi.length / sayfaBasinaKitap);
    if (aktifSayfa > toplamSayfa && toplamSayfa > 0) {
        aktifSayfa = toplamSayfa;
    }

    kitaplariEkranaYazdir();
    sayfalamaDugmeleriniOlustur();
}

function kitaplariEkranaYazdir() {
    const tablo = document.getElementById('bookTableBody');
    tablo.innerHTML = '';

    const baslangicIndeksi = (aktifSayfa - 1) * sayfaBasinaKitap;
    const bitisIndeksi = baslangicIndeksi + sayfaBasinaKitap;
    const gosterilecekKitaplar = kitapListesi.slice(baslangicIndeksi, bitisIndeksi);

    gosterilecekKitaplar.forEach(kitap => {
        const satir = document.createElement('tr');
        satir.innerHTML = `
            <td>${kitap.id}</td>
            <td>${kitap.bookName}</td>
            <td>${kitap.author}</td>
            <td>${kitap.category}</td>
            <td class="fiyat-sutunu">${kitap.price} ₺</td>
            <td>${kitap.publishYear}</td>
            <td>
                <button class="btn-edit" onclick="duzenleButonunaBasildi(${kitap.id})">Düzenle</button>
                <button class="btn-delete" onclick="silButonunaBasildi(${kitap.id})">Sil</button>
            </td>
        `;
        tablo.appendChild(satir);
    });
}

function sayfalamaDugmeleriniOlustur() {
    const sayfalamaAlani = document.getElementById('sayfalamaAlani');
    if (!sayfalamaAlani) return;

    sayfalamaAlani.innerHTML = '';
    const toplamSayfa = Math.ceil(kitapListesi.length / sayfaBasinaKitap);

    for (let i = 1; i <= toplamSayfa; i++) {
        const btn = document.createElement('button');
        btn.textContent = i;
        btn.className = `page-btn ${i === aktifSayfa ? 'active' : ''}`;

        btn.onclick = () => {
            aktifSayfa = i;
            kitaplariEkranaYazdir();
            sayfalamaDugmeleriniOlustur();
        };
        sayfalamaAlani.appendChild(btn);
    }
}

window.duzenleButonunaBasildi = function (id) {
    const secilenKitap = kitapListesi.find(k => k.id === id);
    document.getElementById('bookId').value = secilenKitap.id;
    document.getElementById('bookName').value = secilenKitap.bookName;
    document.getElementById('author').value = secilenKitap.author;
    document.getElementById('category').value = secilenKitap.category;
    document.getElementById('price').value = secilenKitap.price;
    document.getElementById('publishYear').value = secilenKitap.publishYear;

    guncellemeModu = true;
    document.getElementById('submitBtn').textContent = 'Kitabı Güncelle';
    document.getElementById('cancelBtn').classList.remove('gizli');
    window.scrollTo(0, 0);
}

document.getElementById('cancelBtn').addEventListener('click', formuSifirla);

function formuSifirla() {
    document.getElementById('bookForm').reset();
    document.getElementById('bookId').value = '';
    guncellemeModu = false;
    document.getElementById('submitBtn').textContent = 'Kitabı Kaydet';
    document.getElementById('cancelBtn').classList.add('gizli');
}

function bildirimGoster(mesaj, arkaPlanRengi = '#28a745') {
    const bildirim = document.createElement('div');
    bildirim.textContent = mesaj;

    
    bildirim.classList.add('bildirim');

    
    bildirim.style.backgroundColor = arkaPlanRengi;

    document.body.appendChild(bildirim);
    setTimeout(() => { bildirim.remove(); }, 3000);
}

window.silButonunaBasildi = async function (id) {
    const onay = confirm("Bu kitabı silmek istediğinize emin misiniz?");
    if (onay === false) return;
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });

    bildirimGoster('Kitap başarıyla silindi!', '#ef4444');
    kitaplariGetir();
}

document.getElementById('bookForm').addEventListener('submit', async (olay) => {
    olay.preventDefault();

    const gidenVeri = {
        bookName: document.getElementById('bookName').value,
        author: document.getElementById('author').value,
        category: document.getElementById('category').value,
        price: parseFloat(document.getElementById('price').value),
        publishYear: parseInt(document.getElementById('publishYear').value)
    };

    if (guncellemeModu === true) {
        const id = document.getElementById('bookId').value;
        gidenVeri.id = parseInt(id);
        await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(gidenVeri)
        });
        bildirimGoster('Kitap başarıyla güncellendi!');
    } else {
        await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(gidenVeri)
        });
        bildirimGoster('Kitap başarıyla eklendi!', '#f97316');
    }

    formuSifirla();
    const kutucukIsaretliMi = document.getElementById('listeKutucugu').checked;
    if (kutucukIsaretliMi) {
        kitaplariGetir();
    }
});
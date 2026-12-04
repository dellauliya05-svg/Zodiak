// =========================================================================
// 1. DATA ZODIAK ASLI KAMU
// =========================================================================
const zodiacData = [
    { sign: "Aries", start: [3, 21], end: [4, 19], color: 0xff3333, traits: "Berani, yakin, antusias" },
    { sign: "Taurus", start: [4, 20], end: [5, 20], color: 0x33ff77, traits: "Andal, sabar, berdedikasi" },
    { sign: "Gemini", start: [5, 21], end: [6, 20], color: 0xffff33, traits: "Cerdas, ingin tahu, adaptif" },
    { sign: "Cancer", start: [6, 21], end: [7, 22], color: 0xeeeeee, traits: "Penuh perhatian, emosional, imajinatif" },
    { sign: "Leo", start: [7, 23], end: [8, 22], color: 0xffaa00, traits: "Pemimpin, kreatif, penuh gairah" },
    { sign: "Virgo", start: [8, 23], end: [9, 22], color: 0xaaffaa, traits: "Perfeksionis, analitis, praktis" },
    { sign: "Libra", start: [9, 23], end: [10, 22], color: 0xff88cc, traits: "Diplomatik, ramah, adil" },
    { sign: "Scorpio", start: [10, 23], end: [11, 21], color: 0x9900ff, traits: "Berani, tegas, penuh tekad" },
    { sign: "Sagittarius", start: [11, 22], end: [12, 21], color: 0x3366ff, traits: "Petualang, optimis, filosofis" },
    { sign: "Capricorn", start: [12, 22], end: [1, 19], color: 0x888888, traits: "Praktis, disiplin, bertanggung jawab" },
    { sign: "Aquarius", start: [1, 20], end: [2, 18], color: 0x00d4ff, traits: "Progresif, orisinal, mandiri" },
    { sign: "Pisces", start: [2, 19], end: [3, 20], color: 0x00ffcc, traits: "Belas kasih, artistik, intuitif, lemah lembut" }
];

// =========================================================================
// 2. INITIALIZATION THREE.JS (ALPHA TRUE AGAR BACKGROUND VIDEO TEMBUS)
// =========================================================================
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 2000);
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); 
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const loader = new THREE.TextureLoader();

// Matahari (Pusat)
const sun = new THREE.Mesh(new THREE.SphereGeometry(8, 64, 64), new THREE.MeshBasicMaterial({ color: 0xffcc00 }));
loader.load('https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/sun.jpg', (tex) => sun.material.map = tex);
scene.add(sun);

// Struktur 8 Planet
const planets = [];
const planetConfig = [
    { size: 1.0, dist: 18, speed: 0.03, color: 0xaaaaaa, texture: 'mercury.jpg' },
    { size: 1.8, dist: 26, speed: 0.015, color: 0xffcc99, texture: 'venus_surface.jpg' },
    { size: 2.0, dist: 36, speed: 0.01, color: 0x2233ff, texture: 'earth_atmos_2048.jpg' },
    { size: 1.4, dist: 48, speed: 0.008, color: 0xff4400, texture: 'mars_1k.jpg' },
    { size: 4.5, dist: 68, speed: 0.004, color: 0xd9a066, texture: 'jupiter.jpg' },
    { size: 3.8, dist: 90, speed: 0.002, color: 0xf0e68c, texture: 'saturn.jpg' },
    { size: 2.6, dist: 112, speed: 0.0015, color: 0x87ceeb, texture: 'uranus.jpg' },
    { size: 2.5, dist: 130, speed: 0.001, color: 0x0000ff, texture: 'neptune.jpg' }
];

planetConfig.forEach(p => {
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(p.size, 32, 32), new THREE.MeshStandardMaterial({ color: p.color }));
    loader.load('https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/' + p.texture, (tex) => {
        mesh.material.map = tex;
    });
    
    const orbitGroup = new THREE.Group();
    scene.add(orbitGroup);
    orbitGroup.add(mesh);
    mesh.position.x = p.dist;
    
    planets.push({ mesh, orbitGroup, speed: p.speed });
});

// Kristal Kosmik Tengah
const crystal = new THREE.Mesh(
    new THREE.TorusKnotGeometry(1.8, 0.4, 100, 16),
    new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.6, roughness: 0.2 })
);
scene.add(crystal);

// Lighting (Pencahayaan)
const pointLight = new THREE.PointLight(0xffffff, 3, 1000);
scene.add(pointLight);
scene.add(new THREE.AmbientLight(0xffffff, 0.5));

camera.position.set(0, 70, 160);
camera.lookAt(0, 0, 0);

// Loop Animasi Perputaran
function animate() {
    requestAnimationFrame(animate);
    sun.rotation.y += 0.002;
    
    planets.forEach(p => {
        p.orbitGroup.rotation.y += p.speed;
        p.mesh.rotation.y += 0.01;
    });

    crystal.position.x = Math.cos(Date.now() * 0.001) * 42;
    crystal.position.z = Math.sin(Date.now() * 0.001) * 42;
    crystal.rotation.y += 0.015;

    renderer.render(scene, camera);
}
animate();

// =========================================================================
// 3. LOGIKA UTAMA (SINKRONISASI GLOBAL WINDOW DI INSTANSI FUNGSI)
// =========================================================================
function checkZodiac() {
    // 1. Ambil input dari HTML aslimu (Kotak 1 = Tanggal, Kotak 2 = Bulan)
    const day = parseInt(document.getElementById('day').value);
    const month = parseInt(document.getElementById('month').value);
    
    // 2. Ambil elemen UI penampung teks hasil
    const resultBox = document.getElementById('result');
    const nameElem = document.getElementById('zodiacName');
    const traitsElem = document.getElementById('zodiacTraits');
    const audio = document.getElementById('bgMusic');

    // Mainkan musik latar saat tombol diklik
    if (audio) {
        audio.play().catch(error => console.log("Musik aktif setelah interaksi"));
    }

    // Jika elemen HTML belum siap, hentikan proses agar tidak eror
    if (!resultBox || !nameElem || !traitsElem) return;

    // --- VALIDASI 1: JIKA INPUT KOSONG ATAU ANGKA NGAWUR ---
    if (!day || !month || day < 1 || day > 31 || month < 1 || month > 12) {
        nameElem.innerText = "INPUT SALAH";
        nameElem.style.color = "#ff4444"; // Ubah teks jadi merah murni
        traitsElem.innerText = "Masukkan angka tanggal (1-31) dan bulan (1-12) dengan benar!";
        resultBox.style.display = "block"; // Paksa kotak hitam muncul
        return;
    }

    // --- VALIDASI 2: ANTI-30 FEBRUARI (INI YANG KAMU MINTA) ---
    const maxDays = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    if (day > maxDays[month - 1]) {
        // Suntikkan teks peringatan langsung ke tag HTML kamu
        nameElem.innerText = "Tanggal Tidak Valid!";
        nameElem.style.color = "#ff4444"; // Membuat tulisan judul menjadi merah galak
        traitsElem.innerText = `Bulan ${month} tidak memiliki tanggal ${day}. Silakan periksa kembali data kamu.`;
        
        resultBox.style.display = "block"; // Munculkan kotak hasil hitamnya
        return; // Stop kodingan di sini, jangan lanjut cari zodiak fiktif!
    }

    // --- 3. PROSES PENCARIAN ZODIAK JIKA TANGGALNYA SAH ---
    let foundSign = null;
    for (let item of zodiacData) {
        // Menyesuaikan dengan urutan data: item.start[0] itu Bulan, item.start[1] itu Tanggal
        if ((month === item.start[0] && day >= item.start[1]) || (month === item.end[0] && day <= item.end[1])) {
            foundSign = item;
            break;
        }
    }

    // --- 4. TAMPILKAN HASIL ZODIAK YANG BENAR ---
    if (foundSign) {
        nameElem.innerText = "Zodiak: " + foundSign.sign;
        nameElem.style.color = "#ffffff"; // Kembalikan teks jadi putih kalau zodiaknya ketemu
        traitsElem.innerText = "Sifat: " + foundSign.traits;
        resultBox.style.display = "block"; // Munculkan kotak hasil
        
        // Ubah warna kristal 3D (jika ada objeknya di kodingan bawahmu)
        if (typeof crystal !== 'undefined') {
            crystal.material.color.setHex(foundSign.color);
        }
    }
}
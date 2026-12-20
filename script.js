/**
 * AEROX PRO 16 — İNTERAKTİF 3D DONANIM LABORATUVARI
 * Detaylı mühendislik ortamı, çok katmanlı 3D dizüstü bilgisayar,
 * sökülebilir dış parçalar ve açığa çıkan etkileşimli iç donanımlar.
 */

// ==========================================
// 0. SES SENTEZLEYİCİ (WEB AUDIO API)
// ==========================================
let soundEnabled = true;
let audioCtx = null;

function playMechSound(type = 'detach') {
    if (!soundEnabled) return;
    try {
        if (!audioCtx) {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }

        const now = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();

        if (type === 'detach') {
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(220, now);
            osc.frequency.exponentialRampToValueAtTime(580, now + 0.16);
            osc.frequency.exponentialRampToValueAtTime(340, now + 0.28);

            gain.gain.setValueAtTime(0.08, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
        } else if (type === 'attach') {
            osc.type = 'sine';
            osc.frequency.setValueAtTime(520, now);
            osc.frequency.exponentialRampToValueAtTime(160, now + 0.18);

            gain.gain.setValueAtTime(0.1, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        } else {
            osc.type = 'sine';
            osc.frequency.setValueAtTime(640, now);
            osc.frequency.exponentialRampToValueAtTime(420, now + 0.06);

            gain.gain.setValueAtTime(0.04, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
        }

        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.32);
    } catch (e) {
        // Ses engellenirse sessiz devam et
    }
}

// ==========================================
// 1. DONANIM VERİTABANI (DIŞ & İÇ BİLEŞENLER)
// ==========================================
const HARDWARE_PARTS = [
    // --- SÖKÜLEBİLİR DIŞ DONANIMLAR (5 PARÇA) ---
    {
        id: 'bottom_cover',
        layer: 'outer',
        removable: true,
        reveals: ['motherboard', 'cooling_system', 'ram_modules', 'nvme_ssd', 'battery_pack'],
        category: 'ŞASİ & KORUMA',
        title: 'Alt Alüminyum Kasa Kapağı',
        icon: 'fa-shield-halved',
        description: 'Tek parça 6000 serisi CNC havacılık sınıfı alüminyumdan işlenmiş alt koruma plakası. Çift türbin fanlar için mikro lazer kesim hava emiş ızgaraları, 8 adet titanyum Torx T5 güvenlik vidası ve titreşim sönümleyici silikon ayaklara sahiptir.',
        specs: [
            { label: 'Malzeme', value: 'CNC 6061-T6 Alüminyum' },
            { label: 'Kalınlık', value: '1.2 mm Anodize Kaplama' },
            { label: 'Bağlantı', value: '8x Titanyum Torx T5 Vida' },
            { label: 'Hava Akışı', value: '1.420 Mikro Lazer Delik' }
        ],
        highlight: 'Bu kapağı söktüğünüzde anakart, işlemci, RTX ekran kartı, çift fanlı soğutma, RAM, SSD ve batarya modülleri açığa çıkar!',
        cameraPos: { x: 2.4, y: 2.8, z: 3.8 },
        cameraTarget: { x: 0, y: 0.6, z: 0 },
        hotspotLocal: new THREE.Vector3(0, 0.01, 0.25),
        parentGroup: 'bottom_cover'
    },
    {
        id: 'keyboard_deck',
        layer: 'outer',
        removable: true,
        reveals: ['keyboard_matrix'],
        category: 'GİRİŞ & ERGONOMİ',
        title: 'MagLev RGB Klavye Üst Plakası',
        icon: 'fa-keyboard',
        description: 'Her tuşun altında bağımsız adreslenebilir mini-LED aydınlatma ve manyetik kaldırma (MagLev) anahtar mekanizması yer alır. 1.5 mm tuş hareket mesafesi ve parmak izi tutmayan mat polikarbonat tuş başlıkları ile üstün yazım konforu sunar.',
        specs: [
            { label: 'Anahtar Tipi', value: 'Düşük Profil MagLev Taktil' },
            { label: 'Tuş Mesafesi', value: '1.5 mm / 55g Basım Kuvveti' },
            { label: 'Aydınlatma', value: 'Per-Key RGB (16.8M Renk)' },
            { label: 'Tarama Hızı', value: '1000 Hz Ultra-Polling' }
        ],
        highlight: 'Klavye plakasını söktüğünüzde altındaki makas anahtar matrisi ve altın kaplama şerit kablolar görünür hale gelir.',
        cameraPos: { x: -1.3, y: 3.4, z: 2.8 },
        cameraTarget: { x: 0, y: 0.4, z: -0.15 },
        hotspotLocal: new THREE.Vector3(-0.7, 0.25, -0.2),
        parentGroup: 'keyboard_deck'
    },
    {
        id: 'display_panel',
        layer: 'outer',
        removable: true,
        reveals: ['display_backlight'],
        category: 'GÖRÜNTÜ TEKNOLOJİSİ',
        title: '16" Tandem OLED Cam Panel',
        icon: 'fa-display',
        description: 'Çift katmanlı organik LED mimarisine sahip 16 inçlik çerçevesiz ekran; sonsuz kontrast oranı, gerçek siyahlar ve stüdyo düzeyinde renk doğruluğu sunar. Yansıma önleyici nano-dokulu Corning Gorilla Glass DXC cam ile korunur.',
        specs: [
            { label: 'Çözünürlük', value: '3840 × 2400 (4K+ 16:10)' },
            { label: 'Yenileme Hızı', value: '1 - 240 Hz ProMotion' },
            { label: 'Tepe Parlaklık', value: '1600 Nit (HDR TrueBlack)' },
            { label: 'Renk Doğruluğu', value: '%100 DCI-P3 / Delta E < 0.8' }
        ],
        highlight: 'Ekran camını söktüğünüzde arka kapak içindeki optik difüzör katmanı ve yüksek hızlı eDP 1.5 veri şeridi açığa çıkar.',
        cameraPos: { x: 0.5, y: 2.4, z: 4.8 },
        cameraTarget: { x: 0, y: 1.5, z: -1.1 },
        hotspotLocal: new THREE.Vector3(0, 1.55, 0.08),
        parentGroup: 'display_panel'
    },
    {
        id: 'touchpad_module',
        layer: 'outer',
        removable: true,
        reveals: ['haptic_engine'],
        category: 'HASSAS KONTROL',
        title: 'Haptik Cam Force-Touchpad',
        icon: 'fa-hand-pointer',
        description: 'Mekanik menteşe yerine dört köşeye yerleştirilmiş piezoelektrik basınç sensörleri kullanır. Yüzeyin her milimetresinde aynı net tıklama hissini verir ve çoklu parmak hareketlerini 240 Hz örnekleme hızıyla algılar.',
        specs: [
            { label: 'Yüzey Alanı', value: '150 × 95 mm (Geniş Format)' },
            { label: 'Cam Yüzey', value: 'Mat İşlenmiş Gorilla Glass' },
            { label: 'Basınç Algılama', value: '1024 Seviye Force-Touch' },
            { label: 'Örnekleme', value: '240 Hz Dokunmatik Tarama' }
        ],
        highlight: 'Touchpad camını söktüğünüzde altında yer alan çift Taptic doğrusal titreşim bobinlerini inceleyebilirsiniz.',
        cameraPos: { x: 0.9, y: 2.5, z: 3.2 },
        cameraTarget: { x: 0, y: 0.35, z: 0.88 },
        hotspotLocal: new THREE.Vector3(0, 0.23, 0.88),
        parentGroup: 'touchpad_module'
    },
    {
        id: 'io_ports_module',
        layer: 'outer',
        removable: true,
        reveals: ['motherboard'],
        category: 'BAĞLANTI & GENİŞLEME',
        title: 'Thunderbolt 5 & Pro I/O Bloğu',
        icon: 'fa-plug',
        description: 'Sol ve sağ yan kenarlara modüler olarak yerleştirilmiş yüksek hızlı giriş/çıkış arayüzleri. Tek kablo üzerinden 120 Gbps bant genişliği, 180W MagCharge hızlı şarj ve üç adet 4K 144Hz harici ekran desteği sunar.',
        specs: [
            { label: 'Thunderbolt 5', value: '3x USB-C (120 Gbps)' },
            { label: 'Video Çıkışı', value: 'HDMI 2.1 FRL (8K 60Hz)' },
            { label: 'Kart Okuyucu', value: 'SD Express 8.0 (985 MB/s)' },
            { label: 'Güç & Ses', value: 'MagCharge 180W + Hi-Fi DAC' }
        ],
        highlight: 'Modüler I/O kartı tasarımı sayesinde port aşınmalarında anakart değişimine gerek kalmadan servis imkanı sunar.',
        cameraPos: { x: -4.5, y: 1.7, z: 1.4 },
        cameraTarget: { x: -2.0, y: 0.3, z: -0.1 },
        hotspotLocal: new THREE.Vector3(-2.14, 0.14, -0.15),
        parentGroup: 'io_ports_module'
    },

    // --- SÖKÜLÜNCE ORTAYA ÇIKAN İÇ DONANIMLAR (7 PARÇA) ---
    {
        id: 'motherboard',
        layer: 'internal',
        removable: false,
        requiredDetached: ['bottom_cover'],
        category: 'ANA DEVRE & SİLİKON',
        title: '12-Katmanlı Anakart, CPU & RTX 5090',
        icon: 'fa-microchip',
        description: 'Altın kaplama yüksek yoğunluklu (HDI) 12 katmanlı baskılı devre kartı üzerinde 16 çekirdekli yeni nesil işlemci ve 24GB GDDR7 bellekli RTX 5090 Laptop GPU silisyum yongaları yer alır. 20 fazlı dijital VRM güç beslemesi kararlı hız aşırtma sağlar.',
        specs: [
            { label: 'İşlemci (CPU)', value: '16-Çekirdek / 5.7 GHz (3nm)' },
            { label: 'Ekran Kartı', value: 'RTX 5090 24GB GDDR7 (175W)' },
            { label: 'Yapay Zeka NPU', value: '85 TOPS Nöral Motor' },
            { label: 'PCB Mimarisi', value: '12-Katman Altın Kaplama HDI' }
        ],
        highlight: 'Sıvı metal termal arayüz ile doğrudan bakır buhar odasına temas ederek maksimum kare hızlarını korur.',
        cameraPos: { x: -1.6, y: 2.7, z: 2.5 },
        cameraTarget: { x: -0.35, y: 0.15, z: -0.25 },
        hotspotLocal: new THREE.Vector3(-0.35, 0.12, -0.25),
        parentGroup: 'base'
    },
    {
        id: 'cooling_system',
        layer: 'internal',
        removable: false,
        requiredDetached: ['bottom_cover'],
        category: 'TERMAL MÜHENDİSLİK',
        title: 'Çift Fanlı Buhar Odası Soğutma',
        icon: 'fa-fan',
        description: 'CPU ve GPU üzerindeki ısıyı anında dağıtan vakumlu bakır buhar odası (Vapor Chamber), 4 adet kompozit ısı borusu ve 89 kanatlı sıvı kristal polimer (LCP) çift türbin fanlardan oluşan gelişmiş soğutma mimarisi.',
        specs: [
            { label: 'Soğutma Kapasitesi', value: '210W Toplam TDP Desteği' },
            { label: 'Fan Yapısı', value: '2x 89-Kanatlı 0.15mm LCP Türbin' },
            { label: 'Termal Arayüz', value: 'Galyum Bazlı Sıvı Metal' },
            { label: 'Gürültü Seviyesi', value: '33 dBA (Dengeli Mod)' }
        ],
        highlight: 'Ters yönlü dönen çift türbin fanlar hava türbülansını azaltırken kasa içi sıcaklığı 11°C daha düşük tutar.',
        cameraPos: { x: 1.8, y: 2.6, z: 2.6 },
        cameraTarget: { x: 0.55, y: 0.15, z: -0.55 },
        hotspotLocal: new THREE.Vector3(0.95, 0.13, -0.62),
        parentGroup: 'base'
    },
    {
        id: 'ram_modules',
        layer: 'internal',
        removable: false,
        requiredDetached: ['bottom_cover'],
        category: 'YÜKSEK HIZLI BELLEK',
        title: '64GB Dual-Channel DDR5-6400 RAM',
        icon: 'fa-memory',
        description: 'Çift kanallı SO-DIMM yuvalarına takılı 2 adet 32GB DDR5 yüksek frekanslı bellek modülü. EMI elektromanyetik koruma kalkanları ve dahili PMIC güç yönetim entegresi ile 3D render ve yapay zeka modellerinde kesintisiz bant genişliği sağlar.',
        specs: [
            { label: 'Kapasite', value: '64 GB (2 × 32 GB Modül)' },
            { label: 'Frekans Hızı', value: '6400 MT/s (CL38 Düşük Gecikme)' },
            { label: 'Bant Genişliği', value: '102.4 GB/s Çift Kanal' },
            { label: 'Yükseltilebilirlik', value: '128 GB\'a Kadar Destek' }
        ],
        highlight: 'Kullanıcı tarafından erişilebilir çift SO-DIMM yuvası sayesinde gelecekte kolayca kapasite artırımı yapılabilir.',
        cameraPos: { x: 1.4, y: 2.3, z: 2.2 },
        cameraTarget: { x: 0.72, y: 0.14, z: 0.08 },
        hotspotLocal: new THREE.Vector3(0.75, 0.13, 0.08),
        parentGroup: 'base'
    },
    {
        id: 'nvme_ssd',
        layer: 'internal',
        removable: false,
        requiredDetached: ['bottom_cover'],
        category: 'DEPOLAMA BİRİMİ',
        title: '4TB PCIe Gen5 x4 NVMe M.2 SSD',
        icon: 'fa-hard-drive',
        description: '232-katmanlı 3D TLC NAND flash yongaları ve bakır grafen ısı dağıtıcı plakaya sahip M.2 2280 form faktörlü ultra hızlı SSD. Saniyede 14.5 GB okuma hızıyla 8K RAW video projelerini anında yükler.',
        specs: [
            { label: 'Kapasite', value: '4 TB (İkinci Boş M.2 Yuvası Mevcut)' },
            { label: 'Okuma Hızı', value: '14.500 MB/s Sıralı Okuma' },
            { label: 'Yazma Hızı', value: '12.700 MB/s Sıralı Yazma' },
            { label: 'Arayüz', value: 'PCIe 5.0 x4 NVMe 2.0' }
        ],
        highlight: 'Anakart üzerindeki ikinci M.2 Gen5 yuvası ile RAID 0 kurulumunda 28.000 MB/s hıza ulaşılabilir.',
        cameraPos: { x: -1.8, y: 2.2, z: 2.3 },
        cameraTarget: { x: -1.15, y: 0.14, z: 0.1 },
        hotspotLocal: new THREE.Vector3(-1.18, 0.13, 0.1),
        parentGroup: 'base'
    },
    {
        id: 'battery_pack',
        layer: 'internal',
        removable: false,
        requiredDetached: ['bottom_cover'],
        category: 'ENERJİ & GÜÇ YÖNETİMİ',
        title: '99.9Wh Silikon-Karbon Batarya Paketi',
        icon: 'fa-battery-full',
        description: 'Uluslararası havacılık (FAA/EASA) sınırındaki maksimum kapasite olan 99.9Wh yüksek enerji yoğunluklu 6 hücreli lityum-polimer batarya. Akıllı hücre dengeleme devresi ile 1200 şarj döngüsünden sonra bile %85 sağlığını korur.',
        specs: [
            { label: 'Kapasite', value: '99.9 Wh / 6480 mAh (6-Hücre)' },
            { label: 'Hızlı Şarj', value: '30 Dakikada %0 → %65 Dolum' },
            { label: 'Pil Ömrü', value: '16 Saate Kadar Video Oynatma' },
            { label: 'Güvenlik', value: '8-Noktalı Termal Sensör Koruması' }
        ],
        highlight: 'Yüksek yoğunluklu silikon-karbon anot teknolojisi sayesinde standart pillere göre %18 daha incedir.',
        cameraPos: { x: 0, y: 2.4, z: 3.3 },
        cameraTarget: { x: 0, y: 0.14, z: 0.85 },
        hotspotLocal: new THREE.Vector3(0, 0.13, 0.85),
        parentGroup: 'base'
    },
    {
        id: 'keyboard_matrix',
        layer: 'internal',
        removable: false,
        requiredDetached: ['keyboard_deck'],
        category: 'İÇ MEKANİZMA',
        title: 'Makas Anahtar Matrisi & Flex Kablolar',
        icon: 'fa-diagram-project',
        description: 'Klavye üst plakasının hemen altında yer alan alüminyum destek plakası, silikon kubbe (dome) anahtar matrisi ve klavye sinyallerini anakarta ileten altın kaplama esnek FFC şerit kablolar.',
        specs: [
            { label: 'Anahtar Yapısı', value: 'Çift Kademeli X-Makas Mekanizma' },
            { label: 'Bağlantı', value: '2x Altın Kaplama FFC Şerit Kablo' },
            { label: 'Koruma', value: 'IP54 Sıvı Sızdırmazlık Membranı' },
            { label: 'Dayanıklılık', value: '50 Milyon Tuş Basımı Ömrü' }
        ],
        highlight: 'Her tuş yuvasının etrafındaki mikro kanallar sıvı temasını anakarta ulaşmadan yan tahliyelere yönlendirir.',
        cameraPos: { x: 0.8, y: 3.1, z: 2.4 },
        cameraTarget: { x: 0, y: 0.25, z: -0.2 },
        hotspotLocal: new THREE.Vector3(0.45, 0.21, -0.2),
        parentGroup: 'base'
    },
    {
        id: 'haptic_engine',
        layer: 'internal',
        removable: false,
        requiredDetached: ['touchpad_module'],
        category: 'HAPTİK AKTUATÖR',
        title: 'Çift Taptic Piezo Titreşim Bobini',
        icon: 'fa-wave-square',
        description: 'Cam touchpad yüzeyinin altında yer alan elektromanyetik doğrusal rezonans aktüatörleri (LRA) ve 4 adet gerinim ölçer (strain gauge) basınç sensörü. 1 milisaniyeden kısa sürede mekanik tıklama hissi üretir.',
        specs: [
            { label: 'Aktüatör Tipi', value: '2x Doğrusal Elektromanyetik Bobin' },
            { label: 'Tepki Süresi', value: '< 0.8 Milisaniye' },
            { label: 'Sensörler', value: '4 Köşe Piezo Basınç Köprüsü' },
            { label: 'Özelleştirme', value: '3 Kademeli Tıklama Sertliği' }
        ],
        highlight: 'Video kurgu ve 3D modelleme yazılımlarında nesne hizalama noktalarında mikro titreşim geri bildirimi verir.',
        cameraPos: { x: -0.7, y: 2.2, z: 2.8 },
        cameraTarget: { x: 0, y: 0.2, z: 0.88 },
        hotspotLocal: new THREE.Vector3(0, 0.21, 0.88),
        parentGroup: 'base'
    },
    {
        id: 'display_backlight',
        layer: 'internal',
        removable: false,
        requiredDetached: ['display_panel'],
        category: 'EKRAN İÇ MİMARİSİ',
        title: 'eDP 1.5 Şerit Kablo & Alüminyum Şasi',
        icon: 'fa-solar-panel',
        description: 'OLED cam panel söküldüğünde ortaya çıkan CNC işlenmiş arka kapak iç iskeleti, elektromanyetik ekranlama folyosunu ve 4K 240Hz görüntüyü kayıpsız aktaran 40-pinli mikro koaksiyel eDP kablosunu gösterir.',
        specs: [
            { label: 'Veri Yolu', value: 'eDP 1.5 (4-Şerit UHBR13.5)' },
            { label: 'Ekranlama', value: 'Bakır-Nikel EMI Koruma Folyosu' },
            { label: 'Kamera Modülü', value: '4K Sony CMOS + IR Sensör Kartı' },
            { label: 'Menteşe', value: 'Çift Torklu Çelik Kavrama' }
        ],
        highlight: 'Wi-Fi 7 (320 MHz) ve Bluetooth 5.4 antenleri üst çerçeveye entegre edilerek maksimum sinyal gücü sağlanmıştır.',
        cameraPos: { x: 0, y: 2.3, z: 4.3 },
        cameraTarget: { x: 0, y: 1.5, z: -1.1 },
        hotspotLocal: new THREE.Vector3(0, 1.5, 0.03),
        parentGroup: 'lid'
    }
];

// RGB Klavye Renk Temaları
const RGB_MODES = [
    { name: 'Siber Mavi', color: 0x38bdf8, hex: '#38bdf8', emissiveIntensity: 1.4, rainbow: false },
    { name: 'Neon Mor', color: 0xa855f7, hex: '#a855f7', emissiveIntensity: 1.5, rainbow: false },
    { name: 'Zümrüt Yeşili', color: 0x10b981, hex: '#10b981', emissiveIntensity: 1.35, rainbow: false },
    { name: 'Spektrum RGB', color: 0xf43f5e, hex: '#f43f5e', emissiveIntensity: 1.5, rainbow: true },
    { name: 'Kapalı', color: 0x1e293b, hex: '#475569', emissiveIntensity: 0.0, rainbow: false }
];

// ==========================================
// 2. THREE.JS SAHNE, KAMERA VE RENDERER
// ==========================================
const container = document.getElementById('canvas-container');
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x050811, 0.028);

const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.1, 100);
const DEFAULT_CAM_POS = new THREE.Vector3(3.8, 2.9, 5.6);
const DEFAULT_CAM_TARGET = new THREE.Vector3(0, 0.75, 0);
camera.position.copy(DEFAULT_CAM_POS);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.22;
renderer.outputEncoding = THREE.sRGBEncoding;
container.appendChild(renderer.domElement);

// OrbitControls Ayarları
const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.minDistance = 2.0;
controls.maxDistance = 12.5;
controls.maxPolarAngle = Math.PI * 0.94;
controls.target.copy(DEFAULT_CAM_TARGET);

let isAnimatingCamera = false;
let targetCamPos = DEFAULT_CAM_POS.clone();
let targetLookAt = DEFAULT_CAM_TARGET.clone();

controls.addEventListener('start', () => {
    isAnimatingCamera = false;
});

// ==========================================
// 3. STÜDYO IŞIKLANDIRMASI VE ORTAM HARİTASI
// ==========================================
function createStudioEnvMap() {
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    pmremGenerator.compileEquirectangularShader();
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x090e1a);

    const boxGeo = new THREE.PlaneGeometry(12, 12);
    const topLight = new THREE.Mesh(boxGeo, new THREE.MeshBasicMaterial({ color: 0xe0f2fe, side: THREE.DoubleSide }));
    topLight.position.set(0, 9, 0);
    topLight.rotation.x = Math.PI / 2;
    envScene.add(topLight);

    const sideLight1 = new THREE.Mesh(boxGeo, new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide }));
    sideLight1.position.set(-10, 4, 4);
    sideLight1.lookAt(0, 0, 0);
    envScene.add(sideLight1);

    const sideLight2 = new THREE.Mesh(boxGeo, new THREE.MeshBasicMaterial({ color: 0x818cf8, side: THREE.DoubleSide }));
    sideLight2.position.set(10, 3, -4);
    sideLight2.lookAt(0, 0, 0);
    envScene.add(sideLight2);

    const renderTarget = pmremGenerator.fromScene(envScene);
    pmremGenerator.dispose();
    return renderTarget.texture;
}
scene.environment = createStudioEnvMap();

const ambientLight = new THREE.AmbientLight(0x94a3b8, 0.62);
scene.add(ambientLight);

const keyLight = new THREE.DirectionalLight(0xffffff, 1.4);
keyLight.position.set(4.5, 8.0, 5.5);
keyLight.castShadow = true;
keyLight.shadow.mapSize.width = 2048;
keyLight.shadow.mapSize.height = 2048;
keyLight.shadow.camera.near = 1;
keyLight.shadow.camera.far = 22;
const d = 5.5;
keyLight.shadow.camera.left = -d;
keyLight.shadow.camera.right = d;
keyLight.shadow.camera.top = d;
keyLight.shadow.camera.bottom = -d;
keyLight.shadow.bias = -0.0005;
scene.add(keyLight);

const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.05);
rimLight.position.set(-6.0, 4.0, -5.0);
scene.add(rimLight);

const bottomFillLight = new THREE.DirectionalLight(0x6366f1, 0.65);
bottomFillLight.position.set(0, -5, 2.5);
scene.add(bottomFillLight);

const screenGlowLight = new THREE.PointLight(0x38bdf8, 0.9, 5.5);
screenGlowLight.position.set(0, 1.4, 0.4);
scene.add(screenGlowLight);

// ==========================================
// 4. DETAYLI DONANIM LABORATUVARI ARKA PLANI
// ==========================================
const labEnvironment = new THREE.Group();
scene.add(labEnvironment);

function createWorkbenchTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#080c15';
    ctx.fillRect(0, 0, 1024, 1024);

    ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 1024; i += 32) {
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 1024); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(1024, i); ctx.stroke();
    }

    ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
    ctx.lineWidth = 2;
    for (let i = 0; i <= 1024; i += 128) {
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 1024); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(1024, i); ctx.stroke();
    }

    ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
    ctx.lineWidth = 2;
    [220, 310, 390].forEach(r => {
        ctx.beginPath();
        ctx.arc(512, 512, r, 0, Math.PI * 2);
        ctx.stroke();
    });

    ctx.fillStyle = 'rgba(148, 163, 184, 0.45)';
    ctx.font = 'bold 14px JetBrains Mono, monospace';
    ctx.fillText('AEROX HARDWARE LAB // REV-26', 64, 960);
    ctx.fillText('ESD SAFE WORKSTATION [0.00mm]', 720, 960);

    const tex = new THREE.CanvasTexture(canvas);
    tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    return tex;
}

const benchTex = createWorkbenchTexture();
const benchGeo = new THREE.CylinderGeometry(7.2, 7.4, 0.18, 64);
const benchMat = new THREE.MeshStandardMaterial({
    map: benchTex,
    roughness: 0.32,
    metalness: 0.72
});
const workbench = new THREE.Mesh(benchGeo, benchMat);
workbench.position.y = -0.35;
workbench.receiveShadow = true;
labEnvironment.add(workbench);

const benchTrimGeo = new THREE.TorusGeometry(7.22, 0.022, 16, 128);
const benchTrimMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.55 });
const benchTrim = new THREE.Mesh(benchTrimGeo, benchTrimMat);
benchTrim.rotation.x = Math.PI / 2;
benchTrim.position.y = -0.26;
labEnvironment.add(benchTrim);

const holoRing1 = new THREE.Mesh(
    new THREE.RingGeometry(2.95, 2.98, 96),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide, transparent: true, opacity: 0.38 })
);
holoRing1.rotation.x = -Math.PI / 2;
holoRing1.position.y = -0.255;
labEnvironment.add(holoRing1);

const holoRing2 = new THREE.Mesh(
    new THREE.RingGeometry(3.45, 3.48, 64, 1, 0, Math.PI * 1.4),
    new THREE.MeshBasicMaterial({ color: 0x818cf8, side: THREE.DoubleSide, transparent: true, opacity: 0.32 })
);
holoRing2.rotation.x = -Math.PI / 2;
holoRing2.position.y = -0.252;
labEnvironment.add(holoRing2);

const studioBackGroup = new THREE.Group();
labEnvironment.add(studioBackGroup);

const pillarMat = new THREE.MeshStandardMaterial({
    color: 0x0b101b,
    metalness: 0.75,
    roughness: 0.35
});

const panelCount = 12;
const studioRadius = 15.5;
for (let i = 0; i < panelCount; i++) {
    const angle = (i / panelCount) * Math.PI * 2;
    const px = Math.cos(angle) * studioRadius;
    const pz = Math.sin(angle) * studioRadius;

    const pillar = new THREE.Mesh(new THREE.BoxGeometry(1.4, 11, 0.4), pillarMat);
    pillar.position.set(px, 3.5, pz);
    pillar.lookAt(0, 3.5, 0);
    studioBackGroup.add(pillar);

    const stripColor = i % 2 === 0 ? 0x0ea5e9 : 0x6366f1;
    const stripMat = new THREE.MeshBasicMaterial({ color: stripColor, transparent: true, opacity: 0.55 });
    const ledStrip = new THREE.Mesh(new THREE.BoxGeometry(0.06, 8.5, 0.45), stripMat);
    ledStrip.position.set(px, 3.5, pz);
    ledStrip.lookAt(0, 3.5, 0);
    studioBackGroup.add(ledStrip);
}

const particleCount = 160;
const particleGeo = new THREE.BufferGeometry();
const particlePositions = new Float32Array(particleCount * 3);
for (let i = 0; i < particleCount; i++) {
    particlePositions[i * 3] = (Math.random() - 0.5) * 18;
    particlePositions[i * 3 + 1] = Math.random() * 7 - 0.2;
    particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 18;
}
particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
const particleMat = new THREE.PointsMaterial({
    color: 0x7dd3fc,
    size: 0.045,
    transparent: true,
    opacity: 0.55
});
const ambientParticles = new THREE.Points(particleGeo, particleMat);
labEnvironment.add(ambientParticles);

// ==========================================
// 5. DİNAMİK EKRAN DOKUSU (CANVAS TEXTURE)
// ==========================================
function createScreenTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 1600;
    canvas.height = 1000;
    const ctx = canvas.getContext('2d');

    const bgGrad = ctx.createLinearGradient(0, 0, 1600, 1000);
    bgGrad.addColorStop(0, '#050b18');
    bgGrad.addColorStop(0.5, '#0b1934');
    bgGrad.addColorStop(1, '#080c1b');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 1600, 1000);

    const orb1 = ctx.createRadialGradient(460, 420, 40, 460, 420, 520);
    orb1.addColorStop(0, 'rgba(56, 189, 248, 0.55)');
    orb1.addColorStop(0.5, 'rgba(99, 102, 241, 0.22)');
    orb1.addColorStop(1, 'rgba(6, 12, 26, 0)');
    ctx.fillStyle = orb1;
    ctx.fillRect(0, 0, 1600, 1000);

    const orb2 = ctx.createRadialGradient(1180, 580, 30, 1180, 580, 480);
    orb2.addColorStop(0, 'rgba(16, 185, 129, 0.35)');
    orb2.addColorStop(0.6, 'rgba(14, 165, 233, 0.15)');
    orb2.addColorStop(1, 'rgba(6, 12, 26, 0)');
    ctx.fillStyle = orb2;
    ctx.fillRect(0, 0, 1600, 1000);

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
    ctx.lineWidth = 1;
    for (let x = 0; x < 1600; x += 80) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 1000); ctx.stroke();
    }
    for (let y = 0; y < 1000; y += 80) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1600, y); ctx.stroke();
    }

    ctx.fillStyle = 'rgba(10, 15, 28, 0.78)';
    ctx.fillRect(0, 0, 1600, 46);
    ctx.fillStyle = '#e2e8f0';
    ctx.font = 'bold 20px Inter, sans-serif';
    ctx.fillText('AEROX OS // DONANIM TELEMETRİ', 32, 30);

    ctx.font = '18px JetBrains Mono, monospace';
    ctx.fillStyle = '#34d399';
    ctx.fillText('CPU: 42°C  |  GPU: 46°C  |  FAN: 2400 RPM', 1070, 30);

    ctx.fillStyle = 'rgba(15, 23, 42, 0.6)';
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.38)';
    ctx.lineWidth = 2;
    roundRect(ctx, 200, 210, 1200, 510, 32, true, true);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 24px JetBrains Mono, monospace';
    ctx.fillText('MODÜLER DONANIM İNCELEME MODU', 260, 285);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 74px Inter, sans-serif';
    ctx.fillText('AEROX PRO 16', 260, 375);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '26px Inter, sans-serif';
    ctx.fillText('Dış kapakları sökerek anakart, soğutma ve bellek modüllerini inceleyin.', 260, 435);

    const stats = [
        { title: 'İŞLEMCİ & GPU', val: '16C + RTX 5090', col: '#38bdf8' },
        { title: 'BELLEK & SSD', val: '64GB DDR5 / 4TB', col: '#34d399' },
        { title: 'SOĞUTMA', val: 'Çift Buhar Odası', col: '#fbbf24' }
    ];
    stats.forEach((st, i) => {
        const bx = 260 + i * 370;
        ctx.fillStyle = 'rgba(255,255,255,0.05)';
        roundRect(ctx, bx, 500, 345, 145, 18, true, false);
        ctx.fillStyle = st.col;
        ctx.font = 'bold 18px JetBrains Mono, monospace';
        ctx.fillText(st.title, bx + 24, 548);
        ctx.fillStyle = '#f8fafc';
        ctx.font = 'bold 26px Inter, sans-serif';
        ctx.fillText(st.val, bx + 24, 602);
    });

    const tex = new THREE.CanvasTexture(canvas);
    tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    tex.encoding = THREE.sRGBEncoding;
    return tex;
}

function roundRect(ctx, x, y, width, height, radius, fill, stroke) {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
    if (fill) ctx.fill();
    if (stroke) ctx.stroke();
}

// ==========================================
// 6. ÇOK KATMANLI 3D LAPTOP & İÇ DONANIM MODELİ
// ==========================================
const laptopRoot = new THREE.Group();
scene.add(laptopRoot);

const interactiveMeshes = [];
const partMeshesMap = {};
HARDWARE_PARTS.forEach(p => { partMeshesMap[p.id] = []; });

const detachableGroups = {};
const detachedState = {
    bottom_cover: false,
    keyboard_deck: false,
    display_panel: false,
    touchpad_module: false,
    io_ports_module: false
};

let isLaptopFlipped = false;
let targetLaptopFlipZ = 0;
let targetLaptopLiftY = 0;

// Ortak Materyaller
const aluminumMat = new THREE.MeshStandardMaterial({
    color: 0x2d3442,
    metalness: 0.86,
    roughness: 0.25
});

const darkTrimMat = new THREE.MeshStandardMaterial({
    color: 0x10141d,
    metalness: 0.5,
    roughness: 0.45
});

const chromeMat = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    metalness: 0.95,
    roughness: 0.12
});

const pcbGreenMat = new THREE.MeshStandardMaterial({
    color: 0x091e16,
    metalness: 0.45,
    roughness: 0.35
});

const copperMat = new THREE.MeshStandardMaterial({
    color: 0xd97706,
    emissive: 0x78350f,
    emissiveIntensity: 0.25,
    metalness: 0.92,
    roughness: 0.18
});

const goldMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    metalness: 0.95,
    roughness: 0.15
});

const siliconDieMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.45,
    metalness: 0.96,
    roughness: 0.08
});

function registerInteractive(mesh, partId) {
    mesh.userData.partId = partId;
    interactiveMeshes.push(mesh);
    if (partMeshesMap[partId]) {
        partMeshesMap[partId].push(mesh);
    }
}

const BASE_W = 4.2;
const BASE_H = 0.18;
const BASE_D = 2.85;

// --- ANA GÖVDE ÇERÇEVESİ (PERIMETER CHASSIS) ---
const baseGroup = new THREE.Group();
laptopRoot.add(baseGroup);

const wallThick = 0.12;
const frontWall = new THREE.Mesh(new THREE.BoxGeometry(BASE_W, BASE_H, wallThick), aluminumMat);
frontWall.position.set(0, BASE_H / 2 + 0.04, BASE_D / 2 - wallThick / 2);
baseGroup.add(frontWall);

const backWall = new THREE.Mesh(new THREE.BoxGeometry(BASE_W, BASE_H, wallThick), aluminumMat);
backWall.position.set(0, BASE_H / 2 + 0.04, -BASE_D / 2 + wallThick / 2);
baseGroup.add(backWall);

const leftWall = new THREE.Mesh(new THREE.BoxGeometry(wallThick, BASE_H, BASE_D - wallThick * 2), aluminumMat);
leftWall.position.set(-BASE_W / 2 + wallThick / 2, BASE_H / 2 + 0.04, 0);
baseGroup.add(leftWall);

const rightWall = new THREE.Mesh(new THREE.BoxGeometry(wallThick, BASE_H, BASE_D - wallThick * 2), aluminumMat);
rightWall.position.set(BASE_W / 2 - wallThick / 2, BASE_H / 2 + 0.04, 0);
baseGroup.add(rightWall);

const palmLeft = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.02, 0.92), aluminumMat);
palmLeft.position.set(-1.35, BASE_H + 0.03, 0.88);
baseGroup.add(palmLeft);

const palmRight = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.02, 0.92), aluminumMat);
palmRight.position.set(1.35, BASE_H + 0.03, 0.88);
baseGroup.add(palmRight);

// ==========================================
// 6.1 İÇ DONANIMLAR (SÖKÜLÜNCE AÇIĞA ÇIKANLAR)
// ==========================================

// --- A. ANAKART, CPU & RTX 5090 GPU (MOTHERBOARD) ---
const motherboardGroup = new THREE.Group();
baseGroup.add(motherboardGroup);

const pcbBoard = new THREE.Mesh(new THREE.BoxGeometry(3.85, 0.025, 1.55), pcbGreenMat);
pcbBoard.position.set(0, 0.11, -0.45);
motherboardGroup.add(pcbBoard);
registerInteractive(pcbBoard, 'motherboard');

const cpuSubstrate = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.02, 0.48), new THREE.MeshStandardMaterial({ color: 0x064e3b, roughness: 0.4 }));
cpuSubstrate.position.set(-0.45, 0.09, -0.35);
motherboardGroup.add(cpuSubstrate);
registerInteractive(cpuSubstrate, 'motherboard');

const cpuDie = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.025, 0.22), siliconDieMat);
cpuDie.position.set(-0.45, 0.075, -0.35);
motherboardGroup.add(cpuDie);
registerInteractive(cpuDie, 'motherboard');

const gpuSubstrate = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.02, 0.56), new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3 }));
gpuSubstrate.position.set(0.32, 0.09, -0.35);
motherboardGroup.add(gpuSubstrate);
registerInteractive(gpuSubstrate, 'motherboard');

const gpuDie = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.026, 0.30), siliconDieMat);
gpuDie.position.set(0.32, 0.074, -0.35);
motherboardGroup.add(gpuDie);
registerInteractive(gpuDie, 'motherboard');

for (let i = 0; i < 8; i++) {
    const vrm = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.025, 0.08), darkTrimMat);
    vrm.position.set(-0.85 + i * 0.21, 0.09, -0.78);
    motherboardGroup.add(vrm);

    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.025, 12), goldMat);
    cap.position.set(-0.85 + i * 0.21, 0.09, -0.68);
    motherboardGroup.add(cap);
}

// --- B. ÇİFT FANLI BUHAR ODASI SOĞUTMA SİSTEMİ (COOLING) ---
const coolingInternalGroup = new THREE.Group();
baseGroup.add(coolingInternalGroup);

const vaporPlate = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.018, 0.62), copperMat);
vaporPlate.position.set(-0.05, 0.068, -0.35);
coolingInternalGroup.add(vaporPlate);
registerInteractive(vaporPlate, 'cooling_system');

const pipeLeft = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.016, 0.09), copperMat);
pipeLeft.position.set(-1.05, 0.072, -0.55);
pipeLeft.rotation.y = 0.22;
coolingInternalGroup.add(pipeLeft);
registerInteractive(pipeLeft, 'cooling_system');

const pipeRight = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.016, 0.09), copperMat);
pipeRight.position.set(0.95, 0.072, -0.55);
pipeRight.rotation.y = -0.22;
coolingInternalGroup.add(pipeRight);
registerInteractive(pipeRight, 'cooling_system');

const fanRotors = [];
function createTurbineFan(xPos, zPos) {
    const fanHolder = new THREE.Group();
    fanHolder.position.set(xPos, 0.085, zPos);

    const shroud = new THREE.Mesh(
        new THREE.RingGeometry(0.36, 0.44, 32),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, side: THREE.DoubleSide, metalness: 0.7, roughness: 0.3 })
    );
    shroud.rotation.x = Math.PI / 2;
    fanHolder.add(shroud);

    const rotor = new THREE.Group();
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.03, 20), chromeMat);
    rotor.add(hub);

    const bladeMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.6, roughness: 0.3 });
    const bladeCount = 18;
    for (let b = 0; b < bladeCount; b++) {
        const ang = (b / bladeCount) * Math.PI * 2;
        const blade = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.018, 0.025), bladeMat);
        blade.position.set(Math.cos(ang) * 0.22, 0, Math.sin(ang) * 0.22);
        blade.rotation.y = -ang + 0.45;
        blade.rotation.x = 0.35;
        rotor.add(blade);
        registerInteractive(blade, 'cooling_system');
    }
    registerInteractive(hub, 'cooling_system');
    fanHolder.add(rotor);
    fanRotors.push(rotor);
    return fanHolder;
}

coolingInternalGroup.add(createTurbineFan(-1.42, -0.72));
coolingInternalGroup.add(createTurbineFan(1.42, -0.72));

// --- C. DDR5 SO-DIMM RAM MODÜLLERİ (2x 32GB) ---
const ramGroup = new THREE.Group();
baseGroup.add(ramGroup);

for (let r = 0; r < 2; r++) {
    const zOffset = r * 0.24;
    const ramStick = new THREE.Mesh(
        new THREE.BoxGeometry(0.88, 0.016, 0.20),
        new THREE.MeshStandardMaterial({ color: 0x0a0e17, metalness: 0.5, roughness: 0.3 })
    );
    ramStick.position.set(0.82, 0.082, 0.04 + zOffset);
    ramGroup.add(ramStick);
    registerInteractive(ramStick, 'ram_modules');

    const goldPins = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.017, 0.025), goldMat);
    goldPins.position.set(0.82, 0.082, -0.055 + zOffset);
    ramGroup.add(goldPins);

    for (let c = 0; c < 4; c++) {
        const chip = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.022, 0.11), darkTrimMat);
        chip.position.set(0.52 + c * 0.20, 0.078, 0.04 + zOffset);
        ramGroup.add(chip);
        registerInteractive(chip, 'ram_modules');
    }
}

// --- D. PCIe GEN5 NVMe M.2 SSD (4TB) ---
const ssdGroup = new THREE.Group();
baseGroup.add(ssdGroup);

const ssdStick = new THREE.Mesh(
    new THREE.BoxGeometry(0.95, 0.018, 0.26),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.8, roughness: 0.22 })
);
ssdStick.position.set(-1.18, 0.082, 0.10);
ssdGroup.add(ssdStick);
registerInteractive(ssdStick, 'nvme_ssd');

const ssdCopper = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.021, 0.18), copperMat);
ssdCopper.position.set(-1.15, 0.079, 0.10);
ssdGroup.add(ssdCopper);
registerInteractive(ssdCopper, 'nvme_ssd');

// --- E. 99.9Wh LİTYUM-POLİMER BATARYA PAKETİ ---
const batteryGroup = new THREE.Group();
baseGroup.add(batteryGroup);

const batMain = new THREE.Mesh(
    new THREE.BoxGeometry(2.95, 0.075, 0.82),
    new THREE.MeshStandardMaterial({ color: 0x0f131c, roughness: 0.45, metalness: 0.35 })
);
batMain.position.set(0, 0.10, 0.85);
batteryGroup.add(batMain);
registerInteractive(batMain, 'battery_pack');

for (let cell = 0; cell < 6; cell++) {
    const cx = -1.18 + cell * 0.47;
    const cellBlock = new THREE.Mesh(
        new THREE.BoxGeometry(0.42, 0.08, 0.74),
        new THREE.MeshStandardMaterial({ color: 0x171d2b, roughness: 0.35, metalness: 0.4 })
    );
    cellBlock.position.set(cx, 0.098, 0.85);
    batteryGroup.add(cellBlock);
    registerInteractive(cellBlock, 'battery_pack');
}

const batLabel = new THREE.Mesh(
    new THREE.PlaneGeometry(1.4, 0.22),
    new THREE.MeshBasicMaterial({ color: 0xf59e0b, side: THREE.DoubleSide })
);
batLabel.rotation.x = Math.PI / 2;
batLabel.position.set(0, 0.056, 0.85);
batteryGroup.add(batLabel);

// --- F. KLAVYE İÇ MAKAS MATRİSİ VE ŞERİT KABLOLAR (KEYBOARD MATRIX) ---
const kbMatrixGroup = new THREE.Group();
baseGroup.add(kbMatrixGroup);

const matrixPlate = new THREE.Mesh(
    new THREE.BoxGeometry(3.48, 0.015, 1.32),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.85, roughness: 0.2 })
);
matrixPlate.position.set(0, 0.155, -0.22);
kbMatrixGroup.add(matrixPlate);
registerInteractive(matrixPlate, 'keyboard_matrix');

const domeGeo = new THREE.CylinderGeometry(0.035, 0.045, 0.015, 10);
const domeMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.35 });
for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 13; c++) {
        const dome = new THREE.Mesh(domeGeo, domeMat);
        dome.position.set(-1.45 + c * 0.24, 0.168, -0.72 + r * 0.23);
        kbMatrixGroup.add(dome);
        registerInteractive(dome, 'keyboard_matrix');
    }
}

const flexCable1 = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.006, 0.42), goldMat);
flexCable1.position.set(-0.4, 0.166, 0.35);
kbMatrixGroup.add(flexCable1);
registerInteractive(flexCable1, 'keyboard_matrix');

const flexCable2 = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.006, 0.42), goldMat);
flexCable2.position.set(0.35, 0.166, 0.35);
kbMatrixGroup.add(flexCable2);
registerInteractive(flexCable2, 'keyboard_matrix');

// --- G. HAPTİK TAPTIC MOTOR & PIEZO SENSÖRLER ---
const hapticInternalGroup = new THREE.Group();
baseGroup.add(hapticInternalGroup);

const hapticPcb = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.012, 0.76), pcbGreenMat);
hapticPcb.position.set(0, 0.165, 0.88);
hapticInternalGroup.add(hapticPcb);
registerInteractive(hapticPcb, 'haptic_engine');

[-0.36, 0.36].forEach(hx => {
    const coilHousing = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.025, 0.22), chromeMat);
    coilHousing.position.set(hx, 0.18, 0.88);
    hapticInternalGroup.add(coilHousing);
    registerInteractive(coilHousing, 'haptic_engine');

    const copperCoil = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.028, 20), copperMat);
    copperCoil.position.set(hx, 0.182, 0.88);
    hapticInternalGroup.add(copperCoil);
    registerInteractive(copperCoil, 'haptic_engine');
});

// ==========================================
// 6.2 SÖKÜLEBİLİR DIŞ PARÇALAR (5 MODÜL)
// ==========================================

// --- 1. ALT ALÜMİNYUM KASA KAPAĞI (BOTTOM COVER) ---
const bottomCoverGroup = new THREE.Group();
baseGroup.add(bottomCoverGroup);
detachableGroups.bottom_cover = {
    group: bottomCoverGroup,
    homePos: new THREE.Vector3(0, 0, 0),
    homeRot: new THREE.Euler(0, 0, 0),
    detachedPos: new THREE.Vector3(3.4, -1.15, 0.95),
    detachedRot: new THREE.Euler(-0.22, -0.35, 0.35)
};

const bottomPlate = new THREE.Mesh(new THREE.BoxGeometry(BASE_W - 0.04, 0.024, BASE_D - 0.04), aluminumMat);
bottomPlate.position.set(0, 0.032, 0);
bottomPlate.castShadow = true;
bottomPlate.receiveShadow = true;
bottomCoverGroup.add(bottomPlate);
registerInteractive(bottomPlate, 'bottom_cover');

const bottomBadgePlate = new THREE.Mesh(
    new THREE.BoxGeometry(1.15, 0.008, 0.36),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.9, roughness: 0.2 })
);
bottomBadgePlate.position.set(0, 0.018, 0.32);
bottomCoverGroup.add(bottomBadgePlate);
registerInteractive(bottomBadgePlate, 'bottom_cover');

const screwGeo = new THREE.CylinderGeometry(0.032, 0.032, 0.012, 12);
const screwPositions = [
    [-1.92, 0.022, -1.26], [-0.65, 0.022, -1.26], [0.65, 0.022, -1.26], [1.92, 0.022, -1.26],
    [-1.92, 0.022,  1.26], [-0.65, 0.022,  1.26], [0.65, 0.022,  1.26], [1.92, 0.022,  1.26]
];
screwPositions.forEach(sPos => {
    const screw = new THREE.Mesh(screwGeo, chromeMat);
    screw.position.set(...sPos);
    bottomCoverGroup.add(screw);
    registerInteractive(screw, 'bottom_cover');
});

// --- 2. MAGLEV RGB KLAVYE ÜST PLAKASI (KEYBOARD DECK) ---
const keyboardDeckGroup = new THREE.Group();
baseGroup.add(keyboardDeckGroup);
detachableGroups.keyboard_deck = {
    group: keyboardDeckGroup,
    homePos: new THREE.Vector3(0, 0, 0),
    homeRot: new THREE.Euler(0, 0, 0),
    detachedPos: new THREE.Vector3(-3.3, 1.45, 0.45),
    detachedRot: new THREE.Euler(0.28, 0.42, 0.25)
};

const kbBezel = new THREE.Mesh(new THREE.BoxGeometry(3.56, 0.018, 1.38), darkTrimMat);
kbBezel.position.set(0, BASE_H + 0.025, -0.22);
keyboardDeckGroup.add(kbBezel);
registerInteractive(kbBezel, 'keyboard_deck');

const keyRows = [
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.4],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.8],
    [1.4, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.4],
    [1.7, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.1],
    [2.2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.6],
    [1.3, 1.2, 1.3, 6.2, 1.3, 1.2, 1.1, 1.1, 1.1]
];

const keyCapMat = new THREE.MeshStandardMaterial({ color: 0x151922, roughness: 0.42, metalness: 0.25 });
const keyBacklightMeshes = [];
const unitSize = 0.205;
const keyGap = 0.022;
const startZ = -0.78;

keyRows.forEach((row, rIdx) => {
    const totalUnits = row.reduce((a, b) => a + b, 0);
    const rowWidth = totalUnits * unitSize + (row.length - 1) * keyGap;
    let cursorX = -rowWidth / 2;
    const zPos = startZ + rIdx * (unitSize + keyGap);
    const keyH = rIdx === 0 ? 0.14 : unitSize;

    row.forEach((u) => {
        const kw = u * unitSize + (u - 1) * keyGap;
        const xPos = cursorX + kw / 2;

        const glowMat = new THREE.MeshStandardMaterial({
            color: 0x38bdf8,
            emissive: 0x38bdf8,
            emissiveIntensity: 1.4,
            roughness: 0.2
        });
        const glowMesh = new THREE.Mesh(new THREE.BoxGeometry(kw + 0.012, 0.012, keyH + 0.012), glowMat);
        glowMesh.position.set(xPos, BASE_H + 0.036, zPos);
        glowMesh.userData.normX = (xPos + 1.7) / 3.4;
        keyboardDeckGroup.add(glowMesh);
        keyBacklightMeshes.push(glowMesh);

        const capMesh = new THREE.Mesh(new THREE.BoxGeometry(kw, 0.024, keyH), keyCapMat);
        capMesh.position.set(xPos, BASE_H + 0.048, zPos);
        capMesh.castShadow = true;
        keyboardDeckGroup.add(capMesh);
        registerInteractive(capMesh, 'keyboard_deck');

        cursorX += kw + keyGap;
    });
});

// --- 3. HAPTİK CAM TOUCHPAD MODÜLÜ ---
const touchpadModuleGroup = new THREE.Group();
baseGroup.add(touchpadModuleGroup);
detachableGroups.touchpad_module = {
    group: touchpadModuleGroup,
    homePos: new THREE.Vector3(0, 0, 0),
    homeRot: new THREE.Euler(0, 0, 0),
    detachedPos: new THREE.Vector3(0.1, 0.95, 2.25),
    detachedRot: new THREE.Euler(0.32, 0, 0)
};

const touchpadMesh = new THREE.Mesh(
    new THREE.BoxGeometry(1.38, 0.016, 0.82),
    new THREE.MeshStandardMaterial({ color: 0x202632, metalness: 0.72, roughness: 0.16 })
);
touchpadMesh.position.set(0, BASE_H + 0.034, 0.88);
touchpadModuleGroup.add(touchpadMesh);
registerInteractive(touchpadMesh, 'touchpad_module');

const tpBorder = new THREE.Mesh(new THREE.BoxGeometry(1.41, 0.012, 0.85), chromeMat);
tpBorder.position.set(0, BASE_H + 0.031, 0.88);
touchpadModuleGroup.add(tpBorder);

// --- 4. YAN I/O PORT MODÜLÜ (THUNDERBOLT 5 & HDMI) ---
const ioPortsGroup = new THREE.Group();
baseGroup.add(ioPortsGroup);
detachableGroups.io_ports_module = {
    group: ioPortsGroup,
    homePos: new THREE.Vector3(0, 0, 0),
    homeRot: new THREE.Euler(0, 0, 0),
    detachedPos: new THREE.Vector3(-0.85, 0.35, 0),
    detachedRot: new THREE.Euler(0, 0, 0)
};

const portSlotMat = new THREE.MeshStandardMaterial({ color: 0x04060a, roughness: 0.9 });
const leftPortConfigs = [
    { z: -0.75, w: 0.22, h: 0.055 },
    { z: -0.35, w: 0.16, h: 0.045 },
    { z: -0.05, w: 0.16, h: 0.045 },
    { z: 0.30,  w: 0.07, h: 0.07 }
];
leftPortConfigs.forEach(p => {
    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.04, p.h + 0.025, p.w + 0.028), chromeMat);
    frame.position.set(-BASE_W / 2 - 0.005, BASE_H / 2 + 0.04, p.z);
    ioPortsGroup.add(frame);
    registerInteractive(frame, 'io_ports_module');

    const hole = new THREE.Mesh(new THREE.BoxGeometry(0.045, p.h, p.w), portSlotMat);
    hole.position.set(-BASE_W / 2 - 0.008, BASE_H / 2 + 0.04, p.z);
    ioPortsGroup.add(hole);
    registerInteractive(hole, 'io_ports_module');
});

// --- 5. EKRAN KAPAĞI & SÖKÜLEBİLİR OLED PANEL ---
const hingeMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 3.35, 24), darkTrimMat);
hingeMesh.rotation.z = Math.PI / 2;
hingeMesh.position.set(0, BASE_H + 0.03, -BASE_D / 2 + 0.06);
baseGroup.add(hingeMesh);

const lidPivot = new THREE.Group();
lidPivot.position.set(0, BASE_H + 0.04, -BASE_D / 2 + 0.06);
laptopRoot.add(lidPivot);

const LID_W = BASE_W;
const LID_H = 2.75;
const LID_T = 0.075;

const lidBackMesh = new THREE.Mesh(new THREE.BoxGeometry(LID_W, LID_H, LID_T), aluminumMat);
lidBackMesh.position.set(0, LID_H / 2 + 0.04, 0);
lidBackMesh.castShadow = true;
lidPivot.add(lidBackMesh);

const backLogo = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.22, 0),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x38bdf8, emissiveIntensity: 1.2 })
);
backLogo.scale.set(1, 1.35, 0.12);
backLogo.position.set(0, LID_H / 2 + 0.12, -LID_T / 2 - 0.005);
lidPivot.add(backLogo);

const lidInternalGroup = new THREE.Group();
lidPivot.add(lidInternalGroup);

const emiFoil = new THREE.Mesh(
    new THREE.PlaneGeometry(LID_W - 0.35, LID_H - 0.35),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.9, roughness: 0.25 })
);
emiFoil.position.set(0, LID_H / 2 + 0.05, LID_T / 2 + 0.004);
lidInternalGroup.add(emiFoil);
registerInteractive(emiFoil, 'display_backlight');

const edpRibbon = new THREE.Mesh(new THREE.BoxGeometry(0.32, 1.5, 0.008), copperMat);
edpRibbon.position.set(0, 0.85, LID_T / 2 + 0.008);
lidInternalGroup.add(edpRibbon);
registerInteractive(edpRibbon, 'display_backlight');

const displayPanelGroup = new THREE.Group();
lidPivot.add(displayPanelGroup);
detachableGroups.display_panel = {
    group: displayPanelGroup,
    homePos: new THREE.Vector3(0, 0, 0),
    homeRot: new THREE.Euler(0, 0, 0),
    detachedPos: new THREE.Vector3(2.9, 0.35, 1.65),
    detachedRot: new THREE.Euler(0.15, -0.45, 0)
};

const bezelMesh = new THREE.Mesh(
    new THREE.BoxGeometry(LID_W - 0.04, LID_H - 0.04, 0.015),
    new THREE.MeshStandardMaterial({ color: 0x05070b, metalness: 0.2, roughness: 0.12 })
);
bezelMesh.position.set(0, LID_H / 2 + 0.04, LID_T / 2 + 0.012);
displayPanelGroup.add(bezelMesh);

const screenTexture = createScreenTexture();
const screenMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(LID_W - 0.22, LID_H - 0.24),
    new THREE.MeshStandardMaterial({
        map: screenTexture,
        emissiveMap: screenTexture,
        emissive: 0xffffff,
        emissiveIntensity: 0.92,
        roughness: 0.12
    })
);
screenMesh.position.set(0, LID_H / 2 + 0.05, LID_T / 2 + 0.022);
displayPanelGroup.add(screenMesh);
registerInteractive(screenMesh, 'display_panel');

const OPEN_LID_ANGLE = -0.24;
const CLOSED_LID_ANGLE = Math.PI / 2 - 0.02;
let isLidOpen = true;
let targetLidAngle = OPEN_LID_ANGLE;
lidPivot.rotation.x = OPEN_LID_ANGLE;

// ==========================================
// 7. GÖRÜNÜRLÜK KURALLARI & SOL PARÇA LİSTESİ
// ==========================================
function isPartAccessible(part) {
    if (part.layer === 'outer') {
        const insideOuter = ['display_panel', 'keyboard_deck', 'touchpad_module'];
        if (!isLidOpen && insideOuter.includes(part.id)) return false;
        return true;
    }
    if (part.requiredDetached && part.requiredDetached.length > 0) {
        const anyDetached = part.requiredDetached.some(reqId => detachedState[reqId]);
        if (!anyDetached) return false;
        const topInternal = ['keyboard_matrix', 'haptic_engine', 'display_backlight'];
        if (!isLidOpen && topInternal.includes(part.id)) return false;
        return true;
    }
    return true;
}

const partsListContainer = document.getElementById('parts-list-container');
const detachedCounterBadge = document.getElementById('detached-counter-badge');

function renderPartsDrawer() {
    const detachedCount = Object.values(detachedState).filter(Boolean).length;
    const totalRemovable = Object.keys(detachedState).length;
    detachedCounterBadge.textContent = `Sökülen: ${detachedCount} / ${totalRemovable}`;

    partsListContainer.innerHTML = '';
    HARDWARE_PARTS.forEach(part => {
        const accessible = isPartAccessible(part);
        const isDetached = part.removable && detachedState[part.id];
        const isSelected = activePartId === part.id;

        const btn = document.createElement('button');
        btn.className = `w-full text-left px-3 py-2 rounded-xl text-xs flex items-center justify-between gap-2 transition-all cursor-pointer border ${
            isSelected
                ? 'bg-sky-500/25 border-sky-400/60 text-white font-semibold'
                : accessible
                    ? 'bg-white/[0.03] hover:bg-white/[0.08] border-white/[0.06] text-slate-200'
                    : 'bg-black/20 border-transparent text-slate-500 opacity-60'
        }`;

        const badgeHtml = part.layer === 'outer'
            ? (isDetached
                ? '<span class="text-[9px] font-mono px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">SÖKÜLDÜ</span>'
                : '<span class="text-[9px] font-mono px-1.5 py-0.5 rounded bg-sky-500/15 text-sky-300">DIŞ</span>')
            : (accessible
                ? '<span class="text-[9px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">AÇIK</span>'
                : '<i class="fa-solid fa-lock text-[10px] text-slate-500"></i>');

        btn.innerHTML = `
            <div class="flex items-center gap-2 truncate">
                <i class="fa-solid ${part.icon} ${part.layer === 'internal' ? 'text-emerald-400' : 'text-sky-400'} w-4 text-center"></i>
                <span class="truncate">${part.title}</span>
            </div>
            ${badgeHtml}
        `;

        btn.addEventListener('click', () => {
            if (!accessible && part.requiredDetached) {
                part.requiredDetached.forEach(reqId => {
                    if (!detachedState[reqId]) toggleDetachPart(reqId, true);
                });
            }
            selectHardwarePart(part.id);
        });

        partsListContainer.appendChild(btn);
    });
}

// ==========================================
// 8. HOTSPOT (3D -> 2D ETİKETLER) SİSTEMİ
// ==========================================
const hotspotsLayer = document.getElementById('hotspots-layer');
const hotspotElements = {};
let hotspotsVisible = true;

HARDWARE_PARTS.forEach(part => {
    const el = document.createElement('div');
    el.className = `hotspot ${part.layer === 'internal' ? 'internal-point' : ''}`;
    el.dataset.partId = part.id;
    el.innerHTML = `
        <div class="hotspot-dot">
            <div class="hotspot-pulse"></div>
        </div>
        <div class="hotspot-label">${part.title}</div>
    `;
    el.addEventListener('click', (e) => {
        e.stopPropagation();
        selectHardwarePart(part.id);
    });
    el.addEventListener('mouseenter', () => highlightPartMeshes(part.id, true));
    el.addEventListener('mouseleave', () => {
        if (activePartId !== part.id) highlightPartMeshes(part.id, false);
    });
    hotspotsLayer.appendChild(el);
    hotspotElements[part.id] = el;
});

const tempProjVec = new THREE.Vector3();
function updateHotspotsPosition() {
    HARDWARE_PARTS.forEach(part => {
        const el = hotspotElements[part.id];
        if (!el) return;

        if (!hotspotsVisible || !isPartAccessible(part)) {
            el.classList.add('hidden-point');
            return;
        }

        tempProjVec.copy(part.hotspotLocal);
        if (part.parentGroup === 'lid') {
            lidPivot.localToWorld(tempProjVec);
        } else if (detachableGroups[part.parentGroup]) {
            detachableGroups[part.parentGroup].group.localToWorld(tempProjVec);
        } else {
            baseGroup.localToWorld(tempProjVec);
        }

        const toPoint = tempProjVec.clone().sub(camera.position);
        const camDir = new THREE.Vector3();
        camera.getWorldDirection(camDir);
        if (toPoint.dot(camDir) < 0) {
            el.classList.add('hidden-point');
            return;
        }

        tempProjVec.project(camera);
        const x = (tempProjVec.x * 0.5 + 0.5) * window.innerWidth;
        const y = (-(tempProjVec.y * 0.5) + 0.5) * window.innerHeight;

        if (x < 24 || x > window.innerWidth - 24 || y < 24 || y > window.innerHeight - 24) {
            el.classList.add('hidden-point');
        } else {
            el.classList.remove('hidden-point');
            el.style.left = `${x}px`;
            el.style.top = `${y}px`;
        }
    });
}

// ==========================================
// 9. RAYCASTER (HOVER & TIKLAMA ETKİLEŞİMİ)
// ==========================================
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let hoveredPartId = null;
let activePartId = null;
let pointerDownPos = { x: 0, y: 0 };

const hoverBadge = document.getElementById('hover-badge');
const hoverBadgeText = document.getElementById('hover-badge-text');
const hoverBadgeSub = document.getElementById('hover-badge-sub');
const hoverBadgeDot = document.getElementById('hover-badge-dot');

function highlightPartMeshes(partId, isHighlighted) {
    const meshes = partMeshesMap[partId];
    if (!meshes) return;

    meshes.forEach(mesh => {
        if (!mesh.material) return;
        if (!mesh.userData.hasClonedMat) {
            mesh.material = mesh.material.clone();
            mesh.userData.origEmissive = mesh.material.emissive ? mesh.material.emissive.getHex() : 0x000000;
            mesh.userData.origEmissiveIntensity = mesh.material.emissiveIntensity || 0;
            mesh.userData.hasClonedMat = true;
        }

        if (isHighlighted) {
            if (partId === 'display_panel') {
                mesh.material.emissiveIntensity = 1.15;
            } else if (mesh.material.emissive) {
                const partInfo = HARDWARE_PARTS.find(p => p.id === partId);
                mesh.material.emissive.setHex(partInfo && partInfo.layer === 'internal' ? 0x10b981 : 0x38bdf8);
                mesh.material.emissiveIntensity = 0.5;
            }
        } else {
            if (partId === 'display_panel') {
                mesh.material.emissiveIntensity = 0.92;
            } else if (mesh.material.emissive) {
                mesh.material.emissive.setHex(mesh.userData.origEmissive);
                mesh.material.emissiveIntensity = mesh.userData.origEmissiveIntensity;
            }
        }
    });
}

function onPointerMove(event) {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(pointer, camera);
    const intersects = raycaster.intersectObjects(interactiveMeshes, false);

    let foundPartId = null;
    for (let i = 0; i < intersects.length; i++) {
        const candidateId = intersects[i].object.userData.partId;
        const partObj = HARDWARE_PARTS.find(p => p.id === candidateId);
        if (partObj && isPartAccessible(partObj)) {
            foundPartId = candidateId;
            break;
        }
    }

    if (foundPartId !== hoveredPartId) {
        if (hoveredPartId && hoveredPartId !== activePartId) {
            highlightPartMeshes(hoveredPartId, false);
        }

        hoveredPartId = foundPartId;

        if (hoveredPartId) {
            renderer.domElement.style.cursor = 'pointer';
            highlightPartMeshes(hoveredPartId, true);
            const partInfo = HARDWARE_PARTS.find(p => p.id === hoveredPartId);
            if (partInfo) {
                hoverBadgeText.textContent = partInfo.title;
                if (partInfo.layer === 'internal') {
                    hoverBadgeSub.textContent = '(İç Donanım — İncele)';
                    hoverBadgeSub.className = 'text-[10px] text-emerald-300 font-mono';
                    hoverBadgeDot.className = 'w-2 h-2 rounded-full bg-emerald-400 animate-ping';
                } else {
                    const isDet = detachedState[partInfo.id];
                    hoverBadgeSub.textContent = isDet ? '(Söküldü — Geri Tak)' : '(İncele / Sök)';
                    hoverBadgeSub.className = 'text-[10px] text-sky-300 font-mono';
                    hoverBadgeDot.className = 'w-2 h-2 rounded-full bg-sky-400 animate-ping';
                }
                hoverBadge.classList.remove('opacity-0');
            }
        } else {
            renderer.domElement.style.cursor = 'grab';
            hoverBadge.classList.add('opacity-0');
        }
    }
}

function onPointerDown(event) {
    pointerDownPos = { x: event.clientX, y: event.clientY };
}

function onPointerUp(event) {
    const dx = event.clientX - pointerDownPos.x;
    const dy = event.clientY - pointerDownPos.y;
    if (Math.sqrt(dx * dx + dy * dy) < 6 && hoveredPartId) {
        selectHardwarePart(hoveredPartId);
    }
}

renderer.domElement.addEventListener('pointermove', onPointerMove);
renderer.domElement.addEventListener('pointerdown', onPointerDown);
renderer.domElement.addEventListener('pointerup', onPointerUp);

// ==========================================
// 10. PARÇA SÖKME / TAKMA & BİLGİ PANELİ
// ==========================================
const infoPanel = document.getElementById('info-panel');
const panelIcon = document.getElementById('panel-icon');
const panelLayerBadge = document.getElementById('panel-layer-badge');
const panelCategory = document.getElementById('panel-category');
const panelTitle = document.getElementById('panel-title');
const panelDesc = document.getElementById('panel-desc');
const panelSpecs = document.getElementById('panel-specs');
const panelHighlight = document.getElementById('panel-highlight');
const partCounter = document.getElementById('part-counter');

const detachActionBar = document.getElementById('detach-action-bar');
const mountStatusText = document.getElementById('mount-status-text');
const detachPartBtn = document.getElementById('detach-part-btn');
const detachBtnIcon = document.getElementById('detach-btn-icon');
const detachBtnLabel = document.getElementById('detach-btn-label');

const revealedPartsBanner = document.getElementById('revealed-parts-banner');
const revealedChips = document.getElementById('revealed-chips');

function toggleDetachPart(partId, forceState = null) {
    if (!(partId in detachedState)) return;
    const nextState = forceState !== null ? forceState : !detachedState[partId];
    detachedState[partId] = nextState;

    playMechSound(nextState ? 'detach' : 'attach');
    renderPartsDrawer();
    updateExplodeButtonUI();

    if (partId === 'bottom_cover' && nextState) {
        if (!isLaptopFlipped) {
            setLaptopFlipState(true, false);
        }
        targetCamPos.set(0.35, 3.85, 3.65);
        targetLookAt.set(0, 0.45, 0);
        isAnimatingCamera = true;
    }

    if (activePartId === partId) {
        updatePanelMountUI(HARDWARE_PARTS.find(p => p.id === partId));
    }
}

function updatePanelMountUI(part) {
    if (!part.removable) {
        detachActionBar.classList.add('hidden');
        revealedPartsBanner.classList.add('hidden');
        return;
    }

    detachActionBar.classList.remove('hidden');
    const isDetached = detachedState[part.id];

    if (isDetached) {
        mountStatusText.innerHTML = '<i class="fa-solid fa-eject text-[10px]"></i> Gövdeden Söküldü';
        mountStatusText.className = 'font-semibold text-amber-400 flex items-center gap-1.5 mt-0.5';
        detachPartBtn.className = 'px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 shadow-lg shadow-emerald-500/25 flex items-center gap-2 transition-all cursor-pointer active:scale-95';
        detachBtnIcon.className = 'fa-solid fa-screwdriver';
        detachBtnLabel.textContent = 'Parçayı Geri Tak';

        if (part.reveals && part.reveals.length > 0) {
            revealedPartsBanner.classList.remove('hidden');
            revealedChips.innerHTML = '';
            part.reveals.forEach(revId => {
                const revPart = HARDWARE_PARTS.find(p => p.id === revId);
                if (!revPart) return;
                const chip = document.createElement('button');
                chip.className = 'px-2.5 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/35 border border-emerald-400/40 text-[11px] font-semibold text-emerald-200 flex items-center gap-1.5 transition cursor-pointer';
                chip.innerHTML = `<i class="fa-solid ${revPart.icon} text-[10px]"></i> ${revPart.title.split(' ')[0]}`;
                chip.addEventListener('click', () => selectHardwarePart(revId));
                revealedChips.appendChild(chip);
            });
        }
    } else {
        mountStatusText.innerHTML = '<i class="fa-solid fa-circle-check text-[10px]"></i> Gövdeye Monteli';
        mountStatusText.className = 'font-semibold text-emerald-400 flex items-center gap-1.5 mt-0.5';
        detachPartBtn.className = 'px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 shadow-lg shadow-orange-500/25 flex items-center gap-2 transition-all cursor-pointer active:scale-95';
        detachBtnIcon.className = 'fa-solid fa-wrench';
        detachBtnLabel.textContent = 'Parçayı Sök';
        revealedPartsBanner.classList.add('hidden');
    }
}

detachPartBtn.addEventListener('click', () => {
    if (activePartId) toggleDetachPart(activePartId);
});

function selectHardwarePart(partId) {
    const index = HARDWARE_PARTS.findIndex(p => p.id === partId);
    if (index === -1) return;
    const part = HARDWARE_PARTS[index];

    playMechSound('click');

    const bottomParts = ['bottom_cover', 'motherboard', 'cooling_system', 'ram_modules', 'nvme_ssd', 'battery_pack'];
    const topParts = ['display_panel', 'keyboard_deck', 'touchpad_module', 'keyboard_matrix', 'haptic_engine', 'display_backlight'];

    if (bottomParts.includes(partId)) {
        if (!isLaptopFlipped) {
            setLaptopFlipState(true, false);
        }
    } else if (topParts.includes(partId)) {
        if (isLaptopFlipped) {
            setLaptopFlipState(false, false);
        }
        if (!isLidOpen) {
            setLidState(true);
        }
    }

    if (activePartId && activePartId !== partId) {
        highlightPartMeshes(activePartId, false);
        if (hotspotElements[activePartId]) hotspotElements[activePartId].classList.remove('active');
    }

    activePartId = partId;
    highlightPartMeshes(partId, true);
    if (hotspotElements[partId]) hotspotElements[partId].classList.add('active');

    panelIcon.className = `fa-solid ${part.icon}`;
    panelCategory.textContent = part.category;
    panelTitle.textContent = part.title;
    panelDesc.textContent = part.description;
    panelHighlight.textContent = part.highlight;
    partCounter.textContent = `${index + 1} / ${HARDWARE_PARTS.length}`;

    if (part.layer === 'internal') {
        panelLayerBadge.textContent = 'İÇ DONANIM';
        panelLayerBadge.className = 'text-[9px] font-mono uppercase px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 font-bold';
    } else {
        panelLayerBadge.textContent = 'DIŞ DONANIM';
        panelLayerBadge.className = 'text-[9px] font-mono uppercase px-2 py-0.5 rounded-md bg-sky-500/20 text-sky-300 border border-sky-400/30 font-bold';
    }

    updatePanelMountUI(part);
    renderPartsDrawer();

    panelSpecs.innerHTML = '';
    part.specs.forEach(spec => {
        const item = document.createElement('div');
        item.className = 'p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.07]';
        item.innerHTML = `
            <span class="text-[10px] font-mono uppercase text-slate-400 block">${spec.label}</span>
            <span class="text-xs font-semibold text-white mt-0.5 block">${spec.value}</span>
        `;
        panelSpecs.appendChild(item);
    });

    infoPanel.classList.remove('closed');

    if (bottomParts.includes(partId)) {
        targetCamPos.set(-part.cameraPos.x * 0.85, Math.abs(part.cameraPos.y) + 1.15, part.cameraPos.z * 0.95);
        targetLookAt.set(-part.cameraTarget.x, 0.45, part.cameraTarget.z);
    } else {
        targetCamPos.set(part.cameraPos.x, part.cameraPos.y, part.cameraPos.z);
        targetLookAt.set(part.cameraTarget.x, part.cameraTarget.y, part.cameraTarget.z);
    }
    isAnimatingCamera = true;
}

function closeInfoPanel() {
    infoPanel.classList.add('closed');
    if (activePartId) {
        highlightPartMeshes(activePartId, false);
        if (hotspotElements[activePartId]) hotspotElements[activePartId].classList.remove('active');
        activePartId = null;
        renderPartsDrawer();
    }
}

document.getElementById('close-panel-btn').addEventListener('click', closeInfoPanel);

document.getElementById('prev-part-btn').addEventListener('click', () => {
    const accessibleParts = HARDWARE_PARTS.filter(isPartAccessible);
    const curr = accessibleParts.findIndex(p => p.id === activePartId);
    const prev = (curr - 1 + accessibleParts.length) % accessibleParts.length;
    selectHardwarePart(accessibleParts[prev].id);
});

document.getElementById('next-part-btn').addEventListener('click', () => {
    const accessibleParts = HARDWARE_PARTS.filter(isPartAccessible);
    const curr = accessibleParts.findIndex(p => p.id === activePartId);
    const next = (curr + 1) % accessibleParts.length;
    selectHardwarePart(accessibleParts[next].id);
});

// ==========================================
// 11. ALT KONTROL ÇUBUĞU BUTONLARI
// ==========================================
const explodeAllBtn = document.getElementById('explode-all-btn');
const explodeBtnText = document.getElementById('explode-btn-text');
const explodeIcon = document.getElementById('explode-icon');

function updateExplodeButtonUI() {
    const allDetached = Object.values(detachedState).every(Boolean);
    if (allDetached) {
        explodeBtnText.textContent = 'Tümünü Geri Topla';
        explodeIcon.className = 'fa-solid fa-compress';
    } else {
        explodeBtnText.textContent = 'Tümünü Sök (Patlat)';
        explodeIcon.className = 'fa-solid fa-wand-magic-sparkles';
    }
}

explodeAllBtn.addEventListener('click', () => {
    const allDetached = Object.values(detachedState).every(Boolean);
    const targetState = !allDetached;
    if (targetState && !isLidOpen) {
        setLidState(true);
    }
    Object.keys(detachedState).forEach(k => {
        detachedState[k] = targetState;
    });
    playMechSound(targetState ? 'detach' : 'attach');
    renderPartsDrawer();
    updateExplodeButtonUI();
    if (activePartId) {
        const part = HARDWARE_PARTS.find(p => p.id === activePartId);
        if (part) updatePanelMountUI(part);
    }
});

const flipViewBtn = document.getElementById('flip-view-btn');
const flipBtnText = document.getElementById('flip-btn-text');
const flipBtnIcon = document.getElementById('flip-btn-icon');

function setLaptopFlipState(flipped, moveCamera = true) {
    isLaptopFlipped = flipped;
    targetLaptopFlipZ = isLaptopFlipped ? Math.PI : 0;
    targetLaptopLiftY = isLaptopFlipped ? 0.65 : 0;

    if (isLaptopFlipped) {
        if (isLidOpen) setLidState(false);
        flipBtnText.textContent = 'Bilgisayarı Düz Çevir';
        flipBtnIcon.className = 'fa-solid fa-rotate-left text-amber-400';

        if (moveCamera) {
            targetCamPos.set(1.8, 3.95, 3.85);
            targetLookAt.set(0, 0.45, 0);
            isAnimatingCamera = true;
        }
    } else {
        flipBtnText.textContent = 'Bilgisayarı Ters Çevir';
        flipBtnIcon.className = 'fa-solid fa-rotate text-emerald-400';

        if (moveCamera) {
            targetCamPos.copy(DEFAULT_CAM_POS);
            targetLookAt.copy(DEFAULT_CAM_TARGET);
            isAnimatingCamera = true;
        }
    }
}

flipViewBtn.addEventListener('click', () => {
    playMechSound('detach');
    const nextFlipped = !isLaptopFlipped;
    setLaptopFlipState(nextFlipped, true);
    if (nextFlipped && !detachedState.bottom_cover) {
        selectHardwarePart('bottom_cover');
    }
});

const toggleLidBtn = document.getElementById('toggle-lid-btn');
const lidBtnText = document.getElementById('lid-btn-text');
const lidIcon = document.getElementById('lid-icon');

function setLidState(open) {
    if (open && isLaptopFlipped) {
        setLaptopFlipState(false, true);
    }
    isLidOpen = open;
    targetLidAngle = isLidOpen ? OPEN_LID_ANGLE : CLOSED_LID_ANGLE;
    lidBtnText.textContent = isLidOpen ? 'Kapağı Kapat' : 'Kapağı Aç';
    lidIcon.className = isLidOpen ? 'fa-solid fa-laptop text-sky-400' : 'fa-solid fa-laptop-file text-amber-400';
    screenGlowLight.intensity = isLidOpen ? 0.9 : 0.0;
    renderPartsDrawer();
}

toggleLidBtn.addEventListener('click', () => {
    playMechSound('click');
    setLidState(!isLidOpen);
});

let currentRgbIdx = 0;
const cycleRgbBtn = document.getElementById('cycle-rgb-btn');
const rgbModeName = document.getElementById('rgb-mode-name');
const rgbIndicator = document.getElementById('rgb-indicator');

cycleRgbBtn.addEventListener('click', () => {
    playMechSound('click');
    currentRgbIdx = (currentRgbIdx + 1) % RGB_MODES.length;
    const mode = RGB_MODES[currentRgbIdx];
    rgbModeName.textContent = mode.name;
    rgbIndicator.style.backgroundColor = mode.hex;
    rgbIndicator.style.boxShadow = `0 0 10px ${mode.hex}`;

    if (!mode.rainbow) {
        keyBacklightMeshes.forEach(mesh => {
            mesh.material.color.setHex(mode.color);
            mesh.material.emissive.setHex(mode.color);
            mesh.material.emissiveIntensity = mode.emissiveIntensity;
        });
    }
});

document.getElementById('reset-camera-btn').addEventListener('click', () => {
    playMechSound('attach');
    closeInfoPanel();
    setLaptopFlipState(false, false);
    Object.keys(detachedState).forEach(k => { detachedState[k] = false; });
    setLidState(true);
    renderPartsDrawer();
    updateExplodeButtonUI();
    targetCamPos.copy(DEFAULT_CAM_POS);
    targetLookAt.copy(DEFAULT_CAM_TARGET);
    isAnimatingCamera = true;
});

const partsDrawer = document.getElementById('parts-drawer');
document.getElementById('toggle-drawer-btn').addEventListener('click', () => {
    partsDrawer.classList.toggle('hidden');
    partsDrawer.classList.toggle('flex');
});

const toggleHotspotsBtn = document.getElementById('toggle-hotspots-btn');
toggleHotspotsBtn.addEventListener('click', () => {
    hotspotsVisible = !hotspotsVisible;
    const span = toggleHotspotsBtn.querySelector('span');
    if (span) span.textContent = hotspotsVisible ? 'Etiketler: Açık' : 'Etiketler: Gizli';
});

const soundIcon = document.getElementById('sound-icon');
document.getElementById('toggle-sound-btn').addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    soundIcon.className = soundEnabled ? 'fa-solid fa-volume-high text-sky-400' : 'fa-solid fa-volume-xmark text-slate-500';
});

renderPartsDrawer();

// ==========================================
// 12. PENCERE BOYUTLANDIRMA VE ANİMASYON DÖNGÜSÜ
// ==========================================
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});

const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);

    const elapsedTime = clock.getElapsedTime();

    // 1. Kapak Açılma / Kapanma Animasyonu
    lidPivot.rotation.x += (targetLidAngle - lidPivot.rotation.x) * 0.085;

    // 2. Sökülebilir Parçaların Akıcı Patlatılmış Görünüm İnterpolasyonu
    Object.keys(detachableGroups).forEach(key => {
        const item = detachableGroups[key];
        const isDet = detachedState[key];
        const targetP = isDet ? item.detachedPos : item.homePos;
        const targetR = isDet ? item.detachedRot : item.homeRot;

        item.group.position.lerp(targetP, 0.085);
        item.group.rotation.x += (targetR.x - item.group.rotation.x) * 0.085;
        item.group.rotation.y += (targetR.y - item.group.rotation.y) * 0.085;
        item.group.rotation.z += (targetR.z - item.group.rotation.z) * 0.085;

        if (isDet) {
            item.group.position.y += Math.sin(elapsedTime * 2.1 + key.length) * 0.0018;
        }
    });

    // 3. İç Türbin Fanların Sürekli Dönüşü
    fanRotors.forEach((rotor, idx) => {
        rotor.rotation.y += idx === 0 ? 0.14 : -0.14;
    });

    // 4. Stüdyo Telemetri Halkaları ve Ortam Parçacıkları
    holoRing1.rotation.z = elapsedTime * 0.12;
    holoRing2.rotation.z = -elapsedTime * 0.18;
    ambientParticles.rotation.y = elapsedTime * 0.025;

    // 5. Laptop Fiziksel Ters Dönme (180°) ve Hafif Süzülme Efekti
    laptopRoot.rotation.z += (targetLaptopFlipZ - laptopRoot.rotation.z) * 0.08;
    const hoverOffset = Math.sin(elapsedTime * 1.4) * 0.02;
    laptopRoot.position.y += ((targetLaptopLiftY + hoverOffset) - laptopRoot.position.y) * 0.08;

    // 6. Spektrum RGB Animasyonu
    const currentRgb = RGB_MODES[currentRgbIdx];
    if (currentRgb.rainbow) {
        keyBacklightMeshes.forEach(mesh => {
            const hue = (mesh.userData.normX * 0.8 + elapsedTime * 0.35) % 1;
            mesh.material.color.setHSL(hue, 0.9, 0.55);
            mesh.material.emissive.setHSL(hue, 0.95, 0.5);
            mesh.material.emissiveIntensity = currentRgb.emissiveIntensity;
        });
    }

    // 7. Yumuşak Kamera Geçişi
    if (isAnimatingCamera) {
        camera.position.lerp(targetCamPos, 0.065);
        controls.target.lerp(targetLookAt, 0.065);

        if (camera.position.distanceTo(targetCamPos) < 0.03 && controls.target.distanceTo(targetLookAt) < 0.03) {
            isAnimatingCamera = false;
        }
    }

    controls.update();
    updateHotspotsPosition();
    renderer.render(scene, camera);
}

window.onload = function () {
    animate();
    setTimeout(() => {
        const loader = document.getElementById('loader');
        loader.style.opacity = '0';
        loader.style.visibility = 'hidden';
    }, 650);
};
// --- 1. SORU VERİTABANI (100 SORU) ---
const questionsDatabase = {
    ag: [
        { q: "OSI modelinin 3. katmanı hangisidir?", o: ["Fiziksel", "Veri Bağı", "Ağ", "Taşıma"], a: "Ağ" },
        { q: "SSH hangi portu kullanır?", o: ["21", "22", "23", "80"], a: "22" },
        { q: "MAC adresi kaç bitten oluşur?", o: ["16", "32", "48", "64"], a: "48" },
        { q: "Ping komutu hangi protokolü kullanır?", o: ["TCP", "UDP", "ICMP", "HTTP"], a: "ICMP" },
        { q: "Packet Tracer hangi firmaya aittir?", o: ["Cisco", "IBM", "Intel", "Microsoft"], a: "Cisco" },
        { q: "IP adresi kaç bitten oluşur?", o: ["32", "48", "64", "128"], a: "32" },
        { q: "HTTP varsayılan portu kaçtır?", o: ["25", "53", "80", "443"], a: "80" },
        { q: "Switch hangi katmanda çalışır?", o: ["1", "2", "3", "4"], a: "2" },
        { q: "DNS ne işe yarar?", o: ["Veri şifreleme", "İsim çözümleme", "Hız testi", "Dosya transferi"], a: "İsim çözümleme" },
        { q: "DHCP'nin görevi nedir?", o: ["IP dağıtmak", "İsim çözmek", "Yönlendirme yapmak", "Log tutmak"], a: "IP dağıtmak" },
        { q: "Fiber optik kablo ne iletir?", o: ["Elektrik", "Bakır", "Işık", "Radyo dalgası"], a: "Işık" },
        { q: "En geniş ağ türü hangisidir?", o: ["LAN", "PAN", "MAN", "WAN"], a: "WAN" },
        { q: "Router hangi katmanda çalışır?", o: ["Ağ", "Fiziksel", "Uygulama", "Oturum"], a: "Ağ" },
        { q: "IPv6 kaç bitten oluşur?", o: ["32", "64", "128", "256"], a: "128" },
        { q: "TCP/IP kaç katmandır?", o: ["4", "5", "7", "8"], a: "4" },
        { q: "Broadcast trafiğini hangi cihaz durdurur?", o: ["Hub", "Switch", "Router", "Bridge"], a: "Router" },
        { q: "FTP ne için kullanılır?", o: ["E-posta", "Dosya aktarımı", "Web gezinme", "Yönetim"], a: "Dosya aktarımı" },
        { q: "İnternete çıkış kapısına ne denir?", o: ["Gateway", "Subnet", "Mask", "DNS"], a: "Gateway" },
        { q: "WPA3 nedir?", o: ["Ekran kartı", "Wi-Fi şifreleme", "Ram tipi", "İşlemci"], a: "Wi-Fi şifreleme" },
        { q: "Topoloji çeşitlerinden biri hangisidir?", o: ["Square", "Circle", "Star", "Triangle"], a: "Star" }
    ],
    yazilim: [
        { q: "C# 'eşit değildir' operatörü hangisidir?", o: ["=", "==", "!=", "!=="], a: "!=" },
        { q: "HTML'de link verme etiketi hangisidir?", o: ["<a>", "<link>", "<li>", "<img>"], a: "<a>" },
        { q: "JavaScript'te değişken tanımlama kelimesi hangisidir?", o: ["int", "let", "define", "string"], a: "let" },
        { q: "CSS açılımı nedir?", o: ["Cascading Style Sheets", "Creative Style Sheet", "Common Style", "Color Style"], a: "Cascading Style Sheets" },
        { q: "React hangi firmaya aittir?", o: ["Google", "Facebook", "Microsoft", "Twitter"], a: "Facebook" },
        { q: "Visual Studio derleme kısayolu nedir?", o: ["F1", "F5", "F12", "Alt+F4"], a: "F5" },
        { q: "Dizilerin ilk indexi kaçtır?", o: ["-1", "0", "1", "2"], a: "0" },
        { q: "Python dosya uzantısı nedir?", o: [".pt", ".py", ".pn", ".ps"], a: ".py" },
        { q: "Hangisi bir veritabanıdır?", o: ["HTML", "C#", "MySQL", "React"], a: "MySQL" },
        { q: "Git nedir?", o: ["Tarayıcı", "Yazı editörü", "Versiyon kontrol sistemi", "İşletim sistemi"], a: "Versiyon kontrol sistemi" },
        { q: "SQL'de veri çekme komutu hangisidir?", o: ["GET", "FETCH", "SELECT", "PULL"], a: "SELECT" },
        { q: "Frontend için hangisi kullanılır?", o: ["PHP", "Python", "JavaScript", "Java"], a: "JavaScript" },
        { q: "Hangisi bir döngüdür?", o: ["if", "for", "const", "break"], a: "for" },
        { q: "C# dilinde 'sınıf' tanımlama kelimesi?", o: ["object", "void", "class", "namespace"], a: "class" },
        { q: "Yazılımda 'bug' ne demektir?", o: ["Hata", "Hız", "Renk", "Boyut"], a: "Hata" },
        { q: "API nedir?", o: ["Grafik kartı", "Uygulama arayüzü", "Kasa tipi", "Ekran tipi"], a: "Uygulama arayüzü" },
        { q: "Bootstrap nedir?", o: ["CSS kütüphanesi", "Veritabanı", "Dil", "Editör"], a: "CSS kütüphanesi" },
        { q: "En popüler kod editörü hangisidir?", o: ["Word", "Notepad", "VS Code", "Paint"], a: "VS Code" },
        { q: "Boolean değerler nelerdir?", o: ["1-10", "A-Z", "True-False", "Siyah-Beyaz"], a: "True-False" },
        { q: "Web'in 3 temel taşı?", o: ["C-Java-PHP", "HTML-CSS-JS", "SQL-PY-NET", "Word-Ex-PPT"], a: "HTML-CSS-JS" }
    ],
    spor: [
        { q: "Mekik nereyi çalıştırır?", o: ["Omuz", "Karın", "Bacak", "Sırt"], a: "Karın" },
        { q: "Bench Press nereyi hedefler?", o: ["Göğüs", "Bacak", "Kol", "Bel"], a: "Göğüs" },
        { q: "En önemli makro besin hangisidir?", o: ["Şeker", "Yağ", "Protein", "Lif"], a: "Protein" },
        { q: "Squat hangi bölgeyi çalıştırır?", o: ["Biceps", "Bacak", "Omuz", "Sırt"], a: "Bacak" },
        { q: "Hangisi bir kardiyo egzersizidir?", o: ["Koşu", "Bench Press", "Mekik", "Curl"], a: "Koşu" },
        { q: "Kreatin ne için kullanılır?", o: ["Zayıflama", "Kas enerjisi ve hacim", "Uyumak", "Boy uzatmak"], a: "Kas enerjisi ve hacim" },
        { q: "Arnold Schwarzenegger hangi sporun efsanesidir?", o: ["Futbol", "Basketbol", "Vücut Geliştirme", "Tenis"], a: "Vücut Geliştirme" },
        { q: "Barfiks nereyi çalıştırır?", o: ["Göğüs", "Sırt", "Bacak", "Karın"], a: "Sırt" },
        { q: "Hangisi bir omuz hareketidir?", o: ["Lunge", "Lateral Raise", "Crunches", "Deadlift"], a: "Lateral Raise" },
        { q: "Plank neyi güçlendirir?", o: ["Kol", "Core (merkez)", "Bilek", "Boyun"], a: "Core (merkez)" },
        { q: "Deadlift nereyi çalıştırır?", o: ["Ön kol", "Tüm arka zincir", "Sadece karın", "Sadece omuz"], a: "Tüm arka zincir" },
        { q: "HIIT ne demektir?", o: ["Yavaş yürüyüş", "Yüksek yoğunluklu antrenman", "Yüzme", "Yoga"], a: "Yüksek yoğunluklu antrenman" },
        { q: "Hangisi alt vücut egzersizidir?", o: ["Push up", "Lunge", "Pull up", "Dips"], a: "Lunge" },
        { q: "Dumbbell Curl nereyi çalıştırır?", o: ["Arka kol", "Ön kol (Biceps)", "Sırt", "Omuz"], a: "Ön kol (Biceps)" },
        { q: "Şınav nereyi çalıştırır?", o: ["Bacak", "Göğüs-Triceps", "Bel", "Kalf"], a: "Göğüs-Triceps" },
        { q: "BMI (VKI) nedir?", o: ["Hız testi", "Boy kilo endeksi", "Zeka testi", "Kuvvet ölçer"], a: "Boy kilo endeksi" },
        { q: "Bir set arası dinlenme genelde ne kadardır?", o: ["10 sn", "1-2 dk", "10 dk", "Hiç yok"], a: "1-2 dk" },
        { q: "Hangisi yağ yakımını hızlandırır?", o: ["Şekerli içecek", "Kalori açığı", "Çok uyumak", "Hareketsizlik"], a: "Kalori açığı" },
        { q: "Olimpiyatlar kaç yılda bir yapılır?", o: ["1", "2", "4", "5"], a: "4" },
        { q: "Hangisi bir itiş hareketidir?", o: ["Barfiks", "Bench Press", "Row", "Bicep Curl"], a: "Bench Press" }
    ],
    tasarim: [
        { q: "Photoshop seçim aracı?", o: ["Brush", "Marquee", "Eraser", "Smudge"], a: "Marquee" },
        { q: "Renk geçişi aracı?", o: ["Gradient", "Pen", "Type", "Crop"], a: "Gradient" },
        { q: "Photoshop uzantısı?", o: [".exe", ".psd", ".txt", ".mp3"], a: ".psd" },
        { q: "Geri alma kısayolu?", o: ["Ctrl+Z", "Ctrl+V", "Ctrl+A", "Ctrl+C"], a: "Ctrl+Z" },
        { q: "Katman şeffaflığı nedir?", o: ["Opacity", "Filter", "Stroke", "Bevel"], a: "Opacity" },
        { q: "Seçim alanını tersine çevirme?", o: ["Ctrl+I", "Ctrl+Shift+I", "Ctrl+T", "Ctrl+D"], a: "Ctrl+Shift+I" },
        { q: "Yeni dosya açma kısayolu?", o: ["Ctrl+N", "Ctrl+O", "Ctrl+S", "Ctrl+P"], a: "Ctrl+N" },
        { q: "Resmi kesme aracı?", o: ["Move", "Crop", "Hand", "Slice"], a: "Crop" },
        { q: "CMYK hangi amaçla kullanılır?", o: ["Ekran tasarımı", "Baskı", "Web", "Mobil"], a: "Baskı" },
        { q: "RGB hangi renkleri temsil eder?", o: ["K-M-S", "R-G-B (K-Y-M)", "S-Y-K", "T-M-K"], a: "R-G-B (K-Y-M)" },
        { q: "Hangisi Adobe ürünü değildir?", o: ["Illustrator", "Premiere", "Excel", "After Effects"], a: "Excel" },
        { q: "Damlalık aracı ne yapar?", o: ["Siler", "Renk seçer", "Boyar", "Keser"], a: "Renk seçer" },
        { q: "Pen Tool ne çizer?", o: ["Fırça", "Yol (Path)", "Gölge", "Işık"], a: "Yol (Path)" },
        { q: "Katmanları birleştirme kısayolu?", o: ["Ctrl+E", "Ctrl+G", "Ctrl+J", "Ctrl+L"], a: "Ctrl+E" },
        { q: "Fırça boyutunu artıran tuş?", o: ["A", "Enter", "Alt", "]"], a: "]" },
        { q: "Magic Wand aracı neye göre seçer?", o: ["Şekle", "Renge", "Boyuta", "İsme"], a: "Renge" },
        { q: "Tasarımda 'Resolution' nedir?", o: ["Renk", "Hız", "Çözünürlük", "Katman"], a: "Çözünürlük" },
        { q: "Maskeleme ne için yapılır?", o: ["Silmek", "Gizlemek", "Boyamak", "Kaydetmek"], a: "Gizlemek" },
        { q: "Dodge Tool ne yapar?", o: ["Karartır", "Aydınlatır", "Keskinleştirir", "Bulanıklaştırır"], a: "Aydınlatır" },
        { q: "Type Tool ne yazar?", o: ["Kod", "Metin", "Sayı", "Simge"], a: "Metin" }
    ],
    kultur: [
        { q: "Sanat Güneşi kimdir?", o: ["Tarkan", "Zeki Müren", "Barış Manço", "Cem Karaca"], a: "Zeki Müren" },
        { q: "Sons of the Forest'taki ada amacı?", o: ["Tatil", "Milyarderi bulmak", "Dinozor avı", "Savaş"], a: "Milyarderi bulmak" },
        { q: "Matematikte |-5| + |-3| kaçtır?", o: ["-8", "2", "8", "-2"], a: "8" },
        { q: "Yaşar Kemal'in en ünlü eseri?", o: ["Çalıkuşu", "İnce Memed", "Eylül", "Yaban"], a: "İnce Memed" },
        { q: "Edirne'deki ünlü cami?", o: ["Sultanahmet", "Selimiye", "Ayasofya", "Fatih"], a: "Selimiye" },
        { q: "İstiklal Marşı şairi?", o: ["Namık Kemal", "M. Akif Ersoy", "Ziya Gökalp", "Yahya Kemal"], a: "M. Akif Ersoy" },
        { q: "Cumhuriyet kaç yılında kuruldu?", o: ["1920", "1923", "1938", "1945"], a: "1923" },
        { q: "Türkiye'nin başkenti neresidir?", o: ["İstanbul", "Ankara", "İzmir", "Bursa"], a: "Ankara" },
        { q: "Hacivat'ın arkadaşı kimdir?", o: ["Keloğlan", "Karagöz", "Nasreddin", "Pişekar"], a: "Karagöz" },
        { q: "Hangisi bir Clash Royale karakteridir?", o: ["Steve", "Arthur", "Pekka", "Franklin"], a: "Pekka" },
        { q: "Dünyanın en yüksek dağı?", o: ["Erciyes", "Everest", "Alpler", "Ağrı"], a: "Everest" },
        { q: "Güneş sistemindeki en büyük gezegen?", o: ["Mars", "Dünya", "Jüpiter", "Venüs"], a: "Jüpiter" },
        { q: "Nobel ödüllü yazarımız?", o: ["Orhan Pamuk", "Oğuz Atay", "Peyami Safa", "Sabahattin Ali"], a: "Orhan Pamuk" },
        { q: "Satrançta kaç taş vardır?", o: ["16", "24", "32", "64"], a: "32" },
        { q: "Mimar Sinan'ın kalfalık eseri?", o: ["Selimiye", "Süleymaniye", "Şehzade", "Fatih"], a: "Süleymaniye" },
        { q: "En çok konuşulan dil (Ana dil)?", o: ["İngilizce", "İspanyolca", "Çince", "Hintçe"], a: "Çince" },
        { q: "Bir gün kaç saniyedir?", o: ["3600", "43200", "86400", "100000"], a: "86400" },
        { q: "Kırkpınar güreşleri nerededir?", o: ["Kırklareli", "Edirne", "Bursa", "Tekirdağ"], a: "Edirne" },
        { q: "Hangisi bir asit ismidir?", o: ["Sülfürik", "Sodyum", "Potasyum", "Kalsiyum"], a: "Sülfürik" },
        { q: "Piyano kaç tuşludur?", o: ["64", "76", "88", "102"], a: "88" }
    ]
};

let currentQuiz = []; 
let currentQuestionIndex = 0; 
let score = 0; 
let correctAnswers = 0; 
let timerInterval; 
let timeLeft = 15; 

$(document).ready(function() {
    
    // YENİ: SAYFA AÇILDIĞINDA ARKA PLANDA QUIZ YAĞMURUNU BAŞLAT
    startQuizRain();

    if ($('.tech-slider').length) {
        $('.tech-slider').slick({
            autoplay: true,
            autoplaySpeed: 2500,
            dots: true,
            arrows: false,
            fade: true
        });
    }

    $('.nav-link').on('click', function(e) {
        e.preventDefault();
        let targetId = $(this).attr('data-target');
        
        if (targetId === 'liderlik-section') {
            generateLeaderboard();
        }
        showSection(targetId);
    });

    // Form Doğrulama (Validasyon)
    $('#player-form').on('submit', function(e) {
        e.preventDefault(); 
        const username = $('#username').val();
        
        if (username.length < 3) {
            alert("⚠️ DİKKAT: Kullanıcı adı en az 3 karakterden oluşmalıdır!");
            return; 
        }
        
        const cat = $('#category-select').val();
        const count = parseInt($('#question-count').val());
        
        currentQuiz = questionsDatabase[cat].sort(() => 0.5 - Math.random()).slice(0, count);
        currentQuestionIndex = 0; score = 0; correctAnswers = 0;
        
        $('.content-area').addClass('hidden').hide(); 
        $('#quiz-section').removeClass('hidden').fadeIn(500); 
        loadQuestion();
    });

    $('#next-btn').on('click', function() {
        currentQuestionIndex++; 
        if(currentQuestionIndex < currentQuiz.length) {
            loadQuestion();
        } else {
            endGame("Oyun Tamamlandı!");
        }
    });
});

function showSection(sectionId) {
    clearInterval(timerInterval); 
    $('.content-area').addClass('hidden').hide(); 
    $('#' + sectionId).removeClass('hidden').fadeIn(400); 
}

function loadQuestion() {
    const grid = $('#options-grid');
    grid.empty(); 
    $('#next-btn').addClass('hidden');
    
    // Sayaç animasyon sınıfını her yeni soruda temizle
    $('#timer-box').removeClass('pulse-timer');
    
    clearInterval(timerInterval);
    timeLeft = 15;
    $('#time').text(timeLeft);
    
    timerInterval = setInterval(() => {
        timeLeft--;
        $('#time').text(timeLeft);
        
        // SÜRE SIKIŞTIĞINDA (5 sn altı) SAYAÇ KALP GİBİ ÇARPACAK (Premium Efekt)
        if (timeLeft <= 5) {
            $('#timer-box').addClass('pulse-timer');
        }
        
        if(timeLeft <= 0) { 
            clearInterval(timerInterval); 
            endGame("Süren Bitti!"); 
        }
    }, 1000);

    const data = currentQuiz[currentQuestionIndex];
    $('#q-number').text(`SORU: ${currentQuestionIndex + 1} / ${currentQuiz.length}`);
    $('#question-text').text(data.q);

    data.o.forEach(opt => {
        let btn = $('<button></button>').text(opt).addClass('option-btn');
        
        btn.on('click', function() {
            clearInterval(timerInterval);
            $('.option-btn').css('pointer-events', 'none'); 
            
            if(opt === data.a) { 
                $(this).addClass("correct"); 
                score += 5; 
                correctAnswers++; 
            } else { 
                $(this).addClass("wrong"); 
                $('.option-btn').each(function() {
                    if($(this).text() === data.a) $(this).addClass("correct");
                });
            }
            $('#next-btn').removeClass("hidden");
        });
        grid.append(btn);
    });
}

function endGame(msg) {
    $('.content-area').addClass('hidden').hide();
    $('#result-section').removeClass('hidden').fadeIn(500);
    
    $('#result-title').text(msg);
    $('#total-q-count').text(currentQuiz.length);
    $('#correct-count').text(correctAnswers);
    $('#final-score').text(score);
}

// FİNAL KRİTERİ: JS ARRAY/OBJECT YAPISI ÜZERİNDEN DİNAMİK VERİ YAZDIRILMASI
function generateLeaderboard() {
    const fakeLeaderboardData = [
        { rank: 1, name: "Efsane_Coder", category: "Yazılım", score: 100 },
        { rank: 2, name: "Network_Master", category: "Ağ Temelleri", score: 95 },
        { rank: 3, name: "Fitness_Guru", category: "Spor", score: 90 },
        { rank: 4, name: "Photoshop_Pro", category: "Tasarım", score: 85 },
        { rank: 5, name: "Gamer_TR", category: "Kültür", score: 80 }
    ];

    const tbody = $('#leaderboard-body');
    tbody.empty();

    fakeLeaderboardData.forEach(player => {
        let row = `
            <tr>
                <td>${player.rank}</td>
                <td>${player.name}</td>
                <td>${player.category}</td>
                <td>${player.score}</td>
            </tr>
        `;
        tbody.append(row);
    });
}

// --- YENİ: DİNAMİK QUIZ YAĞMURU ALGORİTMASI ---
function startQuizRain() {
    const container = $('#quiz-rain-container');
    // Yağmasını istediğimiz eğlenceli ve quiz temalı semboller havuzu
    const symbols = ['🧠', '❓', '💻', '🌐', '💪', '🎨', 'A', 'B', 'C', 'D', '✨', '🏆'];
    
    // Her yarım saniyede bir ekrana yeni bir ikon fırlatır
    setInterval(() => {
        // Havuzdan rastgele bir sembol seç
        const randomSymbol = symbols[Math.floor(Math.random() * symbols.length)];
        
        // Yeni bir element oluştur ve CSS özelliklerini rastgele ata (farklı hız ve konumlarda yağması için)
        const drop = $('<div></div>')
            .text(randomSymbol)
            .addClass('rain-drop')
            .css({
                left: Math.random() * 100 + 'vw', // Ekranın rastgele bir yatay konumu
                animationDuration: (Math.random() * 5 + 5) + 's', // 5 ile 10 saniye arası rastgele düşme hızı
                fontSize: (Math.random() * 15 + 15) + 'px' // Farklı büyüklüklerde derinlik hissi
            });
            
        container.append(drop);
        
        // Ekranı çöp etmemek ve kasmayı önlemek için düşen emojiyi 10 saniye sonra DOM'dan temizler
        setTimeout(() => {
            drop.remove();
        }, 10000);
        
    }, 400);
}
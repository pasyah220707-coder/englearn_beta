// =============================================
// PENJELASAN / PEMBAHASAN SOAL KUIS PER KATEGORI
// =============================================
(function (root, factory) {
    const exportsObj = factory();
    if (typeof module === 'object' && module.exports) {
        module.exports = exportsObj;
    }
    if (root) {
        root.QUIZ_EXPLANATIONS = exportsObj.QUIZ_EXPLANATIONS;
        root.getQuizExplanation = exportsObj.getQuizExplanation;
    }
}(typeof self !== 'undefined' ? self : this, function () {
    const QUIZ_EXPLANATIONS = {
        "simple-present": {
            101: "Subjek She menggunakan kata kerja + s/es.",
            102: "Subjek They menggunakan Verb 1 tanpa tambahan s/es.",
            103: "Subjek The sun (It) menggunakan Verb + s.",
            104: "Subjek I menggunakan Verb 1.",
            105: "He menggunakan does untuk kalimat negatif.",
            106: "Subjek You menggunakan Do untuk kalimat tanya.",
            107: "Water dianggap subjek tunggal sehingga menggunakan Verb + s.",
            108: "My father sama dengan He, jadi menggunakan Verb + s.",
            109: "Subjek We menggunakan do not untuk kalimat negatif.",
            110: "The train merupakan subjek tunggal sehingga menggunakan Verb + s."
        },
        "present-continuous": {
            201: "Subjek the baby tunggal, sehingga menggunakan is + verb-ing.",
            202: "Kegiatan sedang berlangsung, sehingga menggunakan am + verb-ing.",
            203: "Subjek you menggunakan are dan kata kerja do menjadi doing.",
            204: "At the moment menunjukkan kegiatan yang sedang berlangsung.",
            205: "Subjek they menggunakan are dalam bentuk negatif are not + verb-ing.",
            206: "Pertanyaan tentang kegiatan yang sedang terjadi menggunakan is + verb-ing.",
            207: "Now menunjukkan kegiatan yang sedang dilakukan sekarang.",
            208: "Listen menunjukkan ada kegiatan yang sedang berlangsung, yaitu seseorang sedang bermain piano.",
            209: "Subjek I menggunakan am dan kata kerja ditambah -ing.",
            210: "Today menunjukkan keadaan sementara hari ini, sehingga menggunakan is + verb-ing."
        },
        "simple-past": {
            301: "Last night menunjukkan masa lalu, jadi menggunakan Verb 2.",
            302: "Three years ago menunjukkan kejadian lampau.",
            303: "Pertanyaan Simple Past menggunakan Did + Verb 1.",
            304: "Lost adalah Verb 2 dari lose.",
            305: "She menggunakan was dalam bentuk lampau.",
            306: "Kalimat negatif Simple Past menggunakan did not + Verb 1.",
            307: "Ate adalah Verb 2 dari eat.",
            308: "Wrote adalah Verb 2 dari write.",
            309: "Saw adalah Verb 2 dari see.",
            310: "Pertanyaan Simple Past menggunakan Did + Verb 1."
        },
        "past-continuous": {
            401: "Called menunjukkan kejadian singkat yang terjadi ketika aktivitas lain sedang berlangsung.",
            402: "Kegiatan sedang berlangsung pada waktu tertentu di masa lalu.",
            403: "While menunjukkan dua kegiatan yang berlangsung bersamaan di masa lalu.",
            404: "Kegiatan tidur sedang berlangsung ketika saya tiba.",
            405: "Subjek we menggunakan were dalam kalimat negatif Past Continuous.",
            406: "Pertanyaan Past Continuous menggunakan pola Was/Were + Subject + Verb-ing.",
            407: "Matahari sedang bersinar ketika kami bangun tidur.",
            408: "Kegiatan mandi sedang berlangsung ketika telepon berdering.",
            409: "Kegiatan membicarakan film digambarkan sedang berlangsung di masa lalu.",
            410: "All night menunjukkan kegiatan yang berlangsung selama suatu periode di masa lalu."
        },
        "descriptive-text": {
            501: "Descriptive text bertujuan menggambarkan seseorang, tempat, atau benda tertentu.",
            502: "Simple Present Tense digunakan untuk menjelaskan ciri-ciri dan keadaan suatu objek.",
            503: "Identification merupakan bagian yang memperkenalkan objek yang akan dibahas.",
            504: "Borobudur Temple merupakan nama tempat yang spesifik.",
            505: "Beautiful merupakan kata sifat yang berarti indah.",
            506: "Amazing menjelaskan sifat atau keadaan Pink Beach.",
            507: "Bagian description berisi penjelasan ciri-ciri objek secara terperinci.",
            508: "Pink Beach terkenal dengan pasirnya yang berwarna merah muda.",
            509: "Serpihan organisme laut berwarna kemerahan memberikan warna pink pada pasir.",
            510: "Impressive memiliki arti mengesankan atau menakjubkan, mirip dengan magnificent."
        },
        "present-perfect": {
            601: "Subjek I menggunakan have.",
            602: "Subjek She menggunakan has.",
            603: "Subjek You menggunakan Have untuk Present Perfect Tense.",
            604: "Since digunakan untuk menunjukkan awal waktu.",
            605: "For digunakan untuk menunjukkan durasi waktu.",
            606: "Present Perfect menggunakan have/has + Verb 3.",
            607: "Already berarti sudah.",
            608: "Yet digunakan dalam kalimat negatif untuk menyatakan belum.",
            609: "Subjek We menggunakan have.",
            610: "Gone adalah bentuk Verb 3 dari go."
        },
        "application-letter": {
            701: "Application letter bertujuan untuk melamar pekerjaan.",
            702: "Application letter juga dikenal sebagai cover letter atau surat lamaran kerja.",
            703: "Salutation merupakan bagian salam pembuka dalam surat.",
            704: "Sincerely merupakan ungkapan salam penutup yang sopan.",
            705: "Bagian pembuka harus menyebutkan posisi pekerjaan yang dilamar.",
            706: "Kalimat tersebut merupakan ungkapan formal dan sopan dalam surat lamaran kerja.",
            707: "CV berisi informasi pendidikan, pengalaman, dan keterampilan pelamar.",
            708: "Confident berarti yakin atau percaya diri.",
            709: "Bagian body menjelaskan kualifikasi, kemampuan, dan pengalaman pelamar.",
            710: "Dear Sir/Madam merupakan salam pembuka formal ketika nama penerima tidak diketahui."
        },
        "recount-text": {
            801: "Recount Text menceritakan kembali kejadian masa lalu.",
            802: "Menggunakan Simple Past karena menceritakan masa lalu.",
            803: "Orientation adalah bagian pembuka cerita.",
            804: "Then menunjukkan urutan waktu.",
            805: "Berisi komentar atau kesan penutup.",
            806: "Biografi menceritakan perjalanan hidup seseorang.",
            807: "Menunjukkan keterangan waktu.",
            808: "Went adalah Verb 2 dari go.",
            809: "Complication merupakan struktur Narrative Text.",
            810: "Subjek We menggunakan were dalam Simple Past Tense."
        },
        "narrative-text": {
            901: "Narrative text bertujuan menghibur pembaca melalui cerita.",
            902: "Complication merupakan bagian yang berisi masalah atau konflik dalam cerita.",
            903: "Once upon a time merupakan ungkapan yang menunjukkan waktu terjadinya cerita.",
            904: "Malin Kundang merupakan cerita legenda rakyat dari Indonesia.",
            905: "Resolution merupakan bagian penyelesaian masalah dalam cerita.",
            906: "Narrative text biasanya menceritakan kejadian yang sudah terjadi.",
            907: "Fable merupakan cerita yang tokohnya biasanya berupa hewan yang berperilaku seperti manusia.",
            908: "Orientation memperkenalkan tokoh, tempat, dan waktu dalam cerita.",
            909: "Coda berisi pesan moral atau pelajaran yang bisa diambil dari cerita.",
            910: "Cinderella merupakan cerita dongeng yang memiliki unsur keajaiban atau fantasi."
        },
        "news-item": {
            1001: "News Item bertujuan menyampaikan berita atau peristiwa penting.",
            1002: "Main Event berisi inti atau ringkasan berita.",
            1003: "Sources berisi informasi atau pernyataan dari saksi dan ahli.",
            1004: "Headline sering menggunakan Simple Present agar berita terasa aktual.",
            1005: "Background Events menjelaskan detail kejadian.",
            1006: "Kata tersebut digunakan untuk menyampaikan perkataan atau laporan.",
            1007: "News Item harus berdasarkan fakta.",
            1008: "Passive voice sering digunakan dalam penulisan berita.",
            1009: "Newspaper merupakan media yang menyampaikan berita.",
            1010: "News Item berfokus pada peristiwa penting yang layak diberitakan."
        },
        "conditional-sentences": {
            1101: "Conditional type 1 menggunakan Simple Present pada if-clause dan Simple Future pada hasilnya.",
            1102: "Type 1 menggunakan will untuk menyatakan kemungkinan di masa depan.",
            1103: "Type 2 digunakan untuk menyatakan situasi khayalan atau tidak nyata saat ini.",
            1104: "Conditional type 2 menggunakan were untuk situasi pengandaian.",
            1105: "Type 3 menggunakan would have + Verb 3 pada bagian hasil.",
            1106: "Type 3 menggunakan pola would have + Verb 3 untuk membicarakan masa lalu yang tidak terjadi.",
            1107: "Kalimat tersebut merupakan pengandaian bahwa kenyataannya sekarang saya tidak kaya.",
            1108: "Unless memiliki arti kecuali jika atau jika tidak.",
            1109: "Zero conditional digunakan untuk menyatakan fakta umum atau kebenaran yang selalu berlaku.",
            1110: "Zero conditional menggunakan Simple Present Tense dan subjek it memakai kata kerja dengan tambahan -s."
        },
        "irregular-verbs": {
            1201: "Went adalah Verb 2 dari go.",
            1202: "Eaten adalah Verb 3 dari eat.",
            1203: "Saw adalah Verb 2 dari see.",
            1204: "Taken adalah Verb 3 dari take.",
            1205: "Bought adalah Verb 2 dari buy.",
            1206: "Spoken adalah Verb 3 dari speak.",
            1207: "Wrote adalah Verb 2 dari write.",
            1208: "Known adalah Verb 3 dari know.",
            1209: "Made adalah Verb 2 dari make.",
            1210: "Given adalah Verb 3 dari give."
        },
        "to-be": {
            1301: "Untuk subjek \"I\", yang benar adalah \"am\". Jadi kalimat lengkapnya \"I am a student.\"",
            1302: "\"She\" menggunakan \"is\".",
            1303: "\"They\" menggunakan \"are\".",
            1304: "\"We\" menggunakan \"were\" untuk kejadian lampau.",
            1305: "\"He\" menggunakan \"was\" untuk kejadian lampau.",
            1306: "\"It\" menggunakan \"is\".",
            1307: "\"You\" menggunakan \"are\".",
            1308: "\"Tomorrow\" menunjukkan masa depan, jadi menggunakan \"will\".",
            1309: "\"She\" menggunakan \"is\" dalam kalimat tanya.",
            1310: "\"They\" menggunakan \"are\" dalam kalimat tanya."
        }
    };

    /**
     * Ambil penjelasan soal berdasarkan topicId dan questionId.
     * @param {string} topicId
     * @param {number|string} questionId
     * @returns {string}
     */
    function getQuizExplanation(topicId, questionId) {
        const topicExplanations = QUIZ_EXPLANATIONS[topicId];
        if (!topicExplanations) return '';
        return topicExplanations[questionId] || '';
    }

    return { QUIZ_EXPLANATIONS, getQuizExplanation };
}));

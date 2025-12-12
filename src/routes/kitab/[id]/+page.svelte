<script>
	import { goto, afterNavigate } from '$app/navigation';
	import { page } from '$app/stores';

	// Kitab data with chapters
	const kitabData = {
		1: {
			id: 1,
			title: 'Fathul Mu\'in',
			author: 'Syekh Zainuddin Al-Malibari',
			description: 'Kitab fiqih mazhab Syafi\'i yang menjadi rujukan utama',
			category: 'Fiqih',
			pages: 528,
			isBookmarked: false,
			chapters: [
				{
					id: 1,
					title: 'Ṭahārah (الطهارة)',
					babs: [
						{ id: 1, title: 'باب المياه — Bab Air' },
						{ id: 2, title: 'باب الآنية — Bab Wadah' },
						{ id: 3, title: 'باب الاستنجاء — Bab Istinja’ (bersuci dari najis)' },
						{ id: 4, title: 'باب السواك وسنن الوضوء — Bab Siwak dan Sunnah Wudhu' },
						{ id: 5, title: 'باب فروض الوضوء — Bab Fardhu Wudhu' },
						{ id: 6, title: 'باب نواقض الوضوء — Bab Hal-hal yang Membatalkan Wudhu' },
						{ id: 7, title: 'باب الغسل — Bab Mandi Wajib' },
						{ id: 8, title: 'باب التيمم — Bab Tayammum' },
						{ id: 9, title: 'باب إزالة النجاسة — Bab Menghilangkan Najis' }
					]
				},
				{
					id: 2,
					title: 'Ṣalāh (الصلاة)',
					babs: [
						{ id: 1, title: 'باب شروط الصلاة — Bab Syarat Shalat' },
						{ id: 2, title: 'باب الأذان والإقامة — Bab Adzan dan Iqamah' },
						{ id: 3, title: 'باب صفة الصلاة — Bab Tata Cara Shalat' },
						{ id: 4, title: 'باب سجود السهو — Bab Sujud Sahwi' },
						{ id: 5, title: 'باب صلاة الجماعة — Bab Shalat Berjamaah' },
						{ id: 6, title: 'باب صلاة المسافر والمريض — Bab Shalat Musafir dan Orang Sakit' },
						{ id: 7, title: 'باب صلاة الجمعة — Bab Shalat Jumat' },
						{ id: 8, title: 'باب صلاة العيدين — Bab Shalat Dua Hari Raya' },
						{ id: 9, title: 'باب صلاة الكسوف والاستسقاء — Bab Shalat Gerhana dan Istisqa’' },
						{ id: 10, title: 'باب الجنائز — Bab Jenazah' }
					]
				},
				{
					id: 3,
					title: 'Zakāh (الزكاة)',
					babs: [
						{ id: 1, title: 'باب زكاة النقدين — Bab Zakat Emas dan Perak' },
						{ id: 2, title: 'باب زكاة المواشي — Bab Zakat Hewan Ternak' },
						{ id: 3, title: 'باب زكاة الزروع والثمار — Bab Zakat Tanaman dan Buah' },
						{ id: 4, title: 'باب زكاة التجارة — Bab Zakat Perdagangan' },
						{ id: 5, title: 'باب مصارف الزكاة — Bab Golongan Penerima Zakat' }
					]
				},
				{
					id: 4,
					title: 'Ṣawm (الصوم)',
					babs: [
						{ id: 1, title: 'باب فضل الصوم وأحكامه — Bab Keutamaan dan Hukum Puasa' },
						{ id: 2, title: 'باب ما يفسد الصوم وما لا يفسده — Bab Hal-hal yang Membatalkan dan Tidak Membatalkan Puasa' },
						{ id: 3, title: 'باب قضاء الصوم والكفارات — Bab Qadha dan Kafarat Puasa' },
						{ id: 4, title: 'باب الاعتكاف — Bab I‘tikaf' }
					]
				},
				{
					id: 5,
					title: 'Ḥajj (الحجّ)',
					babs: [
						{ id: 1, title: 'باب وجوب الحجّ وفضله — Bab Kewajiban dan Keutamaan Haji' },
						{ id: 2, title: 'باب أركان الحجّ — Bab Rukun Haji' },
						{ id: 3, title: 'باب محظورات الإحرام — Bab Larangan Saat Ihram' },
						{ id: 4, title: 'باب الهدي والأضاحي — Bab Hadya dan Kurban' }
					]
				},
				{
					id: 6,
					title: 'al-Buyū‘ (البيوع)',
					babs: [
						{ id: 1, title: 'باب البيع وشروطه — Bab Jual Beli dan Syaratnya' },
						{ id: 2, title: 'باب الربا — Bab Riba' },
						{ id: 3, title: 'باب السَّلَم — Bab Salam (jual beli pesanan)' },
						{ id: 4, title: 'باب الشركة — Bab Syirkah' },
						{ id: 5, title: 'باب الرهن — Bab Gadai' },
						{ id: 6, title: 'باب الضمان والكفالة — Bab Tanggungan dan Penjaminan' },
						{ id: 7, title: 'باب الحوالة — Bab Pengalihan Utang' },
						{ id: 8, title: 'باب الوكالة — Bab Wakalah' },
						{ id: 9, title: 'باب الإقرار — Bab Pengakuan' },
						{ id: 10, title: 'باب العارية — Bab Pinjam Meminjam' },
						{ id: 11, title: 'باب الوديعة — Bab Titipan' },
						{ id: 12, title: 'باب الغصب — Bab Ghasab (merampas hak orang)' },
						{ id: 13, title: 'باب الشفعة — Bab Syuf‘ah (hak membeli sebelum orang lain)' },
						{ id: 14, title: 'باب الإجارة — Bab Ijarah (sewa-menyewa)' },
						{ id: 15, title: 'باب الهبة — Bab Hibah' },
						{ id: 16, title: 'باب الوقف — Bab Wakaf' }
					]
				},
				{
					id: 7,
					title: 'an-Nikāḥ (النكاح)',
					babs: [
						{ id: 1, title: 'باب النكاح وأركانه — Bab Nikah dan Rukunnya' },
						{ id: 2, title: 'باب الوليّ — Bab Wali Nikah' },
						{ id: 3, title: 'باب الصداق — Bab Mahar' },
						{ id: 4, title: 'باب الوليمة — Bab Walimah' },
						{ id: 5, title: 'باب القسم والنشوز — Bab Pembagian Giliran dan Nusyuz' },
						{ id: 6, title: 'باب الطلاق — Bab Talak' },
						{ id: 7, title: 'باب الرجعة — Bab Rujuk' },
						{ id: 8, title: 'باب العدة — Bab Iddah' },
						{ id: 9, title: 'باب الإيلاء والظهار — Bab Ila’ dan Zihar' },
						{ id: 10, title: 'باب اللعان — Bab Li’an' },
						{ id: 11, title: 'باب النسب والرضاع — Bab Nasab dan Radha‘' },
						{ id: 12, title: 'باب النفقات — Bab Nafkah' }
					]
				},
				{
					id: 8,
					title: 'al-Jināyāt (الجنايات)',
					babs: [
						{ id: 1, title: 'باب الحدود — Bab Hudud' },
						{ id: 2, title: 'باب القصاص — Bab Qishash' },
						{ id: 3, title: 'باب الديات — Bab Diyat (denda)' }
					]
				},
				{
					id: 9,
					title: 'al-Qaḍā’ (القضاء)',
					babs: [
						{ id: 1, title: 'باب القضاء — Bab Peradilan' },
						{ id: 2, title: 'باب الدعاوى والبينات — Bab Gugatan dan Bukti' },
						{ id: 3, title: 'باب الإقرار — Bab Pengakuan' },
						{ id: 4, title: 'باب الشهادات — Bab Kesaksian' },
						{ id: 5, title: 'باب الأيمان — Bab Sumpah' }
					]
				},
				{
					id: 10,
					title: 'al-‘Itq (العتق)',
					babs: [
						{ id: 1, title: 'باب العتق — Bab Memerdekakan Budak' },
						{ id: 2, title: 'باب الكتابة — Bab Perjanjian Pembebasan (Kitābah)' },
						{ id: 3, title: 'باب التدبير — Bab Tadbir' }
					]
				}
			]
		},
		2: {
			id: 2,
			title: 'Fathul Qorib',
			author: 'Syekh Muhammad bin Sholih Al \'Utsaimin',
			description: 'Syarah kitab Qowaidh \'Ushuliyah',
			category: 'Usul Fiqih',
			pages: 520,
			isBookmarked: false,
			chapters: [
				{
					id: 1,
					title: 'Ṭahārah (الطهارة)',
					babs: [
						{ id: 1, title: 'باب المياه — Bab air' },
						{ id: 2, title: 'باب الآنية — Bab wadah' },
						{ id: 3, title: 'باب الاستنجاء — Bab bersuci dari najis' },
						{ id: 4, title: 'باب السواك وسنن الوضوء — Bab siwak dan sunah wudhu' },
						{ id: 5, title: 'باب فروض الوضوء — Bab fardhu wudhu' },
						{ id: 6, title: 'باب نواقض الوضوء — Bab hal yang membatalkan wudhu' },
						{ id: 7, title: 'باب الغسل — Bab mandi wajib' },
						{ id: 8, title: 'باب التيمم — Bab tayammum' },
						{ id: 9, title: 'باب إزالة النجاسة — Bab menghilangkan najis' }
					]
				},
				{
					id: 2,
					title: 'Ṣalāh (الصلاة)',
					babs: [
						{ id: 1, title: 'باب شروط الصلاة — Bab syarat shalat' },
						{ id: 2, title: 'باب الأذان والإقامة — Bab adzan dan iqamah' },
						{ id: 3, title: 'باب صفة الصلاة — Bab tata cara shalat' },
						{ id: 4, title: 'باب سجود السهو — Bab sujud sahwi' },
						{ id: 5, title: 'باب صلاة الجماعة — Bab shalat berjamaah' },
						{ id: 6, title: 'باب صلاة المسافر والمريض — Bab shalat musafir dan orang sakit' },
						{ id: 7, title: 'باب صلاة الجمعة — Bab shalat Jumat' },
						{ id: 8, title: 'باب صلاة العيدين — Bab shalat Idul Fitri & Idul Adha' },
						{ id: 9, title: 'باب صلاة الكسوف والاستسقاء — Bab shalat gerhana & istisqa’' },
						{ id: 10, title: 'باب الجنائز — Bab jenazah' }
					]
				},
				{
					id: 3,
					title: 'Zakāh (الزكاة)',
					babs: [
						{ id: 1, title: 'باب زكاة النقدين — Bab zakat emas dan perak' },
						{ id: 2, title: 'باب زكاة الزروع والثمار — Bab zakat tanaman dan buah-buahan' },
						{ id: 3, title: 'باب زكاة المواشي — Bab zakat hewan ternak' },
						{ id: 4, title: 'باب زكاة الفطر — Bab zakat fitrah' },
						{ id: 5, title: 'باب قسم الصدقات — Bab pembagian zakat' }
					]
				},
				{
					id: 4,
					title: 'Ṣawm (الصوم)',
					babs: [
						{ id: 1, title: 'باب الصوم — Bab puasa' }
					]
				},
				{
					id: 5,
					title: 'Ḥajj (الحج)',
					babs: [
						{ id: 1, title: 'باب الحج — Bab haji dan umrah' }
					]
				},
				{
					id: 6,
					title: 'al-Buyū‘ (البيوع)',
					babs: [
						{ id: 1, title: 'باب البيع — Bab jual beli' },
						{ id: 2, title: 'باب الربا والصرف — Bab riba dan tukar menukar mata uang' },
						{ id: 3, title: 'باب السلم — Bab jual beli salam (pesanan)' },
						{ id: 4, title: 'باب الخيار — Bab hak memilih (khiyar)' },
						{ id: 5, title: 'باب الشروط في البيع — Bab syarat dalam jual beli' },
						{ id: 6, title: 'باب المرابحة والتولية — Bab murabahah dan tawliyah' },
						{ id: 7, title: 'باب ما يفسد البيع ويبطله — Bab hal yang merusak dan membatalkan jual beli' }
					]
				},
				{
					id: 7,
					title: 'al-Rahn (الرهن)',
					babs: [
						{ id: 1, title: 'باب الرهن — Bab gadai' }
					]
				},
				{
					id: 8,
					title: 'al-Ḍamān (الضمان)',
					babs: [
						{ id: 1, title: 'باب الضمان — Bab penjaminan' }
					]
				},
				{
					id: 9,
					title: 'al-Ḥawālah (الحوالة)',
					babs: [
						{ id: 1, title: 'باب الحوالة — Bab pemindahan utang' }
					]
				},
				{
					id: 10,
					title: 'al-Kafālah (الكفالة)',
					babs: [
						{ id: 1, title: 'باب الكفالة — Bab penanggung' }
					]
				},
				{
					id: 11,
					title: 'al-Shirkah (الشركة)',
					babs: [
						{ id: 1, title: 'باب الشركة — Bab kerja sama' }
					]
				},
				{
					id: 12,
					title: 'al-‘Āriyah (العارية)',
					babs: [
						{ id: 1, title: 'باب العارية — Bab pinjam-meminjam barang' }
					]
				},
				{
					id: 13,
					title: 'al-Ghaṣb (الغصب)',
					babs: [
						{ id: 1, title: 'باب الغصب — Bab merampas barang' }
					]
				},
				{
					id: 14,
					title: 'al-Syuf‘ah (الشفعة)',
					babs: [
						{ id: 1, title: 'باب الشفعة — Bab hak syuf‘ah' }
					]
				},
				{
					id: 15,
					title: 'al-Qirāḍ (القراض)',
					babs: [
						{ id: 1, title: 'باب القراض — Bab mudharabah' }
					]
				},
				{
					id: 16,
					title: 'al-Ijārah (الإجارة)',
					babs: [
						{ id: 1, title: 'باب الإجارة — Bab sewa-menyewa' }
					]
				},
				{
					id: 17,
					title: 'al-Wakālah (الوكالة)',
					babs: [
						{ id: 1, title: 'باب الوكالة — Bab perwakilan' }
					]
				},
				{
					id: 18,
					title: 'al-Wadī‘ah (الوديعة)',
					babs: [
						{ id: 1, title: 'باب الوديعة — Bab titipan' }
					]
				},
				{
					id: 19,
					title: 'al-Ghaṣb dan al-‘Ariyah',
					babs: [
						{ id: 1, title: 'باب الغصب (ulangan dalam beberapa versi cetak) (kadang digabung dalam satu bagian dengan bab sebelumnya)' }
					]
				},
				{
					id: 20,
					title: 'al-Hajr (الحجر)',
					babs: [
						{ id: 1, title: 'باب الحجر — Bab pelarangan mengelola harta (orang gila, anak kecil, dll.)' }
					]
				},
				{
					id: 21,
					title: 'al-Da‘wā wa al-Bayyināt (الدعاوى والبينات)',
					babs: [
						{ id: 1, title: 'باب الدعاوى والبينات — Bab gugatan dan pembuktian' }
					]
				},
				{
					id: 22,
					title: 'al-‘Itq (العتق)',
					babs: [
						{ id: 1, title: 'باب العتق — Bab pembebasan budak' }
					]
				},
				{
					id: 23,
					title: 'al-Nikāḥ (النكاح)',
					babs: [
						{ id: 1, title: 'باب النكاح — Bab pernikahan' },
						{ id: 2, title: 'باب الصداق — Bab mahar' },
						{ id: 3, title: 'باب الوليمة — Bab walimah' },
						{ id: 4, title: 'باب القسم والنشوز والشقاق — Bab pembagian, nusyuz, dan perselisihan' },
						{ id: 5, title: 'باب الطلاق — Bab talak' },
						{ id: 6, title: 'باب الرجعة — Bab rujuk' },
						{ id: 7, title: 'باب الإيلاء والظهار — Bab ila’ dan zihar' },
						{ id: 8, title: 'باب اللعان — Bab li‘an' },
						{ id: 9, title: 'باب العدة — Bab masa iddah' },
						{ id: 10, title: 'باب الرضاع — Bab penyusuan' }
					]
				},
				{
					id: 24,
					title: 'al-Hudūd (الحدود)',
					babs: [
						{ id: 1, title: 'باب حد الزنا — Bab hukuman zina' },
						{ id: 2, title: 'باب حد القذف — Bab hukuman menuduh zina' },
						{ id: 3, title: 'باب حد السرقة — Bab hukuman pencuri' },
						{ id: 4, title: 'باب حد الحرابة — Bab hukuman perampok' },
						{ id: 5, title: 'باب الردة — Bab murtad' }
					]
				},
				{
					id: 25,
					title: 'al-Qiṣāṣ wa al-Diyāt (القصاص والديات)',
					babs: [
						{ id: 1, title: 'باب القصاص في النفس — Bab qishash jiwa' },
						{ id: 2, title: 'باب القصاص في ما دون النفس — Bab qishash selain jiwa' },
						{ id: 3, title: 'باب الديات — Bab diyat' }
					]
				},
				{
					id: 26,
					title: 'al-Qaḍā’ (القضاء)',
					babs: [
						{ id: 1, title: 'باب القضاء — Bab peradilan' }
					]
				},
				{
					id: 27,
					title: 'al-‘Itikāf (الاعتكاف)',
					babs: [
						{ id: 1, title: 'باب الاعتكاف — Bab i‘tikaf' }
					]
				},
				{
					id: 28,
					title: 'al-Aimān wa al-Nudzūr (الأيمان والنذور)',
					babs: [
						{ id: 1, title: 'باب الأيمان والنذور — Bab sumpah dan nazar' }
					]
				}
			]
		},
		3: {
			id: 3,
			title: 'I\'anatut Thalibin',
			author: 'Imam Ramli',
			description: 'Kitab fiqih mazhab Syafi\'i yang lengkap',
			category: 'Fiqih',
			pages: 780,
			isBookmarked: false,
			chapters: [
				{
					id: 1,
					title: 'Ṭahārah (الطهارة)',
					babs: [
						{ id: 1, title: 'باب المياه — Bab air' },
						{ id: 2, title: 'باب الآنية — Bab wadah' },
						{ id: 3, title: 'باب الاستنجاء — Bab bersuci dari najis' },
						{ id: 4, title: 'باب السواك وسنن الوضوء — Bab siwak & sunnah wudhu' },
						{ id: 5, title: 'باب فروض الوضوء — Bab fardhu wudhu' },
						{ id: 6, title: 'باب نواقض الوضوء — Bab yang membatalkan wudhu' },
						{ id: 7, title: 'باب الغسل — Bab mandi wajib' },
						{ id: 8, title: 'باب التيمم — Bab tayammum' },
						{ id: 9, title: 'باب إزالة النجاسة — Bab menghilangkan najis' }
					]
				},
				{
					id: 2,
					title: 'Ṣalāh (الصلاة)',
					babs: [
						{ id: 1, title: 'باب شروط الصلاة — Bab syarat shalat' },
						{ id: 2, title: 'باب الأذان والإقامة — Bab adzan & iqamah' },
						{ id: 3, title: 'باب صفة الصلاة — Bab tata cara shalat' },
						{ id: 4, title: 'باب سجود السهو — Bab sujud sahwi' },
						{ id: 5, title: 'باب صلاة الجماعة — Bab shalat berjamaah' },
						{ id: 6, title: 'باب صلاة المسافر والمريض — Bab shalat musafir & orang sakit' },
						{ id: 7, title: 'باب صلاة الجمعة — Bab shalat Jumat' },
						{ id: 8, title: 'باب صلاة العيدين — Bab shalat Idul Fitri & Idul Adha' },
						{ id: 9, title: 'باب صلاة الكسوف والاستسقاء — Bab shalat gerhana & istisqa’' },
						{ id: 10, title: 'باب الجنائز — Bab jenazah' }
					]
				},
				{
					id: 3,
					title: 'Zakāh (الزكاة)',
					babs: [
						{ id: 1, title: 'باب أقسام الزكاة — Bab pembagian zakat' },
						{ id: 2, title: 'باب زكاة الفطر — Bab zakat fitrah' },
						{ id: 3, title: 'باب زكاة المال — Bab zakat maal' },
						{ id: 4, title: 'باب مصارف الزكاة — Bab mustahiq zakat' }
					]
				},
				{
					id: 4,
					title: 'Ṣaum (الصوم)',
					babs: [
						{ id: 1, title: 'باب شروط الصوم — Bab syarat puasa' },
						{ id: 2, title: 'باب ما يفطر الصائم — Bab hal yang membatalkan puasa' },
						{ id: 3, title: 'باب القضاء والكفارات — Bab qadha & kafarat' },
						{ id: 4, title: 'باب صوم التطوع — Bab puasa sunnah' }
					]
				},
				{
					id: 5,
					title: 'I‘tikāf (الاعتكاف)',
					babs: [
						{ id: 1, title: 'باب شروط الاعتكاف — Bab syarat i‘tikaf' },
						{ id: 2, title: 'باب مبطلات الاعتكاف — Bab hal yang membatalkan i‘tikaf' }
					]
				},
				{
					id: 6,
					title: 'Ḥajj wa ‘Umrah (الحج والعمرة)',
					babs: [
						{ id: 1, title: 'باب الإحرام — Bab ihram' },
						{ id: 2, title: 'باب الوقوف بعرفة — Bab wukuf' },
						{ id: 3, title: 'باب الطواف — Bab thawaf' },
						{ id: 4, title: 'باب السعي — Bab sa‘i' },
						{ id: 5, title: 'باب الدم ومحظورات الإحرام — Bab dam & larangan ihram' }
					]
				},
				{
					id: 7,
					title: 'Buyū‘ (البيوع)',
					babs: [
						{ id: 1, title: 'باب عقد البيع — Bab akad jual beli' },
						{ id: 2, title: 'باب شروط صحة البيع — Bab syarat sah jual beli' },
						{ id: 3, title: 'باب البيوع المنهي عنها — Bab larangan dalam muamalah' }
					]
				},
				{
					id: 8,
					title: 'Nikāḥ (النكاح)',
					babs: [
						{ id: 1, title: 'باب أركان النكاح — Bab rukun nikah' },
						{ id: 2, title: 'باب الصداق — Bab mahar' },
						{ id: 3, title: 'باب حقوق الزوجين — Bab hak & kewajiban suami-istri' }
					]
				},
				{
					id: 9,
					title: 'Ṭalāq (الطلاق)',
					babs: [
						{ id: 1, title: 'باب شروط الطلاق — Bab syarat talak' },
						{ id: 2, title: 'باب الطلاق السني والبدعي — Bab talak sunnah & bid‘ah' },
						{ id: 3, title: 'باب العدة — Bab iddah' }
					]
				},
				{
					id: 10,
					title: '‘Itq (العتق)',
					babs: [
						{ id: 1, title: 'باب أحكام العتق — Bab pembebasan hamba' },
						{ id: 2, title: 'باب المكاتب — Bab budak mukatab' }
					]
				},
				{
					id: 11,
					title: 'Jināyāt (الجنايات)',
					babs: [
						{ id: 1, title: 'باب الجنايات على النفس والأطراف — Bab kejahatan fisik' },
						{ id: 2, title: 'باب الضمان والعقوبات — Bab tanggung jawab hukuman' }
					]
				},
				{
					id: 12,
					title: 'Ḥudūd (الحدود)',
					babs: [
						{ id: 1, title: 'باب حد السرقة — Bab pencurian' },
						{ id: 2, title: 'باب حد الزنا — Bab zina' },
						{ id: 3, title: 'باب حد القذف — Bab qadzaf' },
						{ id: 4, title: 'باب حد شرب الخمر — Bab minuman keras' }
					]
				},
				{
					id: 13,
					title: 'Qiṣāṣ wa Diyyāt (القصاص والديات)',
					babs: [
						{ id: 1, title: 'باب القصاص — Bab pembalasan seimbang' },
						{ id: 2, title: 'باب الديات وأرش الجنايات — Bab denda jiwa & luka' }
					]
				},
				{
					id: 14,
					title: 'Syahādah (الشهادة)',
					babs: [
						{ id: 1, title: 'باب شروط الشهادة — Bab syarat saksi' },
						{ id: 2, title: 'باب أنواع الشهادات — Bab jenis kesaksian' }
					]
				},
				{
					id: 15,
					title: 'Qaḍā’ (القضاء)',
					babs: [
						{ id: 1, title: 'باب آداب القاضي — Bab adab hakim' },
						{ id: 2, title: 'باب فصل الخصومات — Bab proses peradilan' }
					]
				}
			]
		},
		4: {
			id: 4,
			title: 'Al-Majmu\'',
			author: 'Imam Nawawi',
			description: 'Kumpulan fatwa dan hukum fiqih',
			category: 'Fiqih',
			pages: 920,
			isBookmarked: false,
			chapters: [
				{
					id: 1,
					title: 'Ṭahārah (الطهارة)',
					babs: [
						{ id: 1, title: 'باب المياه — Bab Air' },
						{ id: 2, title: 'باب الآنية — Bab Wadah' },
						{ id: 3, title: 'باب الاستنجاء — Bab Bersuci dari Najis' },
						{ id: 4, title: 'باب السواك — Bab Siwak' },
						{ id: 5, title: 'باب الوضوء — Bab Wudhu' },
						{ id: 6, title: 'باب نواقض الوضوء — Bab Hal yang Membatalkan Wudhu' },
						{ id: 7, title: 'باب الغسل — Bab Mandi Wajib' },
						{ id: 8, title: 'باب التيمم — Bab Tayammum' },
						{ id: 9, title: 'باب إزالة النجاسة — Bab Menghilangkan Najis' }
					]
				},
				{
					id: 2,
					title: 'Ṣalāh (الصلاة)',
					babs: [
						{ id: 1, title: 'باب مواقيت الصلاة — Bab Waktu-waktu Shalat' },
						{ id: 2, title: 'باب شروط الصلاة — Bab Syarat Shalat' },
						{ id: 3, title: 'باب صفة الصلاة — Bab Tata Cara Shalat' },
						{ id: 4, title: 'باب سجود السهو — Bab Sujud Sahwi' },
						{ id: 5, title: 'باب صلاة الجماعة — Bab Shalat Berjamaah' },
						{ id: 6, title: 'باب صلاة المسافر والمريض — Bab Shalat Musafir dan Orang Sakit' },
						{ id: 7, title: 'باب صلاة الجمعة — Bab Shalat Jumat' },
						{ id: 8, title: 'باب صلاة العيدين — Bab Shalat Idul Fitri dan Idul Adha' },
						{ id: 9, title: 'باب صلاة الخسوف — Bab Shalat Gerhana' },
						{ id: 10, title: 'باب صلاة الاستسقاء — Bab Shalat Istisqa’' },
						{ id: 11, title: 'باب الجنائز — Bab Jenazah' }
					]
				},
				{
					id: 3,
					title: 'Zakāh (الزكاة)',
					babs: [
						{ id: 1, title: 'باب زكاة النقدين — Bab Zakat Emas dan Perak' },
						{ id: 2, title: 'باب زكاة الزروع والثمار — Bab Zakat Tanaman dan Buah' },
						{ id: 3, title: 'باب زكاة الأنعام — Bab Zakat Hewan Ternak' },
						{ id: 4, title: 'باب زكاة التجارة — Bab Zakat Perdagangan' },
						{ id: 5, title: 'باب زكاة الفطر — Bab Zakat Fitrah' },
						{ id: 6, title: 'باب مصارف الزكاة — Bab Penerima Zakat' }
					]
				},
				{
					id: 4,
					title: 'Ṣawm (الصوم)',
					babs: [
						{ id: 1, title: 'باب وجوب الصوم وفضله — Bab Kewajiban dan Keutamaan Puasa' },
						{ id: 2, title: 'باب ما يفسد الصوم وما لا يفسده — Bab Hal-hal yang Membatalkan dan Tidak Membatalkan Puasa' },
						{ id: 3, title: 'باب القضاء والكفارة — Bab Qadha dan Kafarat Puasa' },
						{ id: 4, title: 'باب الاعتكاف — Bab I‘tikaf' }
					]
				},
				{
					id: 5,
					title: 'Ḥajj (الحجّ)',
					babs: [
						{ id: 1, title: 'باب وجوب الحجّ وفضله — Bab Kewajiban dan Keutamaan Haji' },
						{ id: 2, title: 'باب المواقيت — Bab Miqat' },
						{ id: 3, title: 'باب الإحرام — Bab Ihram' },
						{ id: 4, title: 'باب محظورات الإحرام — Bab Larangan Ihram' },
						{ id: 5, title: 'باب الطواف والسعي — Bab Tawaf dan Sa‘i' },
						{ id: 6, title: 'باب الوقوف بعرفة — Bab Wukuf di Arafah' },
						{ id: 7, title: 'باب المبيت بمزدلفة ومنى — Bab Mabit di Muzdalifah dan Mina' },
						{ id: 8, title: 'باب الرمي والنحر — Bab Melempar Jumrah dan Menyembelih' },
						{ id: 9, title: 'باب طواف الوداع — Bab Tawaf Wada’' }
					]
				},
				{
					id: 6,
					title: 'al-Buyū‘ (البيوع)',
					babs: [
						{ id: 1, title: 'باب البيع وأحكامه — Bab Jual Beli dan Hukumnya' },
						{ id: 2, title: 'باب الربا — Bab Riba' },
						{ id: 3, title: 'باب السَّلَم — Bab Salam' },
						{ id: 4, title: 'باب الشركة — Bab Syirkah' },
						{ id: 5, title: 'باب الرهن — Bab Gadai' },
						{ id: 6, title: 'باب الحوالة — Bab Pengalihan Utang' },
						{ id: 7, title: 'باب الكفالة — Bab Penjaminan' },
						{ id: 8, title: 'باب الوكالة — Bab Wakalah' },
						{ id: 9, title: 'باب الإجارة — Bab Sewa Menyewa' },
						{ id: 10, title: 'باب العارية — Bab Pinjam Meminjam' },
						{ id: 11, title: 'باب الوديعة — Bab Titipan' },
						{ id: 12, title: 'باب الغصب — Bab Ghasab' },
						{ id: 13, title: 'باب الشفعة — Bab Syuf‘ah' },
						{ id: 14, title: 'باب الوقف — Bab Wakaf' },
						{ id: 15, title: 'باب الهبة — Bab Hibah' }
					]
				},
				{
					id: 7,
					title: 'an-Nikāḥ (النكاح)',
					babs: [
						{ id: 1, title: 'باب النكاح وأركانه — Bab Nikah dan Rukunnya' },
						{ id: 2, title: 'باب الوليّ — Bab Wali Nikah' },
						{ id: 3, title: 'باب الصداق — Bab Mahar' },
						{ id: 4, title: 'باب القسم والنشوز — Bab Pembagian Giliran dan Nusyuz' },
						{ id: 5, title: 'باب الطلاق — Bab Talak' },
						{ id: 6, title: 'باب الرجعة — Bab Rujuk' },
						{ id: 7, title: 'باب العدة — Bab Iddah' },
						{ id: 8, title: 'باب الإيلاء والظهار — Bab Ila’ dan Zihar' },
						{ id: 9, title: 'باب اللعان — Bab Li‘an' },
						{ id: 10, title: 'باب الرضاع — Bab Susuan' },
						{ id: 11, title: 'باب النفقات — Bab Nafkah' }
					]
				},
				{
					id: 8,
					title: 'al-Jināyāt (الجنايات)',
					babs: [
						{ id: 1, title: 'باب الحدود — Bab Hudud' },
						{ id: 2, title: 'باب القصاص — Bab Qishash' },
						{ id: 3, title: 'باب الديات — Bab Diyat' }
					]
				},
				{
					id: 9,
					title: 'al-Qaḍā’ (القضاء)',
					babs: [
						{ id: 1, title: 'باب القضاء — Bab Peradilan' },
						{ id: 2, title: 'باب الدعاوى والبينات — Bab Gugatan dan Bukti' },
						{ id: 3, title: 'باب الشهادات — Bab Kesaksian' },
						{ id: 4, title: 'باب الإقرار — Bab Pengakuan' },
						{ id: 5, title: 'باب الأيمان — Bab Sumpah' }
					]
				},
				{
					id: 10,
					title: 'al-‘Itq (العتق)',
					babs: [
						{ id: 1, title: 'باب العتق — Bab Memerdekakan Budak' },
						{ id: 2, title: 'باب الكتابة — Bab Kitābah (perjanjian pembebasan)' },
						{ id: 3, title: 'باب التدبير — Bab Tadbir' }
					]
				}
			]
		},
		5: {
			id: 5,
			title: 'Riyadhus Shalihin',
			author: 'Imam Nawawi',
			description: 'Kumpulan hadits tentang akhlak dan ibadah',
			category: 'Hadits',
			pages: 420,
			isBookmarked: false,
			chapters: [
				{
					id: 1,
					title: 'Muqaddimah (المقدمة)',
					babs: [
						{ id: 1, title: 'باب الإخلاص — Bab ikhlas' },
						{ id: 2, title: 'باب التوبة — Bab taubat' },
						{ id: 3, title: 'باب الصبر — Bab sabar' },
						{ id: 4, title: 'باب الصدق — Bab jujur' },
						{ id: 5, title: 'باب المراقبة — Bab muraqabah (merasa diawasi Allah)' },
						{ id: 6, title: 'باب التقوى — Bab takwa' },
						{ id: 7, title: 'باب اليقين والتوكل — Bab yakin & tawakal' },
						{ id: 8, title: 'باب الاستقامة — Bab istiqamah' },
						{ id: 9, title: 'باب التفكر — Bab tafakkur' },
						{ id: 10, title: 'باب المبادرة بالأعمال — Bab bersegera dalam kebaikan' },
						{ id: 11, title: 'باب المجاهدة — Bab jihad melawan hawa nafsu' },
						{ id: 12, title: 'باب الأمر بالمعروف والنهي عن المنكر — Bab amar makruf nahi munkar' },
						{ id: 13, title: 'باب النصيحة — Bab nasihat' },
						{ id: 14, title: 'باب الأمر بالاتباع — Bab mengikuti sunnah' },
						{ id: 15, title: 'باب فضيلة العلم — Bab keutamaan ilmu' }
					]
				},
				{
					id: 2,
					title: 'Adab & Akhlak (الآداب والأخلاق)',
					babs: [
						{ id: 1, title: 'باب الصدقة — Bab sedekah' },
						{ id: 2, title: 'باب حق الجار والضيف — Bab hak tetangga & tamu' },
						{ id: 3, title: 'باب بر الوالدين — Bab berbakti kepada orang tua' },
						{ id: 4, title: 'باب صلة الأرحام — Bab silaturahim' },
						{ id: 5, title: 'باب حفظ اللسان — Bab menjaga lisan' },
						{ id: 6, title: 'باب الإصلاح بين الناس — Bab mendamaikan antar manusia' },
						{ id: 7, title: 'باب العفو والصفح — Bab memaafkan' },
						{ id: 8, title: 'باب الرحمة — Bab kasih sayang' },
						{ id: 9, title: 'باب التواضع — Bab rendah hati' },
						{ id: 10, title: 'باب الحلم والأناة — Bab sabar & tidak tergesa-gesa' },
						{ id: 11, title: 'باب الغضب — Bab menahan marah' },
						{ id: 12, title: 'باب الحث على السماحة — Bab sifat pemaaf & mudah' },
						{ id: 13, title: 'باب النهي عن الحسد — Bab larangan iri' },
						{ id: 14, title: 'باب النهي عن الغيبة — Bab larangan ghibah' },
						{ id: 15, title: 'باب النهي عن النميمة — Bab larangan adu domba' }
					]
				},
				{
					id: 3,
					title: 'Ibadah (العبادات)',
					babs: [
						{ id: 1, title: 'باب فضل الصلاة — Bab keutamaan shalat' },
						{ id: 2, title: 'باب المحافظة على الصلوات — Bab menjaga shalat' },
						{ id: 3, title: 'باب صلاة الجماعة — Bab shalat berjamaah' },
						{ id: 4, title: 'باب فضل الصف الأول — Bab keutamaan saf pertama' },
						{ id: 5, title: 'باب الخشوع — Bab khusyuk' },
						{ id: 6, title: 'باب الأذان — Bab adzan' },
						{ id: 7, title: 'باب صلاة الليل — Bab shalat malam' },
						{ id: 8, title: 'باب الوتر — Bab witir' },
						{ id: 9, title: 'باب السنن الرواتب — Bab shalat sunnah rawatib' },
						{ id: 10, title: 'باب صلاة الضحى — Bab shalat dhuha' },
						{ id: 11, title: 'باب سجود التلاوة — Bab sujud tilawah' }
					]
				},
				{
					id: 4,
					title: 'Zakāh (الزكاة)',
					babs: [
						{ id: 1, title: 'باب وجوب الزكاة — Bab wajib zakat' },
						{ id: 2, title: 'باب فضل الصدقة — Bab keutamaan sedekah' },
						{ id: 3, title: 'باب أخذ الصدقة — Bab tata cara zakat' }
					]
				},
				{
					id: 5,
					title: 'Ṣiyām (الصوم)',
					babs: [
						{ id: 1, title: 'باب وجوب الصوم — Bab wajib puasa' },
						{ id: 2, title: 'باب فضل الصوم — Bab keutamaan puasa' },
						{ id: 3, title: 'باب صوم التطوع — Bab puasa sunnah' }
					]
				},
				{
					id: 6,
					title: 'Ḥajj (الحج)',
					babs: [
						{ id: 1, title: 'باب فضل الحج والعمرة — Bab keutamaan haji & umrah' },
						{ id: 2, title: 'باب أدعية السفر — Bab doa musafir' }
					]
				},
				{
					id: 7,
					title: 'Muamalah & Sosial (المعاملات)',
					babs: [
						{ id: 1, title: 'باب تحريم الظلم — Bab larangan zalim' },
						{ id: 2, title: 'باب القصاص — Bab qisas' },
						{ id: 3, title: 'باب الضياع — Bab barang hilang' },
						{ id: 4, title: 'باب السَّلم — Bab jual beli salam' },
						{ id: 5, title: 'باب النهي عن أكل المال بالباطل — Bab larangan memakan harta haram' }
					]
				},
				{
					id: 8,
					title: 'Jihad (الجهاد)',
					babs: [
						{ id: 1, title: 'باب فضل الجهاد — Bab keutamaan jihad' },
						{ id: 2, title: 'باب آداب الجهاد — Bab etika jihad' },
						{ id: 3, title: 'باب النهي عن الغدر — Bab larangan berkhianat' }
					]
				},
				{
					id: 9,
					title: 'Dzikir & Doa (الأذكار والدعوات)',
					babs: [
						{ id: 1, title: 'باب الأذكار — Bab dzikir' },
						{ id: 2, title: 'باب فضل قراءة القرآن — Bab keutamaan membaca Al-Qur\'an' },
						{ id: 3, title: 'باب الدعوات — Bab doa-doa' },
						{ id: 4, title: 'باب أذكار الصباح والمساء — Bab dzikir pagi & petang' },
						{ id: 5, title: 'باب الاستغفار — Bab istighfar' }
					]
				},
				{
					id: 10,
					title: 'Ragam Bab Lain (متفرقات)',
					babs: [
						{ id: 1, title: 'باب المرضى — Bab menjenguk orang sakit' },
						{ id: 2, title: 'باب الجنائز — Bab jenazah' },
						{ id: 3, title: 'باب آداب النوم — Bab adab tidur' },
						{ id: 4, title: 'باب اللباس — Bab pakaian' },
						{ id: 5, title: 'باب الطعام — Bab makan & minum' },
						{ id: 6, title: 'باب السفر — Bab safar' },
						{ id: 7, title: 'باب الرؤيا — Bab mimpi' },
						{ id: 8, title: 'باب فضائل الصحابة — Bab keutamaan sahabat' }
					]
				}
			]
		}
	};

	// Get the kitab ID from the URL
	const kitabId = $page.params.id;
	
	// Get the kitab data
	let kitab = kitabData[parseInt(kitabId)] || null;

	// If kitab not found, redirect to kitab list
	if (!kitab) {
		goto('/kitab');
	}

	// Toggle bookmark
	function toggleBookmark() {
		// In a real app, this would update the store
		alert('Fitur bookmark akan tersedia setelah login');
	}

	// Go back to kitab list
	function goBack() {
		goto('/kitab');
	}
	
	// Navigate to bab detail page
	function openBab(chapterId, babId) {
		// Pass both chapterId and babId in the format "chapterId-babId"
		window.location.href = `/kitab/${kitabId}/bab/${chapterId}-${babId}`;
	}
</script>

<svelte:head>
	<title>{kitab.title} - Bayt al-Masail</title>
	<meta name="description" content={kitab.description} />
</svelte:head>

<div class="py-6 pb-20">
	<!-- Header -->
	<div class="mb-6">
		<button 
			onclick={goBack}
			class="flex items-center text-emerald-600 hover:text-emerald-700 mb-4"
		>
			<span class="mr-2">←</span>
			Kembali ke Perpustakaan
		</button>
		
		<div class="flex justify-between items-start">
			<div>
				<h1 class="text-2xl font-bold text-gray-900 mb-2">{kitab.title}</h1>
				<p class="text-gray-600 mb-1">oleh {kitab.author}</p>
				<div class="flex items-center">
					<span class="text-sm text-gray-500 mr-4">{kitab.pages} halaman</span>
					<span class="px-2 py-1 bg-emerald-100 text-emerald-700 text-xs rounded-full">
						{kitab.category}
					</span>
				</div>
			</div>
			<button 
				onclick={toggleBookmark}
				class="p-2 text-gray-400 hover:text-emerald-600 transition-colors"
			>
				{#if kitab.isBookmarked}
					<span class="text-2xl">🔖</span>
				{:else}
					<span class="text-2xl">📚</span>
				{/if}
			</button>
		</div>
		
		<p class="text-gray-700 mt-4">{kitab.description}</p>
	</div>
	
	<!-- Chapters List -->
	<div class="space-y-6">
		<h2 class="text-xl font-semibold text-gray-900 mb-4">Daftar Bab</h2>
		
		{#if kitab.chapters.length > 0}
			<div class="space-y-4">
				{#each kitab.chapters as chapter}
					<div class="bg-white rounded-lg border border-gray-200 p-4">
						<h3 class="text-lg font-semibold text-gray-900 mb-3">{chapter.title}</h3>
						<ul class="space-y-2">
							{#each chapter.babs as bab}
								<li 
									class="flex items-start cursor-pointer hover:bg-blue-50 p-2 rounded transition-colors"
									onclick={() => openBab(chapter.id, bab.id)}
								>
									<span class="text-emerald-600 mr-2 mt-1">•</span>
									<span class="text-gray-700">{bab.title}</span>
								</li>
							{/each}
						</ul>
					</div>
				{/each}
			</div>
		{:else}
			<div class="bg-white rounded-lg border border-gray-200 p-8 text-center">
				<div class="text-4xl mb-4">📚</div>
				<h3 class="text-lg font-medium text-gray-900 mb-2">Daftar Bab Tidak Tersedia</h3>
				<p class="text-gray-600">Daftar bab untuk kitab ini belum tersedia.</p>
			</div>
		{/if}
	</div>
	
	<!-- Action Buttons -->
	<div class="flex gap-2 mt-8">
		<button class="px-4 py-2 bg-emerald-600 text-white rounded-md text-sm hover:bg-emerald-700 transition-colors">
			Baca Kitab
		</button>
		<button class="px-4 py-2 border border-gray-300 rounded-md text-sm hover:bg-gray-50 transition-colors">
			Salin Kutipan
		</button>
		<button class="px-4 py-2 border border-gray-300 rounded-md text-sm hover:bg-gray-50 transition-colors">
			Bagikan
		</button>
	</div>
</div>
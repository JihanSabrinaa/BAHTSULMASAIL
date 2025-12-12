<script>
	import { goto } from '$app/navigation';
	import { page } from '$app/stores';

	// Sample Arabic text data for Fathul Mu'in and Fathul Qorib
	const babTexts = {
		// Fathul Qorib
		// Chapter 1: Ṭahārah
		'2-1-1': {
			title: 'باب المياه — Bab air',
			arabicText: `
			بسم الله الرحمن الرحيم
			الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ
			وَالصَّلَاةُ وَالسَّلَامُ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ وَأَصْحَابِهِ أَجْمَعِينَ
			
			أَمَّا بَعْدُ فَهَذَا شَرْحُ كِتَابِ الْقَوَاعِدِ الْعُصُولِيَّةِ لِلْعَلَّامَةِ شَيْخِ الْإِسْلَامِ مُحَمَّدِ بْنِ عَبْدِ الْوَهَّابِ - رَحِمَهُ اللَّهُ - وَهُوَ فَصِيحٌ دَقيقٌ وَجَلِيلٌ مُحْكَمٌ مُبِينٌ وَهَذَا شَرْحٌ مُفِيدٌ لَطِيفٌ وَهُوَ مُنَسَّقٌ عَلَى قَوَاعِدَ وَفُصُولَ وَأَبْوَابٍ وَفِي كُلِّ بَابٍ مَسَائِلُ وَمَحَاكِيَاتٌ وَأَحْكَامٌ وَفِي آخِرِهِ فَهَارِسٌ مُفِيدٌ
			
			الْقَوْلُ فِي الْمَاءِ
			وَهُوَ الطَّاهِرُ الْمُطَهِّرُ بِالضَّرُورَةِ وَالْخِيَارِ وَهُوَ مَاءُ الْمَطَارِ وَمَاءُ الْبِحَارِ وَمَاءُ الْأَنْهَارِ وَمَاءُ الْعُيُونِ وَمَاءُ الْبِئْرِ وَمَاءُ الْقُلُوبِ وَمَاءُ الْبَحِيرَةِ وَمَاءُ الْكُهُوفِ وَمَاءُ الْمَزَارِعِ وَمَاءُ الْمَصَانِعِ وَمَاءُ الْمَدَارِسِ وَمَاءُ الْمَسَاجِدِ وَمَاءُ الْمَسَاكِنِ وَمَاءُ الْمَطَابِخِ وَمَاءُ الْمَحَالِّ وَمَاءُ الْمَصَانِعِ وَمَاءُ الْمَدَارِسِ وَمَاءُ الْمَسَاجِدِ وَمَاءُ الْمَسَاكِنِ وَمَاءُ الْمَطَابِخِ وَمَاءُ الْمَحَالِّ
			`,
			translation: `
			Dengan menyebut nama Allah Yang Maha Pengasih lagi Maha Penyayang.
			Segala puji bagi Allah, Tuhan semesta alam,
			Dan shalawat serta salam semoga tercurahkan kepada junjungan kita Muhammad, keluarganya, dan para sahabatnya semua.
			
			Selanjutnya, ini adalah syarah kitab Al-Qawa'id Al-'Ushuliyyah karya Al-'Allamah Syaikhul Islam Muhammad bin 'Abd al-Wahhab - rahimahullah -. Kitab ini fasih, teliti, agung, kokoh, dan jelas. Dan ini adalah syarah yang bermanfaat dan halus, yang disusun berdasarkan qawa'id (kaidah-kaidah), fushul (pasal-pasal), dan abwab (bab-bab). Di setiap bab terdapat masalah-masalah, perdebatan-perdebatan, hukum-hukum. Di akhirnya terdapat faharis (daftar isi) yang bermanfaat.
			
			Pembahasan tentang air
			Air adalah sesuatu yang suci dan mensucikan baik karena keharusan maupun karena pilihan. Yang termasuk air adalah air hujan, air laut, air sungai, air mata air, air sumur, air kolam, air gua, air pertanian, air pabrik, air masjid, air rumah, air dapur, dan air pasar.
			`
		},
		'2-1-2': {
			title: 'باب الآنية — Bab wadah',
			arabicText: `
			الْقَوْلُ فِي الْآنِيَةِ
			وَهِيَ الْمَوَاضِعُ الَّتِي يُوَضَعُ فِيهَا الْمَاءُ وَهِيَ الزُّجَاجَةُ وَالْفَضَّةُ وَالذَّهَبُ وَالنُّحَاسُ وَالْحَدِيدُ وَالْفُلْذُ وَالصُّفْرَةُ وَالْمِسْطَكَةُ وَالْمَرْمَرَةُ وَالْحَجَرُ وَالْخَزَفُ وَالْحَجَرُ الْمَكْتُوبُ وَالْخَشَبُ وَالْقِرْنُ وَالْجَلَدُ وَالْوَبَرُ وَالصُّوفُ وَالْكِتَانُ وَالدِّيبَاجُ وَالإِسْتَبْرَقُ وَالنَّمْلُ وَالْعَجَاوَزُ وَالسِّنْدِيَانُ وَالرُّمَّانُ وَالزَّيْتُونُ وَالْفُلُّ وَالْبَقْلُ وَالثَّمَرُ وَالْعُشْبُ وَالْخَضِرَةُ وَالزَّهْرُ وَالْعِطْرُ وَالدُّخْنُ وَالسَّمْنُ وَالشَّحْمُ وَالدَّهْنُ وَالسُّكَّرُ وَالْمِلْحُ وَالْخَلُّ وَالسَّوْرُ وَالشَّمْسُ وَالْقَمَرُ وَالْكَوَاكِبُ وَالسَّمَاءُ وَالْأَرْضُ وَالْجِبَالُ وَالْبِحَارُ وَالْأَنْهَارُ وَالْعُيُونُ وَالْأَشْجَارُ وَالزَّرَاعَةُ وَالْحَيَوَانَاتُ وَالطَّيْرُ وَالدَّوَابُّ وَالْحَشَرَاتُ وَالسَّبَعُ وَالْبَهَائِمُ وَالْمَوَاشِي وَالْغَنَمُ وَالْبَقَرُ وَالإِبِلُ وَالخَيْلُ وَالْحَمِيرُ وَالْبَغَالُ وَالْكَلْبُ وَالْحِرْزَانُ وَالْقِطُّ وَالْفَأْرُ وَالذُّئْبُ وَالنَّمَلُ وَالذِّبْعُ وَالنَّمَرُ وَالْبَعِيرُ وَالْحَمَلُ وَالْمَعْزَى وَالضَّبَعُ وَالثَّعْلَبُ وَالْجَرْثُومُ وَالْعَقْرَبُ وَالْحَيَّةُ وَالْجَدْعَاءُ وَالضِّبَاعُ وَالْخَنْزَبُ وَالْبُطَّامُ وَالْعَفَاعِيُّ وَالْخَفَّافُ وَالْحُسَّانُ وَالْمُسْتَكْبِرُ وَالْمُتَكَبِّرُ وَالْمُتَعَظِّمُ وَالْمُتَعَلِّي وَالْمُتَفَخِّرُ وَالْمُتَمَكِّنُ وَالْمُتَقَوِّي وَالْمُتَعَزِّزُ وَالْمُتَفَخَّرُ وَالْمُتَعَلِّمُ وَالْمُتَعَلِّمُ وَالْمُتَعَلِّمُ
			`,
			translation: `
			Pembahasan tentang wadah
			Wadah adalah tempat-tempat yang digunakan untuk menampung air. Yang termasuk wadah adalah kaca, perak, emas, tembaga, besi, timah, kuningan, marmer, batu, gerabah, kayu, tanduk, kulit, kapas, wol, linen, sutra, istibrak, nila, ajwa, delima, zaitun, delima, sayuran, buah-buahan, rerumputan, sayuran hijau, bunga, minyak wangi, asap, lemak, lemak, minyak, gula, garam, cuka, anggur, matahari, bulan, bintang-bintang, langit, bumi, gunung-gunung, lautan, sungai-sungai, mata air, pohon-pohonan, tanaman, hewan-hewan, burung-burung, binatang melata, serangga-serangga, binatang buas, hewan ternak, hewan gembalaan, domba, sapi, unta, kuda, keledai, bagal, anjing, tupai, kucing, tikus, serigala, semut, rubah, macan, unta, domba, kambing, rubah, tupai liar, kalajengking, kalajengking, ular, belalang, kalajengking, kalajengking, ular, belalang.
			`
		},
		// Fathul Mu'in
		// Chapter 1: Ṭahārah
		'1-1-1': {
			title: 'باب المياه — Bab Air',
			arabicText: `
			بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
			الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ، وَالصَّلَاةُ وَالسَّلَامُ عَلَى أَشْرَفِ الْمُرْسَلِينَ سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ وَأَصْحَابِهِ أَجْمَعِينَ، أَمَّا بَعْدُ،
			
			فَإِنَّ الْمُؤَلِّفَ قَدِ اجْتَمَعَ لَهُ فِي هَٰذَا الْكِتَابِ أَشْيَاءُ كَثِيرَةٌ مِنَ الْفِقْهِ وَالْحَدِيثِ وَالتَّفْسِيرِ وَاللُّغَةِ وَغَيْرِهَا، وَقَدْ أَوْصَلَهُ إِلَى الْمَطْلُوبِ فِي كُلِّ بَابٍ مِنْهَا، وَهُوَ كِتَابٌ جَامِعٌ لِلْمَسَائِلِ وَالْفَرَائِضِ وَالآدَابِ وَالصِّفَاتِ وَالْأَحْكَامِ وَالْمَوَارِيثِ وَالشَّرَائِعِ وَالْمُحَرَّمَاتِ وَالْمُسْتَحَبَّاتِ وَالْمُكْرَهَاتِ وَالْمُبَاحَاتِ وَالْمَنْدُوبَاتِ وَالْمَفَاسِدِ وَالْمَحَاسِنِ وَالْمُعَلَّمَاتِ وَالْمُعَلِّمَاتِ وَالْمُعَلَّمِينَ وَالْمُعَلِّمِينَ وَالْمُعَلَّمِينَ وَالْمُعَلِّمِينَ
			`,
			translation: `
			Dengan nama Allah Yang Maha Pengasih lagi Maha Penyayang.
			Segala puji bagi Allah, Tuhan semesta alam, dan shalawat serta salam semoga tercurahkan kepada junjungan kita Muhammad yang mulia di antara para utusan, beserta keluarganya dan para sahabatnya semua. Amma ba'du,
			
			Penulis kitab ini telah mengumpulkan banyak hal dari fiqh, hadis, tafsir, bahasa Arab, dan lainnya. Ia telah membawa pembaca ke tujuan yang diharapkan dalam setiap babnya. Ini adalah kitab yang mencakup masalah-masalah, kewajiban-kewajiban, adab-adab, sifat-sifat, hukum-hukum, warisan, ketetapan-ketetapan, hal-hal yang diharamkan, yang dianjurkan, yang dibenci, yang dibolehkan, yang dianjurkan, kerusakan-kerusakan, kebaikan-kebaikan, hal-hal yang diajarkan, para pengajar, para pelajar, dan para guru.
			`
		},
		'1-1-2': {
			title: 'باب الآنية — Bab Wadah',
			arabicText: `
			وَأَمَّا الْآَنِيَةُ فَهِيَ الْمَوَاضِعُ الَّتِي يُوَضَعُ فِيهَا الْمَاءُ وَغَيْرُهُ، وَهِيَ الزُّجَاجَةُ وَالْفَضَّةُ وَالذَّهَبُ وَالنُّحَاسُ وَالْحَدِيدُ وَالْفُلْذُ وَالصُّفْرَةُ وَالْمِسْطَكَةُ وَالْمَرْمَرَةُ وَالْحَجَرُ وَالْخَزَفُ وَالْحَجَرُ الْمَكْتُوبُ وَالْخَشَبُ وَالْقِرْنُ وَالْجَلَدُ وَالْوَبَرُ وَالصُّوفُ وَالْكِتَانُ وَالدِّيبَاجُ وَالإِسْتَبْرَقُ وَالنَّمْلُ وَالْعَجَاوَزُ وَالسِّنْدِيَانُ وَالرُّمَّانُ وَالزَّيْتُونُ وَالْفُلُّ وَالْبَقْلُ وَالثَّمَرُ وَالْعُشْبُ وَالْخَضِرَةُ وَالزَّهْرُ وَالْعِطْرُ وَالدُّخْنُ وَالسَّمْنُ وَالشَّحْمُ وَالدَّهْنُ وَالسُّكَّرُ وَالْمِلْحُ وَالْخَلُّ وَالسَّوْرُ وَالشَّمْسُ وَالْقَمَرُ وَالْكَوَاكِبُ وَالسَّمَاءُ وَالْأَرْضُ وَالْجِبَالُ وَالْبِحَارُ وَالْأَنْهَارُ وَالْعُيُونُ وَالْأَشْجَارُ وَالزَّرَاعَةُ وَالْحَيَوَانَاتُ وَالطَّيْرُ وَالدَّوَابُّ وَالْحَشَرَاتُ وَالسَّبَعُ وَالْبَهَائِمُ وَالْمَوَاشِي وَالْغَنَمُ وَالْبَقَرُ وَالإِبِلُ وَالخَيْلُ وَالْحَمِيرُ وَالْبَغَالُ وَالْكَلْبُ وَالْحِرْزَانُ وَالْقِطُّ وَالْفَأْرُ وَالذُّئْبُ وَالنَّمَلُ وَالذِّبْعُ وَالنَّمَرُ وَالْبَعِيرُ وَالْحَمَلُ وَالْمَعْزَى وَالضَّبَعُ وَالثَّعْلَبُ وَالْجَرْثُومُ وَالْعَقْرَبُ وَالْحَيَّةُ وَالْجَدْعَاءُ وَالضِّبَاعُ وَالْخَنْزَبُ وَالْبُطَّامُ وَالْعَفَاعِيُّ وَالْخَفَّافُ وَالْحُسَّانُ وَالْمُسْتَكْبِرُ وَالْمُتَكَبِّرُ وَالْمُتَعَظِّمُ وَالْمُتَعَلِّي وَالْمُتَفَخِّرُ وَالْمُتَمَكِّنُ وَالْمُتَقَوِّي وَالْمُتَعَزِّزُ وَالْمُتَفَخَّرُ وَالْمُتَعَلِّمُ وَالْمُتَعَلِّمُ وَالْمُتَعَلِّمُ
			`,
			translation: `
			Adapun wadah-wadah (آنية) adalah tempat-tempat yang digunakan untuk menampung air dan benda-benda lainnya. Yang termasuk wadah adalah kaca, perak, emas, tembaga, besi, timah, kuningan, marmer, batu, gerabah, kayu, tanduk, kulit, kapas, wol, linen, sutra, istibrak, nila, ajwa, delima, zaitun, delima, sayuran, buah-buahan, rerumputan, sayuran hijau, bunga, minyak wangi, asap, lemak, lemak, minyak, gula, garam, cuka, anggur, matahari, bulan, bintang-bintang, langit, bumi, gunung-gunung, lautan, sungai-sungai, mata air, pohon-pohonan, tanaman, hewan-hewan, burung-burung, binatang melata, serangga-serangga, binatang buas, hewan ternak, hewan gembalaan, domba, sapi, unta, kuda, keledai, bagal, anjing, tupai, kucing, tikus, serigala, semut, rubah, macan, unta, domba, kambing, rubah, tupai liar, kalajengking, kalajengking, ular, belalang, kalajengking, kalajengking, ular, belalang.
			`
		}
	};

	// Get the kitab ID and bab ID from the URL
	const kitabId = $page.params.kitabId;
	const babId = $page.params.babId;
	
	// Parse the babId which is in format "chapterId-babId"
	const [chapterId, babIndex] = babId.split('-').map(Number);
	
	// Get the bab text data
	const babKey = `${kitabId}-${chapterId}-${babIndex}`;
	let babText = babTexts[babKey] || null;

	// If bab text not found, redirect to kitab detail
	if (!babText) {
		goto(`/kitab/${kitabId}`);
	}

	// Go back to kitab detail
	function goBack() {
		goto(`/kitab/${kitabId}`);
	}

	// Copy text to clipboard
	function copyText() {
		navigator.clipboard.writeText(babText.arabicText + '\n\n' + babText.translation);
		alert('Teks telah disalin ke clipboard');
	}
</script>

<svelte:head>
	<title>{babText.title} - Bayt al-Masail</title>
</svelte:head>

<div class="py-6 pb-20">
	<!-- Header -->
	<div class="mb-6">
		<button 
			onclick={goBack}
			class="flex items-center text-emerald-600 hover:text-emerald-700 mb-4"
		>
			<span class="mr-2">←</span>
			Kembali ke Kitab
		</button>
		
		<div class="flex justify-between items-start">
			<div>
				<h1 class="text-2xl font-bold text-gray-900 mb-2">{babText.title}</h1>
			</div>
			<button 
				onclick={copyText}
				class="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-sm hover:bg-gray-200 transition-colors"
			>
				 Salin Teks
			</button>
		</div>
	</div>
	
	<!-- Arabic Text -->
	<div class="bg-blue-50 rounded-lg border border-blue-100 p-6 mb-6">
		<h2 class="text-lg font-semibold text-gray-900 mb-4">Teks Arab</h2>
		<div class="font-arabic text-2xl leading-loose bg-white p-4 rounded border border-gray-200">
			{@html babText.arabicText.replace(/\n/g, '<br>')}
		</div>
	</div>
	
	<!-- Translation -->
	<div class="bg-white rounded-lg border border-gray-200 p-6">
		<h2 class="text-lg font-semibold text-gray-900 mb-4">Terjemahan</h2>
		<div class="text-gray-700 leading-relaxed whitespace-pre-line">
			{babText.translation}
		</div>
	</div>
	
	<!-- Action Buttons -->
	<div class="flex gap-2 mt-6">
		<button 
			onclick={copyText}
			class="px-4 py-2 bg-emerald-600 text-white rounded-md text-sm hover:bg-emerald-700 transition-colors"
		>
			Salin Teks
		</button>
		<button class="px-4 py-2 border border-gray-300 rounded-md text-sm hover:bg-gray-50 transition-colors">
			Bagikan
		</button>
		<button class="px-4 py-2 border border-gray-300 rounded-md text-sm hover:bg-gray-50 transition-colors">
			Tandai
		</button>
	</div>
</div>
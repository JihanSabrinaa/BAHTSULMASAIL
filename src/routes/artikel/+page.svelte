<script>
	// Sample articles data
	const articles = [
		{
			id: 1,
			title: 'Hikmah Puasa Ramadhan',
			author: 'Ustadz Abdullah',
			date: '2025-10-08',
			readTime: '5 menit',
			category: 'Ibadah',
			excerpt: 'Puasa Ramadhan bukan hanya menahan lapar dan dahaga, tetapi juga merupakan latihan spiritual yang mendalam...',
			image: '🌙',
			isBookmarked: false
		},
		{
			id: 2,
			title: 'Etika dalam Bisnis Islam',
			author: 'Ustadzah Fatimah',
			date: '2025-10-05',
			readTime: '7 menit',
			category: 'Muamalah',
			excerpt: 'Islam memberikan panduan komprehensif tentang etika dalam bisnis yang mencakup jual beli, kerjasama, dan tanggung jawab sosial...',
			image: '💼',
			isBookmarked: false
		},
		{
			id: 3,
			title: 'Pentingnya Silaturahmi',
			author: 'Ustadz Muhammad',
			date: '2025-10-01',
			readTime: '4 menit',
			category: 'Akhlak',
			excerpt: 'Silaturahmi merupakan bagian penting dari ajaran Islam yang memiliki manfaat dunia dan akhirat...',
			image: '🤝',
			isBookmarked: false
		},
		{
			id: 4,
			title: 'Hukum Waris dalam Al-Qur\'an',
			author: 'Ustadz Budi',
			date: '2025-09-28',
			readTime: '8 menit',
			category: 'Waris',
			excerpt: 'Al-Qur\'an memberikan petunjuk yang jelas tentang pembagian waris yang adil dan terperinci...',
			image: '📜',
			isBookmarked: false
		},
		{
			id: 5,
			title: 'Tata Cara Sholat Jenazah',
			author: 'Ustadz Cahyo',
			date: '2025-10-12',
			readTime: '6 menit',
			category: 'Ibadah',
			excerpt: 'Sholat jenazah merupakan kewajiban kolektif umat Islam. Simak tata cara lengkapnya...',
			image: '🕌',
			isBookmarked: false
		},
		{
			id: 6,
			title: 'Zakat Profesi dan Perhitungannya',
			author: 'Ustadzah Rina',
			date: '2025-10-10',
			readTime: '9 menit',
			category: 'Ibadah',
			excerpt: 'Panduan lengkap mengenai zakat profesi, nishab, haul, dan cara perhitungannya...',
			image: '💰',
			isBookmarked: false
		},
		{
			id: 7,
			title: 'Hukum Nikah dalam Islam',
			author: 'Ustadz Ahmad',
			date: '2025-10-07',
			readTime: '10 menit',
			category: 'Keluarga',
			excerpt: 'Penjelasan lengkap tentang rukun, syarat, dan tata cara pernikahan dalam Islam...',
			image: '💍',
			isBookmarked: false
		},
		{
			id: 8,
			title: 'Akhlak dalam Kehidupan Sehari-hari',
			author: 'Ustadzah Siti',
			date: '2025-10-03',
			readTime: '5 menit',
			category: 'Akhlak',
			excerpt: 'Implementasi akhlak mulia dalam interaksi sosial sehari-hari...',
			image: '🌟',
			isBookmarked: false
		}
	];
	
	// Weekly bulletin
	const bulletin = {
		title: 'Buletin Minggu Ini',
		date: '10-16 Oktober 2025',
		topics: [
			'Jadwal kajian minggu ini',
			'Pertanyaan populer: Hukum investasi saham',
			'Kitab pilihan: Fathul Qorib',
			'Tips ibadah: Meningkatkan konsistensi sholat'
		]
	};
	
	// Search state
	let searchTerm = $state('');
	let selectedCategory = $state('all');
	
	// Filter articles based on search
	let filteredArticles = $derived(articles.filter(article => {
		const matchesSearch = !searchTerm || 
			article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
			article.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
			
		const matchesCategory = selectedCategory === 'all' || 
			article.category === selectedCategory;
			
		return matchesSearch && matchesCategory;
	}));
	
	// Toggle bookmark
	function toggleBookmark(articleId) {
		// In a real app, this would update the store
		alert('Fitur bookmark akan tersedia setelah login');
	}
	
	// Navigate to article detail page
	function openArticle(articleId) {
		window.location.href = `/artikel/${articleId}`;
	}
</script>

<svelte:head>
	<title>Artikel & Buletin - Bayt al-Masail</title>
	<meta name="description" content="Wawasan ringan dan edukatif seputar ibadah, fiqih, adab" />
</svelte:head>

<div class="py-6 pb-20">
	<!-- Header -->
	<div class="mb-8">
		<h1 class="text-2xl font-bold text-gray-900 mb-2">📖 Artikel & Buletin</h1>
		<p class="text-gray-600">Wawasan ringan dan edukatif seputar ibadah, fiqih, adab</p>
	</div>
	
	<!-- Weekly Bulletin -->
	<div class="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-lg p-6 text-white mb-8">
		<div class="flex items-start">
			<div class="mr-4 text-3xl">📰</div>
			<div class="flex-1">
				<h2 class="text-xl font-bold mb-2">{bulletin.title}</h2>
				<p class="mb-3">{bulletin.date}</p>
				<ul class="space-y-1">
					{#each bulletin.topics as topic}
						<li class="flex items-start">
							<span class="mr-2">•</span>
							<span>{topic}</span>
						</li>
					{/each}
				</ul>
				<button class="mt-4 px-4 py-2 bg-white text-emerald-700 rounded-md font-medium hover:bg-gray-100 transition-colors">
					Baca Buletin
				</button>
			</div>
		</div>
	</div>
	
	<!-- Search and Filter -->
	<div class="bg-white rounded-lg border border-gray-200 p-4 mb-6">
		<div class="flex flex-col md:flex-row gap-4">
			<div class="flex-1">
				<input
					type="text"
					bind:value={searchTerm}
					placeholder="Cari artikel..."
					class="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
				/>
			</div>
			<select
				bind:value={selectedCategory}
				class="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
			>
				<option value="all">Semua Kategori</option>
				<option value="Ibadah">Ibadah</option>
				<option value="Muamalah">Muamalah</option>
				<option value="Akhlak">Akhlak</option>
				<option value="Waris">Waris</option>
				<option value="Keluarga">Keluarga</option>
			</select>
		</div>
	</div>
	
	<!-- Articles Grid -->
	<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
		{#if filteredArticles.length > 0}
			{#each filteredArticles as article (article.id)}
				<div class="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
					<div class="bg-gray-100 h-48 flex items-center justify-center text-5xl">
						{article.image}
					</div>
					<div class="p-5">
						<div class="flex items-center justify-between mb-2">
							<span class="px-2 py-1 bg-emerald-100 text-emerald-700 text-xs rounded-full">
								{article.category}
							</span>
							<button 
								onclick={() => toggleBookmark(article.id)}
								class="text-gray-400 hover:text-emerald-600 transition-colors"
							>
								{#if article.isBookmarked}
									<span class="text-lg">🔖</span>
								{:else}
									<span class="text-lg">📖</span>
								{/if}
							</button>
						</div>
						<h3 class="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">{article.title}</h3>
						<p class="text-gray-600 text-sm mb-3 line-clamp-3">{article.excerpt}</p>
						<div class="flex items-center justify-between text-xs text-gray-500">
							<span>oleh {article.author}</span>
							<span>{article.date} • {article.readTime}</span>
						</div>
						<button 
							onclick={() => openArticle(article.id)}
							class="w-full mt-4 px-4 py-2 bg-emerald-600 text-white rounded-md text-sm hover:bg-emerald-700 transition-colors"
						>
							Baca Artikel
						</button>
					</div>
				</div>
			{/each}
		{:else}
			<div class="col-span-full bg-white rounded-lg border border-gray-200 p-12 text-center">
				<div class="text-4xl mb-4">📖</div>
				<h3 class="text-lg font-medium text-gray-900 mb-2">Artikel tidak ditemukan</h3>
				<p class="text-gray-600">Coba ubah kata kunci pencarian atau kategori</p>
			</div>
		{/if}
	</div>
</div>
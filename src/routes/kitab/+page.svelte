<script>
	// Sample kitab data
	const kitabs = [
		{
			id: 1,
			title: 'Fathul Mu\'in',
			author: 'Imam Nawawi',
			description: 'Kitab fiqih mazhab Syafi\'i yang menjadi rujukan utama',
			category: 'Fiqih',
			pages: 842,
			isBookmarked: false,
			url: 'https://ia903106.us.archive.org/22/items/etaoin/Terjemah%20Fathul%20Mu%27in%201.pdf'
		},
		{
			id: 2,
			title: 'Fathul Qorib',
			author: 'Syekh Muhammad bin Sholih Al \'Utsaimin',
			description: 'Syarah kitab Qowaidh \'Ushuliyah',
			category: 'Usul Fiqih',
			pages: 520,
			isBookmarked: false,
			url: 'https://drive.google.com/file/d/1KrMxRNEvdz6IguiSe0TDOA982SIP0SSJ/view?pli=1'
		},
		{
			id: 3,
			title: 'I\'anatut Thalibin',
			author: 'Imam Ramli',
			description: 'Kitab fiqih mazhab Syafi\'i yang lengkap',
			category: 'Fiqih',
			pages: 780,
			isBookmarked: false,
			url: 'https://drive.google.com/drive/folders/16as-CrcaCeIoLAR0lAKDEzhoXKA1WFXO'
		},
		{
			id: 4,
			title: 'Al-Majmu\'',
			author: 'Imam Nawawi',
			description: 'Kumpulan fatwa dan hukum fiqih',
			category: 'Fiqih',
			pages: 920,
			isBookmarked: false,
			url: 'https://drive.google.com/file/d/1RxSKZCzA_gtM4QyQnQezGuBYQG8h-siQ/view'
		},
		{
			id: 5,
			title: 'Riyadhus Shalihin',
			author: 'Imam Nawawi',
			description: 'Kumpulan hadits tentang akhlak dan ibadah',
			category: 'Hadits',
			pages: 420,
			isBookmarked: false,
			url: 'https://drive.google.com/drive/folders/1Og7NoSZT4Zli5mb6nu2v6fGrbG9itByG'
		}
	];
	
	// Popular topics
	const popularTopics = [
		'Sholat', 'Puasa', 'Zakat', 'Haji', 
		'Nikah', 'Waris', 'Jual Beli', 'Hutang'
	];
	
	// Search state
	let searchTerm = $state('');
	let selectedCategory = $state('all');
	
	// Filter kitabs based on search
	let filteredKitabs = $derived(kitabs.filter(kitab => {
		const matchesSearch = !searchTerm || 
			kitab.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
			kitab.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
			kitab.description.toLowerCase().includes(searchTerm.toLowerCase());
			
		const matchesCategory = selectedCategory === 'all' || 
			kitab.category === selectedCategory;
			
		return matchesSearch && matchesCategory;
	}));
	
	// Toggle bookmark
	function toggleBookmark(kitabId) {
		// In a real app, this would update the store
		alert('Fitur bookmark akan tersedia setelah login');
	}
	
	// Navigate to kitab detail page or external URL
	function openKitab(kitabId) {
		const kitab = kitabs.find(k => k.id === kitabId);
		if (kitab && kitab.url) {
			// Open external URL in new tab
			window.open(kitab.url, '_blank');
		} else {
			// Navigate to internal kitab detail page
			window.location.href = `/kitab/${kitabId}`;
		}
	}
</script>

<svelte:head>
	<title>Perpustakaan Kitab - Bayt al-Masail</title>
	<meta name="description" content="Akses kitab-kitab kuning klasik dengan terjemahan" />
</svelte:head>

<div class="py-6 pb-20">
	<!-- Header -->
	<div class="mb-8">
		<h1 class="text-2xl font-bold text-gray-900 mb-2">📚 Perpustakaan Kitab</h1>
		<p class="text-gray-600">Akses kitab-kitab kuning klasik dengan terjemahan</p>
	</div>
	
	<!-- Search and Filter -->
	<div class="bg-white rounded-lg border border-gray-200 p-4 mb-6">
		<div class="flex flex-col md:flex-row gap-4">
			<div class="flex-1">
				<input
					type="text"
					bind:value={searchTerm}
					placeholder="Cari kitab, penulis, atau topik..."
					class="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
				/>
			</div>
			<select
				bind:value={selectedCategory}
				class="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
			>
				<option value="all">Semua Kategori</option>
				<option value="Fiqih">Fiqih</option>
				<option value="Usul Fiqih">Usul Fiqih</option>
				<option value="Hadits">Hadits</option>
				<option value="Tafsir">Tafsir</option>
				<option value="Aqidah">Aqidah</option>
			</select>
		</div>
	</div>
	
	<!-- Popular Topics -->
	<div class="mb-6">
		<h2 class="text-lg font-semibold text-gray-900 mb-3">Bab Populer</h2>
		<div class="flex flex-wrap gap-2">
			{#each popularTopics as topic}
				<button class="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 transition-colors">
					{topic}
				</button>
			{/each}
		</div>
	</div>
	
	<!-- Kitab List -->
	<div class="space-y-4">
		{#if filteredKitabs.length > 0}
			{#each filteredKitabs as kitab (kitab.id)}
				<div class="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow">
					<div class="flex justify-between items-start">
						<div class="flex-1">
							<div class="flex items-center mb-2">
								<h3 class="text-lg font-semibold text-gray-900">{kitab.title}</h3>
								<span class="ml-2 px-2 py-1 bg-emerald-100 text-emerald-700 text-xs rounded-full">
									{kitab.category}
								</span>
							</div>
							<p class="text-gray-600 mb-2">oleh {kitab.author}</p>
							<p class="text-sm text-gray-700 mb-3">{kitab.description}</p>
							<div class="flex items-center text-sm text-gray-500">
								<span>{kitab.pages} halaman</span>
							</div>
						</div>
						<button 
							onclick={() => toggleBookmark(kitab.id)}
							class="p-2 text-gray-400 hover:text-emerald-600 transition-colors"
						>
							{#if kitab.isBookmarked}
								<span class="text-xl">🔖</span>
							{:else}
								<span class="text-xl">📚</span>
							{/if}
						</button>
					</div>
					<div class="flex gap-2 mt-4">
						<button 
							onclick={() => openKitab(kitab.id)}
							class="px-4 py-2 bg-emerald-600 text-white rounded-md text-sm hover:bg-emerald-700 transition-colors"
						>
							Buka Kitab
						</button>
						<button class="px-4 py-2 border border-gray-300 rounded-md text-sm hover:bg-gray-50 transition-colors">
							Salin Kutipan
						</button>
						<button class="px-4 py-2 border border-gray-300 rounded-md text-sm hover:bg-gray-50 transition-colors">
							Bagikan
						</button>
					</div>
				</div>
			{/each}
		{:else}
			<div class="bg-white rounded-lg border border-gray-200 p-12 text-center">
				<div class="text-4xl mb-4">📚</div>
				<h3 class="text-lg font-medium text-gray-900 mb-2">Kitab tidak ditemukan</h3>
				<p class="text-gray-600">Coba ubah kata kunci pencarian atau kategori</p>
			</div>
		{/if}
	</div>
</div>
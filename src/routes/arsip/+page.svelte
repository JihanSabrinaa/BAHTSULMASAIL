<script>
	import { questionsWithCounts, categories } from '$lib/stores.js';
	
	// Search and filter state
	let searchTerm = $state('');
	let selectedCategory = $state('all');
	let sortBy = $state('newest'); // 'newest', 'popular', 'votes'
	
	// Sample verified answers
	const verifiedAnswers = [
		{
			id: 1,
			question: 'Hukum Sholat di Tempat Kerja',
			answer: 'Sholat di tempat kerja diperbolehkan selama memenuhi syarat-syarat sholat yang sah...',
			category: 'ibadah',
			views: 1250,
			votes: 42,
			isBookmarked: false,
			references: ['Fathul Mu\'in', 'Al-Majmu\'']
		},
		{
			id: 2,
			question: 'Zakat untuk Cryptocurrency',
			answer: 'Cryptocurrency dapat dikategorikan sebagai harta yang wajib dizakati jika telah mencapai nishab...',
			category: 'muamalah',
			views: 980,
			votes: 38,
			isBookmarked: false,
			references: ['Fathul Qorib', 'I\'anatut Thalibin']
		},
		{
			id: 3,
			question: 'Hukum Nikah Siri',
			answer: 'Nikah siri memiliki perbedaan pendapat di kalangan ulama...',
			category: 'keluarga',
			views: 2100,
			votes: 56,
			isBookmarked: false,
			references: ['Al-Majmu\'', 'Fathul Mu\'in']
		}
	];
	
	// Filter questions based on search
	let filteredQuestions = $derived($questionsWithCounts.filter(question => {
		const matchesSearch = !searchTerm || 
			question.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
			question.description.toLowerCase().includes(searchTerm.toLowerCase());
			
		const matchesCategory = selectedCategory === 'all' || 
			question.category === selectedCategory;
			
		return matchesSearch && matchesCategory;
	}));
	
	// Sort questions
	let sortedQuestions = $derived([...filteredQuestions].sort((a, b) => {
		switch (sortBy) {
			case 'popular':
				return b.views - a.views;
			case 'votes':
				return b.votes - a.votes;
			default: // newest
				return new Date(b.createdAt) - new Date(a.createdAt);
		}
	}));
	
	// Toggle bookmark
	function toggleBookmark(answerId) {
		// In a real app, this would update the store
		alert('Fitur bookmark akan tersedia setelah login');
	}
</script>

<svelte:head>
	<title>Arsip Jawaban - Bayt al-Masail</title>
	<meta name="description" content="Kumpulan tanya jawab yang sudah terverifikasi" />
</svelte:head>

<div class="py-6 pb-20">
	<!-- Header -->
	<div class="mb-8">
		<h1 class="text-2xl font-bold text-gray-900 mb-2">📂 Arsip Jawaban</h1>
		<p class="text-gray-600">Kumpulan tanya jawab yang sudah terverifikasi</p>
	</div>
	
	<!-- Search and Filter -->
	<div class="bg-white rounded-lg border border-gray-200 p-4 mb-6">
		<div class="grid grid-cols-1 md:grid-cols-3 gap-4">
			<div>
				<input
					type="text"
					bind:value={searchTerm}
					placeholder="Cari pertanyaan..."
					class="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
				/>
			</div>
			<select
				bind:value={selectedCategory}
				class="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
			>
				<option value="all">Semua Kategori</option>
				{#each categories as category}
					<option value={category.id}>{category.name}</option>
				{/each}
			</select>
			<select
				bind:value={sortBy}
				class="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
			>
				<option value="newest">Terbaru</option>
				<option value="popular">Populer</option>
				<option value="votes">Paling Banyak Vote</option>
			</select>
		</div>
	</div>
	
	<!-- Verified Answers List -->
	<div class="space-y-6">
		{#if sortedQuestions.length > 0}
			{#each sortedQuestions as question (question.id)}
				<div class="bg-white rounded-lg border border-gray-200 p-6">
					<div class="flex justify-between items-start mb-4">
						<div>
							<div class="flex items-center mb-2">
								<h3 class="text-xl font-semibold text-gray-900">{question.title}</h3>
								<span class="ml-3 px-2 py-1 bg-emerald-100 text-emerald-700 text-xs rounded-full">
									{categories.find(c => c.id === question.category)?.name || 'Umum'}
								</span>
							</div>
							<div class="flex items-center text-sm text-gray-500">
								<span>👤 {question.author}</span>
								<span class="mx-2">•</span>
								<span>👁 {question.views} views</span>
								<span class="mx-2">•</span>
								<span>⬆ {question.votes} votes</span>
								<span class="mx-2">•</span>
								<span>💬 {question.answerCount} jawaban</span>
							</div>
						</div>
						<button 
							onclick={() => toggleBookmark(question.id)}
							class="p-2 text-gray-400 hover:text-emerald-600 transition-colors"
						>
							<span class="text-xl">🔖</span>
						</button>
					</div>
					
					<p class="text-gray-700 mb-4">{question.summary}</p>
					
					<div class="flex flex-wrap gap-2 mb-4">
						<button class="px-3 py-1 bg-emerald-600 text-white rounded-md text-sm hover:bg-emerald-700 transition-colors">
							Lihat Jawaban
						</button>
						<button class="px-3 py-1 border border-gray-300 rounded-md text-sm hover:bg-gray-50 transition-colors">
							Lihat Rujukan Kitab
						</button>
						<button class="px-3 py-1 border border-gray-300 rounded-md text-sm hover:bg-gray-50 transition-colors">
							Salin Jawaban
						</button>
					</div>
				</div>
			{/each}
		{:else}
			<div class="bg-white rounded-lg border border-gray-200 p-12 text-center">
				<div class="text-4xl mb-4">📂</div>
				<h3 class="text-lg font-medium text-gray-900 mb-2">Arsip tidak ditemukan</h3>
				<p class="text-gray-600">Coba ubah kata kunci pencarian atau kategori</p>
			</div>
		{/if}
	</div>
</div>
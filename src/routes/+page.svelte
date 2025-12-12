<script>
	import { questionsWithCounts, categories, currentUser } from '$lib/stores.js';
	import { goto } from '$app/navigation';
	import QuestionFormModal from '$lib/components/QuestionFormModal.svelte';
	
	// Sample data for highlights
	let highlightCount = $derived($questionsWithCounts.length);
	
	let highlights = $derived([
		{
			id: 'latest',
			title: 'Pertanyaan Terbaru',
			icon: '❓',
			description: 'Lihat pertanyaan terbaru dari komunitas',
			count: highlightCount
		},
		{
			id: 'articles',
			title: 'Artikel Pilihan',
			icon: '📖',
			description: 'Baca artikel edukatif seputar fiqih',
			count: 12
		},
		{
			id: 'trending',
			title: 'Kitab Trending',
			icon: '📚',
			description: 'Kitab yang sedang populer minggu ini',
			count: 5
		},
		{
			id: 'schedule',
			title: 'Jadwal Kajian',
			icon: '🗓️',
			description: 'Jadwal kajian terdekat dari para ustadz',
			count: 3
		}
	]);
	
	// Recent questions - sorted by newest first
	let recentQuestions = $derived($questionsWithCounts.slice().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5));
	
	// Modal state
	let showQuestionModal = $state(false);
	
	// Handle quick question
	function handleQuickQuestion() {
		showQuestionModal = true;
	}
	
	// Handle highlight click
	function handleHighlightClick(id) {
		if (id === 'latest') {
			// Scroll to the recent questions section
			const element = document.getElementById('recent-questions');
			if (element) {
				element.scrollIntoView({ behavior: 'smooth' });
				// Add a temporary highlight effect
				element.classList.add('bg-yellow-50', 'border-yellow-200');
				setTimeout(() => {
					element.classList.remove('bg-yellow-50', 'border-yellow-200');
				}, 2000);
			}
		} else if (id === 'trending') {
			// Navigate to the kitab library page
			goto('/kitab');
		} else if (id === 'articles') {
			// Navigate to the articles page
			goto('/artikel');
		} else if (id === 'schedule') {
			// Navigate to the kajian page
			goto('/kajian');
		}
		// For other highlights, we could add similar functionality
	}
	
	// Handle modal events
	function handleModalClose() {
		showQuestionModal = false;
	}
	
	function handleNeedAuth() {
		showQuestionModal = false;
		document.dispatchEvent(new CustomEvent('showAuth'));
	}
</script>

<svelte:head>
	<title>Bayt al-Masail - Beranda</title>
	<meta name="description" content="Platform diskusi hukum Islam untuk pencarian jawaban yang benar" />
</svelte:head>

<div class="space-y-8 pb-20">
	<!-- Header Section -->
	<div class="text-center py-6">
		<h1 class="text-3xl font-bold text-text-primary mb-2">🏠 Bayt al-Masail</h1>
		<p class="text-text-secondary">Platform diskusi hukum Islam untuk pencarian jawaban yang benar</p>
	</div>
	
	<!-- Summary Features -->
	<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
		<div class="bg-bg-accent rounded-lg p-4 border border-border-accent">
			<h3 class="font-semibold text-text-accent mb-2">❓ Tanya Masalah</h3>
			<p class="text-sm text-text-secondary">Ajukan pertanyaan seputar hukum Islam kepada para ulama</p>
		</div>
		<div class="bg-bg-accent rounded-lg p-4 border border-border-accent">
			<h3 class="font-semibold text-text-accent mb-2">📚 Perpustakaan</h3>
			<p class="text-sm text-text-secondary">Akses kitab-kitab kuning klasik dengan terjemahan</p>
		</div>
		<div class="bg-bg-accent rounded-lg p-4 border border-border-accent">
			<h3 class="font-semibold text-text-accent mb-2">🧑‍🏫 Kajian Live</h3>
			<p class="text-sm text-text-secondary">Ikuti kajian langsung dari para ustadz terpercaya</p>
		</div>
	</div>
	
	<!-- Quick Action Button -->
	<div class="text-center mb-8">
		<button 
			onclick={handleQuickQuestion}
			class="btn-primary"
		>
			<span class="mr-2">❓</span>
			Tanya Sekarang
		</button>
	</div>
	
	<!-- Highlights Grid -->
	<div class="grid grid-cols-2 gap-4 mb-8">
		{#each highlights as item (item.id)}
			<div 
				class="bg-bg-primary rounded-lg border border-border-primary p-4 hover:shadow-md transition-shadow cursor-pointer {item.id === 'latest' ? 'hover:border-yellow-300' : item.id === 'trending' ? 'hover:border-emerald-300' : item.id === 'articles' ? 'hover:border-blue-300' : item.id === 'schedule' ? 'hover:border-purple-300' : ''}"
				onclick={() => handleHighlightClick(item.id)}
			>
				<div class="flex items-center mb-2">
					<span class="text-2xl mr-2">{item.icon}</span>
					<h3 class="font-semibold text-text-primary">{item.title}</h3>
				</div>
				<p class="text-sm text-text-secondary mb-2">{item.description}</p>
				{#if item.count}
					<span class="text-xs bg-bg-accent text-text-accent px-2 py-1 rounded-full">
						{item.count} item
					</span>
				{/if}
			</div>
		{/each}
	</div>
	
	<!-- Recent Questions -->
	<div id="recent-questions" class="bg-bg-primary rounded-lg border border-border-primary p-6 transition-all duration-300">
		<h2 class="text-xl font-semibold text-text-primary mb-4">Pertanyaan Terbaru</h2>
		{#if recentQuestions.length > 0}
			<div class="space-y-4">
				{#each recentQuestions as question (question.id)}
					<a href="/{question.id}" class="block p-4 border border-border-secondary rounded-lg hover:bg-bg-secondary transition-colors">
						<div class="flex justify-between items-start">
							<h3 class="font-medium text-text-primary">{question.title}</h3>
							<span class="text-xs bg-bg-accent text-text-accent px-2 py-1 rounded-full">
								{categories.find(c => c.id === question.category)?.name || 'Umum'}
							</span>
						</div>
						<p class="text-sm text-text-secondary mt-2 line-clamp-2">{question.summary}</p>
						<div class="flex items-center text-xs text-text-light mt-2">
							<span>👤 {question.author}</span>
							<span class="mx-2">•</span>
							<span>💬 {question.answerCount} jawaban</span>
						</div>
					</a>
				{/each}
			</div>
		{:else}
			<div class="text-center py-8 text-text-light">
				<p>Belum ada pertanyaan. Jadilah yang pertama bertanya!</p>
			</div>
		{/if}
	</div>
</div>

<QuestionFormModal 
	isOpen={showQuestionModal}
	on:close={handleModalClose}
	on:needAuth={handleNeedAuth}
/>
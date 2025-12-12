<script>
	import { page } from '$app/stores';
	import { questionsStore, answersStore, getQuestionById, getAnswersByQuestionId, addAnswer, currentUser, incrementQuestionViews } from '$lib/stores.js';
	import { goto } from '$app/navigation';

	// Get question ID from URL parameters using Svelte 5 runes
	let questionId = $derived($page.params.id);
	let question = $derived(getQuestionById(questionId, $questionsStore));
	let questionAnswers = $derived(getAnswersByQuestionId(questionId, $answersStore));

	// Form state for adding answers
	let showAnswerForm = $state(false);
	let newAnswerContent = $state('');

	// Increment views when question is loaded
	$effect(() => {
		if (questionId && question) {
			incrementQuestionViews(parseInt(questionId));
		}
	});

	// Handle answer submission
	function handleAnswerSubmit(event) {
		event.preventDefault();
		
		if (!$currentUser) {
			alert('Anda harus login terlebih dahulu!');
			return;
		}
		
		if (!newAnswerContent.trim()) {
			alert('Jawaban harus diisi!');
			return;
		}

		addAnswer(questionId, newAnswerContent.trim(), $currentUser.name, $currentUser.id);
		
		// Reset form
		newAnswerContent = '';
		showAnswerForm = false;
	}

	// Format date function
	function formatDate(date) {
		return new Intl.DateTimeFormat('id-ID', {
			day: 'numeric',
			month: 'long',
			year: 'numeric',
			hour: '2-digit',
			minute: '2-digit'
		}).format(new Date(date));
	}

	// Redirect to home if question not found
	$effect(() => {
		if (questionId && !question) {
			goto('/');
		}
	});

	// Scroll to answer form when "Tambah Jawaban" is clicked
	function scrollToAnswerForm() {
		// If form is already visible, scroll to it
		if (showAnswerForm) {
			const answerForm = document.getElementById('answer-form');
			if (answerForm) {
				answerForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
				// Focus on the textarea for better UX
				const textarea = answerForm.querySelector('textarea');
				if (textarea) {
					textarea.focus();
				}
			}
		} else {
			// Show the form and then scroll to it
			showAnswerForm = true;
			
			// Use setTimeout to ensure the DOM has updated before scrolling
			setTimeout(() => {
				const answerForm = document.getElementById('answer-form');
				if (answerForm) {
					answerForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
					// Focus on the textarea for better UX
					const textarea = answerForm.querySelector('textarea');
					if (textarea) {
						textarea.focus();
					}
				}
			}, 100);
		}
	}
</script>

<svelte:head>
	<title>{question ? question.title : 'Pertanyaan Tidak Ditemukan'} - Bayt al-Masail</title>
	<meta name="description" content={question ? question.summary : 'Pertanyaan tidak ditemukan'} />
</svelte:head>

{#if question}
	<div class="space-y-8">
		<!-- Breadcrumb Navigation -->
		<nav class="flex items-center space-x-2 text-sm text-gray-600">
			<a href="/" class="hover:text-emerald-600 transition-colors">Beranda</a>
			<span>›</span>
			<span class="text-gray-900">Detail Pertanyaan</span>
		</nav>

		<!-- Question Detail -->
		<article class="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
			<header class="mb-6">
				<div class="flex items-center gap-2 mb-3">
					<span class="px-3 py-1 text-sm bg-emerald-100 text-emerald-700 rounded-full">
						{question.category}
					</span>
					{#if question.tags && question.tags.length > 0}
						{#each question.tags as tag}
							<span class="px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded-full">
								#{tag}
							</span>
						{/each}
					{/if}
				</div>
				<h1 class="text-3xl font-bold text-gray-900 mb-4">{question.title}</h1>
				<div class="flex flex-wrap items-center gap-4 text-sm text-gray-600">
					<span class="flex items-center">
						👤 Oleh <strong class="ml-1">{question.author}</strong>
					</span>
					<span class="flex items-center">
						🕒 {formatDate(question.createdAt)}
					</span>
					<span class="flex items-center">
						👁 {question.views} views
					</span>
					<span class="flex items-center">
						⬆ {question.votes} votes
					</span>
					<span class="flex items-center">
						💬 {questionAnswers.length} jawaban
					</span>
				</div>
			</header>
			
			<div class="prose max-w-none">
				<p class="text-gray-700 leading-relaxed whitespace-pre-wrap">{question.description}</p>
			</div>
		</article>

		<!-- Add Answer Section -->
		<section class="bg-white rounded-lg shadow-sm border border-gray-200 p-6" id="answer-form">
			<div class="flex justify-between items-center mb-4">
				<h2 class="text-xl font-semibold text-gray-900">Berikan Jawaban</h2>
				{#if $currentUser}
					<button
						onclick={scrollToAnswerForm}
						class="px-4 py-2 bg-emerald-600 text-white rounded-md hover:bg-emerald-700 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
					>
						{showAnswerForm ? 'Batal' : 'Tambah Jawaban'}
					</button>
				{/if}
			</div>

			{#if showAnswerForm}
				<form onsubmit={handleAnswerSubmit} class="space-y-4">
					<div>
						<label for="answer-content" class="block text-sm font-medium text-gray-700 mb-1">Jawaban Anda</label>
						<textarea
							id="answer-content"
							bind:value={newAnswerContent}
							placeholder="Berikan jawaban yang lengkap dan bermanfaat"
							rows="6"
							class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
							required
						></textarea>
					</div>
					<div class="flex gap-3">
						<button
							type="submit"
							class="px-6 py-2 bg-emerald-600 text-white rounded-md hover:bg-emerald-700 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
						>
							Kirim Jawaban
						</button>
						<button
							type="button"
							onclick={() => showAnswerForm = false}
							class="px-6 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
						>
							Batal
						</button>
					</div>
				</form>
			{:else if !$currentUser}
				<div class="text-center py-8 bg-gray-50 rounded-lg">
					<p class="text-gray-600 mb-4">Anda harus login untuk memberikan jawaban</p>
					<button
						onclick={() => document.dispatchEvent(new CustomEvent('showAuth'))}
						class="px-4 py-2 bg-emerald-600 text-white rounded-md hover:bg-emerald-700 transition-colors"
					>
						Masuk / Daftar
					</button>
				</div>
			{/if}
		</section>

		<!-- Answers List -->
		<section class="space-y-6">
			<h2 class="text-2xl font-semibold text-gray-900">
				Jawaban ({questionAnswers.length})
			</h2>
			
			{#if questionAnswers.length === 0}
				<div class="text-center py-12 bg-white rounded-lg shadow-sm border border-gray-200">
					<div class="text-gray-400 text-6xl mb-4">💭</div>
					<h3 class="text-lg font-medium text-gray-900 mb-2">Belum ada jawaban</h3>
					<p class="text-gray-600">Jadilah yang pertama memberikan jawaban untuk pertanyaan ini!</p>
				</div>
			{:else}
				<div class="space-y-4">
					{#each questionAnswers.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt)) as answer (answer.id)}
						<article class="bg-white rounded-lg shadow-sm border border-gray-200 p-6 {answer.isBest ? 'border-emerald-300 bg-emerald-50' : ''}">
							{#if answer.isBest}
								<div class="flex items-center mb-3">
									<span class="px-3 py-1 text-sm bg-emerald-200 text-emerald-800 rounded-full font-medium">
										✓ Jawaban Terbaik
									</span>
								</div>
							{/if}
							
							<div class="flex justify-between items-start mb-4">
								<div class="flex items-center space-x-3">
									<div class="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
										<span class="text-emerald-600 font-semibold">{answer.author.charAt(0).toUpperCase()}</span>
									</div>
									<div>
										<h4 class="font-semibold text-gray-900">{answer.author}</h4>
										<p class="text-sm text-gray-600">{formatDate(answer.createdAt)}</p>
									</div>
								</div>
								<div class="flex items-center space-x-2 text-sm text-gray-500">
									<span class="flex items-center">
										⬆ {answer.votes || 0}
									</span>
								</div>
							</div>
							
							<div class="prose max-w-none">
								<p class="text-gray-700 leading-relaxed whitespace-pre-wrap">{answer.content}</p>
							</div>
						</article>
					{/each}
				</div>
			{/if}
		</section>
	</div>
{:else}
	<!-- Loading or Error State -->
	<div class="text-center py-12">
		<div class="text-gray-400 text-6xl mb-4">❓</div>
		<h2 class="text-2xl font-bold text-gray-900 mb-4">Pertanyaan Tidak Ditemukan</h2>
		<p class="text-gray-600 mb-6">Pertanyaan yang Anda cari tidak dapat ditemukan atau telah dihapus.</p>
		<a 
			href="/" 
			class="inline-block px-6 py-3 bg-emerald-600 text-white rounded-md hover:bg-emerald-700 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
		>
			Kembali ke Beranda
		</a>
	</div>
{/if}
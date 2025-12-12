<script>
	import { categories, currentUser, addQuestion } from '$lib/stores.js';
	import { goto } from '$app/navigation';
	
	// Form state
	let questionTitle = $state('');
	let questionDescription = $state('');
	let selectedCategory = $state('ibadah');
	let questionMode = $state('ustadz'); // 'ustadz' or 'ai'
	let attachments = $state([]);
	
	// Handle form submission
	function handleSubmit(event) {
		event.preventDefault();
		if (!questionTitle.trim() || !questionDescription.trim()) {
			alert('Mohon isi judul dan deskripsi pertanyaan');
			return;
		}
		
		if (!$currentUser) {
			alert('Anda harus login terlebih dahulu');
			document.dispatchEvent(new CustomEvent('showAuth'));
			return;
		}
		
		const questionId = addQuestion(
			questionTitle.trim(),
			questionDescription.trim(),
			$currentUser.name,
			$currentUser.id,
			selectedCategory,
			[]
		);
		
		// Reset form
		questionTitle = '';
		questionDescription = '';
		selectedCategory = 'ibadah';
		
		// Navigate to the new question
		goto(`/${questionId}`);
	}
	
	// Handle file attachment (simulated)
	function handleFileUpload() {
		// In a real app, this would handle file uploads
		alert('Fitur upload file akan tersedia dalam versi berikutnya');
	}
</script>

<svelte:head>
	<title>Tanya Masalah - Bayt al-Masail</title>
	<meta name="description" content="Ajukan pertanyaan seputar hukum Islam kepada para ulama" />
</svelte:head>

<div class="max-w-3xl mx-auto py-6 pb-20">
	<div class="bg-white rounded-lg border border-gray-200 p-6">
		<h1 class="text-2xl font-bold text-gray-900 mb-6">❓ Tanya Masalah</h1>
		
		<form onsubmit={handleSubmit} class="space-y-6">
			<!-- Question Title -->
			<div>
				<label for="title" class="block text-sm font-medium text-gray-700 mb-2">
					Judul Pertanyaan
				</label>
				<input
					id="title"
					type="text"
					bind:value={questionTitle}
					placeholder="Contoh: Bagaimana hukum sholat di tempat kerja?"
					class="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
					required
				/>
			</div>
			
			<!-- Question Description -->
			<div>
				<label for="description" class="block text-sm font-medium text-gray-700 mb-2">
					Deskripsi Pertanyaan
				</label>
				<textarea
					id="description"
					bind:value={questionDescription}
					placeholder="Jelaskan pertanyaan Anda secara detail..."
					rows="6"
					class="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
					required
				></textarea>
			</div>
			
			<!-- Category Selection -->
			<div>
				<label class="block text-sm font-medium text-gray-700 mb-2">
					Kategori
				</label>
				<div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
					{#each categories as category}
						<label class="flex items-center p-3 border rounded-md cursor-pointer transition-colors {
							selectedCategory === category.id 
								? 'border-emerald-500 bg-emerald-50' 
								: 'border-gray-300 hover:border-gray-400'
						}">
							<input
								type="radio"
								name="category"
								value={category.id}
								bind:group={selectedCategory}
								class="mr-2"
							/>
							<span>{category.name}</span>
						</label>
					{/each}
				</div>
			</div>
			
			<!-- Mode Selection -->
			<div>
				<label class="block text-sm font-medium text-gray-700 mb-2">
					Mode Pertanyaan
				</label>
				<div class="grid grid-cols-2 gap-4">
					<label class="flex items-center p-4 border rounded-md cursor-pointer transition-colors {
						questionMode === 'ustadz' 
							? 'border-emerald-500 bg-emerald-50' 
							: 'border-gray-300 hover:border-gray-400'
					}">
						<input
							type="radio"
							name="mode"
							value="ustadz"
							bind:group={questionMode}
							class="mr-3"
						/>
						<div>
							<div class="font-medium">🧑‍🏫 Tanya Ustadz</div>
							<div class="text-sm text-gray-600">Jawaban manual dari para ulama</div>
						</div>
					</label>
					
					<label class="flex items-center p-4 border rounded-md cursor-pointer transition-colors opacity-50">
						<input
							type="radio"
							name="mode"
							value="ai"
							disabled
							class="mr-3"
						/>
						<div>
							<div class="font-medium">🤖 Jawaban Instan AI</div>
							<div class="text-sm text-gray-600">Fitur akan segera tersedia</div>
						</div>
					</label>
				</div>
			</div>
			
			<!-- Attachments -->
			<div>
				<label class="block text-sm font-medium text-gray-700 mb-2">
					Lampiran (Opsional)
				</label>
				<div class="flex flex-wrap gap-2">
					<button
						type="button"
						onclick={handleFileUpload}
						class="flex items-center px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
					>
						<span class="mr-2">📷</span>
						Gambar
					</button>
					<button
						type="button"
						onclick={handleFileUpload}
						class="flex items-center px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
					>
						<span class="mr-2">🔊</span>
						Suara
					</button>
				</div>
			</div>
			
			<!-- Submit Button -->
			<div class="pt-4">
				<button
					type="submit"
					class="w-full py-3 bg-emerald-600 text-white rounded-md font-semibold hover:bg-emerald-700 transition-colors"
				>
					Kirim Pertanyaan
				</button>
			</div>
		</form>
	</div>
	
	<!-- Question History -->
	<div class="mt-8 bg-white rounded-lg border border-gray-200 p-6">
		<h2 class="text-xl font-semibold text-gray-900 mb-4">Riwayat Pertanyaan</h2>
		{#if $currentUser}
			<div class="text-center py-8 text-gray-500">
				<p>Fitur riwayat pertanyaan akan segera tersedia</p>
			</div>
		{:else}
			<div class="text-center py-8">
				<p class="text-gray-600 mb-4">Anda perlu login untuk melihat riwayat pertanyaan</p>
				<button
					onclick={() => document.dispatchEvent(new CustomEvent('showAuth'))}
					class="px-4 py-2 bg-emerald-600 text-white rounded-md hover:bg-emerald-700 transition-colors"
				>
					Masuk / Daftar
				</button>
			</div>
		{/if}
	</div>
</div>
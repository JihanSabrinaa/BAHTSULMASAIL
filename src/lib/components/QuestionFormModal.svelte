<script>
	import { categories, currentUser, addQuestion } from '$lib/stores.js';
	import { goto } from '$app/navigation';
	import { createEventDispatcher } from 'svelte';

	const dispatch = createEventDispatcher();

	const { isOpen = false } = $props();

	// Form state
	let questionTitle = $state('');
	let questionDescription = $state('');
	let selectedCategory = $state('ibadah');

	let error = '';
	let loading = false;

	function handleSubmit(event) {
		event.preventDefault();
		error = '';
		
		if (!questionTitle.trim() || !questionDescription.trim()) {
			error = 'Mohon isi judul dan deskripsi pertanyaan';
			return;
		}

		if (!$currentUser) {
			dispatch('needAuth');
			return;
		}

		loading = true;

		try {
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

			// Close modal and navigate to the new question
			dispatch('close');
			goto(`/${questionId}`);
		} catch (err) {
			error = 'Terjadi kesalahan saat mengirim pertanyaan';
		} finally {
			loading = false;
		}
	}

	function closeModal() {
		dispatch('close');
		// Reset forms
		questionTitle = '';
		questionDescription = '';
		selectedCategory = 'ibadah';
		error = '';
	}
</script>

{#if isOpen}
	<!-- Modal Backdrop -->
	<div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
		<!-- Modal Content -->
		<div class="bg-bg-primary rounded-lg shadow-xl max-w-md w-full max-h-screen overflow-y-auto">
			<!-- Modal Header -->
			<div class="flex justify-between items-center p-6 border-b border-border-primary">
				<h2 class="text-2xl font-bold text-text-primary">❓ Tanya Masalah</h2>
				<button 
					onclick={closeModal}
					class="text-text-light hover:text-text-primary transition-colors"
				>
					<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
					</svg>
				</button>
			</div>

			<!-- Modal Body -->
			<div class="p-6">
				{#if error}
					<div class="mb-4 p-3 bg-red-100 border border-red-300 text-red-700 rounded-md">
						{error}
					</div>
				{/if}

				<form onsubmit={handleSubmit} class="space-y-4">
					<!-- Category Selection -->
					<div>
						<label class="block text-sm font-medium text-text-secondary mb-1">
							Kategori
						</label>
						<select
							bind:value={selectedCategory}
							class="w-full px-3 py-2 border border-border-secondary rounded-md focus:outline-none focus:ring-2 focus:ring-focus-ring text-text-primary bg-bg-primary"
						>
							{#each categories as category}
								<option value={category.id}>{category.name}</option>
							{/each}
						</select>
					</div>

					<!-- Question Title -->
					<div>
						<label for="title" class="block text-sm font-medium text-text-secondary mb-1">
							Pertanyaan
						</label>
						<input
							id="title"
							type="text"
							bind:value={questionTitle}
							placeholder="Masukkan pertanyaan Anda"
							class="w-full px-3 py-2 border border-border-secondary rounded-md focus:outline-none focus:ring-2 focus:ring-focus-ring text-text-primary bg-bg-primary"
							required
						/>
					</div>

					<!-- Question Description -->
					<div>
						<label for="description" class="block text-sm font-medium text-text-secondary mb-1">
							Deskripsi (Opsional)
						</label>
						<textarea
							id="description"
							bind:value={questionDescription}
							placeholder="Jelaskan pertanyaan Anda secara detail..."
							rows="3"
							class="w-full px-3 py-2 border border-border-secondary rounded-md focus:outline-none focus:ring-2 focus:ring-focus-ring text-text-primary bg-bg-primary"
						></textarea>
					</div>

					<!-- Submit Button -->
					<button
						type="submit"
						disabled={loading}
						class="btn-primary w-full"
					>
						{loading ? 'Mengirim...' : 'Kirim Pertanyaan'}
					</button>
				</form>
			</div>
		</div>
	</div>
{/if}
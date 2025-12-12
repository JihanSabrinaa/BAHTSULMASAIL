<script>
	import '../app.css';
	import { page } from '$app/stores';
	import { currentUser, getUserNotifications, usersStore, questionsStore, answersStore } from '$lib/stores.js';
	import Navigation from '$lib/components/Navigation.svelte';
	import BaytAlMasailLogo from '$lib/components/BaytAlMasailLogo.svelte';
	import AuthModal from '$lib/components/AuthModal.svelte';
	import UserDropdown from '$lib/components/UserDropdown.svelte';
	import { onMount } from 'svelte';

	let { children } = $props();

	// Modal and dropdown states
	let showAuthModal = $state(false);
	let showUserDropdown = $state(false);

	// Close dropdowns when clicking outside
	function handleClickOutside() {
		showUserDropdown = false;
	}
	
	// Load initial data from JSON files
	onMount(async () => {
		try {
			// Load users data
			const usersResponse = await fetch('/src/lib/data/users.json');
			if (usersResponse.ok) {
				const usersData = await usersResponse.json();
				usersStore.set(usersData);
			}
			
			// Load questions data
			const questionsResponse = await fetch('/src/lib/data/questions.json');
			if (questionsResponse.ok) {
				const questionsData = await questionsResponse.json();
				questionsStore.set(questionsData);
			}
			
			// Load answers data
			const answersResponse = await fetch('/src/lib/data/answers.json');
			if (answersResponse.ok) {
				const answersData = await answersResponse.json();
				answersStore.set(answersData);
			}
		} catch (error) {
			console.error('Error loading initial data:', error);
		}
	});
</script>

<div class="min-h-screen bg-bg-secondary" onclick={handleClickOutside}>
	<!-- Navigation Header -->
	<header class="bg-bg-primary shadow-sm border-b border-border-primary">
		<div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
			<div class="flex justify-between items-center h-16">
				<div class="flex items-center">
					<a href="/" class="flex items-center text-text-accent hover:text-primary-dark transition-colors">
						<BaytAlMasailLogo size={32} class="mr-2" />
						<span class="text-xl font-bold">Bayt al-Masail</span>
					</a>
				</div>
				<nav class="flex items-center space-x-4">
					<a 
						href="/" 
						class="px-3 py-2 rounded-md text-sm font-medium transition-colors {$page.route.id === '/' ? 'bg-bg-accent text-text-accent' : 'text-text-secondary hover:text-text-primary hover:bg-bg-accent'}"
					>
						Beranda
					</a>
					
					{#if $currentUser}
						<!-- Notifications icon -->
						<a href="/notifications" class="relative p-2 text-text-secondary hover:text-text-primary transition-colors">
							<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-5 5v-5zM10.07 2.82l3.45 1.38a2 2 0 01.93.93l1.38 3.45a2 2 0 010 1.54l-1.38 3.45a2 2 0 01-.93.93l-3.45 1.38a2 2 0 01-1.54 0l-3.45-1.38a2 2 0 01-.93-.93L2.82 10.07a2 2 0 010-1.54l1.38-3.45a2 2 0 01.93-.93L8.53 2.82a2 2 0 011.54 0z"></path>
							</svg>
							{#if $getUserNotifications.filter(n => !n.read).length > 0}
								<span class="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
									{$getUserNotifications.filter(n => !n.read).length}
								</span>
							{/if}
						</a>

						<!-- User Avatar/Dropdown -->
						<div class="relative">
							<button 
								onclick={(e) => { e.stopPropagation(); showUserDropdown = !showUserDropdown; }}
								class="flex items-center space-x-2 p-2 rounded-md hover:bg-bg-accent transition-colors"
							>
								<div class="w-8 h-8 bg-bg-accent rounded-full flex items-center justify-center">
									<span class="text-text-accent font-semibold text-sm">{$currentUser.name.charAt(0).toUpperCase()}</span>
								</div>
								<span class="text-sm font-medium text-text-primary">{$currentUser.name}</span>
							</button>
							<UserDropdown 
								isOpen={showUserDropdown}
								on:close={() => showUserDropdown = false}
							/>
						</div>
					{:else}
						<!-- Login/Register buttons for guests -->
						<button 
							onclick={() => showAuthModal = true}
							class="px-4 py-2 text-text-accent border border-border-accent rounded-md hover:bg-bg-accent transition-colors"
						>
							Masuk / Daftar
						</button>
					{/if}
				</nav>
			</div>
		</div>
	</header>

	<!-- Main Content -->
	<main class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
		{@render children?.()}
	</main>

	<!-- Footer -->
	<footer class="bg-bg-primary border-t border-border-primary mt-16">
		<div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
			<div class="text-center text-text-secondary">
				<p>&copy; 2024 Bayt al-Masail. Semua hak dilindungi.</p>
				<p class="text-sm mt-2">Platform diskusi hukum Islam untuk pencarian jawaban yang benar</p>
			</div>
		</div>
	</footer>

	<!-- Auth Modal -->
	<AuthModal 
		isOpen={showAuthModal}
		on:close={() => showAuthModal = false}
	/>
</div>
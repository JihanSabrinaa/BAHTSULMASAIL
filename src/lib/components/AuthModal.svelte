<script>
	import { currentUser, login, register, usersStore } from '$lib/stores.js';
	import { createEventDispatcher } from 'svelte';

	const dispatch = createEventDispatcher();

	let { isOpen = false } = $props();
	let activeTab = $state('login'); // 'login' or 'register'

	// Login form data
	let loginEmail = $state('');
	let loginPassword = $state('');
	
	// Register form data
	let registerName = $state('');
	let registerEmail = $state('');
	let registerPassword = $state('');
	let registerConfirmPassword = $state('');
	let registerBio = $state('');

	let error = $state('');
	let loading = $state(false);

	function handleLogin(event) {
		event.preventDefault();
		error = '';
		loading = true;

		// Simple mock authentication
		$usersStore.forEach(user => {
			if (user.email === loginEmail) {
				currentUser.set(user);
				if (typeof window !== 'undefined') {
					localStorage.setItem('currentUser', JSON.stringify(user));
				}
				dispatch('close');
				return;
			}
		});

		error = 'Email atau password salah';
		loading = false;
	}

	function handleRegister(event) {
		event.preventDefault();
		error = '';
		loading = true;

		// Validation
		if (registerPassword !== registerConfirmPassword) {
			error = 'Password tidak cocok';
			loading = false;
			return;
		}

		if (registerPassword.length < 6) {
			error = 'Password minimal 6 karakter';
			loading = false;
			return;
		}

		// Check if email already exists
		if ($usersStore.some(user => user.email === registerEmail)) {
			error = 'Email sudah terdaftar';
			loading = false;
			return;
		}

		// Register new user
		register({
			name: registerName,
			email: registerEmail,
			bio: registerBio || 'Anggota baru Bayt al-Masail'
		});

		// Auto login after registration
		const newUser = $usersStore.find(user => user.email === registerEmail);
		if (newUser) {
			currentUser.set(newUser);
			if (typeof window !== 'undefined') {
				localStorage.setItem('currentUser', JSON.stringify(newUser));
			}
		}

		dispatch('close');
		loading = false;
	}

	function closeModal() {
		dispatch('close');
		// Reset forms
		loginEmail = '';
		loginPassword = '';
		registerName = '';
		registerEmail = '';
		registerPassword = '';
		registerConfirmPassword = '';
		registerBio = '';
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
				<h2 class="text-2xl font-bold text-text-primary">
					{activeTab === 'login' ? 'Masuk' : 'Daftar'}
				</h2>
				<button 
					onclick={closeModal}
					class="text-text-light hover:text-text-primary transition-colors"
				>
					<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
					</svg>
				</button>
			</div>

			<!-- Tab Navigation -->
			<div class="flex border-b border-border-primary">
				<button 
					onclick={() => activeTab = 'login'}
					class="flex-1 py-3 px-4 text-center font-medium transition-colors {
						activeTab === 'login' 
							? 'border-b-2 border-text-accent text-text-accent' 
							: 'text-text-secondary hover:text-text-primary'
					}"
				>
					Masuk
				</button>
				<button 
					onclick={() => activeTab = 'register'}
					class="flex-1 py-3 px-4 text-center font-medium transition-colors {
						activeTab === 'register' 
							? 'border-b-2 border-text-accent text-text-accent' 
							: 'text-text-secondary hover:text-text-primary'
					}"
				>
					Daftar
				</button>
			</div>

			<!-- Modal Body -->
			<div class="p-6">
				{#if error}
					<div class="mb-4 p-3 bg-red-100 border border-red-300 text-red-700 rounded-md">
						{error}
					</div>
				{/if}

				{#if activeTab === 'login'}
					<!-- Login Form -->
					<form onsubmit={handleLogin} class="space-y-4">
						<div>
							<label for="login-email" class="block text-sm font-medium text-text-secondary mb-1">Email</label>
							<input
								id="login-email"
								type="email"
								bind:value={loginEmail}
								placeholder="Masukkan email Anda"
								class="w-full px-3 py-2 border border-border-secondary rounded-md focus:outline-none focus:ring-2 focus:ring-focus-ring text-text-primary bg-bg-primary"
								required
							/>
						</div>
						<div>
							<label for="login-password" class="block text-sm font-medium text-text-secondary mb-1">Password</label>
							<input
								id="login-password"
								type="password"
								bind:value={loginPassword}
								placeholder="Masukkan password Anda"
								class="w-full px-3 py-2 border border-border-secondary rounded-md focus:outline-none focus:ring-2 focus:ring-focus-ring text-text-primary bg-bg-primary"
								required
							/>
						</div>
						<button
							type="submit"
							disabled={loading}
							class="btn-primary w-full"
						>
							{loading ? 'Memproses...' : 'Masuk'}
						</button>
					</form>
					
					<div class="mt-4 text-center text-sm text-text-secondary">
						<p>Demo accounts:</p>
						<p class="text-xs mt-1">Admin: admin@baytalmasail.com</p>
						<p class="text-xs">Moderator: moderator@baytalmasail.com</p>
					</div>
				{:else}
					<!-- Register Form -->
					<form onsubmit={handleRegister} class="space-y-4">
						<div>
							<label for="register-name" class="block text-sm font-medium text-text-secondary mb-1">Nama Lengkap</label>
							<input
								id="register-name"
								type="text"
								bind:value={registerName}
								placeholder="Masukkan nama lengkap Anda"
								class="w-full px-3 py-2 border border-border-secondary rounded-md focus:outline-none focus:ring-2 focus:ring-focus-ring text-text-primary bg-bg-primary"
								required
							/>
						</div>
						<div>
							<label for="register-email" class="block text-sm font-medium text-text-secondary mb-1">Email</label>
							<input
								id="register-email"
								type="email"
								bind:value={registerEmail}
								placeholder="Masukkan email Anda"
								class="w-full px-3 py-2 border border-border-secondary rounded-md focus:outline-none focus:ring-2 focus:ring-focus-ring text-text-primary bg-bg-primary"
								required
							/>
						</div>
						<div>
							<label for="register-password" class="block text-sm font-medium text-text-secondary mb-1">Password</label>
							<input
								id="register-password"
								type="password"
								bind:value={registerPassword}
								placeholder="Masukkan password (minimal 6 karakter)"
								class="w-full px-3 py-2 border border-border-secondary rounded-md focus:outline-none focus:ring-2 focus:ring-focus-ring text-text-primary bg-bg-primary"
								required
							/>
						</div>
						<div>
							<label for="register-confirm-password" class="block text-sm font-medium text-text-secondary mb-1">Konfirmasi Password</label>
							<input
								id="register-confirm-password"
								type="password"
								bind:value={registerConfirmPassword}
								placeholder="Ulangi password Anda"
								class="w-full px-3 py-2 border border-border-secondary rounded-md focus:outline-none focus:ring-2 focus:ring-focus-ring text-text-primary bg-bg-primary"
								required
							/>
						</div>
						<button
							type="submit"
							disabled={loading}
							class="btn-primary w-full"
						>
							{loading ? 'Memproses...' : 'Daftar'}
						</button>
					</form>
				{/if}
			</div>
		</div>
	</div>
{/if}
<script>
	import { currentUser, logout } from '$lib/stores.js';
	
	// Profile data
	$: profile = $currentUser ? {
		name: $currentUser.name,
		email: $currentUser.email,
		role: $currentUser.role,
		joined: $currentUser.createdAt,
		bio: $currentUser.bio || 'Anggota Bayt al-Masail',
		language: 'Bahasa Indonesia',
		notifications: true,
		privacy: 'Publik'
	} : null;
	
	// Stats data
	const stats = {
		questions: 12,
		answers: 8,
		bookmarks: 15,
		followers: 24
	};
	
	// Recent activity
	const activities = [
		{
			id: 1,
			type: 'question',
			title: 'Hukum Sholat di Tempat Kerja',
			date: '2025-10-09',
			action: 'mengajukan pertanyaan'
		},
		{
			id: 2,
			type: 'answer',
			title: 'Zakat untuk Cryptocurrency',
			date: '2025-10-08',
			action: 'menjawab pertanyaan'
		},
		{
			id: 3,
			type: 'bookmark',
			title: 'Hukum Nikah Siri',
			date: '2025-10-07',
			action: 'menyimpan pertanyaan'
		}
	];
	
	// Saved books
	const savedBooks = [
		{ id: 1, title: 'Fathul Mu\'in', author: 'Imam Nawawi' },
		{ id: 2, title: 'I\'anatut Thalibin', author: 'Imam Ramli' },
		{ id: 3, title: 'Riyadhus Shalihin', author: 'Imam Nawawi' }
	];
	
	// Handle logout
	function handleLogout() {
		if (confirm('Apakah Anda yakin ingin keluar?')) {
			logout();
		}
	}
	
	// Handle profile update (simulated)
	function updateProfile() {
		alert('Fitur update profil akan tersedia dalam versi berikutnya');
	}
</script>

<svelte:head>
	<title>Akun Saya - Bayt al-Masail</title>
	<meta name="description" content="Area pengguna untuk mengatur profil dan aktivitas" />
</svelte:head>

{#if $currentUser}
	<div class="py-6 pb-20">
		<!-- Header -->
		<div class="mb-8">
			<h1 class="text-2xl font-bold text-gray-900 mb-2">👤 Akun Saya</h1>
			<p class="text-gray-600">Area pengguna untuk mengatur profil dan aktivitas</p>
		</div>
		
		<!-- Profile Card -->
		<div class="bg-white rounded-lg border border-gray-200 p-6 mb-6">
			<div class="flex items-start">
				<div class="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center text-2xl text-emerald-600 font-bold mr-4">
					{$currentUser.name.charAt(0)}
				</div>
				<div class="flex-1">
					<h2 class="text-xl font-semibold text-gray-900">{$currentUser.name}</h2>
					<p class="text-gray-600 mb-2">{$currentUser.email}</p>
					<div class="flex items-center text-sm text-gray-500">
						<span class="px-2 py-1 bg-emerald-100 text-emerald-700 rounded-full capitalize">
							{$currentUser.role}
						</span>
						<span class="mx-2">•</span>
						<span>Bergabung pada {new Date($currentUser.createdAt).toLocaleDateString('id-ID')}</span>
					</div>
				</div>
			</div>
			
			<div class="mt-4 pt-4 border-t border-gray-100">
				<p class="text-gray-700">{$currentUser.bio || 'Anggota Bayt al-Masail'}</p>
			</div>
		</div>
		
		<!-- Stats -->
		<div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
			<div class="bg-white rounded-lg border border-gray-200 p-4 text-center">
				<div class="text-2xl font-bold text-emerald-600">{stats.questions}</div>
				<div class="text-sm text-gray-600">Pertanyaan</div>
			</div>
			<div class="bg-white rounded-lg border border-gray-200 p-4 text-center">
				<div class="text-2xl font-bold text-emerald-600">{stats.answers}</div>
				<div class="text-sm text-gray-600">Jawaban</div>
			</div>
			<div class="bg-white rounded-lg border border-gray-200 p-4 text-center">
				<div class="text-2xl font-bold text-emerald-600">{stats.bookmarks}</div>
				<div class="text-sm text-gray-600">Bookmark</div>
			</div>
			<div class="bg-white rounded-lg border border-gray-200 p-4 text-center">
				<div class="text-2xl font-bold text-emerald-600">{stats.followers}</div>
				<div class="text-sm text-gray-600">Pengikut</div>
			</div>
		</div>
		
		<!-- Tabs Navigation -->
		<div class="bg-white rounded-lg border border-gray-200 mb-6">
			<div class="border-b border-gray-200">
				<nav class="flex">
					<button class="px-4 py-3 text-sm font-medium text-emerald-600 border-b-2 border-emerald-600">
						Aktivitas
					</button>
					<button class="px-4 py-3 text-sm font-medium text-gray-500 hover:text-gray-700">
						Bookmark
					</button>
					<button class="px-4 py-3 text-sm font-medium text-gray-500 hover:text-gray-700">
						Kitab
					</button>
					<button class="px-4 py-3 text-sm font-medium text-gray-500 hover:text-gray-700">
						Pengaturan
					</button>
				</nav>
			</div>
			
			<!-- Activity Tab Content -->
			<div class="p-4">
				<h3 class="font-semibold text-gray-900 mb-4">Aktivitas Terbaru</h3>
				<div class="space-y-4">
					{#each activities as activity (activity.id)}
						<div class="flex items-start p-3 hover:bg-gray-50 rounded-md transition-colors">
							<div class="mr-3 mt-1 text-lg">
								{#if activity.type === 'question'}
									❓
								{:else if activity.type === 'answer'}
									💬
								{:else}
									🔖
								{/if}
							</div>
							<div class="flex-1">
								<h4 class="font-medium text-gray-900">{activity.title}</h4>
								<p class="text-sm text-gray-600">Anda {activity.action}</p>
								<p class="text-xs text-gray-500 mt-1">{activity.date}</p>
							</div>
						</div>
					{/each}
				</div>
			</div>
		</div>
		
		<!-- Settings Section -->
		<div class="bg-white rounded-lg border border-gray-200 p-6 mb-6">
			<h3 class="font-semibold text-gray-900 mb-4">Pengaturan</h3>
			<div class="space-y-4">
				<div class="flex items-center justify-between">
					<div>
						<div class="font-medium text-gray-900">Bahasa</div>
						<div class="text-sm text-gray-600">Bahasa Indonesia</div>
					</div>
					<button class="px-3 py-1 border border-gray-300 rounded-md text-sm hover:bg-gray-50 transition-colors">
						Ubah
					</button>
				</div>
				
				<div class="flex items-center justify-between">
					<div>
						<div class="font-medium text-gray-900">Notifikasi</div>
						<div class="text-sm text-gray-600">Aktifkan notifikasi email</div>
					</div>
					<label class="relative inline-flex items-center cursor-pointer">
						<input type="checkbox" class="sr-only peer" checked>
						<div class="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
					</label>
				</div>
				
				<div class="flex items-center justify-between">
					<div>
						<div class="font-medium text-gray-900">Privasi</div>
						<div class="text-sm text-gray-600">Profil publik</div>
					</div>
					<button class="px-3 py-1 border border-gray-300 rounded-md text-sm hover:bg-gray-50 transition-colors">
						Ubah
					</button>
				</div>
			</div>
		</div>
		
		<!-- Logout Button -->
		<div class="text-center">
			<button
				onclick={handleLogout}
				class="px-6 py-3 bg-red-600 text-white rounded-md font-medium hover:bg-red-700 transition-colors"
			>
				Keluar Akun
			</button>
		</div>
	</div>
{:else}
	<!-- Guest View -->
	<div class="py-12 text-center">
		<div class="text-6xl mb-6">👤</div>
		<h2 class="text-2xl font-bold text-gray-900 mb-4">Akun Saya</h2>
		<p class="text-gray-600 mb-8">Anda perlu login untuk mengakses halaman ini</p>
		<button
			onclick={() => document.dispatchEvent(new CustomEvent('showAuth'))}
			class="px-6 py-3 bg-emerald-600 text-white rounded-md font-medium hover:bg-emerald-700 transition-colors"
		>
			Masuk / Daftar
		</button>
	</div>
{/if}
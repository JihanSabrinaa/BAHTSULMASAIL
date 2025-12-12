<script>
	import { page } from '$app/stores';
	import { currentUser } from '$lib/stores.js';
	
	// Navigation items
	const navItems = [
		{ id: 'home', label: 'Beranda', icon: '🏠', path: '/' },
		{ id: 'tanya', label: 'Tanya', icon: '❓', path: '/tanya' },
		{ id: 'kitab', label: 'Kitab', icon: '📚', path: '/kitab' },
		{ id: 'arsip', label: 'Arsip', icon: '📂', path: '/arsip' },
		{ id: 'akun', label: 'Akun', icon: '👤', path: '/akun' }
	];
	
	// Check if user is authenticated
	$: isAuthenticated = $currentUser !== null;
</script>

<nav class="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
	<div class="grid grid-cols-5">
		{#each navItems as item (item.id)}
			<a 
				href={item.path} 
				class={`flex flex-col items-center justify-center py-2 px-1 text-xs transition-colors ${
					$page.route.id === item.path || ($page.route.id === '/' && item.id === 'home')
						? 'text-emerald-600 font-medium'
						: 'text-gray-600 hover:text-gray-900'
				}`}
			>
				<span class="text-lg mb-1">{item.icon}</span>
				<span>{item.label}</span>
			</a>
		{/each}
	</div>
</nav>

<!-- Spacer to prevent content from being hidden behind fixed nav -->
<div class="h-16"></div>
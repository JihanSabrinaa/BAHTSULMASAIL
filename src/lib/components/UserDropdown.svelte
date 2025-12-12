<script>
	import { currentUser, logout, notificationsStore } from '$lib/stores.js';
	import { createEventDispatcher } from 'svelte';

	const dispatch = createEventDispatcher();

	export let isOpen = false;

	function handleLogout() {
		logout();
		dispatch('close');
	}

	function closeDropdown() {
		dispatch('close');
	}

	// Get unread notifications count
	$: unreadCount = $notificationsStore.filter(n => !n.read).length;
</script>

{#if isOpen && $currentUser}
	<div class="absolute right-0 top-full mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
		<!-- User Info -->
		<div class="p-4 border-b border-gray-200">
			<div class="flex items-center space-x-3">
				<div class="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
					<span class="text-emerald-600 font-semibold">{$currentUser.name.charAt(0).toUpperCase()}</span>
				</div>
				<div class="flex-1 min-w-0">
					<p class="text-sm font-medium text-gray-900 truncate">{$currentUser.name}</p>
					<p class="text-xs text-gray-500 truncate">{$currentUser.email}</p>
					{#if $currentUser.role !== 'user'}
						<span class="inline-block px-2 py-1 text-xs bg-emerald-100 text-emerald-700 rounded-full mt-1 capitalize">
							{$currentUser.role}
						</span>
					{/if}
				</div>
			</div>
		</div>

		<!-- Menu Items -->
		<div class="py-2">
			<a 
				href="/profile" 
				class="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
				onclick={closeDropdown}
			>
				<svg class="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
				</svg>
				Profil Saya
			</a>
			
			<a 
				href="/bookmarks" 
				class="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
				onclick={closeDropdown}
			>
				<svg class="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"></path>
				</svg>
				Bookmark
			</a>

			<a 
				href="/notifications" 
				class="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
				onclick={closeDropdown}
			>
				<svg class="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-5 5v-5zM10.07 2.82l3.45 1.38a2 2 0 01.93.93l1.38 3.45a2 2 0 010 1.54l-1.38 3.45a2 2 0 01-.93.93l-3.45 1.38a2 2 0 01-1.54 0l-3.45-1.38a2 2 0 01-.93-.93L2.82 10.07a2 2 0 010-1.54l1.38-3.45a2 2 0 01.93-.93L8.53 2.82a2 2 0 011.54 0z"></path>
				</svg>
				Notifikasi
				{#if unreadCount > 0}
					<span class="ml-auto bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
						{unreadCount}
					</span>
				{/if}
			</a>

			{#if $currentUser.role === 'admin' || $currentUser.role === 'moderator'}
				<div class="border-t border-gray-100 my-2"></div>
				<a 
					href="/admin" 
					class="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
					onclick={closeDropdown}
				>
					<svg class="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.031 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
					</svg>
					Dashboard Admin
				</a>
			{/if}
		</div>

		<!-- Logout -->
		<div class="border-t border-gray-100">
			<button 
				onclick={handleLogout}
				class="w-full flex items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
			>
				<svg class="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path>
				</svg>
				Keluar
			</button>
		</div>
	</div>
{/if}
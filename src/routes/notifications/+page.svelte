<script>
	import { getUserNotifications, markNotificationAsRead, currentUser } from '$lib/stores.js';
	import { goto } from '$app/navigation';
	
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
	
	// Mark all notifications as read
	function markAllAsRead() {
		$getUserNotifications.forEach(notification => {
			if (!notification.read) {
				markNotificationAsRead(notification.id);
			}
		});
	}
	
	// Mark single notification as read and navigate to link
	function openNotification(notification) {
		if (!notification.read) {
			markNotificationAsRead(notification.id);
		}
		if (notification.link) {
			goto(notification.link);
		}
	}
</script>

<svelte:head>
	<title>Notifikasi - Bayt al-Masail</title>
</svelte:head>

<div class="py-6 pb-20">
	<div class="bg-white rounded-lg border border-gray-200 p-6">
		<div class="flex justify-between items-center mb-6">
			<h1 class="text-2xl font-bold text-gray-900">Notifikasi</h1>
			{#if $getUserNotifications.filter(n => !n.read).length > 0}
				<button 
					onclick={markAllAsRead}
					class="text-sm text-emerald-600 hover:text-emerald-700"
				>
					Tandai semua sudah dibaca
				</button>
			{/if}
		</div>
		
		{#if $getUserNotifications.length > 0}
			<div class="space-y-4">
				{#each $getUserNotifications.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)) as notification (notification.id)}
					<div 
						class={`p-4 rounded-lg border cursor-pointer transition-colors ${
							notification.read 
								? 'bg-gray-50 border-gray-200' 
								: 'bg-emerald-50 border-emerald-200 hover:bg-emerald-100'
						}`}
						onclick={() => openNotification(notification)}
					>
						<div class="flex justify-between items-start">
							<div class="flex-1">
								<h3 class={`font-medium ${
									notification.read ? 'text-gray-700' : 'text-gray-900'
								}`}>
									{notification.title}
								</h3>
								<p class="text-sm text-gray-600 mt-1">{notification.message}</p>
								<p class="text-xs text-gray-500 mt-2">{formatDate(notification.createdAt)}</p>
							</div>
							{#if !notification.read}
								<span class="ml-2 w-3 h-3 bg-emerald-500 rounded-full"></span>
							{/if}
						</div>
					</div>
				{/each}
			</div>
		{:else}
			<div class="text-center py-12">
				<div class="text-4xl mb-4">🔔</div>
				<h3 class="text-lg font-medium text-gray-900 mb-2">Tidak ada notifikasi</h3>
				<p class="text-gray-600">Notifikasi akan muncul di sini ketika ada aktivitas penting.</p>
			</div>
		{/if}
	</div>
</div>
<script>
	// Sample schedule data
	const schedules = [
		{
			id: 1,
			title: 'Hukum Jual Beli dalam Islam',
			ustadz: 'Ustadz Abdullah',
			date: '2025-10-15',
			time: '19:00 WIB',
			platform: 'YouTube',
			status: 'upcoming', // 'upcoming', 'live', 'ended'
			viewers: 0,
			description: 'Pembahasan lengkap tentang hukum jual beli dalam perspektif Islam'
		},
		{
			id: 2,
			title: 'Tata Cara Sholat yang Benar',
			ustadz: 'Ustadzah Fatimah',
			date: '2025-10-12',
			time: '07:00 WIB',
			platform: 'Zoom',
			status: 'live',
			viewers: 124,
			description: 'Penjelasan tata cara sholat fardhu dengan benar'
		},
		{
			id: 3,
			title: 'Hukum Waris dalam Islam',
			ustadz: 'Ustadz Muhammad',
			date: '2025-10-10',
			time: '15:00 WIB',
			platform: 'YouTube',
			status: 'ended',
			viewers: 856,
			description: 'Pembahasan hukum waris berdasarkan Al-Qur\'an dan As-Sunnah'
		},
		// New online study sessions
		{
			id: 4,
			title: 'Etika dalam Bisnis Islam',
			ustadz: 'Ustadz Budi',
			date: '2025-10-18',
			time: '20:00 WIB',
			platform: 'Google Meet',
			status: 'upcoming',
			viewers: 0,
			description: 'Panduan etika bisnis dalam perspektif Islam'
		},
		{
			id: 5,
			title: 'Tata Cara Haji dan Umrah',
			ustadz: 'Ustadz Cahyo',
			date: '2025-10-20',
			time: '19:30 WIB',
			platform: 'Zoom',
			status: 'upcoming',
			viewers: 0,
			description: 'Penjelasan lengkap tata cara pelaksanaan ibadah haji dan umrah'
		},
		{
			id: 6,
			title: 'Hukum Zakat dan Perhitungannya',
			ustadz: 'Ustadzah Rina',
			date: '2025-10-22',
			time: '18:00 WIB',
			platform: 'YouTube',
			status: 'upcoming',
			viewers: 0,
			description: 'Pembahasan hukum zakat, nishab, dan cara perhitungannya'
		},
		{
			id: 7,
			title: 'Akhlak dalam Kehidupan Sehari-hari',
			ustadz: 'Ustadz Ahmad',
			date: '2025-10-25',
			time: '08:00 WIB',
			platform: 'Google Meet',
			status: 'upcoming',
			viewers: 0,
			description: 'Implementasi akhlak mulia dalam kehidupan sehari-hari'
		}
	];
	
	// Sample video archive
	const archives = [
		{
			id: 1,
			title: 'Pengantar Fiqih Muamalah',
			ustadz: 'Ustadz Ahmad',
			duration: '45:32',
			views: 2450,
			date: '2025-10-05',
			thumbnail: '📚'
		},
		{
			id: 2,
			title: 'Hukum Zakat Profesi',
			ustadz: 'Ustadz Budi',
			duration: '32:15',
			views: 1890,
			date: '2025-10-01',
			thumbnail: '🕌'
		},
		{
			id: 3,
			title: 'Tata Cara Haji yang Benar',
			ustadz: 'Ustadz Cahyo',
			duration: '1:22:45',
			views: 5670,
			date: '2025-09-28',
			thumbnail: '🕋'
		},
		// New archived videos
		{
			id: 4,
			title: 'Hukum Puasa Ramadhan',
			ustadz: 'Ustadz Abdullah',
			duration: '52:18',
			views: 3240,
			date: '2025-09-25',
			thumbnail: '🌙'
		},
		{
			id: 5,
			title: 'Silaturahmi dalam Islam',
			ustadz: 'Ustadzah Fatimah',
			duration: '38:45',
			views: 1980,
			date: '2025-09-20',
			thumbnail: '🤝'
		}
	];
	
	// Join live session
	function joinLive(sessionId) {
		const session = schedules.find(s => s.id === sessionId);
		if (session) {
			alert(`Mengarahkan ke sesi live di ${session.platform}...`);
			// In a real app, this would redirect to the live session
		}
	}
	
	// Watch archived video
	function watchVideo(videoId) {
		// Navigate to video detail page
		window.location.href = `/kajian/video/${videoId}`;
	}
</script>

<svelte:head>
	<title>Kajian & Live - Bayt al-Masail</title>
	<meta name="description" content="Ikuti kajian langsung dari para ustadz terpercaya" />
</svelte:head>

<div class="py-6 pb-20">
	<!-- Header -->
	<div class="mb-8">
		<h1 class="text-2xl font-bold text-gray-900 mb-2">🧑‍🏫 Kajian & Live</h1>
		<p class="text-gray-600">Ikuti kajian langsung dari para ustadz terpercaya</p>
	</div>
	
	<!-- Live Schedule -->
	<div class="mb-8">
		<h2 class="text-xl font-semibold text-gray-900 mb-4">Jadwal Kajian Live</h2>
		<div class="space-y-4">
			{#if schedules.filter(s => s.status !== 'ended').length > 0}
				{#each schedules.filter(s => s.status !== 'ended') as schedule (schedule.id)}
					<div class="bg-white rounded-lg border border-gray-200 p-5 hover:shadow-md transition-shadow">
						<div class="flex justify-between items-start mb-3">
							<div>
								<div class="flex items-center mb-2">
									<h3 class="text-lg font-semibold text-gray-900">{schedule.title}</h3>
									{#if schedule.status === 'live'}
										<span class="ml-3 px-2 py-1 bg-red-100 text-red-700 text-xs rounded-full animate-pulse">
											LIVE
										</span>
									{/if}
								</div>
								<p class="text-gray-600 mb-2">oleh {schedule.ustadz}</p>
								<p class="text-sm text-gray-700">{schedule.description}</p>
							</div>
							{#if schedule.status === 'live'}
								<span class="text-2xl">🔴</span>
							{/if}
						</div>
						
						<div class="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-4">
							<span>📅 {schedule.date}</span>
							<span>🕘 {schedule.time}</span>
							<span>📍 {schedule.platform}</span>
							{#if schedule.status === 'live'}
								<span>👥 {schedule.viewers} penonton</span>
							{/if}
						</div>
						
						<button
							onclick={() => joinLive(schedule.id)}
							class={`px-4 py-2 rounded-md font-medium transition-colors ${
								schedule.status === 'live'
									? 'bg-red-600 text-white hover:bg-red-700'
									: 'bg-emerald-600 text-white hover:bg-emerald-700'
							}`}
						>
							{schedule.status === 'live' ? 'Ikut Sekarang' : 'Daftar'}
						</button>
					</div>
				{/each}
			{:else}
				<div class="bg-white rounded-lg border border-gray-200 p-8 text-center">
					<div class="text-2xl mb-3">🗓️</div>
					<h3 class="text-lg font-medium text-gray-900 mb-2">Tidak ada jadwal live</h3>
					<p class="text-gray-600">Jadwal kajian live akan diumumkan segera</p>
				</div>
			{/if}
		</div>
	</div>
	
	<!-- Video Archive -->
	<div>
		<h2 class="text-xl font-semibold text-gray-900 mb-4">Arsip Kajian Video</h2>
		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
			{#if archives.length > 0}
				{#each archives as video (video.id)}
					<div class="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
						<div class="bg-gray-100 h-40 flex items-center justify-center text-4xl">
							{video.thumbnail}
						</div>
						<div class="p-4">
							<h3 class="font-semibold text-gray-900 mb-2 line-clamp-2">{video.title}</h3>
							<p class="text-sm text-gray-600 mb-3">oleh {video.ustadz}</p>
							<div class="flex justify-between items-center text-xs text-gray-500 mb-3">
								<span>⏱️ {video.duration}</span>
								<span>👁 {video.views} views</span>
								<span>{video.date}</span>
							</div>
							<button 
								onclick={() => watchVideo(video.id)}
								class="w-full px-3 py-2 bg-emerald-600 text-white rounded-md text-sm hover:bg-emerald-700 transition-colors"
							>
								Tonton Video
							</button>
						</div>
					</div>
				{/each}
			{:else}
				<div class="col-span-full bg-white rounded-lg border border-gray-200 p-8 text-center">
					<div class="text-2xl mb-3">📹</div>
					<h3 class="text-lg font-medium text-gray-900 mb-2">Arsip video kosong</h3>
					<p class="text-gray-600">Video kajian akan segera diunggah</p>
				</div>
			{/if}
		</div>
	</div>
</div>
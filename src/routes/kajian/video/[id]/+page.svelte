<script>
	import { page } from '$app/stores';
	import { goto } from '$app/navigation';

	// Sample video data
	const videos = [
		{
			id: 1,
			title: 'Pengantar Fiqih Muamalah',
			ustadz: 'Ustadz Ahmad',
			duration: '45:32',
			views: 2450,
			date: '2025-10-05',
			thumbnail: '📚',
			description: 'Pembahasan dasar tentang fiqih muamalah dalam Islam, mencakup prinsip-prinsip dasar transaksi ekonomi sesuai dengan ajaran Islam.',
			videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' // Placeholder URL
		},
		{
			id: 2,
			title: 'Hukum Zakat Profesi',
			ustadz: 'Ustadz Budi',
			duration: '32:15',
			views: 1890,
			date: '2025-10-01',
			thumbnail: '🕌',
			description: 'Penjelasan lengkap mengenai hukum zakat profesi, nishab, haul, dan cara perhitungannya dalam kehidupan modern.',
			videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' // Placeholder URL
		},
		{
			id: 3,
			title: 'Tata Cara Haji yang Benar',
			ustadz: 'Ustadz Cahyo',
			duration: '1:22:45',
			views: 5670,
			date: '2025-09-28',
			thumbnail: '🕋',
			description: 'Panduan praktis pelaksanaan ibadah haji sesuai dengan tuntunan Al-Qur\'an dan As-Sunnah.',
			videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' // Placeholder URL
		},
		{
			id: 4,
			title: 'Hukum Puasa Ramadhan',
			ustadz: 'Ustadz Abdullah',
			duration: '52:18',
			views: 3240,
			date: '2025-09-25',
			thumbnail: '🌙',
			description: 'Pembahasan hukum puasa Ramadhan, rukun, syarat, dan hal-hal yang membatalkan puasa.',
			videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' // Placeholder URL
		},
		{
			id: 5,
			title: 'Silaturahmi dalam Islam',
			ustadz: 'Ustadzah Fatimah',
			duration: '38:45',
			views: 1980,
			date: '2025-09-20',
			thumbnail: '🤝',
			description: 'Pentingnya menjaga silaturahmi dalam kehidupan sehari-hari dan manfaatnya dalam kehidupan dunia dan akhirat.',
			videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' // Placeholder URL
		}
	];

	// Get video ID from URL parameters
	let videoId = $page.params.id;
	let video = videos.find(v => v.id === parseInt(videoId)) || null;

	// Redirect to kajian page if video not found
	if (!video) {
		goto('/kajian');
	}

	// Format date function
	function formatDate(date) {
		return new Intl.DateTimeFormat('id-ID', {
			day: 'numeric',
			month: 'long',
			year: 'numeric'
		}).format(new Date(date));
	}

	// Go back to kajian list
	function goBack() {
		goto('/kajian');
	}
</script>

<svelte:head>
	<title>{video ? video.title : 'Video Tidak Ditemukan'} - Bayt al-Masail</title>
	<meta name="description" content={video ? video.description : 'Video tidak ditemukan'} />
</svelte:head>

{#if video}
	<div class="py-6 pb-20">
		<!-- Back Button -->
		<button 
			onclick={goBack}
			class="flex items-center text-emerald-600 hover:text-emerald-700 mb-4"
		>
			<span class="mr-2">←</span>
			Kembali ke Kajian
		</button>

		<!-- Video Player -->
		<div class="bg-white rounded-lg border border-gray-200 overflow-hidden mb-6">
			<div class="relative pt-[56.25%]"> <!-- 16:9 Aspect Ratio -->
				<iframe
					src={video.videoUrl}
					title={video.title}
					class="absolute top-0 left-0 w-full h-full"
					frameborder="0"
					allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
					allowfullscreen
				></iframe>
			</div>
		</div>

		<!-- Video Info -->
		<div class="bg-white rounded-lg border border-gray-200 p-6 mb-6">
			<h1 class="text-2xl font-bold text-gray-900 mb-3">{video.title}</h1>
			
			<div class="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-4">
				<span>oleh {video.ustadz}</span>
				<span>⏱️ {video.duration}</span>
				<span>👁 {video.views} views</span>
				<span>📅 {formatDate(video.date)}</span>
			</div>
			
			<div class="prose max-w-none">
				<p class="text-gray-700">{video.description}</p>
			</div>
		</div>

		<!-- Related Videos -->
		<div class="bg-white rounded-lg border border-gray-200 p-6">
			<h2 class="text-xl font-semibold text-gray-900 mb-4">Video Terkait</h2>
			<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
				{#each videos.filter(v => v.id !== video.id).slice(0, 3) as relatedVideo (relatedVideo.id)}
					<div class="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
						<div class="bg-gray-100 h-32 flex items-center justify-center text-3xl">
							{relatedVideo.thumbnail}
						</div>
						<div class="p-3">
							<h3 class="font-semibold text-gray-900 text-sm line-clamp-2 mb-1">{relatedVideo.title}</h3>
							<p class="text-xs text-gray-600 mb-2">oleh {relatedVideo.ustadz}</p>
							<div class="flex justify-between items-center text-xs text-gray-500">
								<span>⏱️ {relatedVideo.duration}</span>
								<span>👁 {relatedVideo.views}</span>
							</div>
						</div>
					</div>
				{/each}
			</div>
		</div>
	</div>
{:else}
	<!-- Loading or Error State -->
	<div class="text-center py-12">
		<div class="text-gray-400 text-6xl mb-4">📹</div>
		<h2 class="text-2xl font-bold text-gray-900 mb-4">Video Tidak Ditemukan</h2>
		<p class="text-gray-600 mb-6">Video yang Anda cari tidak dapat ditemukan.</p>
		<a 
			href="/kajian" 
			class="inline-block px-6 py-3 bg-emerald-600 text-white rounded-md hover:bg-emerald-700 transition-colors"
		>
			Kembali ke Kajian
		</a>
	</div>
{/if}
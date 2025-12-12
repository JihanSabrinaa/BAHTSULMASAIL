<script>
	import { page } from '$app/stores';
	import { goto } from '$app/navigation';

	// Sample articles data with full content
	const articlesData = [
		{
			id: 1,
			title: 'Hikmah Puasa Ramadhan',
			author: 'Ustadz Abdullah',
			date: '2025-10-08',
			readTime: '5 menit',
			category: 'Ibadah',
			image: '🌙',
			content: `
				<p>Puasa Ramadhan merupakan salah satu rukun Islam yang wajib dilaksanakan oleh setiap muslim yang mukallaf (baligh dan berakal sehat). Puasa bukan sekadar menahan lapar dan dahaga saja, tetapi lebih dari itu merupakan latihan spiritual yang mendalam.</p>
				
				<h2 class="text-xl font-semibold mt-6 mb-3">Pengertian Puasa</h2>
				<p>Puasa secara bahasa berarti menahan diri dari sesuatu. Sedangkan secara syariat, puasa adalah menahan diri dari makan, minum, dan segala sesuatu yang membatalkan puasa mulai terbit fajar hingga terbenamnya matahari, dengan niat dan syarat-syarat tertentu.</p>
				
				<h2 class="text-xl font-semibold mt-6 mb-3">Hikmah Puasa</h2>
				<p>Puasa memiliki hikmah yang sangat dalam, baik secara spiritual, fisik, maupun sosial:</p>
				
				<ul class="list-disc pl-6 mt-3 space-y-2">
					<li><strong>Taqwa:</strong> Puasa melatih kita untuk bertakwa kepada Allah SWT dengan menahan diri dari larangan-Nya.</li>
					<li><strong>Kontrol Diri:</strong> Melatih kemampuan mengendalikan hawa nafsu dan keinginan yang berlebihan.</li>
					<li><strong>Empati:</strong> Merasakan penderitaan orang miskin dan meningkatkan rasa belas kasih.</li>
					<li><strong>Kedisiplinan:</strong> Membentuk karakter disiplin dalam menjalani kehidupan sehari-hari.</li>
					<li><strong>Kesehatan:</strong> Memberikan manfaat kesehatan dengan memberi istirahat pada sistem pencernaan.</li>
				</ul>
				
				<h2 class="text-xl font-semibold mt-6 mb-3">Kewajiban Puasa</h2>
				<p>Allah SWT berfirman dalam Al-Qur'an:</p>
				<blockquote class="border-l-4 border-emerald-500 pl-4 italic my-4">
					"hai orang-orang yang beriman, diwajibkan atas kamu berpuasa sebagaimana diwajibkan atas orang-orang sebelum kamu agar kamu bertakwa" (QS. Al-Baqarah: 183)
				</blockquote>
				
				<h2 class="text-xl font-semibold mt-6 mb-3">Kesimpulan</h2>
				<p>Puasa Ramadhan adalah anugerah besar dari Allah SWT yang memberikan manfaat yang sangat luas. Dengan menjalankan puasa dengan sungguh-sungguh, kita tidak hanya memenuhi kewajiban agama, tetapi juga memperoleh berkah yang tak ternilai di dunia dan akhirat.</p>
			`
		},
		{
			id: 2,
			title: 'Etika dalam Bisnis Islam',
			author: 'Ustadzah Fatimah',
			date: '2025-10-05',
			readTime: '7 menit',
			category: 'Muamalah',
			image: '💼',
			content: `
				<p>Islam memberikan panduan komprehensif tentang etika dalam bisnis yang mencakup semua aspek transaksi ekonomi. Prinsip-prinsip ini dirancang untuk menciptakan sistem ekonomi yang adil, transparan, dan bermanfaat bagi seluruh masyarakat.</p>
				
				<h2 class="text-xl font-semibold mt-6 mb-3">Prinsip Dasar Bisnis dalam Islam</h2>
				<p>Etika bisnis dalam Islam didasarkan pada beberapa prinsip utama:</p>
				
				<ul class="list-disc pl-6 mt-3 space-y-2">
					<li><strong>Kejujuran:</strong> Menjunjung tinggi kejujuran dalam segala transaksi perdagangan.</li>
					<li><strong>Keadilan:</strong> Memastikan keadilan dalam menetapkan harga dan kualitas barang.</li>
					<li><strong>Transparansi:</strong> Memberikan informasi yang jelas dan akurat kepada konsumen.</li>
					<li><strong>Tanggung Jawab Sosial:</strong> Peduli terhadap dampak bisnis terhadap masyarakat dan lingkungan.</li>
				</ul>
				
				<h2 class="text-xl font-semibold mt-6 mb-3">Larangan dalam Bisnis Islam</h2>
				<p>Islam juga melarang beberapa praktik bisnis yang merugikan atau tidak adil:</p>
				
				<ul class="list-disc pl-6 mt-3 space-y-2">
					<li><strong>Riba (Bunga):</strong> Segala bentuk penambahan nilai dalam transaksi pinjam-meminjam uang.</li>
					<li><strong>Gharar (Ketidakjelasan):</strong> Transaksi yang mengandung ketidakpastian atau penipuan.</li>
					<li><strong>Maysir (Judol/Judi):</strong> Mendapatkan harta tanpa usaha yang jelas.</li>
					<li><strong>Penipuan:</strong> Menipu konsumen atau mitra bisnis dengan informasi palsu.</li>
				</ul>
				
				<h2 class="text-xl font-semibold mt-6 mb-3">Implementasi dalam Praktik Bisnis</h2>
				<p>Untuk menerapkan etika bisnis Islam, para pelaku usaha sebaiknya:</p>
				
				<ol class="list-decimal pl-6 mt-3 space-y-2">
					<li>Memastikan produk dan layanan yang ditawarkan halal dan bermanfaat.</li>
					<li>Menetapkan harga yang wajar dan tidak mengeksploitasi konsumen.</li>
					<li>Memenuhi janji dan komitmen dalam kontrak bisnis.</li>
					<li>Menghindari praktik monopoli yang merugikan masyarakat.</li>
					<li>Membagi keuntungan secara adil dalam kemitraan bisnis.</li>
				</ol>
				
				<h2 class="text-xl font-semibold mt-6 mb-3">Kesimpulan</h2>
				<p>Etika bisnis dalam Islam bukan hanya sebagai aturan yang membatasi, tetapi sebagai pedoman yang membawa berkah dan keberkahan. Dengan menerapkan prinsip-prinsip ini, bisnis dapat menjadi sarana ibadah dan amal shaleh yang membawa manfaat dunia dan akhirat.</p>
			`
		},
		{
			id: 3,
			title: 'Pentingnya Silaturahmi',
			author: 'Ustadz Muhammad',
			date: '2025-10-01',
			readTime: '4 menit',
			category: 'Akhlak',
			image: '🤝',
			content: `
				<p>Silaturahmi atau menjaga hubungan baik dengan kerabat dan sesama merupakan salah satu nilai penting dalam ajaran Islam. Konsep ini mencakup tidak hanya hubungan dengan keluarga, tetapi juga dengan tetangga, teman, dan seluruh umat manusia.</p>
				
				<h2 class="text-xl font-semibold mt-6 mb-3">Pengertian Silaturahmi</h2>
				<p>Silaturahmi berasal dari kata "silah" yang berarti hubungan dan "rahim" yang berarti kerabat. Secara bahasa, silaturahmi berarti menjaga hubungan dengan kerabat. Namun dalam konteks Islam, maknanya lebih luas mencakup menjaga hubungan baik dengan semua manusia.</p>
				
				<h2 class="text-xl font-semibold mt-6 mb-3">Keutamaan Silaturahmi</h2>
				<p>Allah SWT dan Rasulullah SAW banyak menekankan pentingnya silaturahmi:</p>
				
				<blockquote class="border-l-4 border-emerald-500 pl-4 italic my-4">
					"Dan bertakwalah kamu kepada Allah, yang kamu meminta kepada-Nya (pertolongan), dan (janganlah) memutuskan rahim. Sesungguhnya Allah selalu mengawasi apa yang kamu kerjakan." (QS. An-Nahl: 90)
				</blockquote>
				
				<p>Keutamaan silaturahmi antara lain:</p>
				
				<ul class="list-disc pl-6 mt-3 space-y-2">
					<li><strong>Mendekatkan diri kepada Allah:</strong> Silaturahmi merupakan amalan yang dicintai Allah.</li>
					<li><strong>Membawa Berkah:</strong> Hubungan yang baik akan membawa berkah dalam hidup.</li>
					<li><strong>Memperpanjang Umur:</strong> Ada janji dari Allah tentang umur yang baik bagi orang yang menjaga silaturahmi.</li>
					<li><strong>Mendapat Tempat di Surga:</strong> Orang yang menjaga silaturahmi akan mendapat tempat di surga.</li>
				</ul>
				
				<h2 class="text-xl font-semibold mt-6 mb-3">Cara Menjaga Silaturahmi</h2>
				<p>Beberapa cara yang dapat dilakukan untuk menjaga silaturahmi:</p>
				
				<ol class="list-decimal pl-6 mt-3 space-y-2">
					<li><strong>Berhubungan secara rutin:</strong> Menelepon, bertemu, atau bertanya kabar secara berkala.</li>
					<li><strong>Menghormati dan menghargai:</strong> Memberikan penghargaan atas kebaikan orang lain.</li>
					<li><strong>Memaafkan kesalahan:</strong> Tidak memendam dendam terhadap kesalahan orang lain.</li>
					<li><strong>Membantu dalam kesulitan:</strong> Hadir ketika orang lain membutuhkan bantuan.</li>
					<li><strong>Berbuat baik tanpa pamrih:</strong> Membantu tanpa mengharapkan balasan.</li>
				</ol>
				
				<h2 class="text-xl font-semibold mt-6 mb-3">Kesimpulan</h2>
				<p>Silaturahmi adalah investasi jangka panjang untuk kebahagiaan dunia dan akhirat. Dengan menjaga hubungan baik dengan sesama, kita tidak hanya memenuhi tuntutan agama, tetapi juga menciptakan lingkungan yang harmonis dan penuh kasih sayang.</p>
			`
		},
		{
			id: 4,
			title: 'Hukum Waris dalam Al-Qur\'an',
			author: 'Ustadz Budi',
			date: '2025-09-28',
			readTime: '8 menit',
			category: 'Waris',
			image: '📜',
			content: `
				<p>Hukum waris dalam Islam merupakan bagian penting dari ajaran Islam yang mengatur pembagian harta peninggalan seseorang yang telah meninggal dunia. Ketentuan ini telah ditetapkan secara rinci dalam Al-Qur'an dan menjadi pedoman yang adil dan seimbang bagi umat Islam.</p>
				
				<h2 class="text-xl font-semibold mt-6 mb-3">Dasar Hukum Waris</h2>
				<p>Dasar hukum waris dalam Islam tercantum dalam Al-Qur'an surat An-Nisa ayat 11 dan 12:</p>
				
				<blockquote class="border-l-4 border-emerald-500 pl-4 italic my-4">
					"Allah menerangkan kepadamu tentang anak-anakmu (pembagian harta warisan): Bagi anak laki-laki bagian (yang diterimanya) sama dengan bagian dua orang anak perempuan. Jika anak perempuan itu hanya seorang, maka bagian ibunya seperdua dari harta yang ditinggalkan. Jika anak perempuan itu lebih dari seorang, maka bagian mereka berdua atau lebih dari keduanya adalah dua pertiga dari harta yang ditinggalkan sesudah dipenuhi wasiat yang dibuat olehnya atau dilunasi hutangnya. (Penetapan bagian mereka itu) adalah perintah yang ditetapkan dari Allah. Dan Allah Maha Mengetahui lagi Maha Bijaksana." (QS. An-Nisa: 11)
				</blockquote>
				
				<h2 class="text-xl font-semibold mt-6 mb-3">Prinsip Dasar Pembagian Waris</h2>
				<p>Beberapa prinsip dasar dalam pembagian waris Islam:</p>
				
				<ul class="list-disc pl-6 mt-3 space-y-2">
					<li><strong>Keadilan:</strong> Pembagian harta warisan dilakukan secara adil sesuai ketentuan Allah.</li>
					<li><strong>Kejelasan:</strong> Bagian setiap ahli waris telah ditentukan secara jelas dalam Al-Qur'an.</li>
					<li><strong>Perlindungan:</strong> Hak kaum perempuan dan anak-anak tetap dilindungi.</li>
					<li><strong>Keseimbangan:</strong> Menyeimbangkan hak keluarga inti dan kerabat lainnya.</li>
				</ul>
				
				<h2 class="text-xl font-semibold mt-6 mb-3">Ahli Waris dan Bagiannya</h2>
				<p>Berikut beberapa ketentuan bagi ahli waris utama:</p>
				
				<h3 class="text-lg font-medium mt-4 mb-2">Anak Laki-laki dan Perempuan</h3>
				<ul class="list-disc pl-6 mt-2 space-y-2">
					<li>Anak laki-laki mendapat bagian 2 kali lipat dari anak perempuan.</li>
					<li>Jika hanya ada satu anak perempuan, bagian ibunya 1/2 dari harta warisan.</li>
					<li>Jika ada lebih dari satu anak perempuan, bagian mereka 2/3 dari harta warisan.</li>
				</ul>
				
				<h3 class="text-lg font-medium mt-4 mb-2">Orang Tua</h3>
				<ul class="list-disc pl-6 mt-2 space-y-2">
					<li>Jika pewaris meninggalkan anak, bagian masing-masing orang tua 1/6.</li>
					<li>Jika tidak ada anak tetapi ada saudara kandung, bagian masing-masing orang tua 1/3.</li>
				</ul>
				
				<h3 class="text-lg font-medium mt-4 mb-2">Istri</h3>
				<ul class="list-disc pl-6 mt-2 space-y-2">
					<li>Jika pewaris meninggalkan anak, bagian istri 1/8.</li>
					<li>Jika tidak ada anak, bagian istri 1/4.</li>
				</ul>
				
				<h3 class="text-lg font-medium mt-4 mb-2">Suami</h3>
				<ul class="list-disc pl-6 mt-2 space-y-2">
					<li>Jika pewaris meninggalkan anak, bagian suami 1/4.</li>
					<li>Jika tidak ada anak, bagian suami 1/2.</li>
				</ul>
				
				<h2 class="text-xl font-semibold mt-6 mb-3">Syarat Sahnya Waris</h2>
				<p>Agar seseorang dapat menjadi ahli waris, harus memenuhi beberapa syarat:</p>
				
				<ol class="list-decimal pl-6 mt-3 space-y-2">
					<li><strong>Muslim:</strong> Ahli waris harus beragama Islam (dalam waris antar muslim).</li>
					<li><strong>Hidup:</strong> Ahli waris harus hidup setelah pewaris meninggal.</li>
					<li><strong>Mukallaf:</strong> Telah baligh dan berakal sehat.</li>
					<li><strong>Tidak Membunuh Pewaris:</strong> Tidak boleh menjadi pembunuh pewaris.</li>
				</ol>
				
				<h2 class="text-xl font-semibold mt-6 mb-3">Kesimpulan</h2>
				<p>Hukum waris dalam Al-Qur'an merupakan sistem yang adil dan bijaksana yang menjaga hak setiap pihak. Ketentuan ini telah disempurnakan oleh Allah SWT dan menjadi pedoman yang harus dipatuhi oleh setiap muslim dalam mengatur pembagian harta warisan.</p>
			`
		},
		{
			id: 5,
			title: 'Tata Cara Sholat Jenazah',
			author: 'Ustadz Cahyo',
			date: '2025-10-12',
			readTime: '6 menit',
			category: 'Ibadah',
			image: '🕌',
			content: `
				<p>Sholat jenazah merupakan kewajiban kolektif umat Islam yang dilakukan ketika seseorang muslim meninggal dunia. Sholat ini tidak seperti sholat biasa karena tidak ada rukuk, sujud, atau duduk, tetapi dilakukan sambil berdiri dengan empat takbir.</p>
				
				<h2 class="text-xl font-semibold mt-6 mb-3">Hukum Sholat Jenazah</h2>
				<p>Sholat jenazah adalah kewajiban kolektif (fardhu kifayah) yang artinya jika sudah dilakukan oleh sebagian umat Islam, maka terlepaslah kewajiban dari yang lain. Namun jika tidak ada yang melakukannya, maka dosa tertanggung pada seluruh umat Islam di daerah tersebut.</p>
				
				<h2 class="text-xl font-semibold mt-6 mb-3">Syarat Sholat Jenazah</h2>
				<p>Beberapa syarat yang harus dipenuhi untuk melaksanakan sholat jenazah:</p>
				
				<ul class="list-disc pl-6 mt-3 space-y-2">
					<li><strong>Mayit:</strong> Harus seorang muslim yang sudah meninggal dunia.</li>
					<li><strong>Bersih dari najis:</strong> Mayit harus sudah dibersihkan dari najis.</li>
					<li><strong>Tertutup aurat:</strong> Mayit harus sudah dikafani dengan benar.</li>
					<li><strong>Ada jenazah:</strong> Jenazah harus hadir di tempat sholat.</li>
					<li><strong>Imam:</strong> Harus ada imam yang memimpin sholat.</li>
				</ul>
				
				<h2 class="text-xl font-semibold mt-6 mb-3">Tata Cara Sholat Jenazah</h2>
				<p>Sholat jenazah dilakukan dengan empat takbir tanpa rukuk dan sujud:</p>
				
				<ol class="list-decimal pl-6 mt-3 space-y-2">
					<li><strong>Takbir Pertama:</strong> Setelah takbiratul ihram, membaca Al-Fatihah.</li>
					<li><strong>Takbir Kedua:</strong> Membaca shalawat nabi secara lengkap.</li>
					<li><strong>Takbir Ketiga:</strong> Berdoa untuk mayit dan umat Islam secara umum.</li>
					<li><strong>Takbir Keempat:</strong> Berdoa untuk diri sendiri dan mengakhiri sholat dengan salam.</li>
				</ol>
				
				<h3 class="text-lg font-medium mt-4 mb-2">Posisi Berjamaah</h3>
				<p>Dalam sholat jenazah, posisi berjamaah adalah sebagai berikut:</p>
				<ul class="list-disc pl-6 mt-2 space-y-2">
					<li>Imam berdiri di depan kepala mayit jika mayit laki-laki.</li>
					<li>Imam berdiri di tengah mayit jika mayit perempuan.</li>
					<li>Makmum laki-laki berdiri di sisi kanan mayit.</li>
					<li>Makmum perempuan berdiri di sisi kiri mayit.</li>
				</ul>
				
				<h2 class="text-xl font-semibold mt-6 mb-3">Keutamaan Sholat Jenazah</h2>
				<p>Rasulullah SAW bersabda:</p>
				<blockquote class="border-l-4 border-emerald-500 pl-4 italic my-4">
					"Barangsiapa yang mengiringi jenazah sampai selesai sholat, maka baginya satu qiroth (pahala besar), dan barangsiapa yang mengiringi sampai dimakamkan, maka baginya dua qiroth." (HR. Bukhari dan Muslim)
				</blockquote>
				
				<h2 class="text-xl font-semibold mt-6 mb-3">Hal-Hal yang Perlu Diperhatikan</h2>
				<ul class="list-disc pl-6 mt-3 space-y-2">
					<li>Sholat jenazah dilakukan setelah mayit dikafani dan dimandikan.</li>
					<li>Sebaiknya dilakukan di tempat terbuka atau masjid.</li>
					<li>Harus dilakukan dengan khidmat dan khusyuk.</li>
					<li>Setelah selesai, jenazah langsung dibawa ke tempat pemakaman.</li>
				</ul>
				
				<h2 class="text-xl font-semibold mt-6 mb-3">Kesimpulan</h2>
				<p>Sholat jenazah adalah ibadah yang penting dalam Islam yang menunjukkan kasih sayang umat terhadap sesama muslim yang telah meninggal. Dengan melaksanakannya, kita memenuhi hak sesama muslim dan mendekatkan diri kepada Allah SWT.</p>
			`
		},
		{
			id: 6,
			title: 'Zakat Profesi dan Perhitungannya',
			author: 'Ustadzah Rina',
			date: '2025-10-10',
			readTime: '9 menit',
			category: 'Ibadah',
			image: '💰',
			content: `
				<p>Zakat profesi atau zakat penghasilan adalah zakat yang wajib dikeluarkan oleh setiap muslim yang memiliki penghasilan melebihi nishab yang ditetapkan. Zakat ini menjadi penting dalam kehidupan modern karena sebagian besar umat Islam memiliki penghasilan tetap dari pekerjaan.</p>
				
				<h2 class="text-xl font-semibold mt-6 mb-3">Pengertian Zakat Profesi</h2>
				<p>Zakat profesi adalah bagian dari harta yang wajib dikeluarkan oleh seorang muslim yang bekerja atau memiliki penghasilan tetap ketika harta tersebut telah mencapai nishab dan haul (satu tahun kepemilikan).</p>
				
				<h2 class="text-xl font-semibold mt-6 mb-3">Syarat Wajib Zakat Profesi</h2>
				<p>Beberapa syarat yang harus dipenuhi agar seseorang wajib mengeluarkan zakat profesi:</p>
				
				<ul class="list-disc pl-6 mt-3 space-y-2">
					<li><strong>Muslim:</strong> Harus beragama Islam.</li>
					<li><strong>Baligh:</strong> Telah dewasa (baligh).</li>
					<li><strong>Berakal:</strong> Berakal sehat.</li>
					<li><strong>Merdeka:</strong> Bukan budak atau hamba sahaya.</li>
					<li><strong>Kepemilikan harta:</strong> Memiliki harta yang mencapai nishab.</li>
					<li><strong>Haul:</strong> Kepemilikan harta selama satu tahun hijriyah.</li>
					<li><strong>Merupakan harta yang dapat tumbuh:</strong> Seperti uang, emas, perak, perdagangan.</li>
				</ul>
				
				<h2 class="text-xl font-semibold mt-6 mb-3">Nishab Zakat Profesi</h2>
				<p>Nishab zakat profesi berdasarkan nilai emas dan perak:</p>
				
				<ul class="list-disc pl-6 mt-3 space-y-2">
					<li><strong>Berdasarkan emas:</strong> 85 gram emas murni (24 karat).</li>
					<li><strong>Berdasarkan perak:</strong> 595 gram perak murni.</li>
				</ul>
				
				<p>Nilai nishab dalam rupiah dihitung berdasarkan harga emas/perak per gram dikalikan jumlah nishab. Saat ini, nilai nishab berdasarkan emas sekitar Rp 80 juta dan berdasarkan perak sekitar Rp 10 juta (angka ini berubah setiap waktu sesuai harga pasar).</p>
				
				<h2 class="text-xl font-semibold mt-6 mb-3">Cara Menghitung Zakat Profesi</h2>
				<p>Perhitungan zakat profesi mengikuti formula berikut:</p>
				
				<div class="bg-gray-100 p-4 rounded-lg my-4">
					<p class="font-semibold">Zakat = Harta yang dimiliki × 2.5%</p>
				</div>
				
				<h3 class="text-lg font-medium mt-4 mb-2">Langkah-langkah perhitungan:</h3>
				<ol class="list-decimal pl-6 mt-3 space-y-2">
					<li><strong>Menghitung total harta:</strong> Jumlahkan semua harta yang dimiliki pada akhir tahun hijriyah.</li>
					<li><strong>Mengurangi hutang:</strong> Kurangi total harta dengan hutang yang masih harus dibayar.</li>
					<li><strong>Membandingkan dengan nishab:</strong> Jika hasilnya lebih dari nishab, maka wajib zakat.</li>
					<li><strong>Menghitung zakat:</strong> Kalikan harta yang tersisa dengan 2.5% (0.025).</li>
				</ol>
				
				<h3 class="text-lg font-medium mt-4 mb-2">Contoh Perhitungan:</h3>
				<p>Contoh kasus seseorang dengan kondisi sebagai berikut:</p>
				<ul class="list-disc pl-6 mt-2 space-y-2">
					<li>Tabungan: Rp 50.000.000</li>
					<li>Investasi: Rp 30.000.000</li>
					<li>Hutang: Rp 10.000.000</li>
					<li>Total harta: Rp 80.000.000</li>
					<li>Harta setelah dikurangi hutang: Rp 70.000.000</li>
					<li>Nishab (misal): Rp 50.000.000</li>
					<li>Karena harta > nishab, maka wajib zakat</li>
					<li>Zakat yang harus dibayar: Rp 70.000.000 × 2.5% = Rp 1.750.000</li>
				</ul>
				
				<h2 class="text-xl font-semibold mt-6 mb-3">Waktu Pembayaran Zakat Profesi</h2>
				<p>Zakat profesi dibayar setiap tahun hijriyah (354 hari) sejak pertama kali harta mencapai nishab. Beberapa pendapat mengenai waktu pembayaran:</p>
				
				<ul class="list-disc pl-6 mt-3 space-y-2">
					<li><strong>Berdasarkan tanggal gajian:</strong> Menghitung dari tanggal pertama kali menerima gaji.</li>
					<li><strong>Berdasarkan Ramadhan:</strong> Membayar setiap menjelang bulan Ramadhan.</li>
					<li><strong>Berdasarkan tanggal tertentu:</strong> Memilih tanggal tertentu setiap tahun.</li>
				</ul>
				
				<h2 class="text-xl font-semibold mt-6 mb-3">Kepada Siapa Zakat Profesi Diberikan</h2>
				<p>Allah SWT berfirman dalam QS. At-Taubah ayat 60 tentang delapan golongan yang berhak menerima zakat:</p>
				
				<ol class="list-decimal pl-6 mt-3 space-y-2">
					<li><strong>Fuqara' (Fakir):</strong> Orang yang tidak memiliki harta sama sekali.</li>
					<li><strong>Masaakin (Miskin):</strong> Orang yang memiliki harta tetapi tidak mencukupi kebutuhannya.</li>
					<li><strong>Amil:</strong> Petugas yang mengumpulkan dan menyalurkan zakat.</li>
					<li><strong>Muallaf:</strong> Orang yang baru masuk Islam atau ingin masuk Islam.</li>
					<li><strong>Riqab:</strong> Budak yang ingin memerdekakan dirinya.</li>
					<li><strong>Gharimin:</strong> Orang yang memiliki hutang besar.</li>
					<li><strong>Fisabilillah:</strong> Di jalan Allah, seperti pejuang, penuntut ilmu, dll.</li>
					<li><strong>Ibnus Sabil:</strong> Musafir yang kehabisan biaya perjalanan.</li>
				</ol>
				
				<h2 class="text-xl font-semibold mt-6 mb-3">Kesimpulan</h2>
				<p>Zakat profesi merupakan kewajiban penting bagi setiap muslim yang memiliki penghasilan. Dengan mengeluarkannya secara benar dan tepat waktu, kita tidak hanya memenuhi kewajiban agama, tetapi juga membantu sesama yang membutuhkan serta membersihkan harta kita dari kotoran duniawi.</p>
			`
		},
		{
			id: 7,
			title: 'Hukum Nikah dalam Islam',
			author: 'Ustadz Ahmad',
			date: '2025-10-07',
			readTime: '10 menit',
			category: 'Keluarga',
			image: '💍',
			content: `
				<p>Pernikahan dalam Islam bukan hanya ikatan lahiriah antara seorang pria dan wanita, tetapi juga ikatan batiniah yang disyariatkan untuk membentuk keluarga yang sakinah, mawaddah, dan rahmah. Nikah merupakan sunnah Rasul dan salah satu aqidah yang penting dalam kehidupan muslim.</p>
				
				<h2 class="text-xl font-semibold mt-6 mb-3">Pengertian Nikah</h2>
				<p>Nikah secara bahasa berarti menguatkan atau mengikat. Sedangkan secara syariat, nikah adalah akad yang menghalalkan hubungan suami istri dan merupakan ibadah yang memiliki tujuan untuk membentuk keluarga yang kuat dan harmonis.</p>
				
				<h2 class="text-xl font-semibold mt-6 mb-3">Hikmah Nikah dalam Islam</h2>
				<p>Nikah memiliki hikmah yang sangat dalam dalam kehidupan seorang muslim:</p>
				
				<ul class="list-disc pl-6 mt-3 space-y-2">
					<li><strong>Melengkapi separuh agama:</strong> Rasulullah SAW bersabda, "Nikahlah, karena aku akan bangga dengan banyaknya umatku di hadapan bangsa lain." (HR. Ibn Majah)</li>
					<li><strong>Melindungi diri dari perbuatan keji:</strong> Nikah menjadi benteng untuk menjaga diri dari zina dan perbuatan maksiat.</li>
					<li><strong>Membentuk keluarga yang sakinah:</strong> Menciptakan suasana rumah tangga yang tenang dan penuh kasih sayang.</li>
					<li><strong>Meneruskan keturunan:</strong> Menjaga keberlangsungan generasi muslim.</li>
					<li><strong>Melengkapi ibadah:</strong> Nikah merupakan ibadah yang memiliki pahala tersendiri.</li>
				</ul>
				
				<h2 class="text-xl font-semibold mt-6 mb-3">Rukun Nikah</h2>
				<p>Rukun nikah adalah unsur-unsur yang mutlak harus ada agar nikah sah:</p>
				
				<h3 class="text-lg font-medium mt-4 mb-2">Rukun Ijab dan Qabul</h3>
				<ul class="list-disc pl-6 mt-2 space-y-2">
					<li><strong>Ijab:</strong> Ucapan lamaran dari wali mempelai wanita.</li>
					<li><strong>Qabul:</strong> Ucapan terima dari mempelai pria atau wakilnya.</li>
					<li><strong>Pihak yang berakad:</strong> Calon suami dan wali mempelai wanita.</li>
					<li><strong>Saksi:</strong> Dua orang saksi yang adil.</li>
				</ul>
				
				<h2 class="text-xl font-semibold mt-6 mb-3">Syarat Sah Nikah</h2>
				<p>Syarat-syarat yang harus dipenuhi agar nikah sah secara syariat:</p>
				
				<h3 class="text-lg font-medium mt-4 mb-2">Syarat Wajib</h3>
				<ul class="list-disc pl-6 mt-2 space-y-2">
					<li><strong>Ada wali:</strong> Wali mempelai wanita harus ada (tidak boleh tanpa wali).</li>
					<li><strong>Ada dua saksi:</strong> Minimal dua orang saksi yang adil.</li>
					<li><strong>Ada ijab dan qabul:</strong> Ucapan lamaran dan terima yang cocok.</li>
					<li><strong>Ada mahar:</strong> Mahar yang disepakati dan halal.</li>
					<li><strong>Tidak ada hambatan:</strong> Tidak ada larangan nikah seperti mahram atau masa iddah.</li>
				</ul>
				
				<h3 class="text-lg font-medium mt-4 mb-2">Syarat Sahih</h3>
				<ul class="list-disc pl-6 mt-2 space-y-2">
					<li><strong>Calon suami muslim:</strong> Harus beragama Islam (dalam nikah muslim dengan muslim).</li>
					<li><strong>Calon istri muslimah:</strong> Harus beragama Islam (dalam nikah muslim dengan muslim).</li>
					<li><strong>Baligh:</strong> Kedua belah pihak telah baligh.</li>
					<li><strong>Berakal:</strong> Kedua belah pihak berakal sehat.</li>
				</ul>
				
				<h2 class="text-xl font-semibold mt-6 mb-3">Mahar dalam Nikah</h2>
				<p>Mahar adalah hak istri yang wajib diberikan oleh suami sebagai tanda penghormatan dan kasih sayang. Beberapa ketentuan tentang mahar:</p>
				
				<ul class="list-disc pl-6 mt-3 space-y-2">
					<li><strong>Wajib:</strong> Mahar adalah rukun nikah yang wajib ada.</li>
					<li><strong>Halal:</strong> Harus berupa harta yang halal dan bermanfaat.</li>
					<li><strong>Diketahui:</strong> Besarnya harus diketahui dan disepakati kedua belah pihak.</li>
					<li><strong>Ditunaikan:</strong> Bisa langsung atau ditangguhkan sesuai kesepakatan.</li>
				</ul>
				
				<h2 class="text-xl font-semibold mt-6 mb-3">Wali dalam Nikah</h2>
				<p>Wali adalah syarat wajib dalam nikah seorang wanita. Urutan wali berdasarkan kedudukan:</p>
				
				<ol class="list-decimal pl-6 mt-3 space-y-2">
					<li><strong>Ayah kandung</strong></li>
					<li><strong>Kakek dari ayah</strong></li>
					<li><strong>Anak laki-laki dari ayah</strong></li>
					<li><strong>Saudara kandung laki-laki</strong></li>
					<li><strong>Saudara laki-laki dari ayah</strong></li>
					<li><strong>Saudara laki-laki dari ibu</strong></li>
					<li><strong>Paman dari ayah</strong></li>
					<li><strong>Paman dari ibu</strong></li>
				</ol>
				
				<h2 class="text-xl font-semibold mt-6 mb-3">Hak dan Kewajiban Suami Istri</h2>
				<h3 class="text-lg font-medium mt-4 mb-2">Hak dan Kewajiban Suami</h3>
				<ul class="list-disc pl-6 mt-2 space-y-2">
					<li><strong>Menafkahi:</strong> Wajib memberi nafkah kepada istri dan anak-anak.</li>
					<li><strong>Menjaga kehormatan:</strong> Melindungi istri dari fitnah dan gangguan.</li>
					<li><strong>Berlaku adil:</strong> Jika memiliki lebih dari satu istri.</li>
					<li><strong>Mencintai:</strong> Memberi kasih sayang dan perhatian.</li>
				</ul>
				
				<h3 class="text-lg font-medium mt-4 mb-2">Hak dan Kewajiban Istri</h3>
				<ul class="list-disc pl-6 mt-2 space-y-2">
					<li><strong>Mendapat nafkah:</strong> Berhak mendapat nafkah dari suami.</li>
					<li><strong>Dilindungi:</strong> Berhak dilindungi dan dijaga kehormatannya.</li>
					<li><strong>Ditaati:</strong> Berhak ditaati dalam hal-hal yang tidak bertentangan dengan syariat.</li>
					<li><strong>Mendapat kasih sayang:</strong> Berhak mendapat kasih sayang dan perhatian.</li>
				</ul>
				
				<h2 class="text-xl font-semibold mt-6 mb-3">Larangan dalam Nikah</h2>
				<p>Beberapa hal yang dilarang dalam nikah:</p>
				
				<ul class="list-disc pl-6 mt-3 space-y-2">
					<li><strong>Nikah dengan mahram:</strong> Seperti ibu, anak perempuan, saudara perempuan, dll.</li>
					<li><strong>Nikah dengan lebih dari empat istri:</strong> Jika tidak ada alasan syar'i.</li>
					<li><strong>Nikah dengan wanita yang sedang dalam iddah:</strong> Masa tunggu setelah bercerai atau kematian suami.</li>
					<li><strong>Nikah dengan wanita musyrik:</strong> Bagi laki-laki muslim (kecuali kitabi).</li>
				</ul>
				
				<h2 class="text-xl font-semibold mt-6 mb-3">Kesimpulan</h2>
				<p>Nikah dalam Islam adalah ibadah yang mulia yang memiliki tujuan untuk membentuk keluarga yang sakinah, mawaddah, dan rahmah. Dengan memahami dan menjalankan ketentuan nikah secara benar, pasangan suami istri dapat membangun rumah tangga yang harmonis dan diridhai Allah SWT.</p>
			`
		},
		{
			id: 8,
			title: 'Akhlak dalam Kehidupan Sehari-hari',
			author: 'Ustadzah Siti',
			date: '2025-10-03',
			readTime: '5 menit',
			category: 'Akhlak',
			image: '🌟',
			content: `
				<p>Akhlak mulia merupakan pondasi utama dalam kehidupan seorang muslim. Tidak hanya dalam ibadah formal, akhlak yang baik harus tercermin dalam setiap aspek kehidupan sehari-hari, baik dalam keluarga, masyarakat, maupun tempat kerja.</p>
				
				<h2 class="text-xl font-semibold mt-6 mb-3">Pengertian Akhlak</h2>
				<p>Akhlak secara bahasa berarti tabiat atau sifat yang melekat pada seseorang. Sedangkan secara syariat, akhlak adalah sifat terpuji yang mendorong seseorang untuk melakukan perbuatan baik secara sukarela tanpa paksaan.</p>
				
				<h2 class="text-xl font-semibold mt-6 mb-3">Pentingnya Akhlak dalam Islam</h2>
				<p>Rasulullah SAW diutus untuk menyempurnakan akhlak mulia:</p>
				<blockquote class="border-l-4 border-emerald-500 pl-4 italic my-4">
					"Sesungguhnya aku diutus hanya untuk menyempurnakan akhlak yang mulia." (HR. Ahmad)
				</blockquote>
				
				<p>Beberapa alasan mengapa akhlak sangat penting:</p>
				<ul class="list-disc pl-6 mt-3 space-y-2">
					<li><strong>Menjadi penilaian utama di akhirat:</strong> Perbuatan baik dan akhlak mulia akan menjadi bekal di hari kiamat.</li>
					<li><strong>Mendekatkan diri kepada Allah:</strong> Akhlak mulia adalah jalan untuk meraih ridha Allah.</li>
					<li><strong>Membawa berkah dalam hidup:</strong> Orang yang berakhlak mulia akan mendapat kemudahan dalam urusan dunia.</li>
					<li><strong>Menjadi teladan bagi orang lain:</strong> Akhlak mulia akan menginspirasi orang lain untuk berbuat baik.</li>
				</ul>
				
				<h2 class="text-xl font-semibold mt-6 mb-3">Manifestasi Akhlak Mulia dalam Kehidupan</h2>
				<h3 class="text-lg font-medium mt-4 mb-2">Dalam Keluarga</h3>
				<ul class="list-disc pl-6 mt-2 space-y-2">
					<li><strong>Kepada orang tua:</strong> Berbakti, taat, dan menjaga kehormatan mereka.</li>
					<li><strong>Kepada pasangan:</strong> Kasih sayang, saling menghargai, dan menunaikan hak masing-masing.</li>
					<li><strong>Kepada anak:</strong> Mendidik dengan lemah lembut, memberi teladan yang baik.</li>
				</ul>
				
				<h3 class="text-lg font-medium mt-4 mb-2">Dalam Masyarakat</h3>
				<ul class="list-disc pl-6 mt-2 space-y-2">
					<li><strong>Kepada tetangga:</strong> Menjaga hubungan baik, membantu dalam kesulitan.</li>
					<li><strong>Kepada sesama muslim:</strong> Menasihati, tolong menolong dalam kebaikan.</li>
					<li><strong>Kepada non-muslim:</strong> Berlaku adil, berdakwah dengan akhlak mulia.</li>
				</ul>
				
				<h3 class="text-lg font-medium mt-4 mb-2">Dalam Tempat Kerja</h3>
				<ul class="list-disc pl-6 mt-2 space-y-2">
					<li><strong>Jujur dan amanah:</strong> Menjaga kejujuran dalam pekerjaan dan kepercayaan yang diberikan.</li>
					<li><strong>Tanggung jawab:</strong> Menyelesaikan tugas dengan baik dan tepat waktu.</li>
					<li><strong>Kerjasama:</strong> Bekerja sama dengan rekan kerja dengan baik.</li>
					<li><strong>Sopan santun:</strong> Berbicara dan bertindak dengan sopan kepada semua pihak.</li>
				</ul>
				
				<h2 class="text-xl font-semibold mt-6 mb-3">Akhlak Terpuji yang Harus Diterapkan</h2>
				<ul class="list-disc pl-6 mt-3 space-y-2">
					<li><strong>Shiddiq (jujur):</strong> Berkata benar dan menepati janji.</li>
					<li><strong>Amanah:</strong> Menjaga kepercayaan yang diberikan orang lain.</li>
					<li><strong>Adil:</strong> Tidak memihak dan menindas orang lain.</li>
					<li><strong>Ihsan (kebaikan):</strong> Berbuat baik kepada semua makhluk.</li>
					<li><strong>Tawadhu' (rendah hati):</strong> Tidak sombong dan selalu belajar.</li>
					<li><strong>Sabar:</strong> Menahan diri dalam menghadapi ujian dan cobaan.</li>
					<li><strong>Syukur:</strong> Mensyukuri nikmat yang diberikan Allah.</li>
				</ul>
				
				<h2 class="text-xl font-semibold mt-6 mb-3">Cara Menumbuhkan Akhlak Mulia</h2>
				<ol class="list-decimal pl-6 mt-3 space-y-2">
					<li><strong>Membaca Al-Qur'an:</strong> Sebagai pedoman dan penyejuk hati.</li>
					<li><strong>Meneladani Rasulullah:</strong> Mengamalkan sunnah dalam kehidupan sehari-hari.</li>
					<li><strong>Bermunajat:</strong> Berbicara dengan Allah dalam doa dan permohonan petunjuk.</li>
					<li><strong>Bergaul dengan orang shaleh:</strong> Menjadikan mereka sebagai teladan.</li>
					<li><strong>Introspeksi diri:</strong> Menilai dan memperbaiki diri secara berkala.</li>
					<li><strong>Belajar agama:</strong> Memahami ajaran Islam secara benar dan mendalam.</li>
				</ol>
				
				<h2 class="text-xl font-semibold mt-6 mb-3">Tantangan dalam Menjaga Akhlak</h2>
				<p>Dalam kehidupan modern, ada beberapa tantangan dalam menjaga akhlak mulia:</p>
				<ul class="list-disc pl-6 mt-3 space-y-2">
					<li><strong>Pengaruh lingkungan:</strong> Lingkungan yang kurang mendukung dapat mempengaruhi akhlak seseorang.</li>
					<li><strong>Tekanan pekerjaan:</strong> Tuntutan kerja yang tinggi bisa membuat seseorang tergoda untuk berbuat tidak jujur.</li>
					<li><strong>Gaya hidup materialistik:</strong> Fokus pada harta dan kenikmatan duniawi dapat mengurangi perhatian pada akhirat.</li>
					<li><strong>Pengaruh media:</strong> Paparan media yang kurang sesuai dengan nilai-nilai Islam.</li>
				</ul>
				
				<h2 class="text-xl font-semibold mt-6 mb-3">Kesimpulan</h2>
				<p>Akhlak mulia adalah investasi jangka panjang yang akan memberikan manfaat di dunia dan akhirat. Dengan menerapkan akhlak mulia dalam kehidupan sehari-hari, seorang muslim tidak hanya memenuhi tuntutan agama, tetapi juga menjadi pribadi yang bermanfaat bagi keluarga, masyarakat, dan umat manusia secara keseluruhan.</p>
			`
		}
	];

	// Get the article ID from the URL
	const articleId = $page.params.id;
	
	// Get the article data
	let article = articlesData.find(a => a.id === parseInt(articleId)) || null;

	// If article not found, redirect to articles list
	if (!article) {
		goto('/artikel');
	}

	// Go back to articles list
	function goBack() {
		goto('/artikel');
	}
	
	// Share article functionality
	function shareArticle() {
		if (navigator.share) {
			navigator.share({
				title: article.title,
				text: `Baca artikel menarik: ${article.title} oleh ${article.author}`,
				url: window.location.href
			}).catch(error => {
				console.log('Error sharing:', error);
				// Fallback to copy URL if sharing fails
				copyToClipboard(window.location.href);
				alert('Tautan artikel telah disalin ke clipboard!');
			});
		} else {
			// Fallback for browsers that don't support Web Share API
			copyToClipboard(window.location.href);
			alert('Tautan artikel telah disalin ke clipboard!');
		}
	}
	
	// Copy quote functionality
	function copyQuote() {
		// Get the first paragraph of the article as a quote
		const tempDiv = document.createElement('div');
		tempDiv.innerHTML = article.content;
		const firstParagraph = tempDiv.querySelector('p');
		const quote = firstParagraph ? firstParagraph.textContent : 'Teks kutipan tidak tersedia';
		
		const fullQuote = `"${quote}" - ${article.title} oleh ${article.author}`;
		
		copyToClipboard(fullQuote);
		alert('Kutipan telah disalin ke clipboard!');
	}
	
	// Helper function to copy text to clipboard
	function copyToClipboard(text) {
		if (navigator.clipboard) {
			navigator.clipboard.writeText(text).catch(err => {
				// Fallback for older browsers
				fallbackCopyTextToClipboard(text);
			});
		} else {
			// Fallback for older browsers
			fallbackCopyTextToClipboard(text);
		}
	}
	
	// Fallback function for older browsers
	function fallbackCopyTextToClipboard(text) {
		const textArea = document.createElement('textarea');
		textArea.value = text;
		textArea.style.position = 'fixed';
		textArea.style.left = '-999999px';
		textArea.style.top = '-999999px';
		document.body.appendChild(textArea);
		textArea.focus();
		textArea.select();
		try {
			document.execCommand('copy');
		} catch (err) {
			console.error('Fallback: Oops, unable to copy', err);
		}
		document.body.removeChild(textArea);
	}
</script>

<svelte:head>
	<title>{article.title} - Bayt al-Masail</title>
	<meta name="description" content={article.excerpt || article.title} />
</svelte:head>

<div class="py-6 pb-20">
	<!-- Header -->
	<div class="mb-6">
		<button 
			onclick={goBack}
			class="flex items-center text-emerald-600 hover:text-emerald-700 mb-4"
		>
			<span class="mr-2">←</span>
			Kembali ke Artikel
		</button>
		
		<div class="flex justify-between items-start">
			<div>
				<h1 class="text-2xl font-bold text-gray-900 mb-2">{article.title}</h1>
				<p class="text-gray-600 mb-1">oleh {article.author}</p>
				<div class="flex items-center">
					<span class="text-sm text-gray-500 mr-4">{article.date} • {article.readTime}</span>
					<span class="px-2 py-1 bg-emerald-100 text-emerald-700 text-xs rounded-full">
						{article.category}
					</span>
				</div>
			</div>
			<div class="bg-gray-100 h-16 w-16 flex items-center justify-center text-3xl rounded-lg">
				{article.image}
			</div>
		</div>
	</div>
	
	<!-- Article Content -->
	<div class="bg-white rounded-lg border border-gray-200 p-6">
		<div class="prose max-w-none">
			{@html article.content}
		</div>
	</div>
	
	<!-- Action Buttons -->
	<div class="flex gap-2 mt-6">
		<button 
			onclick={shareArticle}
			class="px-4 py-2 bg-emerald-600 text-white rounded-md text-sm hover:bg-emerald-700 transition-colors flex items-center"
		>
			<span class="mr-2">↗️</span>
			Bagikan Artikel
		</button>
		<button 
			onclick={copyQuote}
			class="px-4 py-2 border border-gray-300 rounded-md text-sm hover:bg-gray-50 transition-colors flex items-center"
		>
			<span class="mr-2">📋</span>
			Salin Kutipan
		</button>
	</div>
</div>

<style>
	.prose {
		color: #374151;
	}
	
	.prose h1,
	.prose h2,
	.prose h3,
	.prose h4 {
		color: #111827;
		font-weight: 600;
	}
	
	.prose p {
		margin-top: 1em;
		margin-bottom: 1em;
		line-height: 1.75;
	}
	
	.prose ul,
	.prose ol {
		margin-top: 1em;
		margin-bottom: 1em;
	}
	
	.prose li {
		margin-top: 0.5em;
		margin-bottom: 0.5em;
	}
	
	.prose blockquote {
		font-weight: 500;
		font-style: italic;
		color: #111827;
	}
	
	.prose a {
		color: #059669;
		text-decoration: underline;
	}
	
	.prose a:hover {
		color: #047857;
	}
</style>
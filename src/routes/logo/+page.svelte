<script>
    import BaytAlMasailLogo from '$lib/components/BaytAlMasailLogo.svelte';
</script>

<svelte:head>
    <title>Bayt Al-Masāil Logo</title>
</svelte:head>

<div class="min-h-screen bg-gradient-to-br from-blue-50 to-emerald-50 flex flex-col items-center justify-center p-8">
    <div class="max-w-4xl w-full bg-white rounded-2xl shadow-xl p-8 md:p-12">
        <div class="text-center mb-12">
            <h1 class="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Bayt Al-Masāil Logo</h1>
            <p class="text-gray-600 max-w-2xl mx-auto">
                Modern and minimal logo design for the digital Islamic jurisprudence forum
            </p>
        </div>
        
        <div class="flex flex-col md:flex-row items-center justify-around gap-12 mb-16">
            <div class="flex flex-col items-center">
                <BaytAlMasailLogo size={150} />
                <p class="mt-4 text-gray-700 font-medium">Primary Logo</p>
            </div>
            
            <div class="flex flex-col items-center">
                <BaytAlMasailLogo size={150} color="#2E7D66" />
                <p class="mt-4 text-gray-700 font-medium">Emerald Variant</p>
            </div>
            
            <div class="flex flex-col items-center">
                <BaytAlMasailLogo size={150} color="#4CCFC1" />
                <p class="mt-4 text-gray-700 font-medium">Turquoise Variant</p>
            </div>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div class="bg-emerald-50 rounded-xl p-6 border border-emerald-100">
                <h2 class="text-xl font-semibold text-emerald-800 mb-3">Design Elements</h2>
                <ul class="space-y-2 text-gray-700">
                    <li class="flex items-start">
                        <span class="text-emerald-600 mr-2">•</span>
                        <span>Open book with minimal lines representing knowledge</span>
                    </li>
                    <li class="flex items-start">
                        <span class="text-emerald-600 mr-2">•</span>
                        <span>Light dot symbolizing wisdom and guidance</span>
                    </li>
                    <li class="flex items-start">
                        <span class="text-emerald-600 mr-2">•</span>
                        <span>Pixel elements for digital modernity</span>
                    </li>
                    <li class="flex items-start">
                        <span class="text-emerald-600 mr-2">•</span>
                        <span>Subtle crescent for Islamic identity</span>
                    </li>
                </ul>
            </div>
            
            <div class="bg-amber-50 rounded-xl p-6 border border-amber-100">
                <h2 class="text-xl font-semibold text-amber-800 mb-3">Color Palette</h2>
                <div class="space-y-4">
                    <div class="flex items-center">
                        <div class="w-10 h-10 rounded-lg bg-[#2E7D66] mr-3"></div>
                        <div>
                            <p class="font-medium text-gray-800">Emerald (#2E7D66)</p>
                            <p class="text-sm text-gray-600">Primary brand color</p>
                        </div>
                    </div>
                    <div class="flex items-center">
                        <div class="w-10 h-10 rounded-lg bg-[#4CCFC1] mr-3"></div>
                        <div>
                            <p class="font-medium text-gray-800">Turquoise (#4CCFC1)</p>
                            <p class="text-sm text-gray-600">Secondary accent</p>
                        </div>
                    </div>
                    <div class="flex items-center">
                        <div class="w-10 h-10 rounded-lg bg-[#D9B76B] mr-3"></div>
                        <div>
                            <p class="font-medium text-gray-800">Soft Gold (#D9B76B)</p>
                            <p class="text-sm text-gray-600">Accent and highlights</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="mt-12 text-center">
            <a 
                href="/" 
                class="inline-block px-6 py-3 bg-emerald-600 text-white font-medium rounded-lg hover:bg-emerald-700 transition-colors duration-200"
            >
                Back to Home
            </a>
        </div>
    </div>
</div>
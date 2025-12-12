<script>
    export let size = 100;
    export let color = "currentColor";
</script>

<svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 100 100"
    class="bayt-al-masail-logo"
>
    <!-- Modern pixel elements -->
    <rect x="15" y="15" width="5" height="5" fill="#D9B76B" rx="1" />
    <rect x="25" y="15" width="5" height="5" fill="#D9B76B" rx="1" />
    <rect x="15" y="25" width="5" height="5" fill="#D9B76B" rx="1" />
    
    <!-- Open book with minimal lines -->
    <path 
        d="M30 35 L30 70 Q30 75 35 75 L65 75 Q70 75 70 70 L70 35 Q70 30 65 30 L35 30 Q30 30 30 35 Z" 
        fill="none" 
        stroke="#2E7D66" 
        stroke-width="2"
        rx="2"
    />
    
    <!-- Book pages -->
    <path 
        d="M35 35 L35 70" 
        stroke="#4CCFC1" 
        stroke-width="1"
        stroke-dasharray="2,2"
    />
    <path 
        d="M40 35 L40 70" 
        stroke="#4CCFC1" 
        stroke-width="1"
        stroke-dasharray="2,2"
    />
    <path 
        d="M45 35 L45 70" 
        stroke="#4CCFC1" 
        stroke-width="1"
        stroke-dasharray="2,2"
    />
    <path 
        d="M50 35 L50 70" 
        stroke="#4CCFC1" 
        stroke-width="1"
        stroke-dasharray="2,2"
    />
    <path 
        d="M55 35 L55 70" 
        stroke="#4CCFC1" 
        stroke-width="1"
        stroke-dasharray="2,2"
    />
    <path 
        d="M60 35 L60 70" 
        stroke="#4CCFC1" 
        stroke-width="1"
        stroke-dasharray="2,2"
    />
    <path 
        d="M65 35 L65 70" 
        stroke="#4CCFC1" 
        stroke-width="1"
        stroke-dasharray="2,2"
    />
    
    <!-- Light dot symbolizing wisdom -->
    <circle cx="50" cy="25" r="3" fill="#D9B76B" />
    
    <!-- Subtle crescent for Islamic modern touch -->
    <path 
        d="M75 20 A 5 5 0 1 1 75 30" 
        fill="none" 
        stroke="#4CCFC1" 
        stroke-width="1"
    />
</svg>

<style>
    .bayt-al-masail-logo {
        filter: drop-shadow(0 2px 4px rgba(46, 125, 102, 0.1));
    }
</style>
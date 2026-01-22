async function startVisualizer() {
    const startBtn = document.getElementById('startBtn');
    const orb = document.getElementById('orb');
    
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const source = audioContext.createMediaStreamSource(stream);
        const analyser = audioContext.createAnalyser();
        
        source.connect(analyser);
        analyser.fftSize = 256;
        const dataArray = new Uint8Array(analyser.frequencyBinCount);

        startBtn.style.display = 'none';

        function render() {
            analyser.getByteFrequencyData(dataArray);
            
            // Focus on low-mid frequencies for the best visual pulse
            let lowerFreq = dataArray[10]; 
            let volume = lowerFreq / 100; 
            
            orb.style.transform = `scale(${1 + volume * 0.8})`;
            orb.style.filter = `brightness(${1 + volume})`;
            
            requestAnimationFrame(render);
        }
        render();
    } catch (err) {
        alert("Please enable microphone access to see the visualizer.");
    }
}
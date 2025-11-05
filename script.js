// Viral Prompts Database
const viralPrompts = {
    cinematic: {
        subject: "A man walking alone",
        action: "through a neon-lit Tokyo street in the rain",
        environment: "",
        style: "cinematic lighting, moody atmosphere",
        camera: "",
        result: "A man walking alone through a neon-lit Tokyo street in the rain, cinematic lighting, moody atmosphere"
    },
    anime: {
        subject: "High school girl standing",
        action: "on a rooftop at sunset",
        environment: "",
        style: "anime style, soft pastel colors",
        camera: "wind blowing through hair, cinematic slow motion",
        result: "High school girl standing on a rooftop at sunset, anime style, soft pastel colors, wind blowing through hair, cinematic slow motion"
    },
    animal: {
        subject: "A cat wearing sunglasses",
        action: "driving a convertible car along a coastal road",
        environment: "",
        style: "Pixar-style 3D animation",
        camera: "bright daylight",
        result: "A cat wearing sunglasses driving a convertible car along a coastal road, Pixar-style 3D animation, bright daylight"
    },
    documentary: {
        subject: "A lion walking",
        action: "through tall grass",
        environment: "in golden sunlight",
        style: "4K realistic wildlife documentary style",
        camera: "drone shot",
        result: "A lion walking through tall grass in golden sunlight, 4K realistic wildlife documentary style, drone shot"
    },
    scifi: {
        subject: "A humanoid robot",
        action: "painting a portrait of a human",
        environment: "futuristic laboratory",
        style: "",
        camera: "blue ambient lighting, cinematic focus pull",
        result: "A humanoid robot painting a portrait of a human, futuristic laboratory, blue ambient lighting, cinematic focus pull"
    },
    surreal: {
        subject: "A city floating in the clouds",
        action: "people walking upside down",
        environment: "glowing moon in the sky",
        style: "",
        camera: "surreal dreamlike atmosphere",
        result: "A city floating in the clouds, people walking upside down, glowing moon in the sky, surreal dreamlike atmosphere"
    },
    retro: {
        subject: "Teenagers",
        action: "roller skating under neon lights",
        environment: "",
        style: "1980s vaporwave aesthetic, VHS texture",
        camera: "synthwave background music",
        result: "Teenagers roller skating under neon lights, 1980s vaporwave aesthetic, VHS texture, synthwave background music"
    },
    drama: {
        subject: "Old man",
        action: "sitting alone in a cafe",
        environment: "rain outside the window",
        style: "",
        camera: "soft warm lighting, emotional close-up",
        result: "Old man sitting alone in a cafe, rain outside the window, soft warm lighting, emotional close-up"
    },
    social: {
        subject: "Young woman",
        action: "unboxing a mystery gadget on her desk",
        environment: "well-lit home studio",
        style: "",
        camera: "top-down camera angle",
        result: "Young woman unboxing a mystery gadget on her desk, well-lit home studio, top-down camera angle"
    },
    comedy: {
        subject: "A penguin waiter",
        action: "accidentally drops a tray of coffee",
        environment: "cafe interior",
        style: "Pixar animation style",
        camera: "comedic timing",
        result: "A penguin waiter accidentally drops a tray of coffee, comedic timing, Pixar animation style, cafe interior"
    },
    minimalist: {
        subject: "Flat 2D animation of a family",
        action: "eating breakfast",
        environment: "pastel background",
        style: "",
        camera: "slow movement, cozy atmosphere",
        result: "Flat 2D animation of a family eating breakfast, pastel background, slow movement, cozy atmosphere"
    },
    adventure: {
        subject: "Explorer",
        action: "hiking through glowing crystal caves",
        environment: "",
        style: "",
        camera: "cinematic adventure lighting, drone pan",
        result: "Explorer hiking through glowing crystal caves, cinematic adventure lighting, drone pan"
    },
    fantasy: {
        subject: "A dragon",
        action: "flying above floating islands",
        environment: "sunrise sky",
        style: "painterly fantasy art style",
        camera: "epic orchestral tone",
        result: "A dragon flying above floating islands, sunrise sky, painterly fantasy art style, epic orchestral tone"
    },
    music: {
        subject: "A girl",
        action: "dancing in a glowing rainstorm",
        environment: "neon lights reflecting on puddles",
        style: "",
        camera: "dramatic slow motion, moody synth background",
        result: "A girl dancing in a glowing rainstorm, neon lights reflecting on puddles, dramatic slow motion, moody synth background"
    },
    interview: {
        subject: "A teacher",
        action: "sitting in classroom giving an interview",
        environment: "",
        style: "",
        camera: "depth-of-field blur, natural daylight, documentary tone",
        result: "A teacher sitting in classroom giving an interview, depth-of-field blur, natural daylight, documentary tone"
    },
    cartoon: {
        subject: "",
        action: "",
        environment: "",
        style: "Crude paper cutout 2D animation, flat bright colors, round-headed characters",
        camera: "satirical conversation",
        result: "Crude paper cutout 2D animation, flat bright colors, round-headed characters, satirical conversation"
    },
    ai: {
        subject: "A digital avatar",
        action: "explaining how AI changes education",
        environment: "clean background",
        style: "",
        camera: "lip-sync to voice, cinematic lighting",
        result: "A digital avatar explaining how AI changes education, clean background, lip-sync to voice, cinematic lighting"
    },
    cooking: {
        subject: "Chef robot",
        action: "cooking spaghetti",
        environment: "futuristic kitchen",
        style: "",
        camera: "stainless steel reflection, steam and motion realism",
        result: "Chef robot cooking spaghetti in a futuristic kitchen, stainless steel reflection, steam and motion realism"
    },
    horror: {
        subject: "",
        action: "slow footsteps approaching",
        environment: "Dark corridor with flickering lights",
        style: "",
        camera: "found-footage camera shake, eerie ambient sound",
        result: "Dark corridor with flickering lights, slow footsteps approaching, found-footage camera shake, eerie ambient sound"
    },
    "cartoon-animal": {
        subject: "A frog",
        action: "riding a bicycle through a city made of mushrooms",
        environment: "",
        style: "watercolor animation",
        camera: "cheerful tone, wide camera shot",
        result: "A frog riding a bicycle through a city made of mushrooms, watercolor animation, cheerful tone, wide camera shot"
    }
};

// DOM Elements
const modeButtons = document.querySelectorAll('.mode-btn');
const customMode = document.getElementById('custom-mode');
const viralMode = document.getElementById('viral-mode');
const generateCustomBtn = document.getElementById('generate-custom');
const generateViralBtn = document.getElementById('generate-viral');
const resultSection = document.getElementById('result-section');
const generatedPrompt = document.getElementById('generated-prompt');
const copyBtn = document.getElementById('copy-btn');
const clearBtn = document.getElementById('clear-btn');

// Mode Switching
modeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const mode = btn.dataset.mode;
        
        // Update active button
        modeButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Update active mode content
        customMode.classList.toggle('active', mode === 'custom');
        viralMode.classList.toggle('active', mode === 'viral');
        
        // Hide result section when switching modes
        resultSection.classList.add('hidden');
    });
});

// Generate Custom Prompt
generateCustomBtn.addEventListener('click', () => {
    const subject = document.getElementById('subject').value.trim();
    const action = document.getElementById('action').value.trim();
    const environment = document.getElementById('environment').value.trim();
    const style = document.getElementById('style').value.trim();
    const camera = document.getElementById('camera').value.trim();
    const optional = document.getElementById('optional').value.trim();
    
    // Build prompt
    const promptParts = [];
    
    if (subject) promptParts.push(subject);
    if (action) promptParts.push(action);
    if (environment) promptParts.push(environment);
    if (style) promptParts.push(style);
    if (camera) promptParts.push(camera);
    if (optional) promptParts.push(optional);
    
    if (promptParts.length === 0) {
        showToast('กรุณากรอกข้อมูลอย่างน้อย 1 ช่อง');
        return;
    }
    
    const fullPrompt = promptParts.join(', ');
    displayPrompt(fullPrompt);
});

// Generate Viral Prompt
generateViralBtn.addEventListener('click', () => {
    const videoType = document.getElementById('video-type').value;
    const aspectRatio = document.getElementById('aspect-ratio').value;
    
    if (!videoType) {
        showToast('กรุณาเลือกประเภทวิดีโอ');
        return;
    }
    
    const promptData = viralPrompts[videoType];
    if (!promptData) {
        showToast('ไม่พบข้อมูลประเภทวิดีโอที่เลือก');
        return;
    }
    
    let prompt = promptData.result;
    
    // Add aspect ratio if selected
    if (aspectRatio) {
        prompt += `, ${aspectRatio} aspect ratio`;
    }
    
    displayPrompt(prompt);
});

// Display Prompt
function displayPrompt(prompt) {
    generatedPrompt.value = prompt;
    resultSection.classList.remove('hidden');
    
    // Scroll to result section
    resultSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Copy Prompt
copyBtn.addEventListener('click', async () => {
    const prompt = generatedPrompt.value;
    
    if (!prompt) {
        showToast('ไม่มี prompt ให้คัดลอก');
        return;
    }
    
    try {
        await navigator.clipboard.writeText(prompt);
        showToast('✓ คัดลอก Prompt แล้ว!');
        copyBtn.textContent = '✓ คัดลอกแล้ว';
        setTimeout(() => {
            copyBtn.textContent = '📋 คัดลอก Prompt';
        }, 2000);
    } catch (err) {
        // Fallback for older browsers
        generatedPrompt.select();
        document.execCommand('copy');
        showToast('✓ คัดลอก Prompt แล้ว!');
    }
});

// Clear Prompt
clearBtn.addEventListener('click', () => {
    generatedPrompt.value = '';
    resultSection.classList.add('hidden');
    
    // Clear custom mode inputs
    if (customMode.classList.contains('active')) {
        document.getElementById('subject').value = '';
        document.getElementById('action').value = '';
        document.getElementById('environment').value = '';
        document.getElementById('style').value = '';
        document.getElementById('camera').value = '';
        document.getElementById('optional').value = '';
    }
    
    // Reset viral mode
    if (viralMode.classList.contains('active')) {
        document.getElementById('video-type').value = '';
        document.getElementById('aspect-ratio').value = '9:16';
    }
});

// Toast Notification
function showToast(message) {
    // Remove existing toast if any
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }
    
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'toastSlide 0.3s ease reverse';
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 2000);
}

// Allow Enter key to generate in custom mode
document.querySelectorAll('#custom-mode input').forEach(input => {
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            generateCustomBtn.click();
        }
    });
});


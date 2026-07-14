// ===== VARIABEL GLOBAL =====
let currentCalculation = null;
let savedConfigurations = JSON.parse(localStorage.getItem('rollerConfigs')) || [];

// ===== INISIALISASI =====
document.addEventListener('DOMContentLoaded', function() {
    initTabs();
    loadSavedConfigurations();
});

// ===== TAB NAVIGATION =====
function initTabs() {
    const navBtns = document.querySelectorAll('.nav-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    navBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabName = this.getAttribute('data-tab');
            
            // Remove active class from all
            navBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(tab => tab.classList.remove('active'));
            
            // Add active to clicked
            this.classList.add('active');
            document.getElementById(tabName).classList.add('active');
        });
    });
}

// ===== KALKULASI PERFORMA =====
function calculatePerformance() {
    const rollerWeight = parseFloat(document.getElementById('rollerWeight').value);
    const engineCC = parseFloat(document.getElementById('engineCC').value);
    const rpmLimit = parseFloat(document.getElementById('rpmLimit').value);
    const variatorDiameter = parseFloat(document.getElementById('variatorDiameter').value);

    // Validasi input
    if (!rollerWeight || rollerWeight <= 0) {
        alert('⚠️ Masukkan berat roller yang valid!');
        return;
    }

    // Base ADV 160 specs
    const baseCC = 160;
    const totalCC = baseCC + engineCC;
    const basePower = 9.7; // HP
    const adjustedPower = basePower * (totalCC / baseCC);

    // Hitung gear ratio berdasarkan roller weight
    // Roller lebih ringan = gear ratio lebih tinggi (akselerasi lebih responsif)
    // Roller lebih berat = gear ratio lebih rendah (kecepatan max lebih tinggi)
    const baseGearRatio = 3.2; // ADV 160 standar
    const gearRatioAdjustment = (6.0 - rollerWeight) * 0.15; // Adjustment factor
    const gearRatio = baseGearRatio + gearRatioAdjustment;

    // Hitung akselerasi (0-60 km/h)
    const baseAcceleration = 6.8; // detik
    const accelerationImprovement = (7.5 - rollerWeight) * 0.3; // Semakin ringan, semakin cepat
    const acceleration = Math.max(4.5, baseAcceleration - accelerationImprovement).toFixed(2);

    // Hitung kecepatan maksimal
    const wheelDiameter = 0.52; // meter (13 inch)
    const wheelCircumference = Math.PI * wheelDiameter;
    const wheelRPMPerEngineRPM = 1 / gearRatio;
    const maxSpeedKmh = ((rpmLimit * wheelRPMPerEngineRPM * wheelCircumference * 60) / 1000).toFixed(1);

    // Hitung respons gas berdasarkan weight roller
    let gasResponse = 'Lambat';
    let gasResponseScore = 0;
    
    if (rollerWeight <= 5.5) {
        gasResponse = '🚀 Sangat Responsif';
        gasResponseScore = 95;
    } else if (rollerWeight <= 6.5) {
        gasResponse = '⚡ Responsif';
        gasResponseScore = 80;
    } else if (rollerWeight <= 7.5) {
        gasResponse = '💪 Bertenaga';
        gasResponseScore = 70;
    } else if (rollerWeight <= 8.5) {
        gasResponse = '🔥 Sangat Bertenaga';
        gasResponseScore = 65;
    } else {
        gasResponse = '⚙️ Ekstrem';
        gasResponseScore = 60;
    }

    // Simpan kalkulasi
    currentCalculation = {
        rollerWeight,
        engineCC,
        rpmLimit,
        variatorDiameter,
        totalCC,
        adjustedPower: adjustedPower.toFixed(1),
        gearRatio: gearRatio.toFixed(2),
        acceleration,
        maxSpeed: maxSpeedKmh,
        gasResponse,
        gasResponseScore
    };

    // Tampilkan hasil
    displayResults();
}

// ===== TAMPILKAN HASIL =====
function displayResults() {
    if (!currentCalculation) return;

    const calc = currentCalculation;
    const resultsContainer = document.getElementById('resultsContainer');

    // Update nilai hasil
    document.getElementById('gearRatio').textContent = calc.gearRatio;
    document.getElementById('acceleration').textContent = calc.acceleration + 's';
    document.getElementById('maxSpeed').textContent = calc.maxSpeed + ' km/h';
    document.getElementById('gasResponse').textContent = calc.gasResponse;

    // Generate rekomendasi
    const recommendation = generateRecommendation(calc);
    document.getElementById('recommendation').textContent = recommendation;

    // Tampilkan container
    resultsContainer.classList.remove('results-hidden');
    resultsContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// ===== GENERATE REKOMENDASI =====
function generateRecommendation(calc) {
    let rekomendasi = '';

    if (calc.rollerWeight <= 5.5) {
        rekomendasi = `✅ Setting CITY RIDING: Roller ${calc.rollerWeight}g cocok untuk berkendara di kota dengan akselerasi responsif. Akselerasi 0-60 km/h hanya ${calc.acceleration} detik. Kecepatan maksimal ${calc.maxSpeed} km/h. ⚠️ Konsumsi BBM akan lebih tinggi.`;
    } else if (calc.rollerWeight <= 6.5) {
        rekomendasi = `✅ Setting STANDAR SEIMBANG: Roller ${calc.rollerWeight}g memberikan performa seimbang untuk penggunaan sehari-hari. Akselerasi ${calc.acceleration}s, kecepatan max ${calc.maxSpeed} km/h. Ideal untuk setiap kondisi jalan.`;
    } else if (calc.rollerWeight <= 7.5) {
        rekomendasi = `✅ Setting PERFORMA: Roller ${calc.rollerWeight}g memberikan akselerasi bertenaga ${calc.acceleration}s dengan kecepatan maksimal ${calc.maxSpeed} km/h. Cocok untuk pengendara yang mencari tarikan responsif dan bertenaga. ⚠️ Konsumsi BBM akan meningkat.`;
    } else if (calc.rollerWeight <= 8.5) {
        rekomendasi = `🔥 Setting RACING: Roller ${calc.rollerWeight}g sangat agresif! Akselerasi ${calc.acceleration}s, top speed ${calc.maxSpeed} km/h. Untuk pengguna yang menginginkan performa maksimal. ⚠️ Keausan mesin akan lebih cepat, perawatan intensif diperlukan.`;
    } else {
        rekomendasi = `🏁 Setting BALAP EKSTREM: Roller ${calc.rollerWeight}g untuk performa maksimal! Akselerasi ${calc.acceleration}s, kecepatan ${calc.maxSpeed} km/h. ⚠️ Hanya untuk racing, tidak direkomendasikan untuk penggunaan sehari-hari. Perawatan sangat penting!`;
    }

    if (calc.engineCC > 0) {
        rekomendasi += ` \n\n🔧 Mesin sudah dimodifikasi +${calc.engineCC}cc (Total: ${calc.totalCC}cc). Daya mesin meningkat menjadi ${calc.adjustedPower} HP.`;
    }

    return rekomendasi;
}

// ===== PRESET SETTINGS =====
function applyPreset(preset) {
    const presets = {
        standar: { weight: 6.0, rpm: 8500, cc: 0 },
        performa: { weight: 7.5, rpm: 9500, cc: 0 },
        racing: { weight: 8.5, rpm: 10000, cc: 0 },
        city: { weight: 5.5, rpm: 8000, cc: 0 },
        highway: { weight: 6.5, rpm: 8200, cc: 0 },
        custom: { weight: 6.0, rpm: 9000, cc: 0 }
    };

    const selected = presets[preset];
    if (selected) {
        document.getElementById('rollerWeight').value = selected.weight;
        document.getElementById('rpmLimit').value = selected.rpm;
        document.getElementById('engineCC').value = selected.cc;

        // Auto calculate
        setTimeout(calculatePerformance, 100);

        // Show toast notification
        showToast(`✅ Preset "${preset.toUpperCase()}" diterapkan!`);
    }
}

// ===== SIMPAN KONFIGURASI =====
function saveConfiguration() {
    if (!currentCalculation) {
        alert('⚠️ Lakukan kalkulasi terlebih dahulu!');
        return;
    }

    document.getElementById('configName').value = '';
    document.getElementById('saveModal').classList.remove('hidden');
}

function confirmSave() {
    const configName = document.getElementById('configName').value.trim();
    
    if (!configName) {
        alert('⚠️ Masukkan nama konfigurasi!');
        return;
    }

    const config = {
        id: Date.now(),
        name: configName,
        timestamp: new Date().toLocaleString('id-ID'),
        ...currentCalculation
    };

    savedConfigurations.push(config);
    localStorage.setItem('rollerConfigs', JSON.stringify(savedConfigurations));
    
    closeModal();
    loadSavedConfigurations();
    showToast(`💾 Konfigurasi "${configName}" berhasil disimpan!`);
}

// ===== LOAD KONFIGURASI =====
function loadSavedConfigurations() {
    const savedList = document.getElementById('savedList');
    
    if (savedConfigurations.length === 0) {
        savedList.innerHTML = '<p class="empty-state">Belum ada konfigurasi tersimpan. Hitung performa dan simpan konfigurasi Anda!</p>';
        return;
    }

    savedList.innerHTML = savedConfigurations.map(config => `
        <div class="saved-item">
            <div class="saved-item-info">
                <h4>🏍️ ${config.name}</h4>
                <p><strong>Roller:</strong> ${config.rollerWeight}g | <strong>RPM:</strong> ${config.rpmLimit} | <strong>Kecepatan:</strong> ${config.maxSpeed} km/h</p>
                <p><small>${config.timestamp}</small></p>
            </div>
            <div class="saved-item-buttons">
                <button class="btn-load" onclick="loadConfig(${config.id})">📂 Muat</button>
                <button class="btn-delete" onclick="deleteConfig(${config.id})">🗑️ Hapus</button>
            </div>
        </div>
    `).join('');
}

function loadConfig(id) {
    const config = savedConfigurations.find(c => c.id === id);
    if (config) {
        document.getElementById('rollerWeight').value = config.rollerWeight;
        document.getElementById('rpmLimit').value = config.rpmLimit;
        document.getElementById('engineCC').value = config.engineCC;
        document.getElementById('variatorDiameter').value = config.variatorDiameter;
        
        currentCalculation = config;
        displayResults();
        
        // Go to calculator tab
        document.querySelectorAll('.nav-btn')[0].click();
        showToast(`📂 Konfigurasi "${config.name}" berhasil dimuat!`);
    }
}

function deleteConfig(id) {
    if (confirm('⚠️ Yakin ingin menghapus konfigurasi ini?')) {
        savedConfigurations = savedConfigurations.filter(c => c.id !== id);
        localStorage.setItem('rollerConfigs', JSON.stringify(savedConfigurations));
        loadSavedConfigurations();
        showToast('🗑️ Konfigurasi berhasil dihapus!');
    }
}

// ===== COMPARE MODAL =====
function showCompareModal() {
    if (!currentCalculation) return;

    const compareContent = document.getElementById('compareContent');
    const calc = currentCalculation;

    // Buat perbandingan dengan preset lain
    const comparisons = [
        { name: 'Standar Bawaan', weight: 6.0, rpm: 8500 },
        { name: 'Performa', weight: 7.5, rpm: 9500 },
        { name: 'City Riding', weight: 5.5, rpm: 8000 },
        { name: 'Setting Saat Ini', weight: calc.rollerWeight, rpm: calc.rpmLimit }
    ];

    const comparisonHTML = comparisons.map(comp => {
        const baseGearRatio = 3.2 + (6.0 - comp.weight) * 0.15;
        const accTime = Math.max(4.5, 6.8 - (7.5 - comp.weight) * 0.3).toFixed(2);
        const wheelDiameter = 0.52;
        const wheelCircumference = Math.PI * wheelDiameter;
        const maxSpd = ((comp.rpm * (1 / baseGearRatio) * wheelCircumference * 60) / 1000).toFixed(1);

        return `
            <div style="padding: 15px; margin: 10px 0; background: #f9f9f9; border-radius: 8px; border-left: 4px solid ${comp.weight === calc.rollerWeight ? '#FF6B35' : '#004E89'};">
                <h5 style="margin: 0 0 10px 0; color: #004E89;">${comp.weight === calc.rollerWeight ? '⭐ ' : ''}${comp.name}</h5>
                <p style="margin: 5px 0;"><strong>Roller:</strong> ${comp.weight}g</p>
                <p style="margin: 5px 0;"><strong>RPM Limit:</strong> ${comp.rpm}</p>
                <p style="margin: 5px 0;"><strong>Gear Ratio:</strong> ${baseGearRatio.toFixed(2)}</p>
                <p style="margin: 5px 0;"><strong>Akselerasi 0-60:</strong> ${accTime}s</p>
                <p style="margin: 5px 0;"><strong>Top Speed:</strong> ${maxSpd} km/h</p>
            </div>
        `;
    }).join('');

    compareContent.innerHTML = comparisonHTML;
    document.getElementById('compareModal').classList.remove('hidden');
}

function closeCompareModal() {
    document.getElementById('compareModal').classList.add('hidden');
}

// ===== MODAL CONTROL =====
function closeModal() {
    document.getElementById('saveModal').classList.add('hidden');
}

// Tutup modal saat klik di luar
window.addEventListener('click', function(event) {
    const saveModal = document.getElementById('saveModal');
    const compareModal = document.getElementById('compareModal');
    
    if (event.target === saveModal) {
        saveModal.classList.add('hidden');
    }
    if (event.target === compareModal) {
        compareModal.classList.add('hidden');
    }
});

// ===== TOAST NOTIFICATION =====
function showToast(message) {
    const toast = document.createElement('div');
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: #004E89;
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        z-index: 999;
        animation: slideUp 0.3s ease-out;
        font-weight: 600;
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideDown 0.3s ease-out';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        const activeTab = document.querySelector('.tab-content.active');
        if (activeTab && activeTab.id === 'calculator') {
            calculatePerformance();
        }
    }
});

// ===== EXPORT DATA (BONUS) =====
function exportData() {
    const dataToExport = {
        exportDate: new Date().toLocaleString('id-ID'),
        currentCalculation: currentCalculation,
        savedConfigurations: savedConfigurations
    };
    
    const jsonString = JSON.stringify(dataToExport, null, 2);
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(jsonString));
    element.setAttribute('download', `roller-tuning-export-${Date.now()}.json`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
}
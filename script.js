// Initialize kharchay array from localStorage or empty array
let kharchay = JSON.parse(localStorage.getItem('kharchay')) || [];

// Form submission handler
document.getElementById('kharchaForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const kharcha = {
        raqam: Number(document.getElementById('raqam').value),
        tafseel: document.getElementById('tafseel').value,
        qism: document.getElementById('qism').value,
        tareekh: new Date().toLocaleDateString('ur')
    };
    
    kharchay.push(kharcha);
    saveToLocalStorage();
    updateDisplay();
    this.reset();
});

// Save to localStorage
function saveToLocalStorage() {
    localStorage.setItem('kharchay', JSON.stringify(kharchay));
}

// Update display
function updateDisplay() {
    const kharchayList = document.getElementById('kharchayList');
    const totalKharcha = document.getElementById('totalKharcha');
    
    // Clear current list
    kharchayList.innerHTML = '';
    
    // Calculate total
    const total = kharchay.reduce((sum, k) => sum + k.raqam, 0);
    totalKharcha.textContent = total.toLocaleString('ur');
    
    // Display each kharcha
    kharchay.forEach((k, index) => {
        const div = document.createElement('div');
        div.className = 'record-item';
        div.innerHTML = `
            <span>${k.tareekh}</span>
            <span>${k.tafseel}</span>
            <span>${k.qism}</span>
            <span>${k.raqam} روپے</span>
            <button class="delete-btn" onclick="deleteKharcha(${index})">حذف کریں</button>
        `;
        kharchayList.appendChild(div);
    });
}

// Delete kharcha
function deleteKharcha(index) {
    kharchay.splice(index, 1);
    saveToLocalStorage();
    updateDisplay();
}

// Initial display
updateDisplay(); 
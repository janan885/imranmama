let qarzList = JSON.parse(localStorage.getItem('qarzList')) || [];

document.getElementById('qarzForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const qarz = {
        raqam: Number(document.getElementById('qarzRaqam').value),
        name: document.getElementById('qarzName').value,
        type: document.getElementById('qarzType').value,
        wapsiDate: document.getElementById('wapsiDate').value,
        tareekh: new Date().toLocaleDateString('ur'),
        status: 'باقی'
    };
    
    qarzList.push(qarz);
    saveQarzToLocalStorage();
    updateQarzDisplay();
    this.reset();
});

function saveQarzToLocalStorage() {
    localStorage.setItem('qarzList', JSON.stringify(qarzList));
}

function updateQarzDisplay() {
    const qarzListDiv = document.getElementById('qarzList');
    const totalQarzAmount = document.getElementById('totalQarzAmount');
    
    qarzListDiv.innerHTML = '';
    
    let totalLiya = 0;
    let totalDiya = 0;
    
    qarzList.forEach((q, index) => {
        if (q.type === 'لیا') {
            totalLiya += q.raqam;
        } else {
            totalDiya += q.raqam;
        }
        
        const div = document.createElement('div');
        div.className = 'record-item';
        div.innerHTML = `
            <span>${q.tareekh}</span>
            <span>${q.name}</span>
            <span>${q.raqam} روپے</span>
            <span>${q.type}</span>
            <span>${q.status}</span>
            <button class="status-btn" onclick="toggleQarzStatus(${index})">
                ${q.status === 'باقی' ? 'ادا کر دیا' : 'باقی'}
            </button>
            <button class="delete-btn" onclick="deleteQarz(${index})">حذف کریں</button>
        `;
        qarzListDiv.appendChild(div);
    });
    
    totalQarzAmount.textContent = `لیا: ${totalLiya} | دیا: ${totalDiya}`;
}

function toggleQarzStatus(index) {
    qarzList[index].status = qarzList[index].status === 'باقی' ? 'ادا کر دیا' : 'باقی';
    saveQarzToLocalStorage();
    updateQarzDisplay();
}

function deleteQarz(index) {
    qarzList.splice(index, 1);
    saveQarzToLocalStorage();
    updateQarzDisplay();
}

updateQarzDisplay(); 
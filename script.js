let reports = JSON.parse(localStorage.getItem('jamiiReports')) || [];

function renderReports() {
    const list = document.getElementById('reportsList');
    const count = document.getElementById('reportCount');
    list.innerHTML = '';

    reports.forEach((report, index) => {
        const li = document.createElement('li');
        li.className = report.category;
        li.innerHTML = `
            <span><strong>${report.category.toUpperCase()}:</strong> ${report.location} – ${report.description.substring(0, 60)}${report.description.length > 60 ? '...' : ''}</span>
            <button class="delete-btn" data-index="${index}">Futa</button>
        `;
        list.appendChild(li);
    });

    count.textContent = reports.length;

    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', e => {
            const idx = e.target.dataset.index;
            reports.splice(idx, 1);
            localStorage.setItem('jamiiReports', JSON.stringify(reports));
            renderReports();
        });
    });
}

document.getElementById('getLocationBtn').addEventListener('click', () => {
    const status = document.getElementById('locationStatus');
    status.textContent = 'Inapata location...';

    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            pos => {
                const lat = pos.coords.latitude.toFixed(6);
                const lng = pos.coords.longitude.toFixed(6);
                document.getElementById('locationInput').value = `Lat: ${lat}, Lng: ${lng} (GPS)`;
                status.textContent = 'Location imepatikana!';
            },
            err => {
                status.textContent = 'Tatizo: ' + err.message;
                alert('Location haikupatikana. Andika manual.');
            },
            { enableHighAccuracy: true, timeout: 8000 }
        );
    } else {
        alert('Browser haitumii GPS.');
    }
});

document.getElementById('reportForm').addEventListener('submit', e => {
    e.preventDefault();

    const centerPhone = document.getElementById('centerPhone').value.trim();

    if (!centerPhone || centerPhone.length < 9) {
        alert('Weka namba sahihi ya center (k.m. 0756649283).');
        return;
    }

    const newReport = {
        category: document.getElementById('category').value,
        description: document.getElementById('description').value.trim(),
        location: document.getElementById('locationInput').value.trim() || 'Eneo Halisi',
        timestamp: Date.now()
    };

    reports.push(newReport);
    localStorage.setItem('jamiiReports', JSON.stringify(reports));

    renderReports();
    e.target.reset();
    document.getElementById('locationStatus').textContent = '';

    // Demo SMS ujumbe unaoenda kwa namba yako
    const smsUjumbe = `RIPOTI MPYA JAMIIALERT TZ
Aina: ${newReport.category.toUpperCase()}
Eneo: ${newReport.location}
Maelezo: ${newReport.description}
Muda: ${new Date(newReport.timestamp).toLocaleString('sw-TZ')}

Tafadhali angalia haraka!`;

    alert(`Ripoti imehifadhiwa!\n\nSMS ingetumwa kwa:\n${centerPhone}\n\nUjumbe:\n${smsUjumbe}\n\n()`);
});

document.getElementById('clearAllBtn').addEventListener('click', () => {
    if (confirm('Futa ripoti zote?')) {
        reports = [];
        localStorage.removeItem('jamiiReports');
        renderReports();
    }
});

renderReports();
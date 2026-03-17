const form = document.getElementById('sampleForm');
const tableBody = document.querySelector('#recordTable tbody');

// Load data on start
let records = JSON.parse(localStorage.getItem('samples')) || [];

function renderTable() {
    tableBody.innerHTML = '';
    records.forEach((res, index) => {
        let row = `<tr>
            <td>${res.id}</td>
            <td>${res.date}</td>
            <td>${res.supplier}</td>
            <td>${res.ingredient}</td>
            <td>${res.lorryNumber}</td>
            <td><button onclick="printLabel(${index})">Print Label</button></td>
        </tr>`;
        tableBody.innerHTML += row;
    });
}

form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Auto-increment ID logic
    const nextId = records.length > 0 ? records[records.length - 1].id + 1 : 1001;

    const newRecord = {
        id: nextId,
        date: new Date().toLocaleDateString(),
        supplier: document.getElementById('supplier').value,
        ingredient: document.getElementById('ingredient').value,
        samplingDate: document.getElementById('samplingDate').value,
        lorryNumber: document.getElementById('lorryNumber').value,
        moisture: document.getElementById('moisture').value,
        remark: document.getElementById('remark').value
    };

    records.push(newRecord);
    localStorage.setItem('samples', JSON.stringify(records));
    form.reset();
    renderTable();
});

function printLabel(index) {
    const item = records[index];
    document.getElementById('lblId').innerText = item.id;
    document.getElementById('lblDate').innerText = item.date;
    document.getElementById('lblLorry').innerText = item.lorryNumber;

    const printContents = document.getElementById('labelContent').innerHTML;
    const originalContents = document.body.innerHTML;

    document.body.innerHTML = printContents;
    window.print();
    document.body.innerHTML = originalContents;
    location.reload(); // To restore event listeners
}

renderTable();
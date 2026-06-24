const incomeCtx = document.getElementById('incomeChart');

new Chart(incomeCtx, {
    type: 'bar',
    data: {
        labels: [
            'Jan',
            'Feb',
            'Mar',
            'Apr',
            'Mei',
            'Jun'
        ],
        datasets: [{
            label: 'Pemasukan',
            data: [
                500000,
                650000,
                800000,
                700000,
                900000,
                1000000
            ]
        }]
    }
});

const expenseCtx = document.getElementById('expenseChart');

new Chart(expenseCtx, {
    type: 'line',
    data: {
        labels: [
            'Jan',
            'Feb',
            'Mar',
            'Apr',
            'Mei',
            'Jun'
        ],
        datasets: [{
            label: 'Pengeluaran',
            data: [
                100000,
                200000,
                150000,
                250000,
                300000,
                350000
            ]
        }]
    }
});
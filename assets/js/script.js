function calculateReturns(principal, rate, years) {
    return principal * Math.pow(1 + rate, years);
}

function updateCalculation(tariffId, years) {
    const slider = document.getElementById(`amount-${tariffId}`);
    const display = document.getElementById(`amount-display-${tariffId}`);
    const returnsDisplay = document.getElementById(`returns-${tariffId}`);

    const principal = slider.value;
    const rate = 0.15; // 15% годовых
    const finalAmount = calculateReturns(principal, rate, years);

    display.textContent = `$${principal}`;
    returnsDisplay.textContent = `$${finalAmount.toFixed(2)}`;
}

// Инициализация для каждой страницы тарифа
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('amount-tariff1')) {
        updateCalculation('tariff1', 5);
        document.getElementById('amount-tariff1').addEventListener('input', () => updateCalculation('tariff1', 5));
    }
    if (document.getElementById('amount-tariff2')) {
        updateCalculation('tariff2', 10);
        document.getElementById('amount-tariff2').addEventListener('input', () => updateCalculation('tariff2', 10));
    }
    if (document.getElementById('amount-tariff3')) {
        updateCalculation('tariff3', 15);
        document.getElementById('amount-tariff3').addEventListener('input', () => updateCalculation('tariff3', 15));
    }
});
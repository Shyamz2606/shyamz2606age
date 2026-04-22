document.addEventListener('DOMContentLoaded', function() {
    const dobInput = document.getElementById('dob');
    const calculateBtn = document.getElementById('calculate');
    const errorDiv = document.getElementById('error');
    const resultDiv = document.getElementById('result');
    const yearsSpan = document.getElementById('years');
    const monthsSpan = document.getElementById('months');
    const daysSpan = document.getElementById('days');

    function hideError() {
        errorDiv.classList.add('hidden');
    }

    function showError(message) {
        errorDiv.textContent = message;
        errorDiv.classList.remove('hidden');
        resultDiv.classList.add('hidden');
    }

    function calculateAge(birthDate) {
        const today = new Date();
        let years = today.getFullYear() - birthDate.getFullYear();
        let months = today.getMonth() - birthDate.getMonth();
        let days = today.getDate() - birthDate.getDate();

        // Adjust if birthday hasn't occurred this year
        if (months < 0 || (months === 0 && days < 0)) {
            years--;
            months += 12;
        }

        // Adjust days if negative
        if (days < 0) {
            const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
            days += lastMonth.getDate();
            months--;
        }

        // Adjust months if negative
        if (months < 0) {
            months += 12;
            years--;
        }

        return { years, months, days };
    }

    function validateDate(dobStr) {
        const dob = new Date(dobStr);
        const today = new Date();

        if (isNaN(dob.getTime())) {
            return 'Please enter a valid date.';
        }

        if (dob > today) {
            return 'Date of birth cannot be in the future.';
        }

        if (today.getFullYear() - dob.getFullYear() > 150) {
            return 'Age seems too high. Please check the date.';
        }

        return null;
    }

    function updateResult(years, months, days) {
        yearsSpan.textContent = years;
        monthsSpan.textContent = months;
        daysSpan.textContent = days;
        resultDiv.classList.remove('hidden');
    }

    // Real-time calculation on input change
    dobInput.addEventListener('change', function() {
        hideError();
        const dobStr = this.value;
        if (!dobStr) return;

        const validationError = validateDate(dobStr);
        if (validationError) {
            showError(validationError);
            return;
        }

        const dob = new Date(dobStr);
        const age = calculateAge(dob);
        updateResult(age.years, age.months, age.days);
    });

    // Button click (also triggers real-time)
    calculateBtn.addEventListener('click', function(e) {
        e.preventDefault();
        const dobStr = dobInput.value;
        if (!dobStr) {
            showError('Please select your date of birth.');
            return;
        }

        const validationError = validateDate(dobStr);
        if (validationError) {
            showError(validationError);
            return;
        }

        const dob = new Date(dobStr);
        const age = calculateAge(dob);
        updateResult(age.years, age.months, age.days);
    });
});

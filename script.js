console.log("MoneyMath JavaScript is connected!");

// =========================================
// MONEY MATH - CALCULATION HISTORY SYSTEM
// =========================================

const historySettings = {
    ci: {
        section: "compound-history-section",
        storage: "moneymath_ci_history"
    },
    si: {
        section: "simple-interest-history-section",
        storage: "moneymath_si_history"
    },
    comparison: {
        section: "comparison-history-section",
        storage: "moneymath_comparison_history"
    },
    sip: {
        section: "sip-history-section",
        storage: "moneymath_sip_history"
    },
    emi: {
        section: "emi-history-section",
        storage: "moneymath_emi_history"
    },
    inflation: {
        section: "inflation-history-section",
        storage: "moneymath_inflation_history"
    },
    roi: {
        section: "roi-history-section",
        storage: "moneymath_roi_history"
    },
    budget: {
        section: "budget-history-section",
        storage: "moneymath_budget_history"
    },
    growth: {
        section: "growth-history-section",
        storage: "moneymath_growth_history"
    }
};


// Save a calculation
function saveHistory(type, inputs, results) {

    const settings = historySettings[type];

    if (!settings) return;

    let history = [];

    try {
        history = JSON.parse(
            localStorage.getItem(settings.storage)
        ) || [];
    } catch (error) {
        history = [];
    }

    history.unshift({
        date: new Date().toLocaleString("en-IN"),
        inputs: inputs,
        results: results
    });

    localStorage.setItem(
        settings.storage,
        JSON.stringify(history)
    );

    loadHistory(type);
}


// Display saved calculations
function loadHistory(type) {

    const settings = historySettings[type];

    if (!settings) return;

    const section = document.getElementById(settings.section);

    if (!section) return;

    const list = section.querySelector(".history-list");

    if (!list) return;

    let history = [];

    try {
        history = JSON.parse(
            localStorage.getItem(settings.storage)
        ) || [];
    } catch (error) {
        history = [];
    }

    if (history.length === 0) {
        list.innerHTML =
            '<p class="empty-history">Your previous calculations will appear here.</p>';
        return;
    }

    list.innerHTML = "";

    history.forEach(function(item) {

        const card = document.createElement("div");
        card.className = "history-item";

        const heading = document.createElement("h4");
        heading.textContent = "Calculation";

        const date = document.createElement("p");
        date.className = "history-date";
        date.textContent = item.date;

        const details = document.createElement("p");
        details.textContent =
            "Inputs: " + JSON.stringify(item.inputs);

        const result = document.createElement("p");
        result.textContent =
            "Results: " + JSON.stringify(item.results);

        card.appendChild(heading);
        card.appendChild(date);
        card.appendChild(details);
        card.appendChild(result);

        list.appendChild(card);
    });
}


// Clear only the selected calculator's history
function clearHistory(type) {

    const settings = historySettings[type];

    if (!settings) return;

    if (!confirm("Are you sure you want to clear this calculation history?")) {
        return;
    }

    localStorage.removeItem(settings.storage);

    loadHistory(type);
}


// Reset a calculator when it opens
function resetCalculator(formId, resultIds, chartId) {

    const form = document.getElementById(formId);

    if (form) {
        form.reset();
    }

    resultIds.forEach(function(id) {

        const element = document.getElementById(id);

        if (element) {
            element.textContent = "₹0";
        }
    });

    if (chartId) {

        const chart = document.getElementById(chartId);

        if (chart) {
            const context = chart.getContext("2d");
            context.clearRect(0, 0, chart.width, chart.height);
        }
    }
}

const compoundForm = document.getElementById("compound-interest-form");

compoundForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get values from the input fields
    const principal = Number(document.getElementById("principal").value);
    const rate = Number(document.getElementById("rate").value) / 100;
    const time = Number(document.getElementById("time").value);
    const frequency = Number(document.getElementById("frequency").value);

    // Validate user inputs
if (principal <= 0 || rate < 0 || time <= 0 || frequency <= 0) {
    alert("Please enter valid investment details.");
    return;
}
    // Calculate compound interest
    const futureValue = principal * Math.pow(
        1 + rate / frequency,
        frequency * time
    );

    const interest = futureValue - principal;

    // Format results in Indian Rupees
    const formatter = new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2
    });

    // Display results
    document.getElementById("future-value").textContent =
        formatter.format(futureValue);

    document.getElementById("interest-earned").textContent =
        formatter.format(interest);

    saveHistory("ci", {
    principal: principal,
    rate: rate * 100,
    time: time,
    frequency: frequency
}, {
    futureValue: formatter.format(futureValue),
    interestEarned: formatter.format(interest)
});

// Update Financial Summary
document.getElementById("total-invested-value").textContent =
    formatter.format(principal);

document.getElementById("estimated-returns-value").textContent =
    formatter.format(interest);

document.getElementById("future-value-summary").textContent =
    formatter.format(futureValue);
});
function openCompoundCalculator() {
    document.getElementById("dashboard-content").style.display = "none";
    document.getElementById("compound-interest-view").style.display = "block";
}


function showDashboard() {

    // Hide all calculator windows
    document.querySelectorAll(".calculator-view").forEach(function(view) {
        view.style.display = "none";
    });

    // Restore the dashboard
    document.getElementById("dashboard-content").style.display = "block";

    // Restore all nine calculator modules
    const modulesSection = document.querySelector(".modules-section");

    if (modulesSection) {
        modulesSection.style.display = "block";
    }
}


function openSimpleInterestCalculator() {
    document.getElementById("dashboard-content").style.display = "none";
    document.getElementById("simple-interest-view").style.display = "block";
}

const simpleInterestForm = document.getElementById("simple-interest-form");

simpleInterestForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get input values
    const principal = Number(document.getElementById("si-principal").value);
    const rate = Number(document.getElementById("si-rate").value);
    const time = Number(document.getElementById("si-time").value);

    // Validate inputs
    if (principal <= 0 || rate < 0 || time <= 0) {
        alert("Please enter valid investment details.");
        return;
    }

    // Calculate Simple Interest
    const interest = (principal * rate * time) / 100;
    const totalAmount = principal + interest;

    // Format results in Indian Rupees
    const formatter = new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2
    });

    // Display results
    document.getElementById("si-interest").textContent =
        formatter.format(interest);

    document.getElementById("si-total").textContent =
        formatter.format(totalAmount);
        saveHistory("si", {
    principal: principal,
    rate: rate,
    time: time
}, {
    interest: formatter.format(interest),
    totalAmount: formatter.format(totalAmount)
});

});

function openComparisonCalculator() {
    document.querySelectorAll(".calculator-view").forEach(function(view) {
        view.style.display = "none";
    });

    document.getElementById("dashboard-content").style.display = "none";
    document.getElementById("ci-vs-si-view").style.display = "block";
}

// =========================================
// CI vs SI COMPARISON CALCULATOR
// =========================================

const comparisonForm = document.getElementById("comparison-form");

comparisonForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get input values
    const principal = Number(document.getElementById("compare-principal").value);
    const rate = Number(document.getElementById("compare-rate").value);
    const time = Number(document.getElementById("compare-time").value);
    const frequency = Number(document.getElementById("compare-frequency").value);

    // Validate inputs
    if (principal <= 0 || rate < 0 || time <= 0 || frequency <= 0) {
        alert("Please enter valid comparison details.");
        return;
    }

    // Calculate Simple Interest
    const simpleInterest = (principal * rate * time) / 100;

    // Calculate Compound Interest
    const compoundFutureValue = principal * Math.pow(
        1 + (rate / 100) / frequency,
        frequency * time
    );

    const compoundInterest = compoundFutureValue - principal;

    // Calculate total amounts
    const simpleTotal = principal + simpleInterest;
    const compoundTotal = compoundFutureValue;

    // Calculate difference
    const difference = compoundInterest - simpleInterest;

    // Currency formatter
    const formatter = new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2
    });

    // Display results
    document.getElementById("compare-si").textContent =
        formatter.format(simpleInterest);

    document.getElementById("compare-ci").textContent =
        formatter.format(compoundInterest);

    document.getElementById("compare-si-total").textContent =
        formatter.format(simpleTotal);

    document.getElementById("compare-ci-total").textContent =
        formatter.format(compoundTotal);

    document.getElementById("compare-difference").textContent =
        formatter.format(difference);
    
        saveHistory("comparison", {
    principal: principal,
    rate: rate,
    time: time,
    frequency: frequency
}, {
    simpleInterest: formatter.format(simpleInterest),
    compoundInterest: formatter.format(compoundInterest),
    difference: formatter.format(difference)
});
});


 // =========================================
 // SIP CALCULATOR
 // =========================================

const sipForm = document.getElementById("sip-form");

if (sipForm) {

    console.log("SIP form connected successfully!");

    sipForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const monthlyInvestment = Number(
            document.getElementById("sip-monthly").value
        );

        const annualRate = Number(
            document.getElementById("sip-rate").value
        );

        const years = Number(
            document.getElementById("sip-time").value
        );

        if (monthlyInvestment <= 0 || annualRate < 0 || years <= 0) {
            alert("Please enter valid SIP details.");
            return;
        }

        const months = years * 12;
        const monthlyRate = annualRate / 1200;
        const totalInvested = monthlyInvestment * months;

        let futureValue;

        if (monthlyRate === 0) {
            futureValue = totalInvested;
        } else {
            futureValue = monthlyInvestment *
                ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate);
        }

        const estimatedReturns = futureValue - totalInvested;

        const formatter = new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 2
        });

        document.getElementById("sip-invested").textContent =
            formatter.format(totalInvested);

        document.getElementById("sip-returns").textContent =
            formatter.format(estimatedReturns);

        document.getElementById("sip-future-value").textContent =
            formatter.format(futureValue);

            saveHistory("sip", {
    monthlyInvestment: monthlyInvestment,
    annualRate: annualRate,
    years: years
}, {
    totalInvested: formatter.format(totalInvested),
    estimatedReturns: formatter.format(estimatedReturns),
    futureValue: formatter.format(futureValue)
});
    });

} else {
    console.error("SIP form not found! Check the HTML ID.");
}
// =========================================
// OPEN SIP CALCULATOR
// =========================================


window.openSIPCalculator = function() {

    document.getElementById("dashboard-content").style.display = "none";

    // Hide the dashboard calculator cards
    document.querySelector(".modules-section").style.display = "none";

    // Hide all calculator windows
    document.querySelectorAll(".calculator-view").forEach(function(view) {
        view.style.display = "none";
    });

    // Show only SIP calculator
    document.getElementById("sip-calculator-view").style.display = "block";
};

 // =========================================
 // LOAN EMI CALCULATOR
 // =========================================

const emiForm = document.getElementById("emi-form");

if (emiForm) {

    console.log("Loan EMI form connected successfully!");

    emiForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Get input values
        const principal = Number(
            document.getElementById("emi-principal").value
        );

        const annualRate = Number(
            document.getElementById("emi-rate").value
        );

        const years = Number(
            document.getElementById("emi-time").value
        );

        // Validate inputs
        if (principal <= 0 || annualRate < 0 || years <= 0) {
            alert("Please enter valid loan details.");
            return;
        }

        // Convert annual values into monthly values
        const monthlyRate = annualRate / 1200;
        const months = years * 12;

        // Calculate monthly EMI
        let monthlyEMI;

        if (monthlyRate === 0) {
            monthlyEMI = principal / months;
        } else {
            monthlyEMI = principal * monthlyRate *
                Math.pow(1 + monthlyRate, months) /
                (Math.pow(1 + monthlyRate, months) - 1);
        }

        // Calculate total repayment and interest
        const totalRepayment = monthlyEMI * months;
        const totalInterest = totalRepayment - principal;

        // Currency formatter
        const formatter = new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 2
        });

        // Display results
        document.getElementById("emi-monthly").textContent =
            formatter.format(monthlyEMI);

        document.getElementById("emi-interest").textContent =
            formatter.format(totalInterest);

        document.getElementById("emi-total").textContent =
            formatter.format(totalRepayment);

           saveHistory("emi", {
    principal: principal,
    annualRate: annualRate,
    years: years
}, {
    monthlyEMI: formatter.format(monthlyEMI),
    totalInterest: formatter.format(totalInterest),
    totalRepayment: formatter.format(totalRepayment)
}); 

    });

}


window.openLoanEMICalculator = function() {

    document.getElementById("dashboard-content").style.display = "none";

    document.querySelectorAll(".calculator-view").forEach(function(view) {
        view.style.display = "none";
    });

    document.getElementById("loan-emi-view").style.display = "block";
};


 // =========================================
 // INFLATION CALCULATOR
 // =========================================

const inflationForm = document.getElementById("inflation-form");

if (inflationForm) {

    console.log("Inflation calculator connected successfully!");

    inflationForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Get input values
        const amount = Number(
            document.getElementById("inflation-amount").value
        );

        const annualRate = Number(
            document.getElementById("inflation-rate").value
        );

        const years = Number(
            document.getElementById("inflation-time").value
        );

        // Validate inputs
        if (amount <= 0 || annualRate < 0 || years <= 0) {
            alert("Please enter valid inflation details.");
            return;
        }

        // Convert percentage into decimal
        const rate = annualRate / 100;

        // Calculate future cost
        const futureCost = amount * Math.pow(1 + rate, years);

        // Calculate purchasing power
        const purchasingPower = amount / Math.pow(1 + rate, years);

        // Calculate loss in purchasing power
        const valueLost = amount - purchasingPower;

        // Currency formatter
        const formatter = new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 2
        });

        // Display results
        document.getElementById("inflation-future").textContent =
            formatter.format(futureCost);

        document.getElementById("inflation-purchasing-power").textContent =
            formatter.format(purchasingPower);

        document.getElementById("inflation-value-lost").textContent =
            formatter.format(valueLost);

           saveHistory("inflation", {
    amount: amount,
    annualRate: annualRate,
    years: years
}, {
    futureCost: formatter.format(futureCost),
    purchasingPower: formatter.format(purchasingPower),
    valueLost: formatter.format(valueLost)
}); 

    });

}


window.openInflationCalculator = function() {

    document.getElementById("dashboard-content").style.display = "none";

    document.querySelectorAll(".calculator-view").forEach(function(view) {
        view.style.display = "none";
    });

    document.getElementById("inflation-calculator-view").style.display = "block";
};


 // =========================================
 // ROI CALCULATOR
 // =========================================

const roiFormNew = document.getElementById("roi-form");

if (roiFormNew) {

    console.log("ROI calculator connected successfully!");

    roiFormNew.addEventListener("submit", function(event) {

        event.preventDefault();

        const investment = Number(document.getElementById("roi-investment").value);
        const finalValue = Number(document.getElementById("roi-final-value").value);

        if (investment <= 0 || finalValue < 0) {
            alert("Please enter valid investment details.");
            return;
        }

        const profit = finalValue - investment;
        const roiPercentage = (profit / investment) * 100;

        const formatter = new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 2
        });

        let status;

        if (profit > 0) {
            status = "Profit";
        } else if (profit < 0) {
            status = "Loss";
        } else {
            status = "Break-even";
        }

        document.getElementById("roi-profit").textContent = formatter.format(profit);
        document.getElementById("roi-percentage").textContent = roiPercentage.toFixed(2) + "%";
        document.getElementById("roi-status").textContent = status;

        saveHistory("roi", {
    investment: investment,
    finalValue: finalValue
}, {
    profit: formatter.format(profit),
    roiPercentage: roiPercentage.toFixed(2) + "%",
    status: status
});

    });

}


// =========================================
// OPEN ROI CALCULATOR
// =========================================

window.openROICalculator = function() {

    document.getElementById("dashboard-content").style.display = "none";

    document.querySelectorAll(".calculator-view").forEach(function(view) {
        view.style.display = "none";
    });

    document.getElementById("roi-calculator-view").style.display = "block";
};
// =========================================
// OPEN BUDGET CALCULATOR
// =========================================

window.openBudgetCalculator = function() {
    document.getElementById("dashboard-content").style.display = "none";

    document.querySelectorAll(".calculator-view").forEach(function(view) {
        view.style.display = "none";
    });

    document.getElementById("budget-calculator-view").style.display = "block";
};

// =========================================
// BUDGET CALCULATOR
// =========================================

const budgetForm = document.getElementById("budget-form");

if (budgetForm) {

    budgetForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Get monthly income
        const income = Number(
            document.getElementById("budget-income").value
        );

        // Get all monthly expenses
        const rent = Number(document.getElementById("budget-rent").value) || 0;
        const groceries = Number(document.getElementById("budget-groceries").value) || 0;
        const utilities = Number(document.getElementById("budget-utilities").value) || 0;
        const internet = Number(document.getElementById("budget-internet").value) || 0;
        const transport = Number(document.getElementById("budget-transport").value) || 0;
        const education = Number(document.getElementById("budget-education").value) || 0;
        const healthcare = Number(document.getElementById("budget-healthcare").value) || 0;
        const shopping = Number(document.getElementById("budget-shopping").value) || 0;
        const entertainment = Number(document.getElementById("budget-entertainment").value) || 0;
        const other = Number(document.getElementById("budget-other").value) || 0;

        // Calculate total expenses
        const totalExpenses =
            rent +
            groceries +
            utilities +
            internet +
            transport +
            education +
            healthcare +
            shopping +
            entertainment +
            other;

        // Calculate remaining balance
        const balance = income - totalExpenses;

        // Calculate savings percentage
        const savingsPercentage = income > 0
            ? (balance / income) * 100
            : 0;

        // Format amounts in Indian Rupees
        const formatCurrency = (amount) => {
            return "₹" + amount.toLocaleString("en-IN", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            });
        };

        // Display results
        document.getElementById("budget-total-income").textContent =
            formatCurrency(income);

        document.getElementById("budget-total-expenses").textContent =
            formatCurrency(totalExpenses);

        document.getElementById("budget-balance").textContent =
            formatCurrency(balance);

        document.getElementById("budget-savings").textContent =
            savingsPercentage.toFixed(2) + "%";

        console.log("Budget calculated successfully!");

        saveHistory("budget", {
    income: income,
    rent: rent,
    groceries: groceries,
    utilities: utilities,
    internet: internet,
    transport: transport,
    education: education,
    healthcare: healthcare,
    shopping: shopping,
    entertainment: entertainment,
    other: other
}, {
    totalIncome: formatCurrency(income),
    totalExpenses: formatCurrency(totalExpenses),
    balance: formatCurrency(balance),
    savingsPercentage: savingsPercentage.toFixed(2) + "%"
});

    });

}

// =========================================
// GROWTH VISUALIZER
// =========================================

// Open Growth Visualizer

window.openGrowthVisualizer = function() {
    document.getElementById("dashboard-content").style.display = "none";

    document.querySelectorAll(".calculator-view").forEach(function(view) {
        view.style.display = "none";
    });

    console.log("Opening Growth Visualizer...");

    document.getElementById("growth-visualizer-view").style.display = "block";
};window.openGrowthVisualizer = function() {
    document.getElementById("dashboard-content").style.display = "none";

    document.querySelectorAll(".calculator-view").forEach(function(view) {
        view.style.display = "none";
    });

    console.log("Opening Growth Visualizer...");

    document.getElementById("growth-visualizer-view").style.display = "block";
};window.openGrowthVisualizer = function() {
    document.getElementById("dashboard-content").style.display = "none";

    document.querySelectorAll(".calculator-view").forEach(function(view) {
        view.style.display = "none";
    });

    console.log("Opening Growth Visualizer...");

    document.getElementById("growth-visualizer-view").style.display = "block";
};window.openGrowthVisualizer = function() {
    document.getElementById("dashboard-content").style.display = "none";

    document.querySelectorAll(".calculator-view").forEach(function(view) {
        view.style.display = "none";
    });

    console.log("Opening Growth Visualizer...");

    document.getElementById("growth-visualizer-view").style.display = "block";
};


// Growth Calculator
const growthForm = document.getElementById("growth-form");

if (growthForm) {

    growthForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Get input values
        const principal = Number(document.getElementById("growth-principal").value);
        const rate = Number(document.getElementById("growth-rate").value) / 100;
        const years = Number(document.getElementById("growth-time").value);
        const frequency = Number(document.getElementById("growth-frequency").value);

        // Calculate investment growth
        const calculateValue = function(time) {
            return principal * Math.pow(
                1 + rate / frequency,
                frequency * time
            );
        };

        const futureValue = calculateValue(years);
        const returns = futureValue - principal;

        // Format currency
        const formatCurrency = function(amount) {
            return "₹" + amount.toLocaleString("en-IN", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            });
        };

        // Display results
        document.getElementById("growth-invested").textContent =
            formatCurrency(principal);

        document.getElementById("growth-returns").textContent =
            formatCurrency(returns);

        document.getElementById("growth-future-value").textContent =
            formatCurrency(futureValue);

        // Prepare graph data
        const graphData = [];

        for (let year = 0; year <= years; year++) {
            graphData.push({
                year: year,
                value: calculateValue(year)
            });
        }

        // Draw graph
        drawGrowthGraph(graphData);

        // Smoothly scroll to the graph after calculation
setTimeout(function() {
    document.getElementById("growth-chart-container").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}, 150);

        console.log("Growth Visualizer calculated successfully!");

        saveHistory("growth", {
    principal: principal,
    rate: rate * 100,
    years: years,
    frequency: frequency
}, {
    invested: formatCurrency(principal),
    returns: formatCurrency(returns),
    futureValue: formatCurrency(futureValue)
});

    });

}


// =========================================
// DRAW GROWTH GRAPH
// =========================================

function drawGrowthGraph(data) {

    const canvas = document.getElementById("growth-chart");

    if (!canvas || data.length === 0) return;

    const ctx = canvas.getContext("2d");

    const width = canvas.clientWidth || 700;
    const height = 320;
    const dpr = window.devicePixelRatio || 1;

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const padding = {
        top: 25,
        right: 25,
        bottom: 45,
        left: 75
    };

    const chartWidth = width - padding.left - padding.right;
    const chartHeight = height - padding.top - padding.bottom;

    const maxValue = Math.max(...data.map(point => point.value)) * 1.1;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Draw horizontal grid lines
    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 1;
    ctx.font = "12px Arial";
    ctx.fillStyle = "#94a3b8";
    ctx.textAlign = "right";

    for (let i = 0; i <= 5; i++) {

        const y = padding.top + (chartHeight / 5) * i;
        const value = maxValue * (1 - i / 5);

        ctx.beginPath();
        ctx.moveTo(padding.left, y);
        ctx.lineTo(width - padding.right, y);
        ctx.stroke();

        ctx.fillText(
            "₹" + Math.round(value).toLocaleString("en-IN"),
            padding.left - 10,
            y + 4
        );
    }

    // Draw investment growth line
    ctx.beginPath();

    data.forEach(function(point, index) {

        const x = padding.left +
            (point.year / data[data.length - 1].year) * chartWidth;

        const y = padding.top +
            chartHeight -
            (point.value / maxValue) * chartHeight;

        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }

    });

    ctx.strokeStyle = "#8b5cf6";
    ctx.lineWidth = 3;
    ctx.lineJoin = "round";
    ctx.stroke();

    // Draw points
    data.forEach(function(point) {

        const x = padding.left +
            (point.year / data[data.length - 1].year) * chartWidth;

        const y = padding.top +
            chartHeight -
            (point.value / maxValue) * chartHeight;

        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fillStyle = "#22d3ee";
        ctx.fill();

    });

    // Draw X-axis labels
    ctx.fillStyle = "#94a3b8";
    ctx.textAlign = "center";
    ctx.font = "12px Arial";

    data.forEach(function(point) {

        const x = padding.left +
            (point.year / data[data.length - 1].year) * chartWidth;

        ctx.fillText(
            "Year " + point.year,
            x,
            height - 15
        );

    });

}
// =========================================
// LOAD ALL SAVED HISTORIES ON PAGE LOAD
// =========================================

document.addEventListener("DOMContentLoaded", function() {

    Object.keys(historySettings).forEach(function(type) {
        loadHistory(type);
    });

});
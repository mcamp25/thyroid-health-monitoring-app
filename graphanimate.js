/* ===========================
    Graph Functions
    =========================== */

function TSHHistory() {
    let tbRecords = JSON.parse(localStorage.getItem("tbRecords")) || {};
    let records = tbRecords.records || [];

    if (records.length === 0) {
        alert("⚠️ No records exist.");
        $.mobile.changePage("#pageMenu");
        return;
    }

    // No longer filtering for recent records; all records will be graphed.
    let filtered = records;

    // Extract arrays from all records
    let TSHarr = filtered.map(r => parseFloat(r.TSH) || 0);
    let Datearr = filtered.map(r => r.ExamDate || "");

    // Load user info for TSH reference ranges
    let tbUser = tbRecords.user || {};
    let rangeKey = tbUser.TSHRange || "StageC";
    let ref = getTSHReference(rangeKey);
    
    // Draw the graph with the correct data and reference ranges
    drawTSHGraph(TSHarr, Datearr, ref.upper, ref.lower);
}
function resizeGraph() {
    const canvas = $("#graphCanvas")[0];
    if (!canvas) return;

    const container = $(canvas).parent();
    canvas.width = container.width();
    canvas.height = Math.min(container.width() * 0.75, 400); // Maintain aspect ratio or max height
    
    TSHHistory(); // Redraw the graph with new dimensions
}
/**
 * Returns TSH reference range based on the user's selected stage.
 * @param {string} rangeKey - The key for the TSH range (e.g., "StageA").
 * @returns {object} An object with upper and lower bounds.
 */
function getTSHReference(rangeKey) {
    const tshRanges = {
        StageA: { lower: 0.01, upper: 0.1 },
        StageB: { lower: 0.1, upper: 0.5 },
        StageC: { lower: 0.35, upper: 2.0 }
    };
    return tshRanges[rangeKey] || { lower: 0.35, upper: 2.0 };
}


/* ================================
    Canvas Graph Drawing
================================ */
function drawTSHGraph(TSHarr, Datearr, tshUpper, tshLower) {
    const canvas = document.getElementById("graphCanvas");
    if (!canvas) {
        console.error("❌ Canvas element #graphCanvas not found");
        return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) {
        console.error("❌ Canvas context not available");
        return;
    }

    TSHarr = Array.isArray(TSHarr) ? TSHarr.map(v => parseFloat(v) || 0) : [];
    Datearr = Array.isArray(Datearr) ? Datearr : [];

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (TSHarr.length === 0) {
        ctx.fillStyle = "black";
        ctx.font = "16px Arial";
        ctx.fillText("⚠️ No TSH data available", canvas.width / 2 - 80, canvas.height / 2);
        return;
    }

    const margin = 60;
    const originX = margin;
    const originY = canvas.height - margin;
    const chartWidth = canvas.width - margin * 2;
    const chartHeight = canvas.height - margin * 2;

    let maxY = Math.max(...TSHarr, tshUpper, 1);
    let minY = Math.min(...TSHarr, tshLower, 0);

    if (minY > 0) minY = 0;
    maxY = maxY * 1.2;
    minY = Math.max(minY * 0.8, 0);

    ctx.strokeStyle = "#000";
    ctx.beginPath();
    ctx.moveTo(originX, margin);
    ctx.lineTo(originX, originY);
    ctx.lineTo(originX + chartWidth, originY);
    ctx.stroke();

    ctx.fillStyle = "#000";
    ctx.font = "12px Arial";
    const steps = 5;
    for (let i = 0; i <= steps; i++) {
        const yVal = minY + ((maxY - minY) / steps) * i;
        const y = originY - ((yVal - minY) / (maxY - minY)) * chartHeight;
        ctx.fillText(yVal.toFixed(1), 10, y + 3);
        ctx.beginPath();
        ctx.moveTo(originX - 5, y);
        ctx.lineTo(originX, y);
        ctx.stroke();
    }

    const step = Math.ceil(Datearr.length / 6);
    Datearr.forEach((date, i) => {
        const x = originX + (i / (Datearr.length - 1 || 1)) * chartWidth;
        if (i % step === 0) {
            ctx.fillText(date, x - 20, originY + 20);
        }
    });

    ctx.strokeStyle = "blue";
    ctx.fillStyle = "blue";
    ctx.beginPath();
    TSHarr.forEach((val, i) => {
        const x = originX + (i / (TSHarr.length - 1 || 1)) * chartWidth;
        const y = originY - ((val - minY) / (maxY - minY)) * chartHeight;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
        ctx.fillRect(x - 2, y - 2, 4, 4);
    });
    ctx.stroke();

    ctx.strokeStyle = "green";
    ctx.setLineDash([5, 3]);
    ctx.beginPath();
    const yUpper = originY - ((tshUpper - minY) / (maxY - minY)) * chartHeight;
    ctx.moveTo(originX, yUpper);
    ctx.lineTo(originX + chartWidth, yUpper);
    ctx.stroke();
    ctx.fillText("Upper", originX + chartWidth + 5, yUpper + 3);

    ctx.strokeStyle = "red";
    ctx.setLineDash([5, 3]);
    ctx.beginPath();
    const yLower = originY - ((tshLower - minY) / (maxY - minY)) * chartHeight;
    ctx.moveTo(originX, yLower);
    ctx.lineTo(originX + chartWidth, yLower);
    ctx.stroke();
    ctx.fillText("Lower", originX + chartWidth + 5, yLower + 3);

    ctx.setLineDash([]);
    ctx.font = "bold 14px Arial";
    ctx.fillText("TSH History", canvas.width / 2 - 50, margin - 20);
}
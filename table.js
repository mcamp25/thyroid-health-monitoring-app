/* ===========================
    Table & Record CRUD
    =========================== */

function clearRecordForm() {
    $("#frmNewRecordForm")[0].reset();
    $("#btnSaveRecord").data("mode", "Add").removeData("index").text("Save");
}

function showRecordForm(index) {
    const tbRecords = JSON.parse(localStorage.getItem("tbRecords")) || {};
    const records = tbRecords.records || [];
    const rec = records[index];
    if (!rec) {
        alert("⚠️ Record not found.");
        return;
    }
    $("#datExamDate").val(rec.ExamDate || "");
    $("#txtTSH").val(rec.TSH || "");
    $("#txtTg").val(rec.Tg || "");
    $("#txtSynthroidDose").val(rec.SynthroidDose || "");
    $("#txtBloodPressure").val(rec.BloodPressure || "");
    $("#btnSaveRecord").data("mode", "Edit").data("index", index).text("Save (Edit)");
    $.mobile.changePage("#pageNewRecordForm", { transition: "slide" });
}

function listRecords() {
    const tbRecords = JSON.parse(localStorage.getItem("tbRecords")) || { records: [] };
    const records = tbRecords.records || [];
    const user = tbRecords.user || {};
    const $tbody = $("#tblRecords tbody");
    $tbody.empty();

    if (!Array.isArray(records) || records.length === 0) {
        $tbody.append("<tr><td colspan='6' style='text-align:center;'>No records found</td></tr>");
        return;
    }

    const ref = getTSHReference(user.TSHRange);
    const tshLower = ref.lower;
    const tshUpper = ref.upper;


    records.forEach((rec, index) => {
        let tshClass = "";
        const value = parseFloat(rec.TSH);

        if (!isNaN(value)) {
            if (value < tshLower) {
                tshClass = "tsh-low";
            } else if (value > tshUpper) {
                tshClass = "tsh-high";
            } else {
                tshClass = "tsh-normal";
            }
        }

        $tbody.append(`
            <tr class="${tshClass}">
                <td>${rec.ExamDate || ""}</td>
                <td>${rec.TSH || ""}</td>
                <td>${rec.Tg || ""}</td>
                <td>${rec.SynthroidDose || ""}</td>
                <td>${rec.BloodPressure || ""}</td>
                <td>
                    <button class="btnEditRecord" data-index="${index}" title="Edit">✏️</button>
                    <button class="btnDeleteRecord" data-index="${index}" title="Delete">🗑️</button>
                </td>
            </tr>
        `);
    });
}

function getTSHReference(rangeKey) {
    const tshRanges = {
        StageA: { lower: 0.01, upper: 0.1 },
        StageB: { lower: 0.1, upper: 0.5 },
        StageC: { lower: 0.35, upper: 2.0 }
    };
    return tshRanges[rangeKey] || { lower: 0.35, upper: 2.0 };
}

/* ===========================
    Click handlers
    =========================== */

$(document).on("click", "#btnAddRecord", function (e) {
    e.preventDefault();
    clearRecordForm();
    $.mobile.changePage("#pageNewRecordForm", { transition: "slide" });
});

$(document).on("click", "#btnSaveRecord", function (e) {
    e.preventDefault();
    if (typeof checkRecordForm === "function" && !checkRecordForm()) {
        return;
    }
    const record = {
        ExamDate: $("#datExamDate").val() || "",
        TSH: $("#txtTSH").val() || "",
        Tg: $("#txtTg").val() || "",
        SynthroidDose: $("#txtSynthroidDose").val() || "",
        BloodPressure: $("#txtBloodPressure").val().trim() || ""
    };
    const mode = $(this).data("mode") || "Add";
    const index = $(this).data("index");

    let tbRecords = JSON.parse(localStorage.getItem("tbRecords")) || { user: {}, records: [] };

    if (mode === "Add") {
        tbRecords.records.push(record);
        alert("✅ Record added successfully.");
    } else if (mode === "Edit" && typeof index === "number" && index >= 0) {
        tbRecords.records[index] = record;
        alert("✅ Record updated successfully.");
    } else {
        alert("⚠️ Unable to save record. Index or mode is invalid.");
    }

    localStorage.setItem("tbRecords", JSON.stringify(tbRecords));
    clearRecordForm();
    listRecords();
    $.mobile.changePage("#pageRecords", { transition: "slide" });
});

$(document).on("click", "#btnClearHistory", function (e) {
    e.preventDefault();
    if (!confirm("Are you sure you want to clear all history?")) return;
    let tbRecords = JSON.parse(localStorage.getItem("tbRecords")) || {};
    tbRecords.records = [];
    localStorage.setItem("tbRecords", JSON.stringify(tbRecords));
    listRecords();
    alert("History cleared.");
});

$(document).on("click", ".btnEditRecord", function (e) {
    e.preventDefault();
    const index = $(this).data("index");
    if (index === undefined || index === null) {
        alert("⚠️ Cannot edit: index missing.");
        return;
    }
    showRecordForm(index);
});

$(document).on("click", ".btnDeleteRecord", function (e) {
    e.preventDefault();
    const index = $(this).data("index");
    if (index === undefined || index === null) {
        alert("⚠️ Cannot delete: index missing.");
        return;
    }
    if (!confirm("Are you sure you want to delete this record?")) return;
    let tbRecords = JSON.parse(localStorage.getItem("tbRecords")) || {};
    tbRecords.records = tbRecords.records || [];
    tbRecords.records.splice(index, 1);
    localStorage.setItem("tbRecords", JSON.stringify(tbRecords));
    listRecords();
    alert("Record deleted.");
});

function checkRecordForm() {
    const date = $("#datExamDate").val().trim();
    const tsh = $("#txtTSH").val().trim();
    const synthroid = $("#txtSynthroidDose").val().trim();
    const bloodPressure = $("#txtBloodPressure").val().trim();

    if (date === "" || tsh === "" || synthroid === "") {
        return false;
    }

    if (bloodPressure !== "" && !/^\d{2,3}\/\d{2,3}$/.test(bloodPressure)) {
        alert("⚠️ Blood Pressure must be in the format Systolic/Diastolic (e.g., 120/80).");
        return false;
    }

    return true;
}

$(document).on("pageshow", "#pageRecords", function() {
    listRecords();
});

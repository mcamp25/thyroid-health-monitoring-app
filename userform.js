/* ===========================
    Passcode Keypad Handler
    =========================== */
function addValueToPassword(button) {
    let currVal = $("#passcode").val();

    if (button === "bksp") {
        $("#passcode").val(currVal.slice(0, -1));
    } else {
        $("#passcode").val(currVal + button);
    }
}

/* ===========================
    DOM Ready Handlers
    =========================== */
$(document).ready(function () {
    // Password check before disclaimer
    $("#btnEnter").off("click").on("click", function () {
        let tbRecords = JSON.parse(localStorage.getItem("tbRecords")) || {};
        const storedPassword = tbRecords.userPassword || "2345";
        const userEnteredPassword = $("#passcode").val();

        if (userEnteredPassword === storedPassword) {
            $.mobile.changePage("#legalNotice", { transition: "slide" });
        } else {
            alert("❌ Incorrect password, please try again.");
        }
    });

    // Legal Notice Agreement
    $("#noticeYes").off("click").on("click", function () {
        localStorage.setItem("agreedToLegal", "true");
        $.mobile.changePage("#pageUserInfo", { transition: "slide" });
    });

    // Save User Info Form
    $("#btnUserUpdate").off("click").on("click", function (event) {
        event.preventDefault();
        saveUserForm();
    });
});

/* ===========================
    Validate & Save User Form
    =========================== */
function checkUserForm() {
    const today = new Date().toISOString().split("T")[0];
    const birthdate = $("#datBirthdate").val();
    const newPassword = $("#changePassword").val().trim();

    if ($("#txtFirstName").val().trim() === "" ||
        $("#txtLastName").val().trim() === "" ||
        $("#txtHealthCardNumber").val().trim() === "" ||
        birthdate === "" || birthdate > today ||
        $("#slcCancerType").val() === "" ||
        $("#slcCancerStage").val() === "" ||
        $("#slcTSHRange").val() === "") {
        return false;
    }

    if (newPassword !== "" && newPassword.length < 4) {
        alert("New password must be at least 4 characters.");
        return false;
    }

    return true;
}

function saveUserForm() {
    if (!checkUserForm()) {
        alert("⚠️ Please complete the form properly.");
        return;
    }

    const user = {
        firstName: $("#txtFirstName").val().trim(),
        lastName: $("#txtLastName").val().trim(),
        healthCardNumber: $("#txtHealthCardNumber").val().trim(),
        DOB: $("#datBirthdate").val(),
        CancerType: $("#slcCancerType").val(),
        CancerStage: $("#slcCancerStage").val(),
        TSHRange: $("#slcTSHRange").val()
    };

    try {
        let tbRecords = JSON.parse(localStorage.getItem("tbRecords")) || {};
        const newPassword = $("#changePassword").val().trim();
        
        if (newPassword !== "") {
            tbRecords.userPassword = newPassword;
        }

        tbRecords.user = user;
        tbRecords.records = tbRecords.records || [];
        localStorage.setItem("tbRecords", JSON.stringify(tbRecords));

        alert("✅ Profile saved successfully.");
        $.mobile.changePage("#pageMenu", { transition: "slide" });
    } catch (e) {
        console.error("Error saving user profile:", e);
        alert("⚠️ Could not save profile.");
    }
}
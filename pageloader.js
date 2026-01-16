/* ===========================
    Page lifetime hooks & profile display
    =========================== */

$(document).on("pageshow", function () {
    const activePageId = $(".ui-page-active").attr("id");
    
    // Clear the password field whenever a page is shown for security
    if (activePageId !== "pageLogin") {
        $("#passcode").val("");
    }

    // Call the correct function based on the page ID
    switch (activePageId) {
        case "pageUserInfo":
            showUserForm();
            break;
        case "pageRecords":
            // Check if user info is complete before listing records
            if (typeof checkUserForm === "function" && checkUserForm()) {
                loadAndDisplayUserProfile();
                listRecords();
            } else {
                alert("Please complete your profile first.");
                $.mobile.changePage("#pageUserInfo");
            }
            break;
        case "pageGraph":
            // Assuming renderGraph() is in graphanimate.js
            TSHHistory();
            break;
        case "pageMenu":
            // Add any specific initialization for the menu page here
            break;
        case "pageAdvice":
            // Add advice page specific logic here
            break;
    }
});

function loadAndDisplayUserProfile() {
    try {
        const tbRecords = JSON.parse(localStorage.getItem("tbRecords")) || {};
        const user = tbRecords.user || {};
        const $target = $("#divUserSection");
        $target.empty();

        if (!user || Object.keys(user).length === 0) {
            $target.html("<p><em>No user information found. Please update your profile.</em></p>");
            return;
        }

        const age = calculateAge(user.DOB);

        const cancerStageMap = {
            StageOne: "Stage I",
            StageTwo: "Stage II",
            StageThree: "Stage III",
            StageFour: "Stage IV"
        };
        const tshMap = {
            StageA: "A: 0.01-0.1 mIU/L",
            StageB: "B: 0.1-0.5 mIU/L",
            StageC: "C: 0.35-2.0 mIU/L"
        };

        const displayStage = cancerStageMap[user.CancerStage] || user.CancerStage || "N/A";
        const displayTsh = tshMap[user.TSHRange] || user.TSHRange || "N/A";
        // Fixed: changed to userPassword
        const displayedPassword = tbRecords.userPassword || "Not Set";

        const html = `
            <div style="margin:10px; padding:12px; border:1px solid #ddd; border-radius:8px; background:#fafafa;">
                <p><strong>User’s Name:</strong> ${user.firstName || "N/A"} ${user.lastName || "N/A"}</p>
                <p><strong>Age:</strong> ${age || "N/A"}</p>
                <p><strong>Health Card Number:</strong> ${user.healthCardNumber || "N/A"}</p>
                <p><strong>Password:</strong> ${displayedPassword}</p>
                <p><strong>Cancer Type:</strong> ${user.CancerType || "N/A"}</p>
                <p><strong>Cancer Stage:</strong> ${displayStage}</p>
                <p><strong>TSH Range:</strong> ${displayTsh}</p>
                <div style="margin-top:8px;">
                    <a href="#pageUserInfo"
                       id="btnEditProfile"
                       data-role="button"
                       data-mini="true"
                       data-inline="true"
                       data-icon="edit">
                       Edit Profile
                    </a>
                </div>
            </div>
        `;
        $target.html(html).trigger("create");
    } catch (e) {
        console.error("Error loading user data:", e);
        $("#divUserSection").html("<p><em>Error reading user data.</em></p>");
    }
}

function showUserForm() {
    try {
        const tbRecords = JSON.parse(localStorage.getItem("tbRecords")) || {};
        const user = tbRecords.user || {};

        $("#txtFirstName").val(user.firstName || "");
        $("#txtLastName").val(user.lastName || "");
        $("#txtHealthCardNumber").val(user.healthCardNumber || "");
        $("#datBirthdate").val(user.DOB || "");
        $("#slcCancerType").val(user.CancerType || "");
        $("#slcCancerStage").val(user.CancerStage || "");
        $("#slcTSHRange").val(user.TSHRange || "");
        // Fixed: changed to userPassword
        $("#changePassword").val(tbRecords.userPassword || "");

        try {
            $("#slcCancerType, #slcCancerStage, #slcTSHRange").selectmenu("refresh", true);
        } catch (e) {}
    } catch (e) {
        console.error("showUserForm error:", e);
    }
}

function calculateAge(birthdate) {
    if (!birthdate) return null;
    const today = new Date();
    const dob = new Date(birthdate);
    const age = today.getFullYear() - dob.getFullYear();
    const m = today.getMonth() - dob.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
        return age - 1;
    }
    return age;
}
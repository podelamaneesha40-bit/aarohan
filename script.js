// ======================================
// TRIBAL RIGHTS APPLICATION PORTAL
// ======================================


// APPLICATION FORM

const applicationForm =
    document.getElementById("applicationForm");

const successMessage =
    document.getElementById("successMessage");


applicationForm.addEventListener("submit", function(event) {

    event.preventDefault();


    // GET FORM DATA

    const applicantName =
        document.getElementById("name").value.trim();

    const mobile =
        document.getElementById("mobile").value.trim();

    const district =
        document.getElementById("district").value.trim();

    const village =
        document.getElementById("village").value.trim();

    const applicationType =
        document.getElementById("applicationType").value;


    // VALIDATION

    if (!applicantName || !mobile || !district || !village) {

        alert("Please fill all required fields.");

        return;

    }


    if (!/^[0-9]{10}$/.test(mobile)) {

        alert("Please enter a valid 10-digit mobile number.");

        return;

    }


    // GENERATE APPLICATION ID

    const applicationID =
        "FRA" + Date.now().toString().slice(-8);


    // GET FILES

    const documentFiles =
        document.getElementById("documents").files;

    const photoFiles =
        document.getElementById("landPhotos").files;


    // APPLICATION OBJECT

    const application = {

        applicationID: applicationID,

        name: applicantName,

        guardian:
            document.getElementById("guardian").value,

        mobile: mobile,

        district: district,

        village: village,

        panchayat:
            document.getElementById("panchayat").value,

        state:
            document.getElementById("state").value,

        tribe:
            document.getElementById("tribe").value,

        applicationType: applicationType,

        landArea:
            document.getElementById("landArea").value,

        surveyNumber:
            document.getElementById("surveyNumber").value,

        latitude:
            document.getElementById("latitude").value,

        longitude:
            document.getElementById("longitude").value,

        description:
            document.getElementById("description").value,

        documents:
            Array.from(documentFiles).map(file => file.name),

        photos:
            Array.from(photoFiles).map(file => file.name),

        status: "Submitted",

        submittedDate: new Date().toLocaleDateString()

    };


    // SAVE APPLICATION TO BROWSER

    let applications =
        JSON.parse(localStorage.getItem("applications")) || [];


    applications.push(application);


    localStorage.setItem(
        "applications",
        JSON.stringify(applications)
    );


    // DISPLAY SUCCESS

    successMessage.innerHTML = `

        <div class="success-box">

            <h3>Application Submitted Successfully!</h3>

            <p>Your Application ID is:</p>

            <h2>${applicationID}</h2>

            <p>Please save this ID for future tracking.</p>

        </div>

    `;


    successMessage.style.background = "#d9f2df";

    successMessage.style.color = "#155724";


    // RESET FORM

    applicationForm.reset();


});



// ======================================
// TRACK APPLICATION
// ======================================

function trackApplication() {

    const trackingID =
        document.getElementById("trackingId")
        .value.trim();


    const trackingResult =
        document.getElementById("trackingResult");


    if (!trackingID) {

        trackingResult.innerHTML =
            "Please enter your application ID.";

        return;

    }


    let applications =
        JSON.parse(localStorage.getItem("applications")) || [];


    const application = applications.find(function(app) {

        return app.applicationID.toLowerCase() ===
               trackingID.toLowerCase();

    });


    if (application) {

        trackingResult.innerHTML = `

            <div class="tracking-card">

                <h3>Application Found</h3>

                <p>
                    <strong>Application ID:</strong>
                    ${application.applicationID}
                </p>

                <p>
                    <strong>Applicant Name:</strong>
                    ${application.name}
                </p>

                <p>
                    <strong>Village:</strong>
                    ${application.village}
                </p>

                <p>
                    <strong>Application Type:</strong>
                    ${application.applicationType}
                </p>

                <p>
                    <strong>Submitted Date:</strong>
                    ${application.submittedDate}
                </p>

                <p>
                    <strong>Status:</strong>
                    ${application.status}
                </p>

            </div>

        `;

    }

    else {

        trackingResult.innerHTML = `
            <p style="color:red;">
                Application not found.
                Please check your Application ID.
            </p>
        `;

    }

}



// ======================================
// LANGUAGE TOGGLE
// ======================================

const languageButton =
    document.getElementById("languageBtn");


let teluguMode = false;


languageButton.addEventListener("click", function() {

    if (!teluguMode) {

        document.querySelector(".logo").innerText =
            "🌿 గిరిజన హక్కుల పోర్టల్";

        document.querySelector(".hero h1").innerText =
            "గిరిజన భూమి మరియు అటవీ హక్కుల దరఖాస్తు పోర్టల్";

        document.querySelector(".hero h2").innerText =
            "గిరిజన సమాజాల హక్కుల రక్షణ";

        document.querySelector(".hero p").innerText =
            "భూమి హక్కుల కోసం దరఖాస్తు చేయడానికి, పత్రాలను సమర్పించడానికి మరియు దరఖాస్తు స్థితిని తెలుసుకోవడానికి డిజిటల్ వేదిక.";

        languageButton.innerText = "English";

        teluguMode = true;

    }

    else {

        document.querySelector(".logo").innerText =
            "🌿 Tribal Rights Portal";

        document.querySelector(".hero h1").innerText =
            "Tribal Land and Forest Rights Application Portal";

        document.querySelector(".hero h2").innerText =
            "Protecting Tribal Communities and Their Forest Rights";

        document.querySelector(".hero p").innerText =
            "A digital platform to help tribal communities apply for land rights, submit documents, and track their applications.";

        languageButton.innerText = "తెలుగు";

        teluguMode = false;

    }

});
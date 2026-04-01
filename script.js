// ---------- Navigation ----------
document.getElementById('nextBtn').addEventListener('click', () => {
    document.getElementById('welcomeScreen').style.display = 'none';
    document.getElementById('categoryScreen').style.display = 'flex';
});

function showSubMenu(menu) {
    if(menu === 'reminder'){
        document.getElementById('categoryScreen').style.display = 'none';
        document.getElementById('reminderMenu').style.display = 'flex';
    }
}

function backToCategories(){
    document.getElementById('reminderMenu').style.display = 'none';
    document.getElementById('categoryScreen').style.display = 'flex';
}

function showMedicineReminder(){
    document.getElementById('reminderMenu').style.display = 'none';
    document.getElementById('medicineReminder').style.display = 'flex';
}

function backToReminderMenu(){
    document.getElementById('medicineReminder').style.display = 'none';
    document.getElementById('reminderMenu').style.display = 'flex';
}

// ---------- Medicine Reminder ----------
let medicines = [];
let speakingInterval = null;

document.getElementById('addMedicineBtn').addEventListener('click', addMedicine);

function addMedicine(){
    const nameInput = document.getElementById("name");
    const doseInput = document.getElementById("dose");
    const timeInput = document.getElementById("time");
    const imageInput = document.getElementById("imageUpload");

    const name = nameInput.value.trim().toLowerCase();
    const dose = doseInput.value.trim();
    const time = timeInput.value;

    if(name === "" || dose === "" || time === ""){
        alert("Fill all details");
        return;
    }

    if(imageInput.files.length === 0){
        alert("Please upload medicine image");
        return;
    }

    const imageURL = URL.createObjectURL(imageInput.files[0]);

    medicines.push({name,dose,time,image:imageURL,reminded:false});
    document.getElementById("status").innerText = "Reminder Added Successfully ✅";

    nameInput.value="";
    doseInput.value="";
    timeInput.value="";
    imageInput.value="";
}

// ---------- Check Time ----------
setInterval(checkReminder,1000);

function checkReminder(){
    const now = new Date();
    const currentTime = String(now.getHours()).padStart(2,'0') + ":" + String(now.getMinutes()).padStart(2,'0');

    medicines.forEach(med => {
        if(med.time === currentTime && med.reminded === false){
            med.reminded = true;
            startVoiceReminder(med);
        }
    });
}

// ---------- Voice Reminder ----------
function startVoiceReminder(med){
    function speak(){
        window.speechSynthesis.cancel();
        const speech = new SpeechSynthesisUtterance(
            "Reminder. Please take " + med.name + ". Take " + med.dose + " now."
        );
        speech.lang = "en-IN";
        speech.rate = 1;
        speech.pitch = 1;
        window.speechSynthesis.speak(speech);
    }

    speak();
    speakingInterval = setInterval(speak,10000);

    setTimeout(function(){
        const userConfirmed = confirm(
            "Medicine Reminder\n\n" +
            "Medicine: " + med.name + "\n" +
            "Dose: " + med.dose + "\n\n" +
            "Press OK after taking medicine."
        );

        if(userConfirmed){
            clearInterval(speakingInterval);
            window.speechSynthesis.cancel();
            showMedicineImage(med);
        }
    },4000);
}

// ---------- Show Medicine Image ----------
function showMedicineImage(med){
    const box = document.getElementById("reminderImage");
    box.innerHTML =
        "<h2>" + med.name.toUpperCase() + "</h2>" +
        "<img src='" + med.image + "'>" +
        "<p><b>Dose:</b> " + med.dose + "</p>";
}
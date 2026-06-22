// --------------------- Initialization ---------------------
const remainingTime = document.querySelector('.remainingTime');
const dateElement = document.querySelector('.date');
const dayElement = document.querySelector('.day');
const homeButtons = document.querySelectorAll('.home');
const Ptask = document.querySelectorAll('.Ptask');
const Pcheckbox = document.querySelectorAll('.Ptaskinput');
const Tcheckbox = document.querySelectorAll('.Ttaskinput');
const deletetask = document.querySelectorAll('.deletetask');
const totalTask = document.querySelectorAll('.totalTask');
const checkedTask = document.querySelector('.checkedTask');
const completedTask = document.querySelector('.CompletedTask');
const completedPTask = document.querySelector('.CompletedPTask');
const totalPTaskElement = document.querySelector('.totalPTask');
const submitComplaintBtn = document.querySelector('.submitComplaint');
const complaintbutton = document.querySelector('.complaintbutton');
const complaintformdiv = document.querySelector('.complaintformdiv');
const togglebutton = document.querySelectorAll('.togglebutton');
const toggleswitch = document.querySelectorAll('.toggleswitch');

let total = 0;
let totalPTask = 0;
let TcheckedNum = 0;
let PcheckedNum = 0;
let hasText = new Array(9).fill(false);
let isComplaint = false;
const toggle = new Array(3).fill(false)

// --------------------- Utility Functions ---------------------
function updateTimeToMidnight() {
    const now = new Date();
    const midnight = new Date();
    midnight.setHours(24, 0, 0, 0);
    const diff = midnight - now;

    let hours = String(Math.floor(diff / (1000 * 60 * 60))).padStart(2, '0');
    let minutes = String(Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))).padStart(2, '0');
    let seconds = String(Math.floor((diff % (1000 * 60)) / 1000)).padStart(2, '0');

    if (Number(hours) > 12) {
        remainingTime.style.color = 'green';
    } else if (Number(hours) > 5) {
        remainingTime.style.color = 'orange';
    } else {
        remainingTime.style.color = 'red';
    }

    remainingTime.innerHTML = `${hours}:${minutes}:${seconds}`;
}

function updateDateDisplay() {
    const d = new Date();
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August',
        'September', 'October', 'November', 'December'];

    dateElement.textContent = `${d.getDate()} ${months[d.getMonth()]}`;
    dayElement.textContent = `${days[d.getDay()]}, ${d.getFullYear()}`;
}

function updateAllCounts() {
    completedTask.textContent = `${PcheckedNum + TcheckedNum}`;
    completedPTask.textContent = `${PcheckedNum}`;
    checkedTask.textContent = `${PcheckedNum + TcheckedNum}`;
    totalTask[0].textContent = `${total}`;
    totalTask[1].textContent = `${total}`;
    totalPTaskElement.textContent = `${totalPTask}`;
}

// --------------------- Event Handlers ---------------------
function setOffSide(){
    document.querySelector('.datediv').classList.add('offside')
    document.querySelector('.completiondiv').classList.add('offside')
    document.querySelector('.taskdiv').classList.add('offside')
    document.querySelector('.dailyNotesdiv').classList.add('offside')
    document.querySelector('.settingsHeader').classList.add('offside')
    document.querySelector('.settingsbody').classList.add('offside')
}

function deleteToast(){
    document.querySelector('.deleteToast').classList.remove('offside');
    document.querySelector('.loader').classList.add('loading');
    setTimeout(() => {
        document.querySelector('.deleteToast').classList.add('offside');
        document.querySelector('.loader').classList.remove('loading');
    },2300)
}

function completeToast(){
    document.querySelector('.completeToast').classList.remove('offside');
    document.querySelector('.loaderG').classList.add('loading');
    setTimeout(() => {
        document.querySelector('.completeToast').classList.add('offside');
        document.querySelector('.loaderG').classList.remove('loading');
    },2300)
}

function removeOffSide(index){
    document.querySelector('.notaskdiv').style.position = 'absolute'
    document.querySelector('.taskAndNotesdiv').style.position = 'absolute'
    document.querySelector('.settingsHeader').style.position = 'absolute'
    document.querySelector('.settingsbody').style.position = 'absolute'
    if(index === 0){
        document.querySelector('.notaskdiv').style.position = 'relative'
        document.querySelector('.taskAndNotesdiv').style.position = 'relative'
        document.querySelector('.datediv').classList.remove('offside')
        document.querySelector('.completiondiv').classList.remove('offside')
        document.querySelector('.taskdiv').classList.remove('offside')
        document.querySelector('.dailyNotesdiv').classList.remove('offside')
    }
    if(index === 5){
        document.querySelector('.settingsHeader').style.position = 'relative'
        document.querySelector('.settingsbody').style.position = 'relative'
        document.querySelector('.settingsHeader').classList.remove('offside');
        document.querySelector('.settingsbody').classList.remove('offside');
    }
}

function handleHomeClick(index) {
    homeButtons.forEach(btn => btn.classList.remove('clicked'));
    homeButtons[index].classList.add('clicked');
    setOffSide();
    setTimeout(() => {
        removeOffSide(index);
    }, 200);
}

function handlePCheckboxClick(i) {
    if(Pcheckbox[i].checked && !hasText[i]){
        Pcheckbox[i].checked = false;
    }
    if (Pcheckbox[i].checked && hasText[i]) {
        PcheckedNum++;
        Ptask[i].classList.add('checkedPTask');
        completeToast()
    } else if (!Pcheckbox[i].checked && hasText[i]) {
        PcheckedNum--;
        Ptask[i].classList.remove('checkedPTask');
    }
    updateAllCounts();
}

function handleTCheckboxClick(i) {
    const idx = i + 3;
    if(Tcheckbox[i].checked && !hasText[idx]){
        Tcheckbox[i].checked = false;
    }
    if (Tcheckbox[i].checked && hasText[idx]) {
        TcheckedNum++;
        Ptask[idx].classList.add('checkedPTask');
        completeToast()
    } else if (!Tcheckbox[i].checked && hasText[idx]) {
        TcheckedNum--;
        Ptask[idx].classList.remove('checkedPTask');
    }
    updateAllCounts();
}

function handleDeleteTask(i) {
    if (hasText[i]) {
        Ptask[i].value = '';
        total--;
        hasText[i] = false;
        Ptask[i].classList.remove('checkedPTask');
        if (i < 3) {
            totalPTask--;
            if(Pcheckbox[i].checked){
                PcheckedNum--;
                Pcheckbox[i].checked = false;
            }
        } else if(i>2 && Tcheckbox[i-3].checked) {
            TcheckedNum--;
            Tcheckbox[i-3].checked = false;
        }
        deleteToast();
    } else {
        if (i < 3 && Pcheckbox[i].checked) {
            Pcheckbox[i].checked = false;
        } else if(i>2 && Tcheckbox[i-3].checked) {
            Tcheckbox[i-3].checked = false;
        }
    }
    updateAllCounts();
}

function handleTaskInput(i) {
    const isPrimary = i < 3;
    const isTertiary = i >= 3;

    const trimmedValue = Ptask[i].value.trim();
    const hadText = hasText[i];

    if (trimmedValue !== '' && !hadText) {
        total++;
        hasText[i] = true;
        if (isPrimary) totalPTask++;
    } else if (trimmedValue === '' && hadText) {
        total--;
        hasText[i] = false;
        if (isPrimary) {
            totalPTask--;
            if (Pcheckbox[i].checked) {
                PcheckedNum--;
                Ptask[i].classList.remove('checkedPTask');
                Pcheckbox[i].checked = false;
            }
        } else if (Tcheckbox[i - 3].checked) {
            TcheckedNum--;
            Ptask[i].classList.remove('checkedPTask');
            Tcheckbox[i-3].checked = false;
        }
    }
    updateAllCounts();
}

function complaintFormEventListener(){
    const type = document.getElementById('complaintType')?.value;
    const priority = document.querySelector('input[name="priority"]:checked')?.value;
    const subject = document.getElementById('subject')?.value.trim();
    const description = document.getElementById('description')?.value.trim();
    if (!type || !priority || !subject || !description) {
        alert('Please fill out all fields before submitting.');
        return;
    }
    console.log('Complaint Submitted:', {
        type,
        priority,
        subject,
        description
    });
    alert('Your complaint has been submitted. Thank you!');
    document.getElementById('complaintType').selectedIndex = 0;
    document.querySelectorAll('input[name="priority"]').forEach(input => input.checked = false);
    document.getElementById('subject').value = '';
    document.getElementById('description').value = '';
}

function toggleComplaint(){
    if(isComplaint){
        complaintformdiv.classList.add('offside');
        complaintbutton.classList.remove('clicked');
        document.querySelector('.main').style.filter = 'blur(0px)';
        isComplaint = false;
        submitComplaintBtn.removeEventListener('click', complaintFormEventListener);
        setTimeout(()=>{
            complaintformdiv.style.zIndex = -1;
        },250);
    } else {
        complaintformdiv.classList.remove('offside');
        complaintbutton.classList.add('clicked');
        document.querySelector('.main').style.filter = 'blur(3px)';
        isComplaint = true;
        submitComplaintBtn.addEventListener('click',complaintFormEventListener);
        complaintformdiv.style.zIndex = 1;
    }
}

function toggleswitchdirection(i){
    if(toggle[i]){
        toggleswitch[i].style.left = '0';
        togglebutton[i].style.backgroundColor = 'rgb(210, 210, 210)';
        toggle[i] = false;
    } else {
        toggleswitch[i].style.left = '28px';
        togglebutton[i].style.backgroundColor = '#cb804eff';
        toggle[i] = true;
    }
}

// --------------------- Event Binding ---------------------
function setupEventListeners() {
    homeButtons.forEach((btn, i) => {
        btn.addEventListener('click', () => handleHomeClick(i));
    });

    for (let i = 0; i < 3; i++) {
        Pcheckbox[i].addEventListener('click', () => handlePCheckboxClick(i));
    }

    for (let i = 0; i < 6; i++) {
        Tcheckbox[i].addEventListener('click', () => handleTCheckboxClick(i));
    }

    deletetask.forEach((btn, i) => {
        btn.addEventListener('click', () => handleDeleteTask(i));
    });

    Ptask.forEach((input, i) => {
        input.addEventListener('input', () => handleTaskInput(i));
    });

    complaintbutton.addEventListener('click' , toggleComplaint);

    for(let i=0 ; i<3 ; i++){
        togglebutton[i].addEventListener('click' , ()=> toggleswitchdirection(i));
    }
}

// --------------------- Init App ---------------------
function init() {
    updateDateDisplay();
    updateTimeToMidnight();
    setInterval(updateTimeToMidnight, 1000);
    setupEventListeners();
    updateAllCounts();
}

init();
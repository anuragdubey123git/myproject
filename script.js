// ==================== State ====================
let employees = JSON.parse(localStorage.getItem('edln_employees_v1')) || [];
let trainers = JSON.parse(localStorage.getItem('edln_trainers_v1')) || [];

// ==================== Utility ====================
function saveState() {
  localStorage.setItem('edln_employees_v1', JSON.stringify(employees));
  localStorage.setItem('edln_trainers_v1', JSON.stringify(trainers));
}

function updateCounts() {
  // Employees
  const empCount = document.getElementById('empCount');
  const empCountTop = document.getElementById('empCountTop');
  // if (empCount) empCount.textContent = employees.length;
  // if (empCountTop) empCountTop.textContent = employees.length;

  // Trainers
  const trainerCount = document.getElementById('trainerCount');
  const trainerCountTop = document.getElementById('trainerCountTop');
  // if (trainerCount) trainerCount.textContent = trainers.length;
  // if (trainerCountTop) trainerCountTop.textContent = trainers.length;
}

function renderLists() {
  const empList = document.getElementById('employeeList');
  const trainerList = document.getElementById('trainerList');

  if (empList) {
    empList.innerHTML = employees
      .map((emp, i) => createProfileCard(emp, i, 'employee'))
      .join('');
  }

  if (trainerList) {
    trainerList.innerHTML = trainers
      .map((tr, i) => createProfileCard(tr, i, 'trainer'))
      .join('');
  }

  updateCounts();
}

function createProfileCard(person, index, type) {
  return `
    <div class="profile-card">
      <img src="${person.photo || 'images/default-avatar.png'}" alt="${person.name}">
      <h4>${person.name}</h4>
      <p>${type === 'employee' ? person.role : person.expertise}</p>
      <p><small>${person.email}</small></p>
    </div>
  `;
}

// ==================== Employee Form ====================
document.getElementById('employeeForm')?.addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('empName').value.trim();
  const role = document.getElementById('empRole').value.trim();
  const email = document.getElementById('empEmail').value.trim();
  const photoInput = document.getElementById('empPhoto');

  const reader = new FileReader();
  reader.onload = () => {
    employees.push({ name, role, email, photo: reader.result });
    saveState();
    renderLists();
    clearEmployeeForm();
  };

  if (photoInput.files[0]) {
    reader.readAsDataURL(photoInput.files[0]);
  } else {
    employees.push({ name, role, email, photo: '' });
    saveState();
    renderLists();
    clearEmployeeForm();
  }
});

function clearEmployeeForm() {
  document.getElementById('employeeForm').reset();
}

// ==================== Trainer Form ====================
document.getElementById('trainerForm')?.addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('trName').value.trim();
  const expertise = document.getElementById('trExpertise').value.trim();
  const email = document.getElementById('trEmail').value.trim();
  const photoInput = document.getElementById('trPhoto');

  const reader = new FileReader();
  reader.onload = () => {
    trainers.push({ name, expertise, email, photo: reader.result });
    saveState();
    renderLists();
    clearTrainerForm();
  };

  if (photoInput.files[0]) {
    reader.readAsDataURL(photoInput.files[0]);
  } else {
    trainers.push({ name, expertise, email, photo: '' });
    saveState();
    renderLists();
    clearTrainerForm();
  }
});

function clearTrainerForm() {
  document.getElementById('trainerForm').reset();
}

// ==================== Init ====================
document.addEventListener('DOMContentLoaded', () => {
  renderLists();
  updateCounts();
  document.getElementById('year').textContent = new Date().getFullYear();
});

function createProfileCard(person, index, type) {
  return `
    <div class="profile-card">
      <img src="${person.photo || 'images/default-avatar.png'}" alt="${person.name}">
      <h4>${person.name}</h4>
      <p>${type === 'employee' ? person.role : person.expertise}</p>
      <p><small>${person.email}</small></p>
      <div class="card-actions">
        <button class="btn edit-btn" onclick="editPerson(${index}, '${type}')">✎ Edit</button>
        <button class="btn delete-btn" onclick="deletePerson(${index}, '${type}')">🗑 Delete</button>
      </div>
    </div>
  `;
}

function deletePerson(index, type) {
  if (type === 'employee') {
    employees.splice(index, 1);
  } else {
    trainers.splice(index, 1);
  }
  saveState();
  renderLists();
}

function editPerson(index, type) {
  let person = type === 'employee' ? employees[index] : trainers[index];

  if (type === 'employee') {
    document.getElementById('empName').value = person.name;
    document.getElementById('empRole').value = person.role;
    document.getElementById('empEmail').value = person.email;
    deletePerson(index, type); // remove old entry so updated one can be added
  } else {
    document.getElementById('trrName').value = person.name;
    document.getElementById('trExpertise').value = person.expertise;
    document.getElementById('trEmail').value = person.email;
    deletePerson(index, type);
  }
}

function deletePerson(index, type) {
  if (confirm("Are you sure you want to delete this profile?")) {
    if (type === 'employee') {
      employees.splice(index, 1);
    } else {
      trainers.splice(index, 1);
    }
    saveState();
    renderLists();
  }
}
const services = {
  training: {
    title: "Corporate IT Training",
    img: "images/training.jpg",
    desc: "We provide hands-on corporate IT training for employees, covering software tools, real projects, and industry best practices. Participants learn through practical assignments, live demos, and interactive sessions."
  },
  software: {
    title: "Software Development",
    img: "images/software.jpg",
    desc: "Our team delivers scalable software solutions including web apps, mobile apps, and enterprise software. We follow modern development methodologies, ensure high performance and security, and implement real-time features."
  },
  consulting: {
    title: "Consulting Services",
    img: "images/consulting.jpg",
    desc: "We guide businesses in digital transformation, cloud adoption, process optimization, and technology strategy. Our consulting ensures measurable results, improved efficiency, and long-term growth."
  },
  workshop: {
    title: "Workshops & Seminars",
    img: "images/workshop.jpg",
    desc: "We organize short focused workshops and seminars on trending technology topics like AI, Cloud, DevOps, Python, and Full Stack Development. These sessions include practical exercises and live project demos."
  }
};

// Show modal with details
function showServiceDetail(key){
  const service = services[key];
  document.getElementById('serviceImg').src = service.img;
  document.getElementById('serviceTitle').textContent = service.title;
  document.getElementById('serviceDesc').textContent = service.desc;
  document.getElementById('serviceModal').style.display = 'flex';
}

// Close modal
function closeServiceModal(){
  document.getElementById('serviceModal').style.display = 'none';
}

// Click outside modal to close
document.getElementById('serviceModal').addEventListener('click', function(e){
  if(e.target === this) closeServiceModal();
});

const provideData = {
  python: {
    title: "Python Full Stack",
    img: "images/python.jpg",
    desc: "Complete training in Python, Django, React, SQL, and deployment with projects. Hands-on learning with real-world applications."
  },
  datascience: {
    title: "Data Science & AI",
    img: "images/datascience.jpg",
    desc: "Machine Learning, Deep Learning, NLP and analytics with real datasets. Includes practical assignments and live projects."
  },
  cloud: {
    title: "Cloud & DevOps",
    img: "images/cloud.jpg",
    desc: "AWS/Azure/GCP, Docker, Kubernetes, CI/CD, and infrastructure automation. Learn to deploy scalable solutions."
  },
  frontend: {
    title: "Frontend & Backend",
    img: "images/frontend.jpg",
    desc: "React, JavaScript, Node, REST APIs, performance & security best-practices with real projects."
  }
};

function toggleProvideDetail(key) {
  const detailBox = document.getElementById('provideDetail');
  const data = provideData[key];

  // If already open for same key, hide
  if(detailBox.dataset.current === key) {
    detailBox.style.display = 'none';
    detailBox.dataset.current = '';
    return;
  }

  detailBox.innerHTML = `
    <img src="${data.img}" alt="${data.title}">
    <h3>${data.title}</h3>
    <p>${data.desc}</p>
  `;
  detailBox.style.display = 'block';
  detailBox.dataset.current = key;

  // Scroll smoothly to detail box
  detailBox.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function openModal(title, desc, img) {
  const modal = document.getElementById('modal');
  const modalImg = document.getElementById('modalImg');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');

  modalTitle.textContent = title;
  modalDesc.textContent = desc;

  // Show modal first
  modal.style.display = 'flex';

  // Then set image after small delay
  setTimeout(() => {
    modalImg.src = img;
  }, 10);  // 10ms delay ensures browser renders modal first
}

function closeModal() {
  const modal = document.getElementById('modal');
  modal.style.display = 'none';
  document.getElementById('modalImg').src = ''; // clear image for next open
}

function showProvideDetail(course) {
  const provideModal = document.getElementById('provideModal');
  const provideImg = document.getElementById('provideImg');
  const provideTitle = document.getElementById('provideTitle');
  const provideDesc = document.getElementById('provideDesc');

  // const courses = {
  //   'python': {
  //     title: 'Python Full Stack',
  //     desc: 'Complete Python Full Stack program with Django, Flask, JavaScript, HTML, CSS, and database integration.',
  //     img: 'images/python.jpg'
  //   },
  //   'datascience': {
  //     title: 'Data Science & AI',
  //     desc: 'Learn Data Analysis, Machine Learning, Deep Learning, and AI with real-world projects.',
  //     img: 'images/datascienceandAi.jpg'
  //   },
  //   'cloud': {
  //     title: 'Cloud & DevOps',
  //     desc: 'Master AWS, Azure, Docker, Kubernetes, CI/CD pipelines, and cloud architecture.',
  //     img: 'images/devops.jpg'
  //   },
  //   'frontend': {
  //     title: 'Frontend & Backend',
  //     desc: 'Frontend with React, Angular; Backend with Node.js, Express, and database management.',
  //     img: 'images/frontend and backend.jpg'
  //   }
  // };

  const data = courses[course];

  provideImg.src = data.img;
  provideImg.alt = data.title;
  provideTitle.innerText = data.title;
  provideDesc.innerText = data.desc;

  provideModal.style.display = 'flex';
}

function closeProvideModal() {
  const provideModal = document.getElementById('provideModal');
  provideModal.style.display = 'none';
}

function showServiceDetail(service) {
  const serviceModal = document.getElementById('serviceModal');
  const serviceImg = document.getElementById('serviceImg');
  const serviceTitle = document.getElementById('serviceTitle');
  const serviceDesc = document.getElementById('serviceDesc');

  // const services = {
  //   'training': {
  //     title: 'Corporate IT Training',
  //     desc: "We provide hands-on corporate IT training for employees, covering software tools, real projects, and industry best practices. Participants learn through practical assignments, live demos, and interactive sessions.",
  //     img: 'images/corporateittraining.jpg'
  //   },
  //   'software': {
  //     title: 'Software Development',
  //     desc: "Our team delivers scalable software solutions including web apps, mobile apps, and enterprise software. We follow modern development methodologies, ensure high performance and security, and implement real-time features.",
  //     img: 'images/softwaredevelopment.avif'
  //   },
  //   'consulting': {
  //     title: 'Consulting Services',
  //     desc: "We guide businesses in digital transformation, cloud adoption, process optimization, and technology strategy. Our consulting ensures measurable results, improved efficiency, and long-term growth.",
  //     img: 'images/consultingservices.jpg'
  //   },
  //   'workshop': {
  //     title: 'Workshops & Seminars',
  //     desc: "We organize short focused workshops and seminars on trending technology topics like AI, Cloud, DevOps, Python, and Full Stack Development. These sessions include practical exercises and live project demos.",
  //     img: 'images/workshopseminar.jpg'
  //   }
  // };

  const data = services[service];

  serviceImg.src = data.img;
  serviceImg.alt = data.title;
  serviceTitle.innerText = data.title;
  serviceDesc.innerText = data.desc;

  serviceModal.style.display = 'flex';
}

function closeServiceModal() {
  document.getElementById('serviceModal').style.display = 'none';
}

// Modal handling
const loginBtn = document.getElementById("loginBtn");
const modal = document.getElementById("loginModal");
const closeBtn = document.querySelector(".close");

loginBtn.onclick = () => modal.style.display = "flex";
closeBtn.onclick = () => modal.style.display = "none";
window.onclick = (e) => { if(e.target == modal) modal.style.display = "none"; };

// Login validation
const loginForm = document.getElementById("loginForm");
const loginMsg = document.getElementById("loginMsg");

let isLoggedIn = false;

loginForm.addEventListener("submit", function(e) {
  e.preventDefault();
  
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  if(user === "admin" && pass === "12345"){
    isLoggedIn = true;
    loginMsg.style.color = "green";
    loginMsg.textContent = "Login successful!";

    // Show employee/trainer forms + action buttons
    document.querySelectorAll(".form-card").forEach(el => el.style.display = "block");
    document.querySelectorAll(".delete-btn").forEach(btn => btn.style.display = "inline-block");
    document.querySelectorAll(".edit-btn").forEach(btn => btn.style.display = "inline-block");

    // Close modal
    setTimeout(()=> modal.style.display = "none", 1000);
  } else {
    loginMsg.style.color = "red";
    loginMsg.textContent = "Invalid username or password.";
  }
});

// By default hide forms & action buttons
document.querySelectorAll(".form-card").forEach(el => el.style.display = "none");
document.querySelectorAll(".delete-btn").forEach(btn => btn.style.display = "none");
document.querySelectorAll(".edit-btn").forEach(btn => btn.style.display = "none");

function updateCounts() {
  // Employees fixed text
  const empCount = document.getElementById('empCount');
  const empCountTop = document.getElementById('empCountTop');
  if (empCount) empCount.textContent = "20-25";
  if (empCountTop) empCountTop.textContent = "20-25";

  // Trainers fixed text
  const trainerCount = document.getElementById('trainerCount');
  const trainerCountTop = document.getElementById('trainerCountTop');
  if (trainerCount) trainerCount.textContent = "1000+";
  if (trainerCountTop) trainerCountTop.textContent = "1000+";
}

// Employee Photo Preview
document.getElementById("empPhoto").addEventListener("change", function(e) {
  const file = e.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function(event) {
      document.getElementById("employeePreview").innerHTML = `<img src="${event.target.result}" alt="Employee Photo">`;
    };
    reader.readAsDataURL(file);
  }
});

// Trainer Photo Preview
document.getElementById("trPhoto").addEventListener("change", function(e) {
  const file = e.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function(event) {
      document.getElementById("trainerPreview").innerHTML = `<img src="${event.target.result}" alt="Trainer Photo">`;
    };
    reader.readAsDataURL(file);
  }
});

// // Employee Photo Preview
// document.getElementById("employeePhoto").addEventListener("change", function(e) {
//   const file = e.target.files[0];
//   if (file) {
//     const reader = new FileReader();
//     reader.onload = function(event) {
//       document.getElementById("employeePreview").innerHTML = `<img src="${event.target.result}" alt="Employee Photo">`;
//     };
//     reader.readAsDataURL(file);
//   }
// });

// // Trainer Photo Preview
// document.getElementById("trainerPhoto").addEventListener("change", function(e) {
//   const file = e.target.files[0];
//   if (file) {
//     const reader = new FileReader();
//     reader.onload = function(event) {
//       document.getElementById("trainerPreview").innerHTML = `<img src="${event.target.result}" alt="Trainer Photo">`;
//     };
//     reader.readAsDataURL(file);
//   }
// });

// Employee Form
document.getElementById('employeeForm').addEventListener('submit', function(e){
    e.preventDefault();
    const name = document.getElementById('empName').value;
    const role = document.getElementById('empRole').value;
    const email = document.getElementById('empEmail').value;
    const photo = document.getElementById('empPhoto').files[0];

    const list = document.getElementById('employeeList');
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `<h3>${name}</h3><p>${role}</p><p>${email}</p>
                      ${photo ? `<img src="${URL.createObjectURL(photo)}" width="100">` : ''}`;
    list.appendChild(card);
    this.reset();
});

// Trainer Form
document.getElementById('trainerForm').addEventListener('submit', function(e){
    e.preventDefault();
    const name = document.getElementById('trName').value;
    const expertise = document.getElementById('trExpertise').value;
    const email = document.getElementById('trEmail').value;
    const experience = document.getElementById('trExperience').value;
    const photo = document.getElementById('trPhoto').files[0];

    const list = document.getElementById('trainerList');
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `<h3>${name}</h3><p>${expertise}</p><p>${email}</p><p>${experience} yrs</p>
                      ${photo ? `<img src="${URL.createObjectURL(photo)}" width="100">` : ''}`;
    list.appendChild(card);
    this.reset();
});

// Smooth scroll
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

// Mobile menu toggle
function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('show');
}

// ################################################################

// ================= Scroll Fade-in Animation =================
const panels = document.querySelectorAll('.panel');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('visible');
    }
  });
}, {threshold: 0.2});

panels.forEach(panel => observer.observe(panel));

// ================= Modal Animation =================
const modals = document.querySelectorAll('.modal');
modals.forEach(modal => {
  modal.addEventListener('transitionend', () => {
    if(!modal.classList.contains('show')){
      modal.style.display = 'none';
    }
  });
});

// ================= Service Card Click =================
function showServiceDetail(id){
  const modal = document.getElementById('serviceModal');
  modal.style.display = 'flex';
  modal.classList.add('show');
  let title = "", desc = "", img = "";
  if(id==="training"){
    title="Corporate IT Training";
    desc="We provide hands-on corporate IT training for employees, covering software tools, real projects, and industry best practices. Participants learn through practical assignments, live demos, and interactive sessions.";
    img="images/corporateittraining.jpg";
  } else if(id==="software"){
    title="Software Development";
    desc="Our team delivers scalable software solutions including web apps, mobile apps, and enterprise software. We follow modern development methodologies, ensure high performance and security, and implement real-time features.";
    img="images/softwaredevelopment.avif";
  } else if(id==="consulting"){
    title="Consulting Services";
    desc="We guide businesses in digital transformation, cloud adoption, process optimization, and technology strategy. Our consulting ensures measurable results, improved efficiency, and long-term growth.";
    img="images/consultingservices.jpg";
  } else if(id==="workshop"){
    title="Workshops & Seminars";
    desc= "We organize short focused workshops and seminars on trending technology topics like AI, Cloud, DevOps, Python, and Full Stack Development. These sessions include practical exercises and live project demos.";
    img="images/workshopseminar.jpg";
  }
  document.getElementById('serviceImg').src=img;
  document.getElementById('serviceTitle').innerText=title;
  document.getElementById('serviceDesc').innerText=desc;
}

function closeServiceModal(){
  const modal = document.getElementById('serviceModal');
  modal.classList.remove('show');
  setTimeout(()=>{modal.style.display="none"},300);
}

// ================= Provide Card Click =================
function showProvideDetail(id){
  const modal = document.getElementById('provideModal');
  modal.style.display = 'flex';
  modal.classList.add('show');
  let title = "", desc = "", img = "";
  if(id==="python"){
    title="Python Full Stack";
    desc='Complete Python Full Stack program with Django, Flask, JavaScript, HTML, CSS, and database integration.';
    img="images/python.jpg";
  } else if(id==="datascience"){
    title="Data Science & AI";
    desc='Learn Data Analysis, Machine Learning, Deep Learning, and AI with real-world projects.';
    img="images/datascienceandAi.jpg";
  } else if(id==="cloud"){
    title="Cloud & DevOps";
    desc= 'Master AWS, Azure, Docker, Kubernetes, CI/CD pipelines, and cloud architecture.';
    img="images/devops.jpg";
  } else if(id==="frontend"){
    title="Frontend & Backend";
    desc='Frontend with React, Angular; Backend with Node.js, Express, and database management.';
    img="images/frontend and backend.jpg";
  }
  document.getElementById('provideImg').src=img;
  document.getElementById('provideTitle').innerText=title;
  document.getElementById('provideDesc').innerText=desc;
}

function closeProvideModal(){
  const modal = document.getElementById('provideModal');
  modal.classList.remove('show');
  setTimeout(()=>{modal.style.display="none"},300);
}
// ++++++++++++++++++++++++++++++++++++++++++++++




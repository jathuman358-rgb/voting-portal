// ===============================
// CANDIDATES DATA
// ===============================
const candidates = [
    { name: "Ali Hassan", party: "Blue Party", color: "#3498db", votes: 0, img: "images/ali.jpg" },
    { name: "Fatma Omar", party: "Red Party", color: "#e74c3c", votes: 0, img: "images/fatma.jpg" },
    { name: "Bilal Athman", party: "Green Party", color: "#2ecc71", votes: 0, img: "images/bilal.jpg" },
    { name: "Mariam Mwinyi", party: "Yellow Party", color: "#f1c40f", votes: 0, img: "images/mariam.jpg" },
    { name: "Ismail Juma", party: "Purple Party", color: "#9b59b6", votes: 0, img: "images/ismail.jpg" },
    { name: "Najma Said", party: "Orange Party", color: "#e67e22", votes: 0, img: "images/najma.jpg" },
    { name: "Aisha Mohamed", party: "Pink Party", color: "#ff69b4", votes: 0, img: "images/aisha.jpg" },
    { name: "Hassan Saleh", party: "Grey Party", color: "#7f8c8d", votes: 0, img: "images/hassan.jpg" },
    { name: "Maryam Athman", party: "Brown Party", color: "#8b4513", votes: 0, img: "images/maryam.jpg" },
    { name: "Omar Khalid", party: "Teal Party", color: "#1abc9c", votes: 0, img: "images/omar.jpg" }
];

// ===============================
// LOAD SAVED DATA
// ===============================
let storedCandidates = JSON.parse(localStorage.getItem("candidates"));
let votedIDs = JSON.parse(localStorage.getItem("votedIDs")) || [];

if (storedCandidates) {
    for (let i = 0; i < candidates.length; i++) {
        candidates[i].votes = storedCandidates[i].votes;
    }
}

let selectedCandidate = null;

// ===============================
// INDEX PAGE FUNCTION
// ===============================
function continueVote() {
    const id = document.getElementById("userId").value.trim().toUpperCase();
    const error = document.getElementById("error");

    if (id.length !== 6) {
        error.textContent = "ID must be exactly 6 characters.";
        return;
    }

    if (votedIDs.includes(id)) {
        error.textContent = "This ID has already voted.";
        return;
    }

    localStorage.setItem("currentID", id);
    window.location.href = "vote.html";
}

// ===============================
// LOAD PAGE CONTENT
// ===============================
window.onload = function () {

    // VOTE PAGE
    if (document.getElementById("candidates")) {
        const container = document.getElementById("candidates");

        candidates.forEach((cand, index) => {
            const div = document.createElement("div");
            div.className = "candidate";
            div.innerHTML = `
                <img src="${cand.img}" alt="${cand.name}">
                <div class="candidate-name">${cand.name}</div>
                <div class="candidate-party" style="background:${cand.color}">
                    ${cand.party}
                </div>
            `;
            div.onclick = () => selectCandidate(index);
            container.appendChild(div);
        });
    }

    // RESULTS PAGE
    if (document.getElementById("results")) {
        showResults();
    }
};

// ===============================
// SELECT CANDIDATE
// ===============================
function selectCandidate(index) {
    selectedCandidate = index;

    document.querySelectorAll(".candidate").forEach((card, i) => {
        card.classList.toggle("selected", i === index);
    });
}

// ===============================
// SUBMIT VOTE → THANK YOU PAGE
// ===============================
function submitVote() {
    const id = localStorage.getItem("currentID");

    if (selectedCandidate === null) {
        alert("Please select a candidate.");
        return;
    }

    // Save vote
    candidates[selectedCandidate].votes += 1;
    votedIDs.push(id);

    localStorage.setItem("candidates", JSON.stringify(candidates));
    localStorage.setItem("votedIDs", JSON.stringify(votedIDs));

    // Clear session
    localStorage.removeItem("currentID");

    // Redirect to thank you page
    window.location.href = "thankyou.html";
}

// ===============================
// SHOW RESULTS
// ===============================
function showResults() {
    const resultsDiv = document.getElementById("results");
    resultsDiv.innerHTML = "";

    candidates.forEach(cand => {
        const div = document.createElement("div");
        div.textContent = `${cand.name} (${cand.party}) : ${cand.votes} votes`;
        resultsDiv.appendChild(div);
    });
}

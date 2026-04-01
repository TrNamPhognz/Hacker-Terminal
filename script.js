// ===== MATRIX EFFECT =====
const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

canvas.height = window.innerHeight;
canvas.width = window.innerWidth;

const letters = "01";
const fontSize = 14;
const columns = canvas.width / fontSize;

const drops = [];
for (let i = 0; i < columns; i++) drops[i] = 1;

function draw() {
    ctx.fillStyle = "rgba(0,0,0,0.05)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#0f0";
    ctx.font = fontSize + "px monospace";

    for (let i = 0; i < drops.length; i++) {
        const text = letters[Math.floor(Math.random()*letters.length)];
        ctx.fillText(text, i*fontSize, drops[i]*fontSize);

        if (drops[i]*fontSize > canvas.height) drops[i] = 0;
        drops[i]++;
    }
}
setInterval(draw, 33);

// ===== GAME STATE =====
let state = {
    level: 1,
    xp: 0,
    target: "None",
    hacking: false,
    password: Math.floor(Math.random()*9000 + 1000)
};

// ===== UI =====
const terminal = document.getElementById("terminal");
const input = document.getElementById("input");

function print(text) {
    terminal.innerHTML += text + "<br>";
    terminal.scrollTop = terminal.scrollHeight;
}

function updateUI() {
    document.getElementById("level").textContent = state.level;
    document.getElementById("xp").textContent = state.xp;
    document.getElementById("target").textContent = state.target;
}

// ===== LOGIN =====
function login() {
    const u = document.getElementById("user").value.trim();
    const p = document.getElementById("pass").value.trim();

    if (u === "admin" && p === "1234") {
        document.getElementById("login").style.display = "none";
        document.getElementById("game").style.display = "block";
        print("ACCESS GRANTED...");
    } else {
        alert("Sai tài khoản");
    }
}

// ===== GAME =====
function selectTarget(t) {
    state.target = t;
    print("[TARGET] " + t);
    updateUI();
}

// ===== COMMAND SYSTEM =====
input.addEventListener("keypress", function(e){
    if(e.key === "Enter"){
        run(input.value);
        input.value = "";
    }
});

function run(cmd) {
    print("> " + cmd);

    if (cmd === "help") {
        print("scan | connect | hack | bruteforce | ls | cat | clear");
    }

    else if (cmd === "scan") {
        print("Scanning " + state.target + "...");
    }

    else if (cmd === "connect") {
        print("Connected to " + state.target);
    }

    else if (cmd === "hack") {
        print("Firewall detected → use bruteforce");
    }

    else if (cmd === "bruteforce") {
        state.hacking = true;
        state.password = Math.floor(Math.random()*9000 + 1000);
        print("Enter 4-digit password:");
    }

    else if (state.hacking && !isNaN(cmd)) {
        if (parseInt(cmd) === state.password) {
            print("ACCESS GRANTED 💀");
            state.xp += 50;
            state.hacking = false;

            if (state.xp >= 100) {
                state.level++;
                state.xp = 0;
                print("🔥 LEVEL UP 🔥");
            }

            updateUI();
        } else {
            print("Wrong password...");
        }
    }

    else if (cmd === "ls") {
        print("secret.txt  data.log");
    }

    else if (cmd.startsWith("cat")) {
        print("████ CLASSIFIED DATA ████");
    }

    else if (cmd === "clear") {
        terminal.innerHTML = "";
    }

    else {
        print("Unknown command");
    }
}
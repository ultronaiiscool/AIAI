let sessionHistory = JSON.parse(localStorage.getItem("chatMemory") || "[]");
const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userInput");
const fileUpload = document.getElementById("fileUpload");
const loadingIndicator = document.getElementById("loadingIndicator");

changeLanguage("en");
renderMemory();

// RENDER FROM LOCAL STORAGE
function renderMemory() {
  chatBox.innerHTML = "";
  sessionHistory.forEach(m => addMessage(m.content, m.role));
}

// SEND CHAT
async function sendChat() {
  const text = userInput.value.trim();
  if (!text && !fileUpload.files.length) return;

  if (fileUpload.files.length) {
    loadingIndicator.textContent = locales[currentLang].uploading;
    loadingIndicator.style.display = "block";

    const fileText = await readFile(fileUpload.files[0]);
    addMessage(fileText, "user");
    sessionHistory.push({ role: "user", content: fileText });
    localStorage.setItem("chatMemory", JSON.stringify(sessionHistory));

    userInput.value = "";
    fileUpload.value = "";
    loadingIndicator.style.display = "none";

    await chatWithAI(fileText);
    return;
  }

  addMessage(text, "user");
  sessionHistory.push({ role: "user", content: text });
  localStorage.setItem("chatMemory", JSON.stringify(sessionHistory));
  userInput.value = "";

  await chatWithAI(text);
}

// READ FILE CONTENT
function readFile(file) {
  return new Promise(resolve => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.readAsText(file);
  });
}

// MAIN AI CALL
async function chatWithAI(prompt) {
  loadingIndicator.textContent = "AI Thinking...";
  loadingIndicator.style.display = "block";

  const model = document.getElementById("modelSelect").value;

  const res = await fetch("/.netlify/functions/chat", {
    method: "POST",
    body: JSON.stringify({ history: sessionHistory, model })
  });

  const data = await res.json();

  if (!res.ok) {
    addMessage("⚠️ " + (data.details || data.error), "ai");
    loadingIndicator.style.display = "none";
    return;
  }

  const reply = data.reply;
  sessionHistory.push({ role: "ai", content: reply });
  localStorage.setItem("chatMemory", JSON.stringify(sessionHistory));

  animateText(reply, "ai");
}

// APPEND MESSAGE TO CHAT
function addMessage(text, cls) {
  const div = document.createElement("div");
  div.className = `message ${cls}`;

  if (text.includes("```")) {
    const parts = text.split("```");

    parts.forEach((part, i) => {
      if (i % 2 === 0) {
        if (part.trim()) {
          const p = document.createElement("p");
          p.textContent = part.trim();
          div.appendChild(p);
        }
      } else {
        const codeWrapper = document.createElement("div");
        codeWrapper.className = "code-bubble";

        const pre = document.createElement("pre");
        const code = document.createElement("code");
        code.textContent = part.replace(/^(\w+\n)?/, ""); // remove optional language line
        pre.appendChild(code);

        const copyBtn = document.createElement("button");
        copyBtn.className = "copy-btn";
        copyBtn.textContent = "📋 Copy";
        copyBtn.onclick = () => {
          navigator.clipboard.writeText(code.textContent);
          copyBtn.textContent = "✅ Copied!";
          setTimeout(() => (copyBtn.textContent = "📋 Copy"), 1500);
        };

        codeWrapper.appendChild(copyBtn);
        codeWrapper.appendChild(pre);
        div.appendChild(codeWrapper);
      }
    });
  } else {
    div.textContent = text;
  }

  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
  return div;
}

// ANIMATED TYPING
function animateText(text, cls) {
  const block = addMessage("", cls);
  let i = 0;
  const speed = 18;

  const interval = setInterval(() => {
    block.textContent += text[i] || "";
    i++;
    if (i >= text.length) clearInterval(interval);
  }, speed);

  loadingIndicator.style.display = "none";
}

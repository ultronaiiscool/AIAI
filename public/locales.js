const locales = {
  en: {
    title: "AI Coding Assistant",
    send: "Send",
    placeholder: "Type a message...",
    uploading: "Uploading..."
  },
  es: {
    title: "Asistente de IA",
    send: "Enviar",
    placeholder: "Escribe un mensaje...",
    uploading: "Subiendo..."
  },
  fr: {
    title: "Assistant IA",
    send: "Envoyer",
    placeholder: "Tapez un message...",
    uploading: "Téléchargement..."
  }
};

let currentLang = "en";

function changeLanguage(lang) {
  currentLang = lang;
  document.getElementById("title").textContent = locales[lang].title;
  document.getElementById("userInput").placeholder = locales[lang].placeholder;
  document.querySelector("#inputArea button").textContent = locales[lang].send;
}

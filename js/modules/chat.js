function appendMessage(container, text, kind) {
  const row = document.createElement("div");
  row.className = kind === "visitor"
    ? "flex items-end justify-end space-x-2"
    : "flex items-start space-x-2";
  const bubble = document.createElement("div");
  bubble.className = kind === "visitor"
    ? "bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-2xl rounded-tr-none px-4 py-2 max-w-[85%]"
    : "bg-white rounded-2xl rounded-tl-none px-4 py-2 shadow-sm max-w-[85%]";
  const paragraph = document.createElement("p");
  paragraph.className = kind === "visitor" ? "text-sm" : "text-sm text-gray-700";
  paragraph.textContent = text;
  bubble.append(paragraph);
  row.append(bubble);
  container.append(row);
}

export function initChat() {
  const toggle = document.getElementById("chat-toggle");
  const windowElement = document.getElementById("chat-window");
  const closeButton = document.getElementById("chat-close");
  const input = document.getElementById("chat-input");
  const sendButton = document.getElementById("chat-send");
  const messages = document.getElementById("chat-messages");
  if (!toggle || !windowElement) return;

  toggle.setAttribute("aria-controls", "chat-window");
  toggle.setAttribute("aria-label", "Open spa chat preview");
  closeButton?.setAttribute("aria-label", "Close chat preview");
  input?.setAttribute("aria-label", "Message spa chat preview");
  sendButton?.setAttribute("aria-label", "Send message to spa chat preview");
  const setOpen = (isOpen) => {
    windowElement.classList.toggle("hidden", !isOpen);
    windowElement.classList.toggle("scale-95", !isOpen);
    windowElement.classList.toggle("scale-100", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
    if (isOpen) input?.focus();
  };
  toggle.setAttribute("aria-expanded", "false");
  toggle.addEventListener("click", () => {
    setOpen(windowElement.classList.contains("hidden"));
  });
  closeButton?.addEventListener("click", () => setOpen(false));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !windowElement.classList.contains("hidden")) setOpen(false);
  });

  const send = () => {
    const text = input?.value.trim();
    if (!text || !messages) return;
    appendMessage(messages, text, "visitor");
    input.value = "";
    messages.scrollTop = messages.scrollHeight;
    window.setTimeout(() => {
      appendMessage(messages, "Thanks for your message. This preview chat does not send messages to staff. Please use the Contact page to reach the spa team.", "support");
      messages.scrollTop = messages.scrollHeight;
    }, 500);
  };
  sendButton?.addEventListener("click", send);
  input?.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      send();
    }
  });
  document.querySelectorAll(".quick-reply").forEach((button) => {
    button.addEventListener("click", () => {
      if (!input) return;
      input.value = button.textContent.trim();
      send();
    });
  });
}

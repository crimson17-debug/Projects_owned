function logEvent(message) {
  const logList = document.getElementById("logList");
  const li = document.createElement("li");
  const now = new Date().toLocaleTimeString();
  li.textContent = `[${now}] ${message}`;
  logList.appendChild(li);
}

function sendAlert() {
  logEvent("🚨 Emergency Alert Sent to Ambulance");
}

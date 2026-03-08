const healthBtn = document.getElementById("healthBtn");
const greetBtn = document.getElementById("greetBtn");
const healthOut = document.getElementById("healthOut");
const greetOut = document.getElementById("greetOut");
const nameInput = document.getElementById("nameInput");

function formatResponse(data) {
  if (!data?.timestamp_utc) {
    return data;
  }

  const timestamp = new Date(data.timestamp_utc);

  if (Number.isNaN(timestamp.getTime())) {
    return data;
  }

  return {
    ...data,
    readable_local_time: timestamp.toLocaleString(),
    readable_utc_time: timestamp.toUTCString(),
  };
}

async function callApi(url, outputElement) {
  outputElement.textContent = "Loading...";

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || `Request failed with status ${response.status}`);
    }

    outputElement.textContent = JSON.stringify(formatResponse(data), null, 2);
  } catch (error) {
    outputElement.textContent = `Request failed: ${error.message}`;
  }
}

healthBtn.addEventListener("click", async () => {
  await callApi("/api/health", healthOut);
});

greetBtn.addEventListener("click", async () => {
  const name = nameInput.value.trim() || "friend";
  await callApi(`/api/greet?name=${encodeURIComponent(name)}`, greetOut);
});
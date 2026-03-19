const form = document.getElementById("freezeForm");
const sampleBtn = document.getElementById("sampleBtn");
const copyWalletBtn = document.getElementById("copyWallet");
const walletAddress = document.getElementById("walletAddress").textContent.trim();

const outputs = {
  nowLane: document.getElementById("nowLane"),
  backlog: document.getElementById("backlog"),
  riskNote: document.getElementById("riskNote"),
  message: document.getElementById("message"),
};

const sampleData = {
  project: "Launch support queue",
  goal: "Ship launch-critical assets by Friday",
  queue: [
    "Finalize landing page hero",
    "Approve ad copy",
    "Resize social image set",
    "Clean dashboard naming",
    "Polish internal notes",
  ].join("\n"),
  freezeRule: "Only work directly tied to launch traffic stays active",
  constraint: "Only one review window remains before launch",
  risk: "Launch slips and low-value tasks dilute execution quality",
};

function toItems(raw) {
  return raw
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
}

function buildFreeze(values) {
  const items = toItems(values.queue);
  const active = items.slice(0, 3);
  const parked = items.slice(3);

  outputs.nowLane.textContent = [
    `Freeze rule: ${values.freezeRule || "No freeze rule entered yet."}`,
    active.length > 0
      ? active.map((item, index) => `${index + 1}. ${item}`).join("\n")
      : "1. Add queue items to generate the frozen now-lane.",
  ].join("\n");

  outputs.backlog.textContent =
    parked.length > 0
      ? parked.map((item) => `- ${item}`).join("\n")
      : "- No parked backlog yet.";

  outputs.riskNote.textContent = [
    `Project: ${values.project || "No project entered yet."}`,
    `Current goal: ${values.goal || "No goal entered yet."}`,
    `Constraint: ${values.constraint || "No constraint entered yet."}`,
    `If the queue stays unfrozen, ${values.risk || "delivery quality will drop"}.`,
  ].join("\n");

  outputs.message.textContent = [
    `For ${values.project || "this project"}, I am freezing the current queue so the work that matters most moves first.`,
    ``,
    `Frozen now-lane: ${active.join(", ") || "no active items yet"}.`,
    `Parked backlog: ${parked.join(", ") || "nothing parked yet"}.`,
    ``,
    `Given ${values.constraint || "current constraints"}, this is the cleanest path to protect ${values.goal || "the current goal"} and avoid ${values.risk || "avoidable queue drift"}.`,
  ].join("\n");
}

function readForm() {
  const data = new FormData(form);
  return {
    project: String(data.get("project") || "").trim(),
    goal: String(data.get("goal") || "").trim(),
    queue: String(data.get("queue") || "").trim(),
    freezeRule: String(data.get("freezeRule") || "").trim(),
    constraint: String(data.get("constraint") || "").trim(),
    risk: String(data.get("risk") || "").trim(),
  };
}

async function copyText(text, button) {
  try {
    await navigator.clipboard.writeText(text);
    const original = button.textContent;
    button.textContent = "Copied";
    window.setTimeout(() => {
      button.textContent = original;
    }, 1200);
  } catch {
    button.textContent = "Copy failed";
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  buildFreeze(readForm());
});

sampleBtn.addEventListener("click", () => {
  Object.entries(sampleData).forEach(([key, value]) => {
    const field = document.getElementById(key);
    if (field) {
      field.value = value;
    }
  });
  buildFreeze(sampleData);
});

copyWalletBtn.addEventListener("click", () => {
  copyText(walletAddress, copyWalletBtn);
});

document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", () => {
    const key = button.getAttribute("data-copy");
    const block = outputs[key];
    if (block) {
      copyText(block.textContent, button);
    }
  });
});

buildFreeze(sampleData);

function send() {
    console.log("moro");

    let a = parseInt(document.getElementById("amount").value, 10);
    let m = document.getElementById("message1").value; 
    let d = parseInt(document.getElementById("delay").value, 10);
    let w = document.getElementById("webhook").value;
if (a > 0 && d >= 1 && w.startsWith("https://discord.com/api/webhooks/")) {
    handleRequest(w, m, a, d)
    console.log("Toimii");
} else {
    console.log("Ei toimi");
  }
}

async function handleRequest(w, m, a, d) {
  for (let x = 0; x < a; x++) {
    await httpsRequest(w, m); 
    await time(d * 1000);
  }
}

function time(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}


async function httpsRequest(w, m) {
  try {
    let res = await fetch(w, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: m })
    });
    if (!res.ok) throw new Error("Virhe: " + res.status);
    console.log("Lähetetty!");
  } catch (e) {
    console.error("Lähetys epäonnistui:", e);
  }
}

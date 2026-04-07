async function checkBIN() {
    let card = document.getElementById("card").value;
    let result = document.getElementById("result");
    if (card.length < 6) { result.innerHTML = "⚠ Enter at least 6 digits"; return; }
    let bin = card.substring(0, 6);
    try {
        let res = await fetch("https://<YOUR_BACKEND_URL>/api/bin/" + bin);
        let data = await res.json();
        result.innerHTML = `💳 ${data.scheme}<br>🏦 ${data.bank}<br>💼 ${data.type}<br>🌍 ${data.country}`;
    } catch { result.innerHTML = "❌ Error fetching data"; }
}
document.getElementById("optimizeBtn").addEventListener("click", async () => {
  const url = document.getElementById("urlInput").value.trim();
  if (!url) return alert("Please enter a valid website URL!");

  const btn = document.getElementById("optimizeBtn");
  btn.innerText = "Analyzing...";
  btn.disabled = true;

  try {
    const res = await fetch("/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url })
    });
    const data = await res.json();

    if (data.error) throw new Error(data.error);

    document.getElementById("issues").textContent = data.detected_issues;
    document.getElementById("autofix").textContent = data.auto_fix;

    const ctx = document.getElementById("scoreChart");
    new Chart(ctx, {
      type: "bar",
      data: {
        labels: ["Initial SEO", "Optimized SEO", "Initial AEO", "Optimized AEO"],
        datasets: [{
          label: "Score (%)",
          data: [data.initial_seo, data.optimized_seo, data.initial_aeo, data.optimized_aeo],
          backgroundColor: ["#f97316", "#10b981", "#8b5cf6", "#ec4899"]
        }]
      },
      options: {
        scales: { y: { beginAtZero: true, max: 100 } },
        plugins: { legend: { display: false } }
      }
    });

    const improvement = (data.optimized_seo > data.initial_seo || data.optimized_aeo > data.initial_aeo);
    document.getElementById("improvementText").innerHTML = improvement
      ? "✅ Ranking Improved Successfully!"
      : "⚠ No Improvement Detected – Try Again.";
      // Update table values
document.getElementById("seoBefore").textContent = data.initial_seo + "%";
document.getElementById("seoAfter").textContent = data.optimized_seo + "%";
document.getElementById("aeoBefore").textContent = data.initial_aeo + "%";
document.getElementById("aeoAfter").textContent = data.optimized_aeo + "%";

  } catch (err) {
    alert("Error: " + err.message);
  } finally {
    btn.innerText = "Execute Real-Time Optimization";
    btn.disabled = false;
  }
});
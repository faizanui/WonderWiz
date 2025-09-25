async function askAI() {
  const question = document.getElementById("questionInput").value;
  const answerBox = document.getElementById("answerBox");
  answerBox.innerHTML = "Thinking... 🤔";

  const response = await fetch("/ask", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question })
  });

  const data = await response.json();
  answerBox.innerHTML = data.answer || "Oops! Something went wrong.";
}
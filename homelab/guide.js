/* Copy buttons on the command boxes */
document.querySelectorAll(".copy").forEach(b => b.addEventListener("click", async () => {
  const code = b.closest(".code").querySelector("code");
  try {
    await navigator.clipboard.writeText(code.textContent);
    b.textContent = "Copied";
  } catch {
    getSelection().selectAllChildren(code);
    b.textContent = "Selected";
  }
  setTimeout(() => b.textContent = "Copy", 1600);
}));

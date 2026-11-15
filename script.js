const toast = document.getElementById("toast");
let toastTimer;

document.querySelectorAll(".copy").forEach(button => {
  button.addEventListener("click", async () => {
    const code = button.parentElement.querySelector("code").textContent;
    try {
      await navigator.clipboard.writeText(code);
      toast.textContent = "CSS copied to clipboard";
      toast.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
    } catch {
      toast.textContent = "Clipboard access unavailable in this browser";
      toast.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
    }
  });
});

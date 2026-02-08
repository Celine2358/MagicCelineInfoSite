document.addEventListener("DOMContentLoaded", () => {
  const btnUpdate = document.getElementById("btnUpdate");
  if (btnUpdate) {
    btnUpdate.addEventListener("click", () => {
      window.location.reload();
    });
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page || "page";
  const checks = [...document.querySelectorAll("input[data-progress]")];
  checks.forEach(c => {
    const key = `sysadmin-course:${page}:${c.dataset.progress}`;
    c.checked = localStorage.getItem(key) === "1";
    c.addEventListener("change", () => {
      localStorage.setItem(key, c.checked ? "1" : "0");
      update();
    });
  });
  function update(){
    if(!checks.length) return;
    const done=checks.filter(x=>x.checked).length;
    document.querySelectorAll("[data-progress-count]").forEach(x=>x.textContent=`${done}/${checks.length}`);
    document.querySelectorAll("[data-progress-bar]").forEach(x=>x.style.width=`${(done/checks.length)*100}%`);
  }
  update();
  document.querySelectorAll("[data-reset-progress]").forEach(btn=>btn.addEventListener("click",()=>{
    checks.forEach(c=>{c.checked=false;localStorage.removeItem(`sysadmin-course:${page}:${c.dataset.progress}`)});
    update();
  }));
});

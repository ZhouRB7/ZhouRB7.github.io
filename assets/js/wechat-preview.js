const wechatOpen = document.getElementById("wechat-open");
const wechatPreview = document.getElementById("wechat-preview");

if (typeof wechatPreview.showModal === "function") {
  wechatOpen.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    wechatPreview.showModal();
  });

  wechatPreview.addEventListener("click", () => wechatPreview.close());
  wechatPreview.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      wechatPreview.close();
    }
  });
}

(function () {
  function setupGallery(root) {
    var main = root.querySelector("[data-gallery-main]");
    var thumbs = Array.prototype.slice.call(root.querySelectorAll("[data-gallery-thumb]"));
    if (!main || !thumbs.length) return;

    function show(index) {
      var thumb = thumbs[index];
      if (!thumb) return;
      main.src = thumb.getAttribute("data-src");
      main.alt = thumb.getAttribute("data-alt");
      thumbs.forEach(function (item, i) {
        var selected = i === index;
        item.setAttribute("aria-selected", selected ? "true" : "false");
        item.tabIndex = selected ? 0 : -1;
      });
      thumb.focus();
    }

    thumbs.forEach(function (thumb, index) {
      thumb.addEventListener("click", function () {
        show(index);
      });
      thumb.addEventListener("keydown", function (event) {
        var next = index;
        if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % thumbs.length;
        else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (index - 1 + thumbs.length) % thumbs.length;
        else if (event.key === "Home") next = 0;
        else if (event.key === "End") next = thumbs.length - 1;
        else return;
        event.preventDefault();
        show(next);
      });
    });
  }

  document.querySelectorAll("[data-gallery]").forEach(setupGallery);
})();

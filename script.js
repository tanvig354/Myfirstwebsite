document.addEventListener('DOMContentLoaded', function () {
  const btn = document.querySelector('.btn');
  if (btn) {
    btn.addEventListener('click', function () {
      // Simple feedback — kept in external script
      alert('Thanks for clicking!');
    });
  }
});

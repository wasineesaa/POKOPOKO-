(() => {
  const baseTitle = document.title;
  document.addEventListener('visibilitychange', () => {
    document.title = document.hidden ? '🐷 กลับมาหยอดกระปุกก่อน • POKOPOKO' : baseTitle;
  });
})();

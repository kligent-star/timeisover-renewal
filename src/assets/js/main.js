const menuButton = document.querySelector('[data-menu-button]');
const nav = document.querySelector('[data-nav]');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });
}

const copyButton = document.querySelector('[data-copy-link]');
if (copyButton) {
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      copyButton.textContent = '복사 완료';
      setTimeout(() => (copyButton.textContent = '링크 복사'), 1800);
    } catch (error) {
      copyButton.textContent = '주소창 링크를 복사하세요';
    }
  });
}

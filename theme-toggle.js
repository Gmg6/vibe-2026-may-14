class ThemeToggle extends HTMLElement {
  constructor() {
    super();
    const shadow = this.attachShadow({ mode: 'open' });

    const container = document.createElement('div');
    container.setAttribute('class', 'container');

    const button = document.createElement('button');
    button.setAttribute('aria-label', 'Toggle Day/Night');
    
    const icon = document.createElement('span');
    icon.setAttribute('class', 'icon');
    button.appendChild(icon);

    button.addEventListener('click', () => {
      document.body.classList.toggle('dark');
      this.updateState();
    });

    const style = document.createElement('style');
    style.textContent = `
      .container {
        position: fixed;
        top: 2rem;
        right: 2rem;
        z-index: 2000;
      }
      button {
        width: 4rem;
        height: 4rem;
        border-radius: 50%;
        border: none;
        background: var(--surface-color);
        backdrop-filter: blur(8px);
        box-shadow: 0 8px 32px var(--shadow-color);
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        border: 1px solid var(--border-color);
      }
      button:hover {
        transform: scale(1.1) rotate(15deg);
      }
      button:active {
        transform: scale(0.9);
      }
      .icon {
        font-size: 2rem;
        transition: transform 0.5s ease;
      }
      :host-context(body.dark) .icon::after {
        content: "🌙";
      }
      :host-context(body:not(.dark)) .icon::after {
        content: "☀️";
      }
    `;

    shadow.appendChild(style);
    shadow.appendChild(container);
    container.appendChild(button);

    // Initial state
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      document.body.classList.add('dark');
    }
  }

  updateState() {
    const isDark = document.body.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }
}

customElements.define('theme-toggle', ThemeToggle);

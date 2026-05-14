class TotoNumberGenerator extends HTMLElement {
  constructor() {
    super();
    const shadow = this.attachShadow({ mode: 'open' });

    const wrapper = document.createElement('div');
    wrapper.setAttribute('class', 'card');

    const header = document.createElement('div');
    header.setAttribute('class', 'header');
    header.innerHTML = `
      <h2>Lucky Toto Numbers</h2>
      <p>Your path to fortune starts here</p>
    `;

    const numbersContainer = document.createElement('div');
    numbersContainer.setAttribute('class', 'numbers-grid');

    const actionArea = document.createElement('div');
    actionArea.setAttribute('class', 'action-area');

    const button = document.createElement('button');
    button.innerHTML = '<span>Generate Lucky Set</span>';
    button.addEventListener('click', () => this.animateAndGenerate(numbersContainer));

    const style = document.createElement('style');
    style.textContent = `
      :host {
        display: block;
        perspective: 1000px;
      }
      .card {
        background: var(--surface-color);
        backdrop-filter: blur(12px);
        border: 1px solid var(--border-color);
        border-radius: 24px;
        padding: 3rem;
        box-shadow: 0 20px 40px var(--shadow-color);
        max-width: 500px;
        width: 90vw;
        text-align: center;
        transition: transform 0.3s ease;
      }
      .card:hover {
        transform: translateY(-5px);
      }
      .header h2 {
        margin: 0;
        font-size: 2rem;
        background: var(--ball-bg);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        font-weight: 800;
      }
      .header p {
        margin: 0.5rem 0 2rem 0;
        opacity: 0.7;
        font-size: 0.9rem;
      }
      .numbers-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 1.5rem;
        margin-bottom: 2.5rem;
      }
      @media (min-width: 400px) {
        .numbers-grid {
          grid-template-columns: repeat(6, 1fr);
          gap: 1rem;
        }
      }
      .number-ball {
        aspect-ratio: 1;
        background: var(--ball-bg);
        color: var(--ball-text);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 700;
        font-size: 1.25rem;
        box-shadow: 0 8px 16px var(--shadow-color), inset 0 -4px 8px rgba(0,0,0,0.2);
        animation: popIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) both;
      }
      button {
        position: relative;
        padding: 1rem 2rem;
        background: var(--primary-color);
        color: white;
        border: none;
        border-radius: 12px;
        cursor: pointer;
        font-size: 1.1rem;
        font-weight: 700;
        overflow: hidden;
        transition: all 0.3s ease;
        box-shadow: 0 10px 20px -5px var(--primary-color);
      }
      button:hover {
        transform: translateY(-2px);
        box-shadow: 0 15px 30px -5px var(--primary-color);
      }
      button span {
        position: relative;
        z-index: 1;
      }
      @keyframes popIn {
        from { opacity: 0; transform: scale(0) rotate(-45deg); }
        to { opacity: 1; transform: scale(1) rotate(0); }
      }
      .spinning {
        animation: spin 0.1s linear infinite;
      }
      @keyframes spin {
        0% { transform: scale(1.1) rotate(0); }
        100% { transform: scale(1.1) rotate(360deg); }
      }
    `;

    shadow.appendChild(style);
    shadow.appendChild(wrapper);
    wrapper.appendChild(header);
    wrapper.appendChild(numbersContainer);
    wrapper.appendChild(actionArea);
    actionArea.appendChild(button);

    this.generateNumbers(numbersContainer);
  }

  animateAndGenerate(container) {
    const balls = container.querySelectorAll('.number-ball');
    balls.forEach((ball, i) => {
      setTimeout(() => {
        ball.style.animation = 'none';
        ball.offsetHeight; // trigger reflow
        ball.style.animation = `popIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) both`;
        if (i === balls.length - 1) {
          this.generateNumbers(container);
        }
      }, i * 50);
    });
  }

  generateNumbers(container) {
    container.innerHTML = '';
    const numbers = [];
    while (numbers.length < 6) {
      const num = Math.floor(Math.random() * 49) + 1;
      if (!numbers.includes(num)) {
        numbers.push(num);
      }
    }
    numbers.sort((a, b) => a - b).forEach((num, i) => {
      const ball = document.createElement('div');
      ball.setAttribute('class', 'number-ball');
      ball.style.animationDelay = `${i * 0.1}s`;
      ball.textContent = num;
      container.appendChild(ball);
    });
  }
}

customElements.define('toto-number-generator', TotoNumberGenerator);

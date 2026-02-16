const buttons = document.querySelectorAll("button");

console.log("buttons : ", buttons);

buttons.forEach(button => {
  console.log('button', button);
  const name = button.classList[0];
  console.log('name', name);
  
  button.addEventListener("click", () => {
      alert(`Bonjour ${name}`);
  });
});

class UICounter extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.count = 0;
  }
  
  connectedCallback() {
    console.log("mon composant : Counter est initialisÃ©")
    this.render();
  }
  
  render() {
    this.shadowRoot.innerHTML = `
      <div>
        <p>Counter : ${this.count}</p>
        <button id="inc">+</button>
        <button id="dec">-</button>
      </div>
    `
    
    this.shadowRoot.getElementById('inc').onclick = (event) => {
      this.count = this.count + 1; 
      console.log(this.count);
      this.render();
    }
    
    this.shadowRoot.getElementById('dec').onclick = (event) => {
      this.count = this.count - 1;
      console.log(this.count);
      this.render();
    }
  }
  
}

customElements.define('ui-counter', UICounter);
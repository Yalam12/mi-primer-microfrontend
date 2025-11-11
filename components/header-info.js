class HeaderInfo extends HTMLElement {
  constructor() {
    super();
    const shadow = this.attachShadow({ mode: "open" });
    const container = document.createElement("header");
    container.innerHTML = `
      <h1>Mi primer microfrontend</h1>
      <p>Ejemplo de integración de Web Components en una sola página.</p>`;
    const style = document.createElement("style");
    style.textContent = `
      header { background: #111827; color: #fff; padding: 1.5rem 1rem; text-align: center; }
      h1 { margin: 0; font-size: 1.6rem; }
      p { margin: 0.4rem 0 0; opacity: 0.8; }`;
    shadow.appendChild(style);
    shadow.appendChild(container);
  }
}
customElements.define("header-info", HeaderInfo);

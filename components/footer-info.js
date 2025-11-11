class FooterInfo extends HTMLElement {
  constructor() {
    super();
    const shadow = this.attachShadow({ mode: "open" });
    const footer = document.createElement("footer");
    const year = new Date().getFullYear();
    footer.innerHTML = `<p>© ${year} Mi primer microfrontend. Construido con Web Components.</p>`;
    const style = document.createElement("style");
    style.textContent = `
      footer { background: #e5e7eb; padding: 1rem; text-align: center; color: #4b5563; font-size: 0.875rem; }`;
    shadow.appendChild(style);
    shadow.appendChild(footer);
  }
}
customElements.define("footer-info", FooterInfo);

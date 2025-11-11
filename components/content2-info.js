class Content2Info extends HTMLElement {
  constructor() {
    super();
    const shadow = this.attachShadow({ mode: "open" });
    const section = document.createElement("section");
    section.innerHTML = `
      <h2>Segundo microfrontend</h2>
      <p>Este es el componente <strong>&lt;content2-info&gt;</strong>. Aquí podrías mostrar datos de otra API.</p>
      <div class="badge">Estado: OK</div>`;
    const style = document.createElement("style");
    style.textContent = `
      section { background: #fff; border-radius: 0.75rem; box-shadow: 0 10px 25px rgba(15, 23, 42, 0.03); padding: 1.2rem 1.4rem 1.4rem; }
      h2 { margin-top: 0; font-size: 1.1rem; color: #111827; }
      p { color: #374151; margin-bottom: 1rem; }
      .badge { display: inline-block; background: #ecfdf3; color: #166534; padding: 0.35rem 0.75rem; border-radius: 9999px; font-size: 0.75rem; font-weight: 600; }`;
    shadow.appendChild(style);
    shadow.appendChild(section);
  }
}
customElements.define("content2-info", Content2Info);

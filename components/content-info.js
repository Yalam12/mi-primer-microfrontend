class ContentInfo extends HTMLElement {
  constructor() {
    super();
    const shadow = this.attachShadow({ mode: "open" });
    const wrapper = document.createElement("section");
    wrapper.innerHTML = `
      <h2>Componente principal</h2>
      <p>Este es el componente <strong>&lt;content-info&gt;</strong>. Podría venir de otro repositorio o equipo.</p>
      <ul><li>Encapsulado</li><li>Estilos propios</li><li>Cargado como módulo</li></ul>`;
    const style = document.createElement("style");
    style.textContent = `
      section { background: #fff; border-radius: 0.75rem; box-shadow: 0 10px 25px rgba(15, 23, 42, 0.03); padding: 1.2rem 1.4rem 1.4rem; }
      h2 { margin-top: 0; font-size: 1.25rem; color: #111827; }
      p { color: #374151; }
      ul { margin-top: 0.75rem; padding-left: 1.25rem; color: #4b5563; }`;
    shadow.appendChild(style);
    shadow.appendChild(wrapper);
  }
}
customElements.define("content-info", ContentInfo);

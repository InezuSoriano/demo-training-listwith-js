import { LitElement, html, css } from "https://unpkg.com/lit@3.1.0/index.js?module";

export class TodoItem extends LitElement {
  static properties = {
    task: { type: Object }
  };

  static styles = css`
    :host {
      display: block;
      margin: 0.5rem 0;
    }
    .item {
      display: flex;
      align-items: center;
      background: #fff;
      border-radius: 6px;
      padding: 0.5rem 0.8rem;
      box-shadow: 0 1px 3px rgba(0,0,0,0.1);
      transition: background 0.3s ease;
    }
    .item.completed {
      background: #e8f5e9;
      text-decoration: line-through;
      color: #397d2eff;
    }
    .text {
      flex: 1;
      margin-left: 0.5rem;
      font-size: 1rem;
    }
    button {
      border: none;
      background: transparent;
      cursor: pointer;
      font-size: 1.2rem;
      color: #000000ff;
      transition: color 0.3s;
    }
    button:hover {
      color: #a23131ff;
    }
  `;

  constructor() {
    super();
    this.task = { id: 0, text: "", completed: false };
  }

  _toggleCompleted(e) {
    this.dispatchEvent(new CustomEvent("toggle-completed", {
      detail: { id: this.task.id },
      bubbles: true,
      composed: true
    }));
  }

  _deleteTask() {
    this.dispatchEvent(new CustomEvent("delete-task", {
      detail: { id: this.task.id },
      bubbles: true,
      composed: true
    }));
  }

  render() {
    return html`
      <div class="item ${this.task.completed ? 'completed' : ''}">
        <input
          type="checkbox"
          .checked=${this.task.completed}
          @change=${this._toggleCompleted}
          aria-label="Marcar tarea completada"
        />
        <span class="text">${this.task.text}</span>
        <button @click=${this._deleteTask} aria-label="Eliminar tarea">✕</button>
      </div>
    `;
  }
}

customElements.define("todo-item", TodoItem);

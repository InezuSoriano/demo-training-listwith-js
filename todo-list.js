import { LitElement, html, css } from "https://unpkg.com/lit@3.1.0/index.js?module";
import "./todo-item.js";

export class TodoList extends LitElement {
  static properties = {
    tasks: { type: Array }
  };

  static styles = css`
    :host {
      display: block;
      max-width: 400px;
      width: 100%;
      background: #ffffff;
      border-radius: 10px;
      padding: 1rem 1.5rem 1.5rem;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    h1 {
      font-size: 1.5rem;
      text-align: center;
      margin-bottom: 1rem;
      color: #333;
    }
    form {
      display: flex;
      gap: 0.5rem;
      margin-bottom: 1rem;
    }
    input[type="text"] {
      flex: 1;
      padding: 0.5rem;
      font-size: 1rem;
      border: 1px solid #ccc;
      border-radius: 4px;
    }
    button {
      background: #0288d1;
      color: #fff;
      border: none;
      padding: 0.5rem 0.8rem;
      border-radius: 4px;
      cursor: pointer;
      transition: background 0.3s;
    }
    button:hover {
      background: #0277bd;
    }
    .empty {
      text-align: center;
      color: #888;
      font-style: italic;
    }
  `;

  constructor() {
    super();
    this.tasks = [];
  }

  _addTask(e) {
    e.preventDefault();
    const input = this.renderRoot.querySelector("#newTask");
    const text = input.value.trim();
    if (!text) return;
    const newTask = {
      id: Date.now(),
      text,
      completed: false
    };
    this.tasks = [...this.tasks, newTask];
    input.value = "";
  }

  _handleToggle(e) {
    const id = e.detail.id;
    this.tasks = this.tasks.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    );
  }

  _handleDelete(e) {
    const id = e.detail.id;
    this.tasks = this.tasks.filter(t => t.id !== id);
  }

  render() {
    return html`
      <h1>Lista de Tareas</h1>
      <form @submit=${this._addTask}>
        <input id="newTask" type="text" placeholder="Nueva tarea..." aria-label="Nueva tarea" />
        <button type="submit">Añadir</button>
      </form>

      ${this.tasks.length === 0
        ? html`<p class="empty">No hay tareas aún.</p>`
        : this.tasks.map(task =>
            html`<todo-item
              .task=${task}
              @toggle-completed=${this._handleToggle}
              @delete-task=${this._handleDelete}
            ></todo-item>`
          )
      }
    `;
  }
}

customElements.define("todo-list", TodoList);

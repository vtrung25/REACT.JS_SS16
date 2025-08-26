import { Component } from 'react'

export default class Exercises03 extends Component {
  render() {
    return (
      <div style={{ display: "flex", gap: 5, padding: 10 }}>
        <button
          style={{
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            padding: "10px 20px",
            borderRadius: 4,
            cursor: "pointer",
          }}
        >
          Primary
        </button>
        <button
          style={{
            backgroundColor: "#6c757d",
            color: "white",
            border: "none",
            padding: "10px 20px",
            borderRadius: 4,
            cursor: "pointer",
          }}
        >
          Secondary
        </button>
        <button
          style={{
            backgroundColor: "#28a745",
            color: "white",
            border: "none",
            padding: "10px 20px",
            borderRadius: 4,
            cursor: "pointer",
          }}
        >
          Success
        </button>
        <button
          style={{
            backgroundColor: "#ffc107",
            color: "white",
            border: "none",
            padding: "10px 20px",
            borderRadius: 4,
            cursor: "pointer",
          }}
        >
          Warning
        </button>
        <button
          style={{
            backgroundColor: "#dc3545",
            color: "white",
            border: "none",
            padding: "10px 20px",
            borderRadius: 4,
            cursor: "pointer",
          }}
        >
          Danger
        </button>
        <button
          style={{
            backgroundColor: "#17a2b8",
            color: "white",
            border: "none",
            padding: "10px 20px",
            borderRadius: 4,
            cursor: "pointer",
          }}
        >
          Info
        </button>
        <button
          style={{
            backgroundColor: "#f8f9fa",
            color: "black",
            border: "1px solid #ced4da",
            padding: "10px 20px",
            borderRadius: 4,
            cursor: "pointer",
          }}
        >
          Light
        </button>
        <button
          style={{
            backgroundColor: "#343a40",
            color: "white",
            border: "none",
            padding: "10px 20px",
            borderRadius: 4,
            cursor: "pointer",
          }}
        >
          Dark
        </button>
        <a
          href="#"
          style={{
            backgroundColor: "#007bff",
            color: "white",
            textDecoration: "none",
            padding: "10px 20px",
            borderRadius: 4,
            display: "inline-block",
            cursor: "pointer",
          }}
        >
          Link
        </a>
      </div>
    );
  }
}
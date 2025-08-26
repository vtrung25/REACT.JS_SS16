import React, { Component } from "react";
interface State{
    isLoggedIn: boolean,
    message: string,
    btn: string
}
export default class LoginPrompt extends Component<object, State> {
    constructor(props: object){
        super(props)
        this.state = {
            isLoggedIn: false,
            message: "Vui lòng đăng nhập để tiếp tục.",
            btn: "Đăng nhập"
        }
    }
    handleChange = () =>{
        const login = this.state.isLoggedIn
        this.setState({
            isLoggedIn: !login,
            message:login ? "Vui lòng đăng nhập để tiếp tục." : "Xin chào, User",
            btn:login ? "Đăng nhập" : "Đăng xuất"
        })
    }
  render() {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          backgroundColor: "#1a1a1a",
        }}
      >
        <div
          style={{
            backgroundColor: "#f0f8ff",
            padding: "20px 40px",
            borderRadius: "12px",
            textAlign: "center",
            boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
          }}
        >
          <p
            style={{
              fontSize: "18px",
              fontWeight: "bold",
              marginBottom: "20px",
            }}
          >
            {this.state.message}
          </p>
          <button
            style={{
              backgroundColor: "#1877f2",
              color: "#fff",
              border: "none",
              padding: "10px 20px",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: "bold",
              fontSize: "16px",
            }}
            onClick={this.handleChange}
          >
            {this.state.btn}
          </button>
        </div>
      </div>
    );
  }
}

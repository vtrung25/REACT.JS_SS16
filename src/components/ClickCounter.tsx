import React, { Component } from 'react'
interface State{
  count: number
}
export default class ClickCounter extends Component<object, State> {
  constructor(props: object){
    super(props)
    this.state = {
      count: 0
    }
  }
  handleChange = () =>{
    const click = this.state.count + 1;
    this.setState({count: click})
  }
  render() {
    return (
      <div>
        <h2>Count: {this.state.count}</h2>
        <br />
        <button onClick={this.handleChange}>Click me</button>
      </div>
    )
  }
}

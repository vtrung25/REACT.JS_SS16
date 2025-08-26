import React, { Component } from 'react'

export default class Ex3 extends Component {
  render() {
    return (
       <div className="color-palette">
        <div className="color-block primary">Primary</div>
        <div className="color-block secondary">Secondary</div>
        <div className="color-block success">Success</div>
        <div className="color-block warning">Warning</div>
        <div className="color-block danger">Danger</div>
        <div className="color-block info">Info</div>
        <div className="color-block light">Light</div>
        <div className="color-block dark">Dark</div>
      </div>
    )
  }
}

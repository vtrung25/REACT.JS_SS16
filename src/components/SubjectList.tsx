import React, { Component } from 'react'

export default class SubjectList extends Component {
    subject: string[] = ["Toán", "Văn", "Anh", "Hóa", "Sinh"];
  render() {
    return (
      <div>
        <h2>Danh sách môn học</h2>
        <ul>
            {this.subject.map((subject, index)=>
            <li key = {index}>{subject}</li>
            )}
        </ul>
      </div>
    )
  }
}

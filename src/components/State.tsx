import React, { Component } from 'react'
type Task={
    id: number,
    name: string,
    completed: boolean,
}

type InitialState={
    taskName: string,
    todo:Task[],
    fullName:string,
    isActive: boolean,
}

export default class State extends Component<{}, InitialState> {
constructor(props:{}){
    super(props);
    this.state = {
        taskName:"",
        todo:[
            {
                id: 1,
                name: "html",
                completed: false,
            },
            {
                id: 2,
                name: "css",
                completed: true,
            },
        ],
        fullName:"Bàng Trọng Tú",
        isActive:true,
    }
}
  render() {
    return (
      <div>
        học về state
        <p>Tên sinh viên: {this.state.fullName}</p>
        <p>{this.state.isActive ? "hoạt động" : "không hoạt động"}</p>
        <p>{this.state.todo.map((item, index)=> (
            <p>{index + 1} {item.name} {item.completed ? "Có" : "Không"}</p>
        ))}</p>
      </div>
    )
  }
}

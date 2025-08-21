import React, { Component } from 'react'
import Children_Comp from './Children_Comp';

type InitialState={
    name:string,
}

export default class Parent_Comp extends Component<{}, InitialState> {
    constructor(props:{}){
        super(props);
        this.state={
            name:"Bàng Trọng Tú",
        }
    }
  render() {
    return (
      <div>
        <b>Họ và tên components cha: {this.state.name}</b>
        <Children_Comp name={this.state.name}></Children_Comp>
      </div>
    )
  }
}

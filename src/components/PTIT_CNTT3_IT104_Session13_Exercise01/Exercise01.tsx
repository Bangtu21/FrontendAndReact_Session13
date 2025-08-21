import React, { Component } from 'react'
type InitState={
    fullName:string,
}

export default class Exercise01 extends Component<{}, InitState> {
    constructor(props:{}){
        super(props);
        this.state={
            fullName:"Bàng Trọng Tú",
        }
    }
  render() {
    return (
      <div>
        <b>Họ và tên: {this.state.fullName}</b>
      </div>
    )
  }
}

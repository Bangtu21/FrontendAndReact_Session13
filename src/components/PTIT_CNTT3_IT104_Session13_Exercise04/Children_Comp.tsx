import React, { Component } from 'react'

type InitialState={
    name:string,
}

export default class Children_Comp extends Component<InitialState> {
  render() {
    return (
      <div>
        <b>Họ và tên bên components con: {this.props.name}</b>
      </div>
    )
  }
}

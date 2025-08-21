import React, { Component } from 'react'
type Infor={
    id: number,
    name:string,
    birth: string,
    address:string,
}

export default class Exercise02 extends Component<{}, Infor> {
    constructor(props:{}){
        super(props);
        this.state={
            id: 1,
            name:"Bàng Trọng Tú",
            birth: "21/01/2005",
            address:"Cao Bằng",
        }
    }
  render() {
    return (
      <div>
        <h1>Thông tin cá nhân</h1>
        <p>Id: {this.state.id}</p>
        <p>Họ và tên: {this.state.name}</p>
        <p>Ngày sinh: {this.state.birth}</p>
        <p>Địa chỉ: {this.state.address}</p>
      </div>
    )
  }
}

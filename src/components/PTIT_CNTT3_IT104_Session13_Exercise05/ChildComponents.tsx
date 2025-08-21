import React, { Component } from 'react'

type PropsInfor = {
    product:{
        id: number,
        name: string,
        price: number,
        quantity: number,
    }
}

export default class ChildComponents extends Component<PropsInfor> {
  render() {
    return (
      <div>
            <h1>Dữ liệu trong component con</h1>
            <p>Id: {this.props.product.id}</p>
            <p>Product Name: {this.props.product.name}</p>
            <p>Price: {this.props.product.price} đ</p>
            <p>Quantity: {this.props.product.quantity}</p>
      </div>
    )
  }
}

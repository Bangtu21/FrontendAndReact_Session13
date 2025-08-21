import React, { Component } from 'react'
import ChildComponents from './ChildComponents';
type Infor={
    id: number,
    name: string,
    price: number,
    quantity: number,
}

type InitialState={
    product: Infor,
}

export default class ParentComponents extends Component<{}, InitialState> {
    constructor(props:{}){
        super(props);
        this.state={
            product:{
                id: 1,
                name: "Bưởi ba roi",
                price: 12000,
                quantity: 6,
            }
        }
    }
  render() {
    return (
      <div>
        <ChildComponents product = {this.state.product}></ChildComponents>
      </div>
    )
  }
}

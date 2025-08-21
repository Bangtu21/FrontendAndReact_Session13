import React, { Component } from 'react'
type PropType = {
    fullName: string
    company: string
}

export default class Child extends Component<PropType> {
  render() {
    console.log("Giá trị nhận vè từ class cha", this.props);
    const {fullName, company} = this.props;
    //thường dùng destructoring
    /*
        {
            fullNme:"Tú"
        }
    */

    return (
      <div>
        class Con
        <p>Giá trị fullName:{fullName}</p>
        <p>Công ty: {company}</p>
      </div>
    )
  }
}


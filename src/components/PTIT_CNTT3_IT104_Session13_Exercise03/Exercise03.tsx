import React, { Component } from 'react'

type User = {
        id: number,
        name: string,
        age: number,
};

type InitialState={
    users: User[],
};


export default class Exercise03 extends Component<{}, InitialState> {
    constructor(props:{}){
        super(props);
        this.state = {
            users:[
                {
                    id: 1,
                    name:"Bàng Trọng Tú",
                    age: 20,
                },
                {
                    id: 2,
                    name:"Bàng Đệ Nhất",
                    age: 21,
                },
                {
                    id: 3,
                    name:"Bàng Đệ Tam",
                    age: 22,
                },
            ]
        }
    }
  render() {
    return (
      <div>
            <table style={{borderCollapse: "collapse"}}>
                <thead>
                    <tr>
                        <th style={{border:"1px solid black"}}>Id</th>
                        <th style={{border:"1px solid black"}}>Name</th>
                        <th style={{border:"1px solid black"}}>Age</th>
                    </tr>
                </thead>
                <tbody>
                    {this.state.users.map((item, index)=>(
                        <tr>
                            <td style={{border:"1px solid black"}}>{index+1}</td>
                            <td style={{border:"1px solid black"}}>{item.name}</td>
                            <td style={{border:"1px solid black"}}>{item.age}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
      </div>
    )
  }
}

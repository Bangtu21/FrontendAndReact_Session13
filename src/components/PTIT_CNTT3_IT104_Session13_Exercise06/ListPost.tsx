import React, { Component } from 'react'
import DetailPost from './DetailPost';
type List = {
    id: number,
    title: string,
    content: string,
    author: string,
}

type InitialState = {
    posts: List[]
}

export default class ListPost extends Component<{}, InitialState> {
    constructor(props:{}){
        super(props);
        this.state = {
            posts:[
                {
                    id: 1,
                    title: "html",
                    content:"Độc lập",
                    author:"Nhất",
                },
                {
                    id: 2,
                    title: "css",
                    content:"Tự do",
                    author:"Nhị",
                },
                {
                    id: 3,
                    title: "js",
                    content:"Hạnh phúc",
                    author:"Tam",
                },
            ]
        }
    }
  render() {
    return (
      <div>
        <h1>Danh sách bài viết</h1>
        <DetailPost posts = {this.state.posts}></DetailPost>
      </div>
    )
  }
}

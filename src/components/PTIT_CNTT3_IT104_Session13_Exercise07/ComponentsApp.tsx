import React, { Component } from 'react'
type StateType = {
    theme: string;
};

export default class ComponentsApp extends Component<{}, StateType> {
    constructor(props: {}) {
        super(props);
        this.state = {
            theme: "Sáng",
        };
    }
    render() {
        return (
            <div style={{
                backgroundColor: this.state.theme === "Tối" ? "black" : "white",
                color: this.state.theme === "Tối" ? "white" : "black",
                width:"100vw",
                height:"100vh",
            }}>
                <h1>Nền: {this.state.theme}</h1>
                <h1>Ngôn ngữ: Tiếng Việt</h1>
            </div>
        )
    }
}

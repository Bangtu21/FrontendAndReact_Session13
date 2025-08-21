import React, { Component } from 'react'
import Parent from './components/Parent'
import State from './components/State'
import Event from './components/Event'
import Exercise01 from './components/PTIT_CNTT3_IT104_Session13_Exercise01/Exercise01'
import Exercise02 from './components/PTIT_CNTT3_IT104_Session13_Exercise02/Exercise02'
import Exercise03 from './components/PTIT_CNTT3_IT104_Session13_Exercise03/Exercise03'
import Parent_Comp from './components/PTIT_CNTT3_IT104_Session13_Exercise04/Parent_Comp'
import ParentComponents from './components/PTIT_CNTT3_IT104_Session13_Exercise05/ParentComponents'
import ListPost from './components/PTIT_CNTT3_IT104_Session13_Exercise06/ListPost'
import ComponentsApp from './components/PTIT_CNTT3_IT104_Session13_Exercise07/ComponentsApp'
import Todolist from './components/PTIT_CNTT3_IT104_Session13_Exercise08/Todolist'
import UpdateState from './components/PTIT_CNTT3_IT104_Session13_Exercise09/UpdateState'
import Input from './components/PTIT_CNTT3_IT104_Session13_Exercise10/Input'
/*
  1. props: properties: dùng để truyền dữ liệu từ components cho sang con
  2. state: dùng để quản lý trạng thái dữ liệu
  3. event
*/

export default class App extends Component {
  render() {
    return (
      <div>
        {/* học class component
        <Parent></Parent>
        <hr />
        <State></State>
        <hr />
        <Event></Event> */}

        {/* Bài 1 */}
        {/* <Exercise01></Exercise01> */}

        {/* Bài 2 */}
        {/* <Exercise02></Exercise02> */}

        {/* Bài 3 */}
        {/* <Exercise03></Exercise03> */}

        {/* Bài 4 */}
        {/* <Parent_Comp></Parent_Comp> */}

        {/* Bài 5 */}
        {/* <ParentComponents></ParentComponents> */}

        {/* Bài 6 */}
        {/* <ListPost></ListPost> */}

        {/* Bài 7 */}
        {/* <ComponentsApp></ComponentsApp> */}

        {/* Bài 8 */}
        {/* <Todolist></Todolist> */}

        {/* Bài 9 */}
        {/* <UpdateState></UpdateState> */}

        {/* Bài 10 */}
        {/* <Input></Input> */}
      </div>
    )
  }
}

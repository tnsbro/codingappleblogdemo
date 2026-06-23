import logo from './logo.svg';
import './App.css';
import { useState } from 'react';


function App() {

  let [글제목, 글제목변경] = useState(['남자 코트 추천', '강남 우동맛집', '파이썬독학']);
  let [따봉, 따봉변경] = useState([0,0,0]);
  let [modal, setModal] = useState(false);
  let [title, setTitle] = useState(0);
  let [입력값, 입력값변경] = useState('');
  let [date, setDate] = useState(['2월 17일 발행', '2월 17일 발행', '2월 17일 발행'])

  return (

    <div className="App">
      <div className='black-nav'>
        <h4>ReactBlog</h4>
      </div>
      
      <button onClick={() => {
        let copy = [...글제목];
        copy[0] = '여자 코트 추천';
        글제목변경(copy)
      }}>글수정</button>

      <button onClick={ ()=>{
        let copy = [...글제목].sort();
        글제목변경(copy);
      }}>가나다정렬</button>

      {
        글제목.map(function(a,i){
          return (<div className="list" key={i}>
                    <h4 onClick={() => {if (modal == true && title != i) {setTitle(i)} else {setModal(!modal); setTitle(i)}}}>{글제목[i]}
                    <span onClick={ (e)=>{ e.stopPropagation(); let copy = [...따봉]; copy[i] += 1; 따봉변경(copy) } }>✔️</span> {따봉[i]}
                    </h4>
                    <p>{date[i]}</p>
                    <button onClick={() => {let draft = [...글제목]; draft.splice(i,1); 글제목변경(draft); let 따봉list = [...따봉]; 따봉list.splice(i,1); 따봉변경(따봉list); let datelist = [...date]; datelist.splice(i,1); setDate(datelist)}}>삭제</button>
                  </div>)
        })
      }

      <input onChange={(e) => {입력값변경(e.target.value)}}></input>
      <button onClick={()=>{ 
        if (입력값 != ''){
          let draft = [...글제목];
          draft.push(입력값);
          글제목변경(draft);
          let 따봉list = [...따봉];
          따봉list.push(0);
          따봉변경(따봉list);
          let datelist = [...date];
          let now = new Date();
          let nowdate = String(now.getMonth()+1)+'월 '+String(now.getDate())+'일 발행'
          datelist.push(nowdate);
          setDate(datelist);
          
        } else {
          window.alert('제목을 입력해주세요.')
        }}}>발행</button> 

      {
        modal == true ? <Modal 글제목={글제목[title]} 함수={() => {
          let copy = [...글제목];
          copy[0] = '여자 코트 추천';
          글제목변경(copy)
        }}/> : null
      }      
    

    </div>
  );
}

function Modal(props) {
  return (
    <div className="modal">
      <h4>{props.글제목}</h4>
      <p>날짜</p>
      <p>상세내용</p>
      <button onClick={props.함수}>글수정</button>
    </div>
  )
}


export default App;

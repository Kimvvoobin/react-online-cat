import './App.css';
import CatPage from './page/CatPage';
import HomePage from './page/HomePage';
import { NavLink, Routes, Route } from 'react-router-dom';

function App() {
    return(
        <div style={{ maxWidth: 720, margin: '0 auto', padding: 16 }}>
            <nav style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
                <NavLink to="/">홈</NavLink>
                <NavLink to="/">고양이 보러가기</NavLink>
                <NavLink to="/">상점</NavLink>
            </nav>

            <Routes>
                <Route path="/" element={<HomePage></HomePage>}></Route>
                <Route path="/cat" element={<CatPage></CatPage>}></Route>
            </Routes>
        </div>
    )
}

// reducer = state 관리감독관
// store = state를 저장하는 DB
// dispatch = state 변경 요청하는 따까리

export default App;
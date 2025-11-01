import { useState } from "react";
import { useDispatch } from "react-redux"
import { setName } from "../slice/catSlice";
import type { AppDispatch } from "../store";

export default function HomePage(){
    const [tempName, setTempName] = useState('')
    const dispatch = useDispatch<AppDispatch>();

    return(
        <div>
            <h1>고양이 이름 지어주세요</h1>

            <input type="text"
            value={tempName}
            onChange={(e) => setTempName(e.target.value)}
            style={{ padding: 8, marginRight: 8 }}
            />

            <button onClick={()=>dispatch(setName(tempName.trim() || '나비'))}>이름짓기</button>
        </div>
    )
}
import { useDispatch, UseDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../store/index";
import { feed, play, tick } from '../slice/catSlice'
import { useEffect } from "react";
import CatStatus from "../components/CatStatus"

export default function CatPage(){
    const cat = useSelector((s: RootState) => s.cat)
    const dispatch = useDispatch<AppDispatch>()

    useEffect(()=>{
        const id = setInterval(()=>{dispatch(tick(), 5000); })
        return() => clearInterval(id)
    }, [dispatch])

    return(
        <div>
            <CatStatus name={cat.name} hunger={cat.hunger} mood={cat.mood}></CatStatus>

            <div style={{display: 'flex', gap: 8, marginTop:12}}>
                <button onClick={()=> dispatch(feed())}>먹이주기 (-1 coin)</button>
                <button onClick={()=> dispatch(play())}>놀아주기 (-1 coin)</button>
            </div>

            <p style={{marginTop: 8}}>보유 코인: {cat.coins}</p>
        </div>
    )
} 
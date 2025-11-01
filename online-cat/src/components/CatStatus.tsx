import React from "react"

type Props = {
    name: string;
    hunger: number;
    mood: number;
}

export default function CatStatus({name, hunger, mood}: Props){
    return(
        <div style={{border: '1px solid black', padding: 12, borderRadius: 12}}>
            <h2>니 고양이 이름: {name}</h2>
            <p>배고픔: {hunger}</p>
            <p>기분: {mood}</p>
        </div>
    )
}
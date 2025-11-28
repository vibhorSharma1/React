import React from 'react'
import StudentData from './Data'
function ListRender(props) {
  return (
    <>
        <h2>{props.abc}</h2>
        {StudentData.map((student)=>{
          return  (
                <>
                <li>Name: {student.name}  {student.id>2 ? "Sherr":"Suwarr"}</li>
                <li>Emial: {student.email}</li>
                <li>Proffesion:{student.Proffesion}</li>
                </>
            );
        })}
    </>
  )
}

export default ListRender
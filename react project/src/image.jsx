import React, { useState } from "react";
import Pic from "./picture"


  
export default function Images (props) {
       return(
        <>
      <a
      href="#"
  className="movie-card"
  style={{
    backgroundImage: `url(${props.img.src})`
  }}
>
  <small>{props.date}</small>
  <h3>{props.title}</h3>
  <p>{props.rating}</p>
</a>

  </>
     )
}
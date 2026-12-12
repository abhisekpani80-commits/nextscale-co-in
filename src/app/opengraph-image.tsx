import {ImageResponse} from "next/og";
export const alt="NextScale | Turn clicks into clients.";
export const size={width:1200,height:630};
export const contentType="image/png";
export default function Cover(){
 return new ImageResponse(<div style={{display:"flex",flexDirection:"column",justifyContent:"space-between",width:"100%",height:"100%",background:"#193dfa",color:"white",padding:80,fontSize:48}}>NextScale<div style={{fontSize:122,lineHeight:1,letterSpacing:-8,maxWidth:880}}>Turn clicks into clients.</div></div>,size)
}

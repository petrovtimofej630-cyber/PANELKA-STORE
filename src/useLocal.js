import {useState,useEffect} from 'react'
export function useLocal(k,d){const [v,s]=useState(()=>{try{return JSON.parse(localStorage.getItem('ps_'+k))??d}catch{return d}});useEffect(()=>{localStorage.setItem('ps_'+k,JSON.stringify(v))},[k,v]);return [v,s]}

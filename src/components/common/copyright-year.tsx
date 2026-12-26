"use client";
import { useEffect, useState } from "react";
export function CopyrightYear() { const [year,setYear]=useState<number|null>(null); useEffect(()=>{const frame=requestAnimationFrame(()=>setYear(new Date().getFullYear()));return()=>cancelAnimationFrame(frame)},[]);return <span>{year??""}</span> }

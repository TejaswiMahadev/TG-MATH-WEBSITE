"use client";
import { useEffect, useRef } from "react";
import { markup } from "./markup";
import "./aic.css";

export function ChallengeContent() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current!;
    const mount = () => {
      if (!root.isConnected || root.dataset.ready) return;
      root.dataset.ready = "1";
      (window as any).mountAIC();
    };
    if ((window as any).mountAIC) return mount();
    const s = document.createElement("script");
    s.src = "/ai-impact-challenge/app.js";
    s.onload = mount;
    document.body.appendChild(s);
  }, []);
  return <div id="aic" ref={ref} dangerouslySetInnerHTML={{ __html: markup }} />;
}

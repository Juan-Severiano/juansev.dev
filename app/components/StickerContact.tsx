"use client";

import { Icon } from "./Icon";
import { PointerEvent, useEffect, useRef, useState } from "react";
import { useLanguage } from "./LanguageProvider";

type Sticker = { id: number; stickerId: string; x: number; y: number; rotation: number };
type Picker = { x: number; y: number; boardX: number; boardY: number; target?: number } | null;
const library = [
  { id: "quotes", src: "/images/stickers/sticker-quotes.png", label: "Aspas" }, { id: "sparkle", src: "/images/stickers/sticker-sparkle.png", label: "Brilho" }, { id: "pen", src: "/images/stickers/sticker-pen.png", label: "Caneta" }, { id: "appstore", src: "/images/stickers/sticker-appstore.png", label: "App Store" }, { id: "note", src: "/images/stickers/sticker-note.png", label: "Nota" }, { id: "fingerprint", src: "/images/stickers/sticker-fingerprint.png", label: "Digital" },
];
const initial: Sticker[] = [{ id: 1, stickerId: "quotes", x: 12, y: 16, rotation: 15.2 }, { id: 2, stickerId: "sparkle", x: 7, y: 54, rotation: 0 }, { id: 3, stickerId: "pen", x: 18, y: 82, rotation: 180 }, { id: 4, stickerId: "appstore", x: 86, y: 16, rotation: 23.36 }, { id: 5, stickerId: "note", x: 91, y: 52, rotation: -18.03 }, { id: 6, stickerId: "fingerprint", x: 81, y: 82, rotation: -9.83 }];

const clamp = (v:number, min:number, max:number) => Math.max(min, Math.min(max,v));

export function StickerContact() {
  const [stickers, setStickers] = useState(initial);
  const [picker, setPicker] = useState<Picker>(null);
  const board = useRef<HTMLDivElement>(null);
  const drag = useRef<{id:number; pointer:number; dx:number; dy:number; x:number; y:number} | null>(null);
  const moved = useRef(false);
  const id = useRef(7);
  const { t, language } = useLanguage();

  useEffect(() => {
    if (!picker) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setPicker(null); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [picker]);

  function showPicker(event: React.MouseEvent, target?:number) {
    event.preventDefault();
    event.stopPropagation();
    const box = board.current!.getBoundingClientRect();
    const x = event.clientX || box.left + box.width/2;
    const y = event.clientY || box.top + box.height/2;
    const fromButton = event.currentTarget instanceof HTMLButtonElement && !target;
    setPicker({x:clamp(x,105,innerWidth-105), y:clamp(y,105,innerHeight-105),
      boardX: fromButton ? [50, 32, 68][(id.current - 7) % 3] : (x-box.left)/box.width*100,
      boardY: fromButton ? (id.current % 2 ? 16 : 80) : (y-box.top)/box.height*100, target});
  }

  function selectSticker(stickerId:string) {
    if (!picker) return;
    if (picker.target) {
      setStickers(items => items.map(item => item.id === picker.target ? {...item, stickerId} : item));
    } else {
      const next = { id:id.current++, stickerId, x:picker.boardX, y:picker.boardY, rotation:0 };
      setStickers(items => [...items,next]);
    }
    setPicker(null);
  }

  function start(event:PointerEvent<HTMLButtonElement>, sticker:Sticker) {
    if (event.button !== 0 || !event.isPrimary) return;
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.setPointerCapture(event.pointerId);
    moved.current = false;
    drag.current = {id:sticker.id, pointer:event.pointerId, dx:event.clientX-box.left-box.width/2,
      dy:event.clientY-box.top-box.height/2,x:event.clientX,y:event.clientY};
  }

  function move(event:PointerEvent<HTMLButtonElement>) {
    const d = drag.current;
    if (!d || event.pointerId !== d.pointer) return;
    if (!moved.current && Math.hypot(event.clientX-d.x,event.clientY-d.y)<5) return;
    moved.current = true;
    const box = board.current!.getBoundingClientRect();
    const x = clamp((event.clientX-box.left-d.dx)/box.width*100,0,100);
    const y = clamp((event.clientY-box.top-d.dy)/box.height*100,0,100);
    setStickers(items => items.map(item => item.id === d.id ? {...item,x,y} : item));
  }

  return <section className="contact shell" id="contato">
    <div ref={board} className="contact-box" onContextMenu={e=>showPicker(e)}>
      {stickers.map(sticker=>{
        const asset = library.find(item => item.id === sticker.stickerId)!;
        return <button key={sticker.id} className="sticker" aria-label={asset.label}
          style={{left:"clamp(var(--pad), "+sticker.x+"%, 100% - var(--pad))",
            top:"clamp(var(--pad), "+sticker.y+"%, 100% - var(--pad))",
            transform:"translate(-50%,-50%) rotate("+sticker.rotation+"deg)"}}
          onPointerDown={e=>start(e,sticker)} onPointerMove={move}
          onLostPointerCapture={()=>{drag.current=null}}
          onClick={e=>{if(!moved.current || !e.detail) showPicker(e,sticker.id)}}
          onContextMenu={e=>showPicker(e,sticker.id)}>
          <img draggable={false} src={asset.src} alt="" />
        </button>;
      })}
      <div className="contact-content">
        <h2>{t.contact.title}</h2>
        <a className="button dark" href="mailto:juan.developer@icloud.com">{t.contact.cta} <Icon name="external"/></a>
      </div>
      <button className="add-sticker" onClick={e=>showPicker(e)}><Icon name="add"/> {language==="pt"?"Adicionar sticker":"Add sticker"}</button>
    </div>
    {picker && <>
      <button className="picker-dismiss" aria-label={language==="pt"?"Fechar":"Close"} onClick={()=>setPicker(null)}/>
      <div className="sticker-picker" style={{left:picker.x,top:picker.y}}>
        {library.map((asset,index)=>{
          const angle=index/library.length*Math.PI*2-Math.PI/2;
          return <button key={asset.id} title={asset.label}
            style={{left:Math.cos(angle)*72-26,top:Math.sin(angle)*72-26}}
            onClick={()=>selectSticker(asset.id)}><img src={asset.src} alt={asset.label}/></button>;
        })}
        <span><Icon name={picker.target?"sparkle":"add"}/></span>
      </div>
    </>}
  </section>;
}

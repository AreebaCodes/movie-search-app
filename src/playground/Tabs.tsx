
 import { useState, useRef } from 'react'; 
 import './Tabs.css'; interface Tab { id: string; label: string; content: React.ReactNode; } interface TabsProps { tabs: Tab[]; } 
 
 export function Tabs({ tabs }: TabsProps) { const [activeIndex, setActiveIndex] = useState(0); const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
     function handleKeyDown(e: React.KeyboardEvent, index: number) { let newIndex = index;
         if (e.key === 'ArrowRight') { newIndex = (index + 1) % tabs.length; } 
         else if (e.key === 'ArrowLeft') { newIndex = (index - 1 + tabs.length) % tabs.length; } 
         else if (e.key === 'Home') { newIndex = 0; }
          else if (e.key === 'End') { newIndex = tabs.length - 1; } else { return; } e.preventDefault(); 
          setActiveIndex(newIndex); tabRefs.current[newIndex]?.focus(); }
           return ( <div> <div role="tablist" aria-label="Example Tabs" className="tablist"> {tabs.map((tab, index) => ( <button key={tab.id} ref={(el) => { tabRefs.current[index] = el; }} role="tab" id={`tab-${tab.id}`} aria-selected={activeIndex === index} aria-controls={`panel-${tab.id}`} tabIndex={activeIndex === index ? 0 : -1} onClick={() => setActiveIndex(index)} onKeyDown={(e) => handleKeyDown(e, index)} className={activeIndex === index ? 'tab tab-active' : 'tab'} > {tab.label} </button> ))} </div> {tabs.map((tab, index) => ( <div key={tab.id} role="tabpanel" id={`panel-${tab.id}`} aria-labelledby={`tab-${tab.id}`} hidden={activeIndex !== index} tabIndex={0} className="tabpanel" > {tab.content} </div> ))} </div> ); }
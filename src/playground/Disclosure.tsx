 import { useState } from 'react'; import './Disclosure.css'; 
 interface DisclosureProps { summary: string; children: React.ReactNode; } 
 
 export function Disclosure({ summary, children }: DisclosureProps) { const [isOpen, setIsOpen] = useState(false); const contentId = `disclosure-content-${summary.replace(/\s+/g, '-').toLowerCase()}`; 
 
 return ( <div className="disclosure"> <button aria-expanded={isOpen} aria-controls={contentId} onClick={() => setIsOpen(!isOpen)} className="disclosure-trigger" > <span className={isOpen ? 'disclosure-icon disclosure-icon-open' : 'disclosure-icon'}> ▶ </span> {summary} </button> {isOpen && ( <div id={contentId} className="disclosure-content"> {children} </div> )} </div> ); } 
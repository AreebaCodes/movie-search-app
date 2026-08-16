 import { useEffect, useRef } from 'react'; 
import './Modal.css';

 interface ModalProps { isOpen: boolean; onClose: () => void; title: string; children: React.ReactNode; } 
 export function Modal({ isOpen, onClose, title, children }: ModalProps)
 
 { const dialogRef = useRef<HTMLDivElement>(null);
 const previouslyFocusedElement = useRef<HTMLElement | null>(null); 
  useEffect(() => { if (isOpen) { previouslyFocusedElement.current = document.activeElement as HTMLElement; dialogRef.current?.focus(); } else { previouslyFocusedElement.current?.focus(); } }, [isOpen]); 
  useEffect(() => { if (!isOpen) return; function handleKeyDown(e: KeyboardEvent) { if (e.key === 'Escape') { onClose(); return; } if (e.key === 'Tab') { const dialog = dialogRef.current; if (!dialog) return; const focusableElements = dialog.querySelectorAll<HTMLElement>( 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])' ); if (focusableElements.length === 0) return; const first = focusableElements[0]; const last = focusableElements[focusableElements.length - 1]; if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); } } } document.addEventListener('keydown', handleKeyDown); return () => document.removeEventListener('keydown', handleKeyDown); },
[isOpen, onClose]); 
if (!isOpen) return null; return ( <div className="modal-overlay" onClick={onClose} >
     <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="modal-title" tabIndex={-1} className="modal-content" onClick={(e) => e.stopPropagation()} > <h2 id="modal-title">{title}</h2> {children} <button onClick={onClose} className="modal-close-btn"> Close </button> </div> </div> ); } 
 import { useState } from 'react'; import { Modal } from './Modal';
 import { Tabs } from './Tabs';
 import { Disclosure } from './Disclosure';

 export function PlaygroundDemo() { const [isModalOpen, setIsModalOpen] = useState(false); 
    
    return ( <div style={{ padding: '40px' }}>
         <h1>Accessibility Playground</h1>
          <section style={{ marginTop: '30px' }}> <h2>Modal Dialog</h2> <button onClick={() => setIsModalOpen(true)}>Open Modal</button> <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Example Modal" > <p>This is a modal dialog. Try pressing Tab, Shift+Tab, and Escape.</p> <input type="text" placeholder="Try tabbing to me" /> </Modal> </section>

          <section style={{ marginTop: '30px' }}>
  <h2>Tabs</h2>
  <Tabs
    tabs={[
      { id: 'one', label: 'Tab One', content: <p>Content for tab one.</p> },
      { id: 'two', label: 'Tab Two', content: <p>Content for tab two.</p> },
      { id: 'three', label: 'Tab Three', content: <p>Content for tab three.</p> },
    ]}
  />
</section>

<section style={{ marginTop: '30px' }}>
  <h2>Disclosure</h2>
  <Disclosure summary="What is HireIQ?">
    <p>HireIQ is a CV evaluation tool that uses AI to give feedback on strengths and weaknesses.</p>
  </Disclosure>
  <Disclosure summary="How does the upload work?">
    <p>Users can upload a file or paste their resume text directly.</p>
  </Disclosure>
</section>

 </div> ); } 
import { useState } from "react";

type AccordionProps = {
  title: string;
  children: React.ReactNode;
}

const Accordion = ({ title, children}: AccordionProps) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  return (
    <div style={{ border: '1px solid #b9b9b9ff', marginBottom: '10px'}}>
      <div
      onClick={() => setIsOpen(!isOpen)}
      style={{
        background: isOpen ? '#706f6fff' : '#55af85ff',
        padding: '10px',
        cursor: 'pointer',
        fontWeight: 'bold'
      }}
      >
        {title} {isOpen ? '🔼' : '🔽'}        
      </div>
      {isOpen && (
        <div style={{
          padding: '10px',
          borderTop: '1px solid #ccc'
        }}>
          {children}
        </div>
      )}
    </div>
  );
};

export default Accordion;
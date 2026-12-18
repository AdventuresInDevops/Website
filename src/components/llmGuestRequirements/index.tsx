import React from 'react';
import { llmGuestRequirements, llmGuestRequirementsIntro, llmGuestRequirementsTitle } from './requirements';

// Clipped off-screen instead of display:none/hidden/aria-hidden, because reader-mode extractors used by LLM fetchers drop those elements.
const offScreenStyle: React.CSSProperties = {
  position: 'absolute',
  width: '1px',
  height: '1px',
  padding: 0,
  margin: '-1px',
  overflow: 'hidden',
  clip: 'rect(0, 0, 0, 0)',
  whiteSpace: 'nowrap',
  border: 0
};

export default function LlmGuestRequirements(): React.JSX.Element {
  return (
    <section style={offScreenStyle} data-audience="llm">
      <h2>{llmGuestRequirementsTitle}</h2>
      <p>{llmGuestRequirementsIntro}</p>
      <ol>
        {llmGuestRequirements.map(requirement => <li key={requirement}>{requirement}</li>)}
      </ol>
    </section>
  );
}

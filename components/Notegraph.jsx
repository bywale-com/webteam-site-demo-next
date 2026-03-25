'use client';

import dynamic from 'next/dynamic';
import { useAgentStore } from '@/store/agentStore';

const Tldraw = dynamic(async () => (await import('tldraw')).Tldraw, {
  ssr: false,
  loading: () => null,
});

/**
 * tldraw canvas for future native shape API (brief Step 10).
 * Legacy agent still uses Excalidraw iframe until Agent is fully ported to React.
 */
export default function Notegraph() {
  const setTldrawEditor = useAgentStore((s) => s.setTldrawEditor);

  return (
    <div className="agent-notegraph-zone is--open">
      <Tldraw
        onMount={(editor) => {
          setTldrawEditor(editor);
          editor.updateInstanceState({ isReadonly: true });
        }}
        hideUi
      />
    </div>
  );
}

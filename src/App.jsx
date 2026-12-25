import { useEffect, useRef, useState } from 'react';

function cloneHeadContent(document, parsedDocument) {
  for (const element of parsedDocument.head.children) {
    if (element.tagName === 'TITLE') {
      document.title = element.textContent;
      continue;
    }

    if (
      element.tagName === 'LINK'
      || element.tagName === 'STYLE'
      || element.tagName === 'META'
    ) {
      const clone = document.importNode(element, true);
      clone.setAttribute('data-react-converted', 'true');
      document.head.appendChild(clone);
    }
  }
}

function loadScript(source, type = '') {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = source;
    if (type) script.type = type;
    script.setAttribute('data-react-converted', 'true');
    script.onload = resolve;
    script.onerror = () => reject(new Error(`Unable to load ${source}`));
    document.head.appendChild(script);
  });
}

function executeInlineScript(sourceScript) {
  const script = document.createElement('script');
  script.textContent = sourceScript.textContent;
  script.setAttribute('data-react-converted', 'true');
  mountDocument.appendChild(script);
  return script;
}

let mountDocument;

function App() {
  const mountRef = useRef(null);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function loadConvertedPage() {
      try {
        const response = await fetch('/index-original.html');
        if (!response.ok) {
          throw new Error(`Unable to load the original page (${response.status})`);
        }

        const html = await response.text();
        if (cancelled) return;

        const parsedDocument = new DOMParser().parseFromString(html, 'text/html');
        cloneHeadContent(document, parsedDocument);
        mountDocument = mountRef.current;

        mountRef.current.innerHTML = parsedDocument.body.innerHTML;

        const headScripts = [...parsedDocument.head.querySelectorAll('script[src]')];
        const headScript = headScripts[0];
        if (headScript) {
          await loadScript(headScript.src, headScript.type);
        }

        const tailwindConfig = parsedDocument.head.querySelector('script:not([src])');
        if (tailwindConfig) executeInlineScript(tailwindConfig);

        for (const sourceScript of headScripts.slice(1)) {
          await loadScript(sourceScript.src, sourceScript.type);
        }

        parsedDocument.body.querySelectorAll('script').forEach((sourceScript) => {
          const script = document.createElement('script');
          for (const attribute of sourceScript.attributes) {
            script.setAttribute(attribute.name, attribute.value);
          }
          script.textContent = sourceScript.textContent;
          script.setAttribute('data-react-converted', 'true');
          mountRef.current.appendChild(script);
        });
      } catch (error) {
        if (!cancelled) setLoadError(error.message);
      }
    }

    loadConvertedPage();

    return () => {
      cancelled = true;
      document.querySelectorAll('[data-react-converted="true"]').forEach((element) => element.remove());
      mountRef.current?.replaceChildren();
    };
  }, []);

  if (loadError) {
    return (
      <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', fontFamily: 'sans-serif' }}>
        <p>{loadError}</p>
      </main>
    );
  }

  return <div ref={mountRef} />;
}

export default App;

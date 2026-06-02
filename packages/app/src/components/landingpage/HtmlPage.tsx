import React from 'react';

type HtmlPageProps = {
  src: string;
  title: string;
};

export const HtmlPage = ({ src, title }: HtmlPageProps) => (
  <div style={{ flex: 1, height: '100vh', minHeight: 0 }}>
    <iframe
      src={src}
      title={title}
      style={{ border: 0, display: 'block', width: '100%', height: '100%' }}
    />
  </div>
);

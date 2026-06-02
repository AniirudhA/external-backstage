import React from 'react';
import { Typography } from '@material-ui/core';

export const ORG_NAME = () => {
  return (
    <div
      style={{
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        marginTop: '8px',
        marginBottom: '12px',
      }}
    >
      <div
        style={{
          border: '1px solid rgba(255,255,255,0.35)',
          padding: '8px 14px',
          display: 'inline-block',
          textAlign: 'center',
          backgroundColor: 'transparent',
        }}
      >
        <Typography
          variant="h6"
          style={{
            color: '#fff',
            fontWeight: 700,
            lineHeight: 1.2,
            letterSpacing: '0.5px',
          }}
        >
          Hello World
        </Typography>
      </div>
    </div>
  );
};
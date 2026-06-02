import React from 'react';
import { Typography } from '@material-ui/core';

export const LogoFull = () => {
  return (
    <div
      style={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '8px 0',
        textAlign: 'center',
      }}
    >
      <Typography
        variant="h6"
        style={{
          color: '#989494ff',
          fontWeight: 700,
          lineHeight: 1.2,
        }}
      >
        TAOMISH SRE
      </Typography>

      {/* <Typography
        variant="caption"
        style={{
          color: '#fffbfbff',
          letterSpacing: '0.5px',
          marginTop: '2px',
        }}
      >
        Taomish India Pvt. Ltd.
      </Typography> */}
    </div>
  );
};
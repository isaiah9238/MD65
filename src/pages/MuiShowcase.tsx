import React from 'react';
import { Button, Typography, Checkbox, TextField } from '@mui/material';

const MuiShowcase: React.FC = () => {
  return (
    <div>
      <Typography variant="h4" gutterBottom>
        Material-UI Showcase
      </Typography>
      
      <Typography variant="h6" gutterBottom>
        Buttons
      </Typography>
      <Button variant="text">Text</Button>
      <Button variant="contained">Contained</Button>
      <Button variant="outlined">Outlined</Button>

      <Typography variant="h6" gutterBottom style={{ marginTop: '20px' }}>
        Checkboxes
      </Typography>
      <Checkbox />
      <Checkbox defaultChecked />
      <Checkbox disabled />
      <Checkbox disabled checked />

      <Typography variant="h6" gutterBottom style={{ marginTop: '20px' }}>
        Text Fields
      </Typography>
      <TextField id="outlined-basic" label="Outlined" variant="outlined" />
      <TextField id="filled-basic" label="Filled" variant="filled" />
      <TextField id="standard-basic" label="Standard" variant="standard" />
    </div>
  );
};

export default MuiShowcase;
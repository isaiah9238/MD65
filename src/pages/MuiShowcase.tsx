import React from 'react';
import { Button, Typography, Checkbox, TextField, Slider, Switch, Radio, RadioGroup, FormControlLabel, FormControl, FormLabel, Box, Paper } from '@mui/material';

const MuiShowcase: React.FC = () => {
  return (
    <Paper style={{ padding: '2rem', margin: '1rem' }}>
      <Typography variant="h4" gutterBottom>
        Material-UI Showcase
      </Typography>
      
      <Box mb={4}>
        <Typography variant="h6" gutterBottom>
          Buttons
        </Typography>
        <Button variant="text" style={{ marginRight: '1rem' }}>Text</Button>
        <Button variant="contained" style={{ marginRight: '1rem' }}>Contained</Button>
        <Button variant="outlined">Outlined</Button>
      </Box>

      <Box mb={4}>
        <Typography variant="h6" gutterBottom>
          Text Fields
        </Typography>
        <TextField id="outlined-basic" label="Outlined" variant="outlined" style={{ marginRight: '1rem' }} />
        <TextField id="filled-basic" label="Filled" variant="filled" style={{ marginRight: '1rem' }} />
        <TextField id="standard-basic" label="Standard" variant="standard" />
      </Box>

      <Box mb={4}>
        <Typography variant="h6" gutterBottom>
          Checkboxes
        </Typography>
        <FormControlLabel control={<Checkbox />} label="Unchecked" />
        <FormControlLabel control={<Checkbox defaultChecked />} label="Checked" />
        <FormControlLabel control={<Checkbox disabled />} label="Disabled" />
        <FormControlLabel control={<Checkbox disabled checked />} label="Disabled Checked" />
      </Box>

      <Box mb={4}>
        <Typography variant="h6" gutterBottom>
          Radio Buttons
        </Typography>
        <FormControl component="fieldset">
          <FormLabel component="legend">Gender</FormLabel>
          <RadioGroup row aria-label="gender" name="row-radio-buttons-group">
            <FormControlLabel value="female" control={<Radio />} label="Female" />
            <FormControlLabel value="male" control={<Radio />} label="Male" />
            <FormControlLabel value="other" control={<Radio />} label="Other" />
            <FormControlLabel
              value="disabled"
              disabled
              control={<Radio />}
              label="(Disabled)"
            />
          </RadioGroup>
        </FormControl>
      </Box>

      <Box mb={4}>
        <Typography variant="h6" gutterBottom>
          Switches
        </Typography>
        <FormControlLabel control={<Switch />} label="Off" />
        <FormControlLabel control={<Switch defaultChecked />} label="On" />
        <FormControlLabel control={<Switch disabled />} label="Disabled" />
      </Box>

      <Box>
        <Typography variant="h6" gutterBottom>
          Slider
        </Typography>
        <Slider defaultValue={50} aria-label="Default" valueLabelDisplay="auto" />
      </Box>

    </Paper>
  );
};

export default MuiShowcase;

import * as React from 'react';
import Button from '@mui/material/Button';

export default function MyButton(props) {
  const {label, type} = props   //the type attribute is added so we can define what type of function the button performs(in register.jsx and login.jsx)
  return (
      <Button type={type} variant="contained" className={"myButton"} > {label} </Button>
  );
}

import * as React from 'react';
import "../../App.css"
import TextField from '@mui/material/TextField';
import {Controller} from 'react-hook-form'  // Because there has been a use of an external UI library like Material UI, the form must be placed in a wrapper called "Controller". This "Controller" can be only used after installing react hook form

export default function MyTextField(props) {     {/* The props are called in order to pass the values input in the textfield */}
  const {label, name, control} = props                           
  return (

    <Controller
        name = {name}  //this is the namae of the form and also the name of the data point
        control = {control} //something that controls our forms
        render = {({
          field: {onChange, value},  //to handle the change in user input, and to extract value entered by user
          fieldState: {error},   //handle any errors in the field
          formState,
        }) => (

          <TextField                           //This entire section in TextField component is where we pass in the field we want to show
              id="outlined-basic"  
              onChange={onChange}  //we add the onChange attribute here so it is handled by the corresponsing OnChange attribute found in the "Controller"
              value={value}        //we add the value attribute here so it is handled by the corresponsing value attribute found in the "Controller"
              label={label}                  
              variant="outlined" 
              className={"myForm"}
              error = {!!error}     //we add this to determine if there is an error or not
              helperText = {error?.message} //helps by displaying the error message if there is an error
          />

        )
    
    } //what we are going to show on the screen    
    />


      
  );
}

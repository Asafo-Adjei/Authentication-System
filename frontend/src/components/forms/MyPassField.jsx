import * as React from 'react';
import IconButton from '@mui/material/IconButton';
import OutlinedInput from '@mui/material/OutlinedInput';
import InputLabel from '@mui/material/InputLabel';
import InputAdornment from '@mui/material/InputAdornment';
import FormControl from '@mui/material/FormControl';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import FormHelperText from '@mui/material/FormHelperText';
import {Controller} from 'react-hook-form';   /*Because there has been a use of an external UI library like Material UI, the form must be placed in a wrapper called "Controller". This "Controller" can be only used after installing react hook form*/


export default function MyPassField(props) {                                 {/* The props are called in order to pass the values input in the textfield */}
  const [showPassword, setShowPassword] = React.useState(false);
  const {label, name, control} = props  

  const handleClickShowPassword = () => setShowPassword((show) => !show);

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  const handleMouseUpPassword = (event) => {
    event.preventDefault();
  };

  return (
    <Controller
        name = {name}  //this is the namae of the form and also the name of the data point
        control = {control} //something that controls our forms
        render = {({
          field: {onChange, value},  //to handle the change in user input, and to extract value entered by user
          fieldState: {error},   //handle any errors in the field
          formState,
        }) => (    
              
          <FormControl variant="outlined" className={"myForm"} >
            <InputLabel htmlFor="outlined-adornment-password">{label}</InputLabel> {/* label is referenced or passed in InptLabel after passing in the props*/}
            <OutlinedInput
              id="outlined-adornment-password"
              onChange={onChange}      //we add the onChange attribute here so it is handled by the corresponsing OnChange attribute found in the "Controller"
              value={value}            //we add the value attribute here so it is handled by the corresponsing value attribute found in the "Controller"
              error={!!error}           //we add this to determine if there is an error or not
              type={showPassword ? 'text' : 'password'}
              endAdornment={
                <InputAdornment position="end">
                  <IconButton
                    aria-label={
                      showPassword ? 'hide the password' : 'display the password'
                    }
                    onClick={handleClickShowPassword}
                    onMouseDown={handleMouseDownPassword}
                    onMouseUp={handleMouseUpPassword}
                    edge="end"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              }
              label={label}   
            />
            


          <FormHelperText sx ={{color: "#d32f2f"}} > {error?.message} </FormHelperText> 

          </FormControl>


          )
        
        } 
        //what we are going to show on the screen    
        />
  );
}
/*<FormHelperText>on line 65 displays the error message and it is styled because it does not display as red by default*/
 /* label on line 60 is referenced or passed after passing in the props*/
 //THE HELPERTEXT DOES NOT WORK THE SAME WAY HERE AS IN THE "MyTextField" so it is placed at the bottom Using "FormHelperText"

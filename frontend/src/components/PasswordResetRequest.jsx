import '../App.css'
import {Box} from '@mui/material'
import MyTextField from './forms/MyTextField';
import MyPassField from './forms/MyPassField';
import MyButton from './forms/MyButton';
import {useForm} from 'react-hook-form'  //It is imported to make sure we can send data from our forms to server-side
import AxiosInstance  from './AxiosInstance'; 
import {useNavigate} from 'react-router-dom'  //help direct the user to another page such as login page after the user has successfully registered
import MyMessage from './Message';
import { useState } from 'react';



const PasswordResetRequest = () =>{

    const [showMessage, setShowMessage] = useState(false)

    const navigate = useNavigate()                              //defining navigate after importing so it can be used in the code
    const {handleSubmit, control} = useForm({                  //defining the different components ie.(handleSubmit, control), from useForm that we would use to submit our form
        defaultValues: {
            email: '',
            password: '',
        },
    })  
                                                   //control acts as the bridge between your custom form fields and React Hook Form’s state management, letting the library know what the user typed so it can be submitted as data
    
    const submission = (data) => {
        AxiosInstance.post(`api/password_reset/`, {
            email: data.email,
        })

        
        .then((response) => {
            setShowMessage(true)
        }
        )
    }

    return(
        <div className={"myBackground"} >
            {showMessage ? <MyMessage text={"If your email exists, you have received email with instructions for resetting"} color={'#69C9AB'} /> : null}  {/* displays message box if user requests for a password reset */}

            <form action="#" onSubmit={handleSubmit(submission)} >

                <Box className={"whiteBox"} > 

                    <Box className={"itemBox"}>   {/* "Box" element in this code is acting as a div container and can only be used in conjunction with material UI after importing*/}
                        <Box className={"title"} >Password Reset</Box>
                    </Box>

                    <Box className={"itemBox"} id = {"loginemail"}>
                        <MyTextField label = {"Email"} name = {"email"} control = {control}/>  {/* "label" is the word you want to see in the input field. Just like a placeholder */}
                    </Box>

                    <Box className={"itemBox"} id = {"loginbutton"}>
                        <MyButton type={"submit"} label = {"Request Password Reset"}  /> 
                    </Box>

                    <Box className={"itemBox"} sx={{flexDirection:'column'}} >
                        
                    </Box>

                </Box>
            </form>
        </div>
    )
}

export default PasswordResetRequest;
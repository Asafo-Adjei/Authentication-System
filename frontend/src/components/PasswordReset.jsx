import '../App.css';
import {Box} from '@mui/material';
import MyPassField from './forms/MyPassField';
import MyButton from './forms/MyButton';
import {useForm} from 'react-hook-form'  //It is imported to make sure we can send data from our forms to server-side
import AxiosInstance  from './AxiosInstance'; 
import {useParams} from 'react-router-dom';  //used to obtain token from browser and passed into the "token" variable [on line 31]
import {useNavigate} from 'react-router-dom';  //help direct the user to another page such as login page after the user has successfully registered
import MyMessage from './Message';
import {React, useState } from 'react';



const PasswordReset = () =>{

    const [showMessage, setShowMessage] = useState(false)
    const {token} = useParams() // defining the useParams hook to attain the token from the browser
    console.log(token)
    const navigate = useNavigate()                              //defining navigate after importing so it can be used in the code
    const {handleSubmit, control} = useForm({                  //defining the different components ie.(handleSubmit, control), from useForm that we would use to submit our form
        defaultValues: {
            email: '',
            password: '',
        },
    })  
                                                   //control acts as the bridge between your custom form fields and React Hook Form’s state management, letting the library know what the user typed so it can be submitted as data
    
    const submission = (data) => {
        AxiosInstance.post(`api/password_reset/confirm/`, {
            password: data.password,
            token: token,
        })  //on line 28, the url ("api/password_reset/confirm") is the url of the api request that handles confirmation of password reset

        
        .then((response) => {
            setShowMessage(true)
            setTimeout(() => {
                navigate('/')
            }, 4000) //setTimeout is meant to delay the page for some few seconds before redirection occurs
        }
        )
    }

    return(
        <div className={"myBackground"} >
            {showMessage ? <MyMessage text={"Your password reset is successful you will be directed to the login page"} color={'#69C9AB'} />  : null}  {/* displays message box if user requests for a password reset */}

            <form action="#" onSubmit={handleSubmit(submission)} >

                <Box className={"whiteBox"} > 

                    <Box className={"itemBox"}>   {/* "Box" element in this code is acting as a div container and can only be used in conjunction with material UI after importing*/}
                        <Box className={"title"}> Reset Password </Box>
                    </Box>

                    <Box className={"itemBox"} id = {"loginemail"}>
                        <MyPassField label = {"Password"} name = {"password"} control = {control} />
                    </Box>

                    <Box className={"itemBox"} id = {"loginemail"}>
                        <MyPassField label = {"Confirm Password"} name = {"password2"} control = {control} />
                    </Box>

                    <Box className={"itemBox"} id = {"loginbutton"}>
                        <MyButton type={"submit"} label = {"Reset Password"}  /> 
                    </Box>

                    <Box className={"itemBox"} sx={{flexDirection:'column'}} >
                        
                    </Box>

                </Box>
            </form>
        </div>
    )
}

export default PasswordReset;
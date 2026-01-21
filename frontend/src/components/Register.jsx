import '../App.css'
import {Box} from '@mui/material'
import MyTextField from './forms/MyTextField';
import MyPassField from './forms/MyPassField';
import MyButton from './forms/MyButton';
import {Link} from 'react-router-dom'
import {useForm} from 'react-hook-form'  //It is imported to make sure we can send data from our forms to server-side
import AxiosInstance  from './AxiosInstance'; 
import {useNavigate} from 'react-router-dom'  //help direct the user to another page such as login page after the user has successfully registered
import {yupResolver} from "@hookform/resolvers/yup" //for the form validation
import * as yup from "yup"
import { useState } from 'react';
import MyMessage from './Message';

const Register = () =>{

    const navigate = useNavigate()                           //defining navigate after importing so it can be used in the code
    const [showMessage, setShowMessage] = useState(false)
    // const [messageText, setMessageText] = useState("")
    // const [messageColor, setMessageColor] = useState("")

    //Schema for form validation
    const schema = yup
    .object({
        email: yup.string().email("Field expects an email").required("Email is a required field"), //displays this message if the input placed is not an email address. Also the ".required" means the field is supposed to be filled. The ".string" is also used to check if the email is a string
        password: yup.string().required("Password is a required field").min(8, 'Password must be at least 8 characters')
                  .matches(/[A-Z]/, 'Password must contain at least one uppercase letter')  
                  .matches(/[a-z]/, 'Password must contain at least one lower case letter')  
                  .matches(/[0-9]/, 'Password must contain at least one number')  
                  .matches(/[!@#$%^&*(),.?;:{}|<>+]/, 'Password must contain at least one special character'),
        
        password2:yup.string().required("Password confirmation is a required field").oneOf([yup.ref('password'), null], 'Passwords must match') //oneOf is used to verify if the first and second password are the same. The message written is displayed if passwords are different
    })


    const {handleSubmit, control} = useForm({               //defining the different components ie.(handleSubmit, control), from useForm that we would use to submit our form
        resolver: yupResolver(schema),                      //this is used to make sure the validation rules are being applied in our forms
        defaultValues: {                                    //defaultValues are important because they help prevent the input (in the input field) switching from an uncontrolled value to a controlled value
            email: '',                                      //control acts as the bridge between your custom form fields and React Hook Form’s state management, letting the library know what the user typed so it can be submitted as data

            password: '',
            password2: '',
        },
    }) 



    const submission =  (data) => {
        AxiosInstance.post('register/', {
            email: data.email,
            password: data.password,
            password2: data.password2,

        })

        //the code below defines what should be done after the request has been made by user to register
       .then(() => {
            // setMessageText("Account has been created successfully");
            // setMessageColor("#69C9AB");
            // setShowMessage(true);
            setShowMessage(true)
            setTimeout(() => {
                navigate('/');
            }, 3000);
       }
        )
        .catch((error) => {

            // if (error.response && error.response.status === 400) {
            //     if (error.response.data.email) {
            //         setMessageText("A user with this email already exists. Please log in instead.");
            //     } else {
            //         setMessageText("Registration failed. Please check your details and try again.");
            //     }
            //     setMessageColor("#EC5A76");
            //     setShowMessage(true);
            // }

            if (error.response && error.response.status === 400) {
                const errorData = error.response.data;
        
                if (errorData.email) {
                    setMessageText(errorData.email[0]); // Displays the exact message from backend
                    setMessageColor("#EC5A76");
                    setShowMessage(true);
                    return; // Stop here — do not show success message
                }

            }        


            // fallback (other errors)
            setMessageText("Registration failed. Please check your details and try again.");
            setMessageColor("#EC5A76");
            setShowMessage(true);


        });
    }

    return(
        <div className={"myBackground"} >        
         {showMessage && <MyMessage text={messageText} color={messageColor} />}
          <form action="#" onSubmit={handleSubmit(submission)} >
                
                <Box className={"whiteBox"} >

                    <Box className={"itemBox"}>   {/* "Box" element in this code is acting as a div container and can only be used in conjunction with material UI after importing*/}
                        <Box className={"title"}>User Registration</Box>
                    </Box>

                    <Box className={"itemBox"}>
                        <MyTextField label = {"Email"} name = {"email"} control = {control} />  {/* "label" is the word you want to see in the input field. Just like a placeholder */}
                    </Box>

                    <Box className={"itemBox"}>
                        <MyPassField label = {"Password"} name = {"password"} control = {control}/>
                    </Box>

                    <Box className={"itemBox"}>
                        <MyPassField label = {"Confirm Password"} name = {"password2"} control = {control} />
                    </Box>

                    <Box className={"itemBox"} id ={"registerbutton"}>
                        <MyButton type={"submit"} label = {"Register"}  /> 
                    </Box>

                    <Box className={"itemBox"}>
                        <Link to={"/"} id={"links"}>Already registered? Please login</Link>
                    </Box>

                </Box>
            </form>
            
        </div>
    )
};

export default Register;
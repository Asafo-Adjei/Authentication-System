import '../App.css'
import {Box} from '@mui/material'
import MyTextField from './forms/MyTextField';
import MyPassField from './forms/MyPassField';
import MyButton from './forms/MyButton';
import {Link} from 'react-router-dom';
import {useForm} from 'react-hook-form'  //It is imported to make sure we can send data from our forms to server-side
import AxiosInstance  from './AxiosInstance'; 
import {useNavigate} from 'react-router-dom'  //help direct the user to another page such as login page after the user has successfully registered
import MyMessage from './Message';
import { useState } from 'react';

const Login = () =>{
    const navigate = useNavigate()                              //defining navigate after importing so it can be used in the code
    const [showMessage, setShowMessage] = useState(false)
    const {handleSubmit, control} = useForm({                  //defining the different components ie.(handleSubmit, control), from useForm that we would use to submit our form
        defaultValues: {
            email: '',
            password: '',
        },
    })  
                                                   //control(on line 16) acts as the bridge between your custom form fields and React Hook Form’s state management, letting the library know what the user typed so it can be submitted as data
    
    const submission = (data) => {
        AxiosInstance.post('login/', {
            email: data.email,
            password: data.password,
        })

        
        .then((response) => {
            console.log(response) 
            localStorage.setItem('Token', response.data.token)       //This stores the token to our local storage(in the console) and this helps authenticate and make sure others cannot access the app without a token       
            navigate('/home')
        }
        ).catch((error) => {
            setShowMessage(true)
            console.error('Error during login', error)
        })
    }

    return(
        <div className={"myBackground"} >
            {showMessage ? <MyMessage text={"Email or password is incorrect"} color={'#EC5A76'} /> : null}  {/* displays message box if user requests for a password reset */}
            <form action="#" onSubmit={handleSubmit(submission)} >
                <Box className={"whiteBox"} > 

                    <Box className={"itemBox"}>   {/* "Box" element in this code is acting as a div container and can only be used in conjunction with material UI after importing*/}
                        <Box className={"title"} >Login For Auth App</Box>
                    </Box>

                    <Box className={"itemBox"} id = {"loginemail"}>
                        <MyTextField label = {"Email"} name = {"email"} control = {control}/>  {/* "label" is the word you want to see in the input field. Just like a placeholder */}
                    </Box>

                    <Box className={"itemBox"}>
                        <MyPassField label = {"Password"} name = {"password"} control = {control} />
                    </Box>

                    <Box className={"itemBox"} id = {"loginbutton"}>
                        <MyButton type={"submit"} label = {"Log In"}  /> 
                    </Box>

                    <Box className={"itemBox"} sx={{flexDirection:'column'}} >
                        <Link to={"/register"} id={"links"} >No account yet? Please register</Link>
                        <Link to={"/request/password_reset"} >Password forgotten ? Click here</Link>
                    </Box>

                </Box>
            </form>
        </div>
    )
};
//the code below defines what should be done after the request has been made by user to login
//the code on line 22 and 23 specifically is to show that we are using the tokens created by displaying a response in the console
export default Login;
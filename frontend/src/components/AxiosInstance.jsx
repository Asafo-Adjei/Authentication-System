import axios from 'axios'

const baseurl = 'http://127.0.0.1:8000/'  //base url is set to the url of our django backend

const AxiosInstance = axios.create({
    baseURL: baseurl,
    timeout: 5000,
    headers:{
        "Content-Type" : "application/json",
        accept: "application/json",
    }
})

//interceptors help us add logic to our basic request and that's how we add the authorization token to the AxiosInstance(headers)
//The code below shows how we add authorization token to headers in AxiosInstance
AxiosInstance.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('Token')   //This is to get our token stored in local storage after it was set in "login.jsx"

        if(token){
            config.headers.Authorization = `Token ${token}`   //the "${token} is the value of the token to be read in the local storage"
        }
        else{
            config.headers.Authorization = ``     //this is for if we do not have a token but still want to make a request. E.g beign; if we want to make a login or register request
        }
        return config;
    }
)

//redirecting users back to the login page if the token they have after logging in is no longer valid
AxiosInstance.interceptors.response.use(
    (response) => {
        return response
    },
    (error) => {
        if(error.response && error.response.status === 401){         //401 is when token is expired or invalid
            localStorage.removeItem('Token')                         //this deletes the token from the local Storage
        }
    }
)

export default AxiosInstance
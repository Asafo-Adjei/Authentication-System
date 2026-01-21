import AxiosInstance from './AxiosInstance'
import {React, useEffect, useMemo, useState} from 'react'
import {Box} from '@mui/material'


const Home = () =>{
    const [myData, setMyData] = useState()
    const [loading, setLoading] = useState(true) //this is a defined constant to determine if the api is done loading and it's set to true so when that page is opened, it's set to true

    const GetData = () => {
        AxiosInstance.get('users/').then((res) => {  //"res" is the result we will be getting from the AxiosInstance
            setMyData(res.data)
            console.log(res.data)
            setLoading(false)  //once the api is loaded, the loading stops
        })
    }

    useEffect(() => {
        GetData();
    }, [])

    return(
        <div>
            {loading ? <p>Loading data.....</p> :
            <div>
                {myData.map((item, index) => (                              //All what this code from line 26 to line 31 is doing is that it's mapping through the user data and returning the id and email of the specific user. The "sx" seen there is a way of styling it nicely
                    <Box key={index} sx={{p:2, m:2, boxShadow:3}} >
                        <div>ID: {item.id}</div>
                        <div>Email:{item.email} </div>

                    </Box>
                )
                )}
            </div>
            }                 
        </div> //this is wrapped in a ternary operator at line 24 so that the data will only be displayed if the data has loaded 
    )
}

export default Home;
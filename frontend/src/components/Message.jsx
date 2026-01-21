import { Box } from '@mui/material'
import React from 'react'

//This componenet below is a reusable component used to display messages after an action has taken place

 const MyMessage = ({text, color}) => {
  return (
    <Box sx={{backgroundColor: color, //'#69C9AB', 
              color:'#FFFFFF', 
              width:'50%', 
              height:'40px', 
              position:'absolute', 
              top:'40px',
              display:'flex',
              justifyContent:'center',
              alignItems:'center'}}>
        {text}
    </Box>
  )
}

export default MyMessage;
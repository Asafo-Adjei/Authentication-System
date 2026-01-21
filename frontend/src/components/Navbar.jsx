import * as React from 'react';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import AppBar from '@mui/material/AppBar';
import CssBaseline from '@mui/material/CssBaseline';
import Toolbar from '@mui/material/Toolbar';
import List from '@mui/material/List';
import Typography from '@mui/material/Typography';
// import Divider from '@mui/material/Divider';             //Draws a line between the page. It's component is <Divider/>
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import HomeIcon from '@mui/icons-material/Home';
import InfoIcon from '@mui/icons-material/Info';
import { Link, Links, useLocation } from 'react-router-dom';
import LogoutIcon from '@mui/icons-material/Logout';

import AxiosInstance from './AxiosInstance'; //this is meant to enable us to make request to our backend [ and in this case we need it for the logout functionality]
import { useNavigate } from 'react-router-dom';


const drawerWidth = 240;

export default function Navbar(props) {
    const {content} = props                  //This is needed to pass in the content of the various pages
    const location = useLocation()    //This is to define our location. ie. The page you are currently on so the icon in the navigation bar can be highlighted 
    const path = location.pathname   //this verifies the extension of where we are. ie. on the url if we change pages
    const navigate = useNavigate()


    //Logic For Log Out Functionality
    const logoutUser = () => {
      AxiosInstance.post(`logout/`, {     //if we want to use "logoutall", we simply change the "`logout/`" to "`logoutall/`"

      }) //this erases the token from database
      .then(() => {
          localStorage.removeItem("Token")
          navigate('/') //sends the user to login page after logging out
      }) //this erases token from local storage (The name token, is what we find in our local storage. ie the console. "Token")
    }



  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
        <Toolbar>
          <Typography variant="h6" noWrap component="div">
            Clipped drawer
          </Typography>
        </Toolbar>
      </AppBar>
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: 'border-box' },
        }}
      >
        <Toolbar />
        <Box sx={{ overflow: 'auto' }}>
          <List>

            <ListItem key={1} disablePadding>
              <ListItemButton component={Link} to="/home" selected={"/home" === path}>   {/*This defines the icon to be a link and it is highlighted if it is on the right path*/}
                  <ListItemIcon>
                    <HomeIcon />        {/*This is the name of the icon beside the word "Home"  */}
                  </ListItemIcon>
                <ListItemText primary={"Home"} />
              </ListItemButton>
            </ListItem>

            <ListItem key={2} disablePadding>
              <ListItemButton component={Link} to="/about" selected={"/about" === path}>   {/*This defines the icon to be a link and it is highlighted if it is on the right path*/}
                <ListItemIcon>
                  <InfoIcon />          {/*This is the name of the icon beside the "About" section */}
                </ListItemIcon>
                <ListItemText primary={"About"} />
              </ListItemButton>
            </ListItem>

             <ListItem key={3} disablePadding>
              <ListItemButton onClick={logoutUser} >   {/*This defines the icon to be a link and it is highlighted if it is on the right path*/}
                <ListItemIcon>
                  <LogoutIcon />          {/*This is the name of the icon beside the "Logout" section */}
                </ListItemIcon>
                <ListItemText primary={"Logout"} />
              </ListItemButton>
            </ListItem>

          </List>
          
        </Box>
      </Drawer>
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <Toolbar />
            {content}         
      </Box>
    </Box>
  );
}

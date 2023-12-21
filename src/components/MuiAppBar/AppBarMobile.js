import React, { Fragment, useState } from 'react';
import {
    ActionContainerMobile,
    ActionContainerTopMobile,
    AppBarContainer,
    AppBarHeader,
    AppBarListMenuStaticMobile,
    AppListMenu,
    DrawerHeader,
} from '../../styles/appbar';
import {
    Box,
    Divider,
    IconButton,
    Link,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Typography,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';
import { ShoppingCart } from 'react-feather';
import { Person } from '@mui/icons-material';
import HomeIcon from '@mui/icons-material/Home';
import Drawer from '@mui/material/Drawer';
import CssBaseline from '@mui/material/CssBaseline';
import CloseIcon from '@mui/icons-material/Close';

const AppBarMobile = (props) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <>
            <CssBaseline />
            <AppBarContainer maxWidth="xl">
                <ActionContainerTopMobile>
                    <ListItemButton sx={{ justifyContent: 'start', justifyContent: 'center' }}>
                        <ListItemIcon sx={{ display: 'flex', justifyContent: 'start' }} onClick={() => setIsOpen(true)}>
                            <MenuIcon />
                        </ListItemIcon>
                    </ListItemButton>

                    <AppBarHeader>Logo</AppBarHeader>
                    <ListItemButton sx={{ justifyContent: 'end', justifyContent: 'center' }}>
                        <ListItemIcon sx={{ display: 'flex', justifyContent: 'end' }}>
                            <SearchIcon />
                        </ListItemIcon>
                    </ListItemButton>
                </ActionContainerTopMobile>
                <ActionContainerMobile>
                    <ListItemButton sx={{ justifyContent: 'center' }}>
                        <ListItemIcon sx={{ display: 'flex', justifyContent: 'center' }}>
                            <ShoppingCart />
                        </ListItemIcon>
                    </ListItemButton>
                    <ListItemButton sx={{ justifyContent: 'center' }}>
                        <ListItemIcon sx={{ display: 'flex', justifyContent: 'center' }}>
                            <HomeIcon />
                        </ListItemIcon>
                    </ListItemButton>
                    <ListItemButton sx={{ justifyContent: 'center' }}>
                        <ListItemIcon sx={{ display: 'flex', justifyContent: 'center' }}>
                            <Person />
                        </ListItemIcon>
                    </ListItemButton>
                </ActionContainerMobile>
            </AppBarContainer>
            <Drawer anchor="left" open={isOpen} onClose={() => setIsOpen(false)}>
                <DrawerHeader>
                    <AppBarHeader>Logo</AppBarHeader>
                    <CloseIcon sx={{ cursor: 'pointer' }} onClick={() => setIsOpen(false)} />
                </DrawerHeader>
                <Divider />
                <Box maxWidth={'250px'}>
                    <AppBarListMenuStaticMobile>
                        {props.staticMenu?.map((item) => (
                            <Fragment key={item.id}>
                                <ListItem sx={{ margin: 0, padding: 0 }}>
                                    <Link
                                        href={item.path}
                                        sx={{
                                            display: 'flex',
                                            width: '100%',
                                            padding: '18px 24px',
                                            justifyContent: 'left',
                                            textDecoration: 'none',
                                        }}
                                    >
                                        {item.label}
                                    </Link>
                                </ListItem>
                                <Divider />
                            </Fragment>
                        ))}
                    </AppBarListMenuStaticMobile>
                    <Box sx={{ display: 'flex', padding: '0px 5px' }}>
                        <Typography sx={{ textJustify: 'justify' }}>
                            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has
                            been the industry's standard dummy text ever since the 1500s, when an unknown printer took a
                            galley of type and scrambled it to make a type specimen book.
                        </Typography>
                    </Box>
                </Box>
            </Drawer>
        </>
    );
};

export default AppBarMobile;

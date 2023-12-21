import React from 'react';
import { AppBarContainer, AppBarHeader, AppBarListMenuStatic, AppListMenu } from '../../styles/appbar';
import { ListItemText, Box, ListItemButton, ListItemIcon } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { Link } from '@mui/material';
import { ShoppingCart } from '@mui/icons-material';
import { Person } from '@mui/icons-material';

const AppBarDesktop = (props) => {
    return (
        <>
            <AppBarContainer maxWidth="xl">
                <AppBarHeader>Logo</AppBarHeader>
                <AppListMenu>
                    <AppBarListMenuStatic>
                        {props.staticMenu?.map((item) => (
                            <ListItemText key={item.id} sx={{ display: 'flex', padding: '0px 18px' }}>
                                <Link href={item.path} sx={{ textDecoration: 'none' }}>
                                    {item.label}
                                </Link>
                            </ListItemText>
                        ))}
                    </AppBarListMenuStatic>
                    <ListItemButton sx={{ display: 'flex', justifyContent: 'end', paddingRight: '32px' }}>
                        <SearchIcon />
                    </ListItemButton>
                    <ListItemIcon>
                        <ShoppingCart />
                    </ListItemIcon>
                    <ListItemIcon>
                        <Person />
                    </ListItemIcon>
                </AppListMenu>
            </AppBarContainer>
        </>
    );
};

export default AppBarDesktop;

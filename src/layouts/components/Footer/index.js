import React from 'react';
import Box from '@mui/joy/Box';
import Grid from '@mui/material/Grid';
import {
    Card,
    CardContent,
    CardMedia,
    Divider,
    ListItem,
    ListItemButton,
    ListItemText,
    Typography,
} from '@mui/material';
import { FooterContainer, FooterItemListContainer, FooterItemLogo } from '../../../styles/footer';
import { FaceSvg, GoogleSvg, InstaSvg, ZaloSvg } from '../../../components/ImagePath';

export default function Footer() {
    return (
        <FooterContainer>
            <Grid container spacing={1} sx={{ width: '80%', margin: '0px auto' }}>
                <Grid item xs={12} md={6} lg={3}>
                    <FooterItemListContainer>
                        <ListItem>
                            <ListItemText>Về Logo</ListItemText>
                        </ListItem>
                        <ListItem>
                            <ListItemButton>Giới thiệu</ListItemButton>
                        </ListItem>
                        <ListItem>
                            <ListItemButton>Liên hệ</ListItemButton>
                        </ListItem>
                        <ListItem>
                            <ListItemButton>Thành tích</ListItemButton>
                        </ListItem>
                        <ListItem>
                            <ListItemButton>Chính sách</ListItemButton>
                        </ListItem>
                    </FooterItemListContainer>
                </Grid>
                <Grid item xs={12} md={6} lg={3}>
                    <FooterItemListContainer>
                        <ListItem>
                            <ListItemText>Đối tác</ListItemText>
                        </ListItem>
                        <ListItem>
                            <ListItemButton>Đối tác liên kết</ListItemButton>
                        </ListItem>
                        <ListItem>
                            <ListItemButton>Chương trình cho đại lý</ListItemButton>
                        </ListItem>
                        <ListItem>
                            <ListItemButton>Điều khoản đối tác</ListItemButton>
                        </ListItem>
                    </FooterItemListContainer>
                </Grid>
                <Grid item xs={12} md={6} lg={3}>
                    <FooterItemListContainer>
                        <ListItem>
                            <ListItemText>Điều khoản sử dụng</ListItemText>
                        </ListItem>
                        <ListItem>
                            <ListItemButton>Chính sách bảo mật của Klook</ListItemButton>
                        </ListItem>
                        <ListItem>
                            <ListItemButton>Chính sách Cookie</ListItemButton>
                        </ListItem>
                        <ListItem>
                            <ListItemButton>Chính sách và quy định</ListItemButton>
                        </ListItem>
                    </FooterItemListContainer>
                </Grid>
                <Grid item xs={12} md={6} lg={3}>
                    <Card sx={{ minHeight: '300px', width: '100%' }}>
                        <CardMedia
                            component="img"
                            height="140"
                            image="https://images.unsplash.com/photo-1695653420505-19343dd89ac1?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                            alt="green iguana"
                        />
                        <CardContent>
                            <Typography gutterBottom variant="h5" component="div">
                                Thành công của chúng tôi?
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                Là sự yêu quý, tin tưởng và luôn ủng hộ của bạn dành cho chúng tôi.
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
            <Divider>Social</Divider>
            <ListItem
                sx={{
                    width: '30%',
                    margin: '0px auto',
                    padding: '10px 0px',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                }}
            >
                <FooterItemLogo>
                    <img src={FaceSvg} />
                </FooterItemLogo>
                <FooterItemLogo>
                    <img src={InstaSvg} />
                </FooterItemLogo>
                <FooterItemLogo>
                    <img src={GoogleSvg} />
                </FooterItemLogo>
            </ListItem>
            <Divider variant="middle" />
            <Typography sx={{ textAlign: 'center', padding: '10px 0px' }}>
                Copyright &copy; 2014-2023 Logo. All Rights Reserved.
            </Typography>
        </FooterContainer>
    );
}

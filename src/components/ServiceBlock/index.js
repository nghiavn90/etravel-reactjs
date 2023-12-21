import { Button, Typography } from '@mui/material';
import React from 'react';
import { useTheme, Grid } from '@mui/material';
import { ServiceBlockContainer, ServiceButton, ServiceSubTitle, ServiceTitle } from '../../styles/service';

function ServiceBlock() {
    const theme = useTheme();
    return (
        <>
            <Typography
                variant="h4"
                sx={{
                    fontWeight: 'bold',
                    textAlign: 'center',
                    marginTop: theme.spacing(5),
                    marginBottom: theme.spacing(3),
                }}
            >
                {'Ưu đãi cho lần đầu'}
            </Typography>
            <ServiceBlockContainer>
                <Grid
                    container
                    spacing={1}
                    direction="row"
                    justify="flex-start"
                    alignItems="flex-start"
                    alignContent="stretch"
                    wrap="nowrap"
                >
                    <Grid item xs={12} sm={6} md={2}>
                        <img
                            src="https://res.klook.com/image/upload/q_auto/v1668065898/w81j2nxwdexxuhtenhxo.webp"
                            width="100%"
                        />
                    </Grid>
                    <Grid
                        item
                        xs={12}
                        sm={6}
                        md={10}
                        sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between',
                        }}
                    >
                        <ServiceTitle variant="h1" component="h2">
                            Đặt lần đầu <br /> giảm ngay 5% trên hoá đơn
                        </ServiceTitle>
                        <ServiceSubTitle variant="h6" component="p" sx={{}}>
                            Nhận ngay ưu đãi ngay lần đặt đầu tiên !
                        </ServiceSubTitle>
                        <ServiceButton variant="outlined" size="lagre" color="secondary">
                            {' '}
                            Chi tiết
                        </ServiceButton>
                    </Grid>
                </Grid>
            </ServiceBlockContainer>
        </>
    );
}

export default ServiceBlock;

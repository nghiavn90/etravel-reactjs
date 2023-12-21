import { Grid, Typography, useTheme, GridListTile, ListSubheader, CardContent, Divider } from '@mui/material';
import React from 'react';
import ManageSearchIcon from '@mui/icons-material/ManageSearch';
import DiscountIcon from '@mui/icons-material/Discount';
import MobileFriendlyIcon from '@mui/icons-material/MobileFriendly';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';

const WhyChoise = () => {
    const theme = useTheme();
    return (
        <>
            <Typography variant="h4" sx={{ fontWeight: 'bold', textAlign: 'center', marginTop: theme.spacing(5) }}>
                {'Vì sao nên chọn Logo'}
            </Typography>
            <Grid
                container
                spacing={2}
                columns={{ xs: 4, md: 6, lg: 12 }}
                sx={{ width: '80%', margin: '0px auto', justifyContent: 'center' }}
            >
                <Grid item xs={3}>
                    <CardContent sx={{ width: '100%', padding: 0, margin: 0 }}>
                        <ManageSearchIcon
                            sx={{
                                fontSize: '5rem',
                                margin: '1rem auto',
                                display: 'flex',
                                justifyContent: 'center',
                                color: theme.palette.secondary.main,
                            }}
                        />
                        <Typography variant="h5" sx={{ fontWeight: 500 }}>
                            {'Vô vàn lựa chọn'}
                        </Typography>
                        <Typography variant="span" sx={{ fontWeight: 300, display: 'flex', textAlign: 'justify' }}>
                            {
                                'Tìm kiếm niềm vui với gần nửa triệu điểm tham quan, phòng khách sạn và nhiều trải nghiệm thú vị'
                            }
                        </Typography>
                    </CardContent>
                </Grid>
                <Grid item xs={3}>
                    <CardContent sx={{ width: '100%', padding: 0, margin: 0 }}>
                        <DiscountIcon
                            sx={{
                                fontSize: '5rem',
                                margin: '1rem auto',
                                display: 'flex',
                                justifyContent: 'center',
                                color: theme.palette.secondary.main,
                            }}
                        />
                        <Typography variant="h5" sx={{ fontWeight: 500 }}>
                            {'Chơi vui, giá tốt'}
                        </Typography>
                        <Typography variant="span" sx={{ fontWeight: 300, display: 'flex', textAlign: 'justify' }}>
                            {'Trải nghiệm chất lượng với giá tốt. Tích luỹ Logo credit để được thêm ưu đãi'}
                        </Typography>
                    </CardContent>
                </Grid>
                <Grid item xs={3}>
                    <CardContent sx={{ width: '100%', padding: 0, margin: 0 }}>
                        <MobileFriendlyIcon
                            sx={{
                                fontSize: '5rem',
                                margin: '1rem auto',
                                display: 'flex',
                                justifyContent: 'center',
                                color: theme.palette.secondary.main,
                            }}
                        />
                        <Typography variant="h5" sx={{ fontWeight: 500 }}>
                            {'Dễ dàng và tiện lợi'}
                        </Typography>
                        <Typography variant="span" sx={{ fontWeight: 300, display: 'flex', textAlign: 'justify' }}>
                            {'Đặt vé xác nhận ngay, miễn xếp hàng, miễn phí hủy, tiện lợi cho bạn tha hồ khám phá'}
                        </Typography>
                    </CardContent>
                </Grid>
                <Grid item xs={3}>
                    <CardContent sx={{ width: '100%', padding: 0, margin: 0 }}>
                        <VerifiedUserIcon
                            sx={{
                                fontSize: '5rem',
                                margin: '1rem auto',
                                display: 'flex',
                                justifyContent: 'center',
                                color: theme.palette.secondary.main,
                            }}
                        />
                        <Typography variant="h5" sx={{ fontWeight: 500 }}>
                            {'Đáng tin cậy'}
                        </Typography>
                        <Typography variant="span" sx={{ fontWeight: 300, display: 'flex', textAlign: 'justify' }}>
                            {
                                'Tham khảo đánh giá chân thực. Dịch vụ hỗ trợ tận tình, đồng hành cùng bạn mọi lúc, mọi nơi'
                            }
                        </Typography>
                    </CardContent>
                </Grid>
            </Grid>
        </>
    );
};

export default WhyChoise;

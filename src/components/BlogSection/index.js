import React from 'react';
import Grid from '@mui/material/Grid';
import { Box, Button, Typography, useTheme } from '@mui/material';
import { BlogSectionContainer, GridSectionContainer } from '../../styles/bloghome';
import { BlogPng, DiversityPng, RewardPng } from '../ImagePath';

function BlogSection() {
    const theme = useTheme();
    return (
        <>
            <GridSectionContainer container direction="row">
                <Grid item xs={12} md={4} lg={4}>
                    <BlogSectionContainer>
                        <img src={BlogPng} />
                        <Typography variant="h3">Xem blog của Klook</Typography>
                        <Typography variant="p">
                            Klook gợi ý cho bạn các xu hướng du lịch, lịch trình chi tiết và các mẹo hữu ích
                        </Typography>
                        <Button variant="outlined">Chi tiết</Button>
                    </BlogSectionContainer>
                </Grid>
                <Grid item xs={12} md={4} lg={4}>
                    <BlogSectionContainer>
                        <img src={RewardPng} />
                        <Typography variant="h3">Tiết kiệm hơn với credit</Typography>
                        <Typography variant="p">
                            Thực hiện đơn hàng thành công và để lại đánh giá bạn sẽ được tích 10.000 điểm
                        </Typography>
                        <Button variant="outlined">Chi tiết</Button>
                    </BlogSectionContainer>
                </Grid>
                <Grid item xs={12} md={4} lg={4}>
                    <BlogSectionContainer>
                        <img src={DiversityPng} />
                        <Typography variant="h3">Nhận ưu đãi khi mời bạn bè</Typography>
                        <Typography variant="p">
                            Sau khi bạn của bạn đăng ký và hoàn thành đơn hàng đầu tiên, bạn được 10.000 điểm
                        </Typography>
                        <Button variant="outlined">Chi tiết</Button>
                    </BlogSectionContainer>
                </Grid>
            </GridSectionContainer>
        </>
    );
}

export default BlogSection;

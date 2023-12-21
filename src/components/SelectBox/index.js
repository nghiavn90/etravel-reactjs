import React, { useState } from 'react';
import Select from 'react-select';

import './selectbox.scss';
function SelectBox() {
    const [itemSelected, setItemSelected] = useState({});
    const options = [
        { value: 'an giang', label: 'An Giang' },
        { value: 'bà rịa-vũng tàu', label: 'Bà Rịa-Vũng Tàu' },
        { value: 'bắc giang', label: 'Bắc Giang' },
        { value: 'bắc kạn', label: 'Bắc Kạn' },
        { value: 'bạc liêu', label: 'Bạc Liêu' },
        { value: 'bắc ninh', label: 'Bắc Ninh' },
        { value: 'bến tre', label: 'Bến Tre' },
        { value: 'bình định', label: 'Bình Định' },
        { value: 'bình dương', label: 'Bình Dương' },
        { value: 'bình phước', label: 'Bình Phước' },
        { value: 'bình thuận', label: 'Bình Thuận' },
        { value: 'cà mau', label: 'Cà Mau' },
        { value: 'cần thơ', label: 'Cần Thơ' },
        { value: 'cao bằng', label: 'Cao Bằng' },
        { value: 'đà nẵng', label: 'Đà Nẵng' },
        { value: 'đắk lắk', label: 'Đắk Lắk' },
        { value: 'đắk nông', label: 'Đắk Nông' },
        { value: 'điện biên', label: 'Điện Biên' },
        { value: 'đồng nai', label: 'Đồng Nai' },
        { value: 'đồng tháp', label: 'Đồng Tháp' },
        { value: 'gia lai', label: 'Gia Lai' },
        { value: 'hà giang', label: 'Hà Giang' },
        { value: 'hà nam', label: 'Hà Nam' },
        { value: 'hà nội', label: 'Hà Nội' },
        { value: 'hà tĩnh', label: 'Hà Tĩnh' },
        { value: 'hải dương', label: 'Hải Dương' },
        { value: 'hải phòng', label: 'Hải Phòng' },
        { value: 'hậu giang', label: 'Hậu Giang' },
        { value: 'tp. hồ chí minh', label: 'TP. Hồ Chí Minh' },
        { value: 'hòa bình', label: 'Hòa Bình' },
        { value: 'hưng yên', label: 'Hưng Yên' },
        { value: 'khánh hòa', label: 'Khánh Hòa' },
        { value: 'kiên giang', label: 'Kiên Giang' },
        { value: 'kon tum', label: 'Kon Tum' },
        { value: 'lai châu', label: 'Lai Châu' },
        { value: 'lâm đồng', label: 'Lâm Đồng' },
        { value: 'lạng sơn', label: 'Lạng Sơn' },
        { value: 'lào cai', label: 'Lào Cai' },
        { value: 'long an', label: 'Long An' },
        { value: 'nam định', label: 'Nam Định' },
        { value: 'nghệ an', label: 'Nghệ An' },
        { value: 'ninh bình', label: 'Ninh Bình' },
        { value: 'ninh thuận', label: 'Ninh Thuận' },
        { value: 'phú thọ', label: 'Phú Thọ' },
        { value: 'phú yên', label: 'Phú Yên' },
        { value: 'quảng bình', label: 'Quảng Bình' },
        { value: 'quảng nam', label: 'Quảng Nam' },
        { value: 'quảng ngãi', label: 'Quảng Ngãi' },
        { value: 'quảng ninh', label: 'Quảng Ninh' },
        { value: 'quảng trị', label: 'Quảng Trị' },
        { value: 'sóc trăng', label: 'Sóc Trăng' },
        { value: 'sơn la', label: 'Sơn La' },
        { value: 'tây ninh', label: 'Tây Ninh' },
        { value: 'thái bình', label: 'Thái Bình' },
        { value: 'thái nguyên', label: 'Thái Nguyên' },
        { value: 'thanh hóa', label: 'Thanh Hóa' },
        { value: 'thừa thiên - huế', label: 'Thừa Thiên - Huế' },
        { value: 'tiền giang', label: 'Tiền Giang' },
        { value: 'trà vinh', label: 'Trà Vinh' },
        { value: 'tuyên quang', label: 'Tuyên Quang' },
        { value: 'vĩnh long', label: 'Vĩnh Long' },
        { value: 'vĩnh phúc', label: 'Vĩnh Phúc' },
        { value: 'yên bái', label: 'Yên Bái' },
    ];

    const styles = {
        menu: (base) => ({ ...base, marginTop: '-10px', zIndex: 2 }),
        menuList: (base) => ({ ...base, padding: '0' }),
        control: (baseStyles, state) => ({
            ...baseStyles,
            border: state.isFocused ? 0 : 0,
            // This line disable the blue border
            boxShadow: state.isFocused ? 0 : 0,
            '&:hover': {
                border: state.isFocused ? 0 : 0,
            },
        }),
        option: (base) => ({
            ...base,
            height: '100%',
        }),
    };
    const theme = (theme) => ({
        ...theme,
        borderRadius: 0,
        colors: {
            ...theme.colors,
            primary25: '#eaecf3',
            primary: '#c10037',
        },
    });

    const components = {
        DropdownIndicator: () => null,
        IndicatorSeparator: () => null,
    };

    const handleSelected = (e) => {
        setItemSelected(e.value);
    };

    return (
        <>
            <Select
                className="react-select-container category-select"
                options={options}
                components={components}
                value={options.value}
                defaultValue={options[0]}
                styles={styles}
                theme={theme}
                onChange={handleSelected}
            />
        </>
    );
}

export default SelectBox;

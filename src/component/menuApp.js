export const adminMenu = [
    { //quản lý người dùng
        name: 'Quản lý user',
        menus: [
            {
                name: 'Tất cả user', link: '/system/user-manage'
            },
           
        ]
    },
    { //quản lý phòng khám
        name: 'Quản lý bài đăng',
        menus: [
            {
                name: 'Bài đăng', link: '/system/manage-post'
            }
        ]
    },
    { //quản lý chuyên khoa
        name: 'Duyệt',
        menus: [
            {
                name: 'Duyệt bài', link: '/system/browse-post/:id'
            },
            {
                name: 'Bài đã đăng', link: `/system/manage-posted/:id`
            }
        ]
    },
    { //quản lý cẩm nang
        name: 'menu.admin.handbook',
        menus: [
            {
                name: 'menu.admin.manage-handbook', link: '/system/manage-handbook'
            }
        ]
    },
];

export const doctorMenu = [
    {
        name: 'menu.admin.manage-user',
        menus: [
            { //quản lý kế hoạch khám bệnh của bác sĩ
                name: 'menu.doctor.manage-schedule', link: '/doctor/manage-schedule'
            },
            { //quản lý bệnh nhân khám bệnh của bác sỹ
                name: 'menu.doctor.manage-patient', link: '/doctor/manage-patient'
            },
        ]
    }
];
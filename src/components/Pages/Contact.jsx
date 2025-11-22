import React from 'react'
import Layout from '../Layouts/Layout'
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { useTheme } from '@mui/material';
import LockOpenOutlinedIcon from '@mui/icons-material/LockOpenOutlined';
import AdminPanelSettingsOutlinedIcon from '@mui/icons-material/AdminPanelSettingsOutlined';
import SecurityOutlinedIcon from '@mui/icons-material/SecurityOutlined';
import { DataGrid, GridToolbar } from '@mui/x-data-grid';
const rows = [
    { id: 1, name: 'Ali', email: 'ali@ali.com', age: 22, phone: 38475875, access: 'Admin' },
    { id: 2, name: 'Omer', email: 'omer@omer.com', age: 25, phone: 938597, access: 'User' },
    { id: 3, name: 'Mohamed', email: 'mohamed@mohamed.com', age: 45, phone: 72356757, access: 'Manager' },
];

const Contact = () => {
    const theme = useTheme();
    const columns = [
        { field: 'id', headerName: 'ID', width: 200 },
        { field: 'name', headerName: 'Name', width: 200, align: 'center', headerAlign: 'center' },
        { field: 'email', headerName: 'Email', flex: 1, align: 'center', headerAlign: 'center' },
        { field: 'age', headerName: 'Age', width: 200, align: 'center', headerAlign: 'center' },
        { field: 'phone', headerName: 'Phone', width: 200, align: 'center', headerAlign: 'center' },
        {
            field: 'access', headerName: 'Access', width: 200, align: 'center', headerAlign: 'center', renderCell: ({ row: { access } }) => {
                return (
                    <Box
                        sx={{
                            backgroundColor: access == 'Admin' ? theme.palette.primary.dark : access === 'Manager' ? theme.palette.secondary.dark : theme.palette.success.dark,
                            p: '5px',
                            width: '110px',
                            borderRadius: '5px',
                            textAlign: 'center',
                            marginTop: '10px',
                            display: 'flex',
                            justifyContent: 'center',
                            gap: '10px'
                        }}
                    >
                        {
                            access === 'Admin' ? <AdminPanelSettingsOutlinedIcon fontSize='small' sx={{ color: '#fff' }} /> : (access === 'User' ? <LockOpenOutlinedIcon fontSize='small' sx={{ color: '#fff' }} /> : <SecurityOutlinedIcon fontSize='small' sx={{ color: '#fff' }} />)
                        }
                        <Typography sx={{ fontSize: '13px', color: '#fff' }}>{access}</Typography>
                    </Box>
                );
            }
        },
    ];
    return (
        <Layout>
            <div style={{ height: 600, width: '100%' }}>

                <DataGrid
                    checkboxSelection // لتحديد أكثر من صف
                    disableRowSelectionOnClick
                    slots={{
                        toolbar: GridToolbar, // شريط الأدوات (بحث + فلترة + تصدير + اختيار الأعمدة)
                    }}
                    slotProps={{
                        toolbar: {
                            showQuickFilter: true, // صندوق البحث السريع
                            quickFilterProps: { debounceMs: 500 }, // تأخير البحث 500ms
                        },
                    }}
                    rows={rows}
                    columns={columns} />
            </div>
        </Layout>
    )
}

export default Contact
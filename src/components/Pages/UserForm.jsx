import React from 'react'
import Layout from '../Layouts/Layout'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import { Button, MenuItem, Stack, Typography } from '@mui/material';
import {useForm} from 'react-hook-form';
const data = [
    {
        value: 'Admin',
        label: 'Admin',
    },
    {
        value: 'Manager',
        label: 'Manager',
    },
    {
        value: 'User',
        label: 'User',
    },
];
const UserForm = () => {
    const {
        register,
        handleSubmit,
        watch,
        formState : errors
    } = useForm();
    const saveData = () => {
        console.log('save');
    }
    return (
        <Layout>
            <Box
                component="form"
                onSubmit={handleSubmit(saveData)}
                sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}
                noValidate
                autoComplete="off"
            >
                <Typography variant='h4' color='info'>CREATE USER</Typography>
                <Typography variant='p'>Create a New User Profile</Typography>
                <Stack direction={'row'} spacing={3}>
                    <TextField id="filled-basic" label="First Name" variant="filled" sx={{ flex: 1 }} error={Boolean(errors.fname)} helperText={Boolean(errors.fname) ? 'The Feild is required' : null} {
                        ...register('fname' , {
                            required : 'The Feild is Required'
                        })
                    }/>
                    {/* {
                        errors.fname && <p className='invalid-feedback danger'>{errors.fname?.message}</p>
                    } */}
                    <TextField id="filled-basic" label="Last Name" variant="filled" sx={{ flex: 1 }} error={Boolean(errors.lname)} helperText={Boolean(errors.lname ? 'The Feild is required' : null)} {
                        ...register('lname' , {
                            required : true , minLength : 3
                        })
                    }/>
                </Stack>
                <TextField id="filled-basic" label="Email" variant="filled" error={Boolean(errors.email)} helperText={Boolean(errors.email ? 'The Feild is required' : null)} {
                    ...register('email' , {
                            required : 'The Feild is Required'
                        })
                }/>
                <TextField id="filled-basic" label="Contact Number" variant="filled" error={Boolean(errors.phone)} helperText={Boolean(errors.phone ? 'The Feild is required' : null)} {
                    ...register('phone' , {
                            required : 'The Feild is Required'
                        })
                }/>
                <TextField id="filled-basic" label="Addess1" variant="filled"  error={Boolean(errors.address1)} helperText={Boolean(errors.address1 ? 'The Feild is required' : null)} {
                    ...register('address1' , {
                            required : 'The Feild is Required'
                        })
                }/>
                <TextField id="filled-basic" label="Addess2" variant="filled" error={Boolean(errors.address2)} helperText={Boolean(errors.address2 ? 'The Feild is required' : null)} {
                    ...register('address2' , {
                            required : 'The Feild is Required'
                        })
                } />
                <TextField
                    id="outlined-select-currency"
                    select
                    label="Role"
                    defaultValue="Admin"
                >
                    {data.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                            {option.label}
                        </MenuItem>
                    ))}
                </TextField>
                <Box sx={{ textAlign : 'center' }}>
                    <Button variant='contained' color='info' sx={{ color : '#fff' , textTransform : 'capitalize' }} type='submit'>Create New User</Button>
                </Box>
            </Box>
        </Layout>
    )
}

export default UserForm
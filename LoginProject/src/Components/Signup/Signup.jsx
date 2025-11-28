import React from 'react'
import { useForm } from 'react-hook-form'
import { NavLink } from 'react-router-dom'

function Signup() {
    const {
        register,
        handleSubmit,
        formState: { errors },
        watch,
    } = useForm()

    const password = watch('password') // Watching the password field to validate confirmPassword

    const onSubmit = async(data) => {
        console.log(data)
        const res=await fetch('http://localhost:3000/signup',{
            method:'POST',
            headers:{
                'Content-Type':'application/json',
            },
            body:JSON.stringify(data),
        });
        const data1=await res.json();
        console.log(data1)
    }

    return (
        <div className='h-screen flex flex-col w-screen bg-cyan-200 flex justify-center items-center rounded-md'>
            <div className='bg-white w-80 h-96 rounded-md flex flex-col justify-center items-center'>
                <h1 className='text-3xl font-bold text-center pt-10'>Sign Up</h1>
                <form className='flex flex-col items-center pt-10 rounded' onSubmit={handleSubmit(onSubmit)}>
                    {/* Username Field */}
                    <div>
                        <input
                            className='w-60 h-10 border border-gray-400 rounded-2xl hover:border-pink-200 text-amber-600'
                            {...register('userName', {
                                required: 'UserName is required',
                                minLength: { value: 4, message: 'UserName must be at least 4 characters' }
                            })}
                            placeholder="Enter UserName"
                        />
                        {errors.userName && <p className='text-red-500'>{errors.userName.message}</p>}
                    </div>

                    {/* Password Field */}
                    <div>
                        <input
                            className='w-60 h-10 border border-gray-400 rounded-2xl mt-5'
                            {...register('password', {
                                required: 'Password is required',
                                minLength: { value: 8, message: 'Password must be at least 8 characters' }
                            })}
                            type="password"
                            placeholder='Password'
                        />
                        {errors.password && <p className='text-red-500'>{errors.password.message}</p>}
                    </div>

                    {/* Confirm Password Field */}
                    <div>
                        <input
                            className='w-60 h-10 border border-gray-400 rounded-2xl mt-5'
                            {...register('confirmPassword', {
                                required: 'Confirm Password is required',
                                validate: value => value === password || 'Passwords do not match'
                            })}
                            type="password"
                            placeholder='Confirm Password'
                        />
                        {errors.confirmPassword && <p className='text-red-500'>{errors.confirmPassword.message}</p>}
                    </div>

                    {/* Submit Button */}
                    <button className='w-60 h-10 bg-sky-500/100 rounded-2xl mt-5' type='submit'>
                        Sign Up
                    </button>
                </form>

                {/* Link to Login */}
                <NavLink to='/Login' className='text-blue-500 mt-5'>
                    Already have an account? Login
                </NavLink>
            </div>
        </div>
    )
}

export default Signup



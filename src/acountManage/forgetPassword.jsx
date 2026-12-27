import GedyLogo from "../asset/GedyLogo.png";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function ForgetPassword(){

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: ""
    });
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const {name, value} = e.target;
        setFormData({...formData, [name]: value});

        setErrors({ ...errors, [name]: "" });

    }

    const handleSubmit = (e) => {
        e.preventDefault();

        let newErrors = {};
        Object.entries(formData).forEach(([name, value]) =>{
            if (!value.trim()){
                newErrors[name] = "This field is reqired!";
            }
        });
        
        setErrors(newErrors);

        if (Object.keys(newErrors).length === 0) {
            localStorage.setItem("gedyUsername", formData.username.trim());
            navigate("/Home"); 
        }
    }

    const labelStylye = "mb-2 block text-sm font-bold text-sand/80 capitalize"

    const inputStyle = "w-full rounded-xl border border-sand/20 bg-butter/5 px-4 py-3 text-sm text-sand placeholder:text-sand/40 outline-none transition focus:border-orange-mature focus:ring-2 focus:ring-orange-mature/20";


    return(
        <section className="min-h-screen flex items-center justify-center bg-butter p-5">
            <div className="w-full max-w-4xl min-h-[650px] rounded-3xl overflow-hidden shadow-xl grid grid-cols-1 md:grid-cols-2 items-stretch">
            <div className="relative flex flex-col space-y-5 justify-center items-center px-9 py-8 bg-plum">
                <div className="absolute h-72 w-72 rounded-full blur-3xl" />
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-orange-mature">Start your journey</p>
                <h1 className="text-sand font-bold text-5xl font-display">Welcome To <span className="block text-orange-mature">Gedy-Track</span></h1>
                <div className="mt-3 relative z-10 rounded-full border border-white/20 bg-white/10 p-5 backdrop-blur-sm shadow-2xl shadow-black/20 transition-transform duration-700 hover:rotate-6 hover:scale-105">
                    <img src={GedyLogo} alt="Gedy-Track Logo" className="w-48 rounded-full sm:w-64 lg:w-72" />
                </div>
                <p className="mx-auto max-w-xs text-sm text-center leading-relaxed text-sand/70">Every small step counts. Discover activities,challenge yourself, and grow into your best self.</p>

                <span className="absolute bottom-5 text-xs tracking-widest text-sand/30">GROW • EXPLORE • ACHIEVE</span>

            </div>
            <div className="flex flex-col justify-center px-6 py-10 sm:px-10 lg:px-12 bg-ink">
            <div className="mb-7">
                    <h2 className="font-display text-3xl font-black text-sand">Log In</h2>
                    <p className="mt-2 text-sm text-sand/50">Join us and start your journey today.</p>
                </div>

                <form action="" id="Signup" onSubmit={handleSubmit}>

                    <label htmlFor="" className={labelStylye}>Username</label>
                    <input type="text" name="username" value={formData.username} onChange={handleChange} placeholder="Enter your username" className={inputStyle} required/>
                    {errors.username && (<p className="text-orange mt-1 text-sm">{errors.username}</p>)}

                    <label htmlFor="" className={labelStylye}>Email</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Enter your email" className={inputStyle} required/>
                    {errors.email && (<p className="text-orange mt-1 text-sm">{errors.email}</p>)}

                    <label htmlFor="" className={labelStylye}>Password</label>
                    <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="Enter your password" className={inputStyle} required/>
                    {errors.password && (<p className="text-orange mt-1 text-sm">{errors.password}</p>)}

                    <label htmlFor="" className={labelStylye}>Confirm password</label>
                    <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange}  placeholder="Confirm Password" className={inputStyle} required/>
                    {errors.confirmPassword && (<p className="text-orange mt-1 text-sm">{errors.confirmPassword}</p>)}

                <button type="submit" className="block rounded-xl bg-orange-mature py-3.5 mt-3 text-center font-bold text-sand shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-orange-mature/80 hover:shadow-orange-mature/20 w-full">Log In</button>
                </form>
                
                <Link to="/" className="block text-center text-sm text-butter-deep hover:text-sage">Continue as a guest</Link>


            </div>
            </div>
        </section>
    )
}
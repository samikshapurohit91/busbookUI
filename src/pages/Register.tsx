import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { useAuth } from '@/contexts/AuthContext';
import { registerUser } from "@/services/authService";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Mail, Lock, Eye, EyeOff, Bus, User, Phone } from 'lucide-react';
import { toast } from 'sonner';

export default function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  const { register , login } = useAuth();
  const navigate = useNavigate();

  const updateField = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
   
    e.preventDefault();

    if (!validateForm()) return;

    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));

    const result = await register({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      password: formData.password,
    });

    setIsLoading(false);

    // if (result.success) {
    //   toast.success('Account created!', {
    //     description: 'Welcome to BusBook. Start booking your journey!',
    //   });
    //   navigate('/');

  
    // }
    
    if (result.success) {

  const loginResult = await login(formData.email, formData.password);

  if (loginResult.success) {
    toast.success('Account created!', {
      description: 'Welcome to BusBook. Start booking your journey!',
    });

    navigate('/');
  } else {
    toast.error('Auto login failed');
  }

}
    
    
    
    else {
      toast.error('Registration failed', {
        description: result.error,
      });
    }
  };


//   const handleSubmit = async (e: React.FormEvent) => {
//   e.preventDefault();

//   // const user = {
//   //   name,
//   //   email,
//   //   phone
//   //   password
//   // };

//   const result = await register({
//        name: formData.name,
//       email: formData.email,
//      phone: formData.phone,
//       password: formData.password,
//     });

//   try {
//     const res = await fetch("http://localhost:8082/api/users/register", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json"
//       },
//       body: JSON.stringify(User)
//     });

//     if (!res.ok) throw new Error();

//     alert("Register successful");
//     navigate("/login");
//   } catch (err) {
//     alert("Register failed");
//   }
// };


// const handleSubmit = async (e: React.FormEvent) => {
//   e.preventDefault();

//   const user = {
//     name: formData.name,
//     email: formData.email,
//     phone: formData.phone,
//     password: formData.password,
//   };

//   try {
//     const res = await fetch("http://localhost:8082/api/users/register", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify(user),
//     });

//     // ⭐ actual error message read karo
//     const data = await res.text();

//     if (!res.ok) {
//       alert(data);   // "Email already registered" show hoga
//       return;
//     }

//     alert("Registration successful");
//     navigate("/");

//   } catch (err) {
//     alert("Server error");
//   }
// };

  
  return (
   // <Layout hideFooter>
      <div className="min-h-[calc(100vh-64px)] flex">
        {/* Left Panel - Decorative */}
        <div className="hidden lg:flex flex-1 hero-gradient items-center justify-center p-12 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-20 right-10 w-32 h-32 rounded-full bg-primary-foreground animate-float" />
            <div className="absolute bottom-20 left-20 w-48 h-48 rounded-full bg-primary-foreground animate-float" style={{ animationDelay: '1s' }} />
          </div>
          <div className="relative z-10 text-center text-primary-foreground">
            <h2 className="font-display text-4xl font-bold mb-4">
              Join Millions of<br />Happy Travelers
            </h2>
            <p className="text-primary-foreground/80 max-w-md">
              Create your free account and start exploring thousands of bus routes at the best prices.
            </p>
          </div>
        </div>

        {/* Right Panel - Form */}
        <div className="flex-1 flex items-center justify-center p-6 md:p-12">
          <div className="w-full max-w-md">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-4">
                <Bus className="w-8 h-8 text-primary" />
              </div>
              <h1 className="font-display text-3xl font-bold text-foreground mb-2">Create Account</h1>
              <p className="text-muted-foreground">Sign up to start booking buses</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="name" className="text-sm font-medium">Full Name</Label>
                <div className="relative mt-1.5">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    id="name"
                    type="text"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    className={`pl-10 h-12 ${errors.name ? 'border-destructive' : ''}`}
                  />
                </div>
                {errors.name && <p className="text-xs text-destructive mt-1">{errors.name}</p>}
              </div>

              <div>
                <Label htmlFor="email" className="text-sm font-medium">Email Address</Label>
                <div className="relative mt-1.5">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    className={`pl-10 h-12 ${errors.email ? 'border-destructive' : ''}`}
                    autoComplete="off"
                  />
                </div>
                {errors.email && <p className="text-xs text-destructive mt-1">{errors.email}</p>}
              </div>

              <div>
                <Label htmlFor="phone" className="text-sm font-medium">Phone Number</Label>
                <div className="relative mt-1.5">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="1234567890"
                    value={formData.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    className={`pl-10 h-12 ${errors.phone ? 'border-destructive' : ''}`}
                  />
                </div>
                {errors.phone && <p className="text-xs text-destructive mt-1">{errors.phone}</p>}
              </div>

              <div>
                <Label htmlFor="password" className="text-sm font-medium">Password</Label>
                <div className="relative mt-1.5">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={(e) => updateField('password', e.target.value)}
                    className={`pl-10 pr-10 h-12 ${errors.password ? 'border-destructive' : ''}`}
                     autoComplete="off"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                {errors.password && <p className="text-xs text-destructive mt-1">{errors.password}</p>}
              </div>

              <div>
                <Label htmlFor="confirmPassword" className="text-sm font-medium">Confirm Password</Label>
                <div className="relative mt-1.5">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    id="confirmPassword"
                    type="password"
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={(e) => updateField('confirmPassword', e.target.value)}
                    className={`pl-10 h-12 ${errors.confirmPassword ? 'border-destructive' : ''}`}
                  />
                </div>
                {errors.confirmPassword && <p className="text-xs text-destructive mt-1">{errors.confirmPassword}</p>}
              </div>

              <Button type="submit" className="w-full h-12 shadow-primary" disabled={isLoading}>
                {isLoading ? 'Creating account...' : 'Create Account'}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-muted-foreground">
                Already have an account?{' '}
                <Link to="/login" className="text-primary font-medium hover:underline">
                  Sign in
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
   // </Layout>
  );
}







// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "@/contexts/AuthContext";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { toast } from "sonner";

// export default function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [errors, setErrors] = useState<{email?:string; password?:string}>({});
//   const [isLoading, setIsLoading] = useState(false);
//   const { login } = useAuth();
//   const navigate = useNavigate();

//   const validateForm = () => {
//     const newErrors: typeof errors = {};
//     if(!email.trim()) newErrors.email = "Email required";
//     if(!password) newErrors.password = "Password required";
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if(!validateForm()) return;
//     setIsLoading(true);
//     const result = await login(email, password);
//     setIsLoading(false);
//     if(result.success){
//       toast.success("Logged in!");
//       navigate("/");
//     } else {
//       toast.error(result.error || "Login failed");
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit} className="space-y-4">
//       <div>
//         <Label>Email</Label>
//         <Input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} />
//         {errors.email && <p className="text-destructive">{errors.email}</p>}
//       </div>
//       <div>
//         <Label>Password</Label>
//         <Input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} />
//         {errors.password && <p className="text-destructive">{errors.password}</p>}
//       </div>
//       <Button type="submit" disabled={isLoading}>{isLoading ? "Signing in..." : "Login"}</Button>
//     </form>
//   );
// }



// import { useState } from "react";
// import { registerUser } from "@/services/authService";
// import { useAuth } from "@/contexts/AuthContext";
// import { useNavigate } from "react-router-dom";

// export default function Register() {
//   const { login } = useAuth();
//   const navigate = useNavigate();
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     password: "",
//     phone: "",
//   });

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     try {
//       const user = await registerUser(form);
//       login(user); // context me user store
//       navigate("/dashboard");
//     } catch (err) {
//       console.error(err);
//       alert("Registration failed!");
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <input name="name" placeholder="Name" onChange={handleChange} />
//       <input name="email" placeholder="Email" type="email" onChange={handleChange} />
//       <input name="phone" placeholder="Phone" onChange={handleChange} />
//       <input name="password" placeholder="Password" type="password" onChange={handleChange} />
//       <button type="submit">Register</button>
//     </form>
//   );
// }






// import { useState } from "react";
// import { registerUser } from "@/services/authService";
// import { useAuth } from "@/contexts/AuthContext";
// import { useNavigate } from "react-router-dom";

// export default function Register() {
//   const { login } = useAuth();
//   const navigate = useNavigate();
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     password: "",
//     phone: "",
//   });

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     try {
//       const user = await registerUser(form);
//       login(user);
//       navigate("/dashboard");
//     } catch (err) {
//       console.error(err);
//       alert("Registration failed!");
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <input name="name" placeholder="Name" onChange={handleChange} required />
//       <input name="email" placeholder="Email" type="email" onChange={handleChange} required />
//       <input name="phone" placeholder="Phone" onChange={handleChange} required />
//       <input name="password" placeholder="Password" type="password" onChange={handleChange} required />
//       <button type="submit">Register</button>
//     </form>
//   );
// }



// import { useState } from "react";
// import { registerUser } from "@/services/authService";
// import { useAuth } from "@/contexts/AuthContext";
// import { useNavigate } from "react-router-dom";
// import { Input } from "@/components/ui/input"; // shadcn/ui
// import { Button } from "@/components/ui/button"; // shadcn/ui
// import { Label } from "@/components/ui/label";

// export default function Register() {
//   const { login } = useAuth();
//   const navigate = useNavigate();

//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     password: "",
//     phone: "",
//   });

//   const [error, setError] = useState("");

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setError("");
//     try {
//       const user = await registerUser(form);
//       login(user);
//       navigate("/dashboard");
//     } catch (err: any) {
//       console.error(err);
//       setError(err.response?.data?.message || "Registration failed!");
//     }
//   };

//   return (
//     <div className="max-w-md mx-auto mt-16 p-6 bg-white rounded-lg shadow-md">
//       <h2 className="text-2xl font-bold mb-6 text-center">Register</h2>
//       {error && <p className="text-red-500 mb-4">{error}</p>}
//       <form onSubmit={handleSubmit} className="space-y-4">
//         <div>
//           <Label>Name</Label>
//           <Input name="name" value={form.name} onChange={handleChange} required />
//         </div>
//         <div>
//           <Label>Email</Label>
//           <Input type="email" name="email" value={form.email} onChange={handleChange} required />
//         </div>
//         <div>
//           <Label>Phone</Label>
//           <Input name="phone" value={form.phone} onChange={handleChange} required />
//         </div>
//         <div>
//           <Label>Password</Label>
//           <Input type="password" name="password" value={form.password} onChange={handleChange} required />
//         </div>
//         <Button type="submit" className="w-full mt-4">Register</Button>
//       </form>
//     </div>
//   );
// }
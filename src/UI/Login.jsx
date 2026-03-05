import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
const Login = () => {
    const [formData, setFormData] = useState({
        email: "",
        passowrd: ""
    })

     const handleEmail = (e) => {
       setFormData({ ...formData,[e.target.name]: e.target.value })
    }

    const handlePassword = (e) => {
     setFormData({ ...formData,[e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
          console.log(formData);
        try{
            const data = await fetch("http://localhost:8084/users/login", {
          method: "POST",
          headers: {
                    "Content-Type": "application/json"
                },
        body: JSON.stringify(formData)
        });
        if(data.message){
             console.log("now redirect to login page and save userId for future use")
        }
       
        }
        catch(error){
          console.error("Error saving data", error);
        }

    }
    return (<>


        <form class="max-w-sm mx-auto">
            <div class="mb-5">
                <label for="email" class="block mb-2.5 text-sm font-medium text-heading">Your email</label>
                <input onChange={handleEmail} type="email" id="email" class="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="name@flowbite.com" required />
            </div>
            <div class="mb-5">
                <label for="password" class="block mb-2.5 text-sm font-medium text-heading">Your password</label>
                <input onChange={handlePassword} type="password" id="password" class="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="••••••••" required />
            </div>
            {/* <label for="remember" class="flex items-center mb-5">
                <input id="remember" type="checkbox" value="" class="w-4 h-4 border border-default-medium rounded-xs bg-neutral-secondary-medium focus:ring-2 focus:ring-brand-soft" required />
                <p class="ms-2 text-sm font-medium text-heading select-none">I agree with the <a href="#" class="text-fg-brand hover:underline">terms and conditions</a>.</p>
            </label> */}
            <button type="submit" class="text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none">Submit</button>
        </form>

        <NavLink className="mr-5 hover:text-gray-900" to={"/create-account"}>Create Account</NavLink>

    </>)
}

export default Login;
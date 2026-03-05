import { useState, useEffect } from "react"
const CreateAccount = () => {
    const user = {
        name: "",
        email: "",
        password: "",
        repeatPassword: "",
        mobile: ""
    }
    const [formData,setFormData] = useState(user)

    const handleFirstName = (e) => {
        setFormData({ ...formData,[e.target.name]: e.target.value })
    }


    const handleMobile = (e) => {
        setFormData({ ...formData,[e.target.name]: e.target.value })
    }
    const handleEmail = (e) => {
       setFormData({ ...formData,[e.target.name]: e.target.value })
    }

    const handlePassword = (e) => {
     setFormData({ ...formData,[e.target.name]: e.target.value })
    }
    const handleRepeatPassword = (e) => {
     setFormData({ ...formData,[e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault(); // stop page refresh
 

        console.log("output checking ... ",formData)
        try {
            const response = await fetch("http://localhost:8084/users", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            });
            const data = await response.json();

        } catch (error) {
            console.error("Error saving data", error);
        }
    };
    return (<>


<form class="max-w-sm mx-auto" onSubmit={handleSubmit}>
    <div class="mb-5">
    <label for="email" class="block mb-2.5 text-sm font-medium text-heading">Name</label>
    <input onChange={handleFirstName} name="name" type="text" id="name" class="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="name@flowbite.com" required />
  </div>
  <div class="mb-5">
    <label for="email" class="block mb-2.5 text-sm font-medium text-heading">Your email</label>
    <input onChange={handleEmail} name="email" type="email" id="email" class="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="name@flowbite.com" required />
  </div>
  <div class="mb-5">
    <label for="password" class="block mb-2.5 text-sm font-medium text-heading">Your password</label>
    <input  onChange={handlePassword} type="password" name="password" id="password" class="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="••••••••" required />
  </div>
  <div class="mb-5">
    <label for="repeat-password" class="block mb-2.5 text-sm font-medium text-heading">Repeat Password</label>
    <input onChange={handleRepeatPassword} type="password" id="repeat-password" class="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="••••••••" required />
  </div>
  {/* <label for="remember" class="flex items-center mb-5">
    <input id="remember" type="checkbox" value="" class="w-4 h-4 border border-default-medium rounded-xs bg-neutral-secondary-medium focus:ring-2 focus:ring-brand-soft" required />
    <p class="ms-2 text-sm font-medium text-heading select-none">I agree with the <a href="#" class="text-fg-brand hover:underline">terms and conditions</a>.</p>
  </label> */}
  <button type="submit" class="text-red bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none">Submit</button>
</form>

    </>)
}

export default CreateAccount;
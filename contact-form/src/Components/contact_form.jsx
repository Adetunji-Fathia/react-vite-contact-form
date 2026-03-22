import '../CSS/contact_form.css';
import { useState, useEffect } from 'react';
import {X} from 'lucide-react';

export default function ContactForm (){
    const initialValues ={
        fullname:"",
        email: "",
        message: ""
    };
    
    const [formValues, setFormValues] = useState(initialValues);
    const [formErrors, setFormErrors] = useState({});
    const [isSubmit, setIsSubmit] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleChange = (e) => {
        const {name, value} = e.target;
        setFormValues({...formValues, [name] : value});
        console.log(formValues);
        setFormErrors ({...formErrors, [name] : ""});
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setFormErrors(validate(formValues));
        setIsSubmit(true);
        
         if(Object.keys(validate(formValues)).length === 0) {
            setSuccess(true);
            setTimeout(() => {setSuccess(false); }, 4000);
            setFormValues({fullname:"", email:"", message:""});
        }
    };

    useEffect (() => {
        if(Object.keys(formErrors).length === 0 && isSubmit) {
            console.log(formValues);
        }
    }, [formErrors]);

    const validate = (values) => {
        const error = {};
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!values.fullname){
            error.fullname = "Full Name is required";
        }
        if (!values.email){
            error.email = "Email is required";
        } else if (!regex.test(values.email)){
           error.email = "This is not a valid email"; 
        }
        if (!values.message){
            error.message = "Message is required";
        }
        return error;
    }


    return (
        <div className='container'>
        {success && (<p className='success-message'>Submission Successful!</p>)}
            <form onSubmit={handleSubmit}>
                <X className='close-form' />
                <h3>Send Us a Message</h3>
                <div className="form-ui">
                    <div className="field">
                        <label htmlFor="fullname"> Full Name</label>
                        <br />
                        <input 
                        type="text" 
                        name="fullname" 
                        placeholder="Full Name"
                        value={formValues.fullname}
                        onChange={handleChange} 
                        />
                        <p>{formErrors.fullname}</p>
                    </div>
                    
                    <div className="field">
                        <label htmlFor="email">Email</label>
                        <br />
                        <input 
                        type="email" 
                        name="email" 
                        placeholder="Email" 
                        value={formValues.email} 
                        onChange={handleChange}
                        />
                        <p>{formErrors.email}</p>
                    </div>
                    
                    <div className="">
                        <select>
                            <option className='opt-select' selected> I want to post</option>
                        </select>
                    </div>
                    <div className="field">
                        <label htmlFor="message">Message</label>
                        <br />
                        <textarea 
                        placeholder='Your message goes here....' 
                        rows={6} 
                        cols={40}
                        name="message"
                        value={formValues.message} 
                        onChange={handleChange}
                        ></textarea>
                        <p>{formErrors.message}</p>
                    </div>
                    
                    <div className="button-wrap">
                    <button type='submit' className='btn-submit'>Submit Form</button>
                    </div>
                </div>
            </form>
        </div>
    )
}
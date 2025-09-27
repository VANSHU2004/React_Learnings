import React, { useState , useRef, useEffect } from 'react'

const OTPLogin = ({otpLength = 6}) => {

    const [otpFields, setOtpFields] = useState(new Array(otpLength).fill(''));
    const ref = useRef([]);


    const handleKeyDown = (e,index) =>{
        const key = e.key; // This tells us which keyboard key has been pressed 
        console.log(key,e)

        // Make copy of the current array
        const copyotpFields = [...otpFields]

        // Lets check if the key is backspace
        //  And delte the digit in that scenarios

        if(key==="Backspace"){
            copyotpFields[index] = "";
            setOtpFields(copyotpFields);

            if(index>0) ref.current[index-1].focus();
        }

        if(key === "ArrowRight" && index+1 < otpLength) ref.current[index+1].focus();
        if(key === "ArrowLeft" && index-1 >= 0) ref.current[index-1].focus();

        

        // We should allow single digit entry only
        if(!/^\d$/.test(key)){

            // We check if pressed key is a number or not
            // We simply return from this function]
            // as only numbers are allowed!
            return;
               
        }

        copyotpFields[index] = key;
        setOtpFields(copyotpFields);
        // use Ref to focus on the next input box when an input is done
        if(index + 1 < otpFields.length ) ref.current[index+1].focus();

    }
    // Handling if something is geting pasted
    const handlePaste = (e) =>{

        e.preventDefault();

        // console.log(e);

        const pastedData = e.clipboardData.getData("text");

        const digits = pastedData.match(/\d/g) // We are using this regex to extract the digits from this pasted data

        if(!digits) return;

        const nextOtp = otpFields.slice();
        // console.log(nextOtp);
        // Current implementation we will always paste from the beginning!!
        for(let i = 0;i<otpLength && digits.length ; i++){
            nextOtp[i] = digits[i];
        }

        setOtpFields(nextOtp);

        const nextFocus = digits.length < otpLength ? digits.length : otpLength-1;

        ref.current[nextFocus]?.focus(); // Also handles undefined case 12
               
        
    }

    useEffect(() => {
      ref.current[0]?.focus();      
    }, []);
    

  return (
    <div className='h-full w-full flex items-center justify-center p-10'>
       {otpFields.map((value,index)=>(
        <input
            className='border border-black w-1/6 h-1/12'
            key={index}
            ref = {(currentInput) => (ref.current[index] = currentInput)}
            value={value}
            type='text'
            maxLength={1}
            onKeyDown={(e) => handleKeyDown(e,index)}
            onPaste={handlePaste}
        />
       ))}          
      
    </div>
  )
}

export default OTPLogin

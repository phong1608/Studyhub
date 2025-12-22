import React from "react";
import ContactUsForm from '../ContactPage/ContactUsForm';


const ContactFormSection = () => {
  return (
    <div className="mx-auto">
      <h1 className="text-center text-4xl font-semibold">Liên hệ với chúng tôi</h1>
      <p className="text-center text-richblack-300 mt-3">
        Chúng tôi rất muốn nghe từ bạn! 
      </p>
      
      <div className="mt-12 mx-auto">
        <ContactUsForm />
      </div>
    </div>
  );
};

export default ContactFormSection;
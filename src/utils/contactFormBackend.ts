
/**
 * Contact Form Backend Utilities
 * This file contains functions to handle contact form submissions
 * These can be integrated with various backend services
 */

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactResponse {
  success: boolean;
  message: string;
  error?: string;
}

// Email validation utility
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Form data validation
export const validateContactForm = (data: ContactFormData): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];

  if (!data.name.trim()) {
    errors.push('Name is required');
  }

  if (!data.email.trim()) {
    errors.push('Email is required');
  } else if (!validateEmail(data.email)) {
    errors.push('Please enter a valid email address');
  }

  if (!data.subject.trim()) {
    errors.push('Subject is required');
  }

  if (!data.message.trim()) {
    errors.push('Message is required');
  } else if (data.message.length < 10) {
    errors.push('Message must be at least 10 characters long');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

// Emailjs integration (you'll need to install emailjs-com and configure)
export const sendEmailWithEmailJS = async (data: ContactFormData): Promise<ContactResponse> => {
  try {
    // This would require emailjs-com package and configuration
    // Example configuration:
    /*
    import emailjs from 'emailjs-com';
    
    const result = await emailjs.send(
      'YOUR_SERVICE_ID',
      'YOUR_TEMPLATE_ID',
      {
        from_name: data.name,
        from_email: data.email,
        subject: data.subject,
        message: data.message,
        to_name: 'Ismail Sufiani Komesha',
        to_email: 'ismailsufiani@gmail.com'
      },
      'YOUR_PUBLIC_KEY'
    );
    */
    
    return {
      success: true,
      message: 'Email sent successfully via EmailJS'
    };
  } catch (error) {
    return {
      success: false,
      message: 'Failed to send email',
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
};

// Netlify Forms integration
export const sendToNetlifyForms = async (data: ContactFormData): Promise<ContactResponse> => {
  try {
    const formData = new FormData();
    formData.append('form-name', 'contact');
    formData.append('name', data.name);
    formData.append('email', data.email);
    formData.append('subject', data.subject);
    formData.append('message', data.message);

    const response = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(formData as any).toString()
    });

    if (response.ok) {
      return {
        success: true,
        message: 'Message sent successfully via Netlify Forms'
      };
    } else {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
  } catch (error) {
    return {
      success: false,
      message: 'Failed to send message',
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
};

// Supabase integration (when Supabase is connected)
export const sendToSupabase = async (data: ContactFormData): Promise<ContactResponse> => {
  try {
    // This would be implemented when Supabase is connected
    // Example:
    /*
    import { supabase } from '../lib/supabase';
    
    const { error } = await supabase
      .from('contact_messages')
      .insert([
        {
          name: data.name,
          email: data.email,
          subject: data.subject,
          message: data.message,
          created_at: new Date().toISOString()
        }
      ]);
    
    if (error) throw error;
    */
    
    return {
      success: true,
      message: 'Message saved to database successfully'
    };
  } catch (error) {
    return {
      success: false,
      message: 'Failed to save message',
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
};

// Generic API endpoint submission
export const sendToCustomAPI = async (data: ContactFormData, apiEndpoint: string): Promise<ContactResponse> => {
  try {
    const response = await fetch(apiEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    return {
      success: true,
      message: result.message || 'Message sent successfully'
    };
  } catch (error) {
    return {
      success: false,
      message: 'Failed to send message',
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
};

// Main contact form handler - you can switch between different services
export const handleContactSubmission = async (data: ContactFormData): Promise<ContactResponse> => {
  // Validate form data first
  const validation = validateContactForm(data);
  if (!validation.isValid) {
    return {
      success: false,
      message: 'Form validation failed',
      error: validation.errors.join(', ')
    };
  }

  // Choose your preferred method:
  // 1. EmailJS (client-side email sending)
  // return await sendEmailWithEmailJS(data);
  
  // 2. Netlify Forms (if hosting on Netlify)
  // return await sendToNetlifyForms(data);
  
  // 3. Supabase (when connected)
  // return await sendToSupabase(data);
  
  // 4. Custom API endpoint
  // return await sendToCustomAPI(data, 'https://your-api.com/contact');

  // For now, return a mock success (replace with actual implementation)
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: 'Thank you for your message! I will get back to you soon.'
      });
    }, 1000);
  });
};

export default {
  validateEmail,
  validateContactForm,
  sendEmailWithEmailJS,
  sendToNetlifyForms,
  sendToSupabase,
  sendToCustomAPI,
  handleContactSubmission,
};

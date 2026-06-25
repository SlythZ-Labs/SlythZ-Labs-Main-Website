/**
 * Payload Schemas for SlythZ Labs Data Collection
 */

// Chatbot Session Summary or Offline Ticket
export interface IChatTicketPayload {
  sessionId: string;
  timestamp: string;
  userEmail?: string;
  conversationHistory: Array<{ role: 'user' | 'assistant'; text: string }>;
}

// Career Application Form
export interface ICareerSubmissionPayload {
  fullName: string;
  email: string;
  phone?: string;
  roleApplied: string;
  portfolioUrl?: string;
  resumeFile?: File | string; // Base64 if sent via client-side API
  coverLetter?: string;
}

// Contact Form Message
export interface IContactMessagePayload {
  fullName: string;
  email: string;
  phone?: string;
  company?: string;
  subject: string;
  message: string;
}

/**
 * ---------------------------------------------------------------------------
 * Option A: Frontend-Only Integration via EmailJS
 * ---------------------------------------------------------------------------
 * EmailJS allows secure frontend email sending by using a public key and 
 * configuring domain restrictions in their dashboard.
 * 
 * Required env variables:
 * VITE_EMAILJS_SERVICE_ID
 * VITE_EMAILJS_TEMPLATE_ID
 * VITE_EMAILJS_PUBLIC_KEY
 */
import emailjs from '@emailjs/browser';

export const sendEmailViaEmailJS = async (
  payload: IChatTicketPayload | ICareerSubmissionPayload | IContactMessagePayload,
  templateId: string
): Promise<{ success: boolean; error?: string }> => {
  try {
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      throw new Error("EmailJS environment variables are missing.");
    }

    // Convert complex payloads (like conversation history) to formatted strings
    const templateParams: Record<string, unknown> = { ...payload };
    
    if ('conversationHistory' in payload) {
      templateParams.conversationHistory = payload.conversationHistory
        .map(msg => `[${msg.role.toUpperCase()}]: ${msg.text}`)
        .join('\n\n');
    }

    const response = await emailjs.send(serviceId, templateId, templateParams, publicKey);
    return { success: response.status === 200 };
  } catch (error) {
    console.error("EmailJS Error:", error);
    return { success: false, error: error instanceof Error ? error.message : "Failed to send message." };
  }
};

/**
 * ---------------------------------------------------------------------------
 * Option B: Server-Reliant Integration (Resend / AWS SES / Custom API)
 * ---------------------------------------------------------------------------
 * If you host this on Vercel, Netlify, or have a custom Node backend,
 * sending data to an API route prevents exposing ANY API keys to the client.
 */

export const sendEmailViaBackendAPI = async <T>(
  endpoint: '/api/v1/contact' | '/api/v1/careers' | '/api/v1/chatbot',
  payload: T
): Promise<{ success: boolean; error?: string }> => {
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `API Error: ${response.status}`);
    }

    return { success: true };
  } catch (error) {
    console.error("Backend API Error:", error);
    return { success: false, error: error instanceof Error ? error.message : "Failed to connect to server." };
  }
};

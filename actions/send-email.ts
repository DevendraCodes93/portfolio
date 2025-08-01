"use server"

import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

export async function sendEmail(prevState: any, formData: FormData) {
  // Add debugging and null checks
  if (!formData) {
    console.error("FormData is null")
    return {
      success: false,
      message: "Form data is missing. Please try again.",
    }
  }

  try {
    const name = formData.get("name") as string
    const email = formData.get("email") as string
    const message = formData.get("message") as string

    // Validate the form data
    if (!name || !email || !message) {
      return {
        success: false,
        message: "Please fill in all fields.",
      }
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return {
        success: false,
        message: "Please enter a valid email address.",
      }
    }

    // Simulate email sending delay
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // For now, we'll simulate successful email sending
    // In production, you would integrate with an email service
    console.log("Email would be sent with the following details:")
    console.log("From:", email)
    console.log("Name:", name)
    console.log("Message:", message)
    console.log("To: devu935352@gmail.com")

    return {
      success: true,
      message: `Thank you ${name}! Your message has been received. I'll get back to you soon at ${email}.`,
    }
  } catch (error) {
    console.error("Error in sendEmail:", error)
    return {
      success: false,
      message: "Sorry, there was an error sending your message. Please try again later.",
    }
  }
}

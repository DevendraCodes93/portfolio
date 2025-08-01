# Portfolio Email Setup Instructions

## Email Functionality

The portfolio includes a contact form that can send emails. Here's how to set it up:

### Method 1: Gmail SMTP (Recommended)

1. **Enable 2-Factor Authentication** on your Gmail account
2. **Generate App Password**:
   - Go to Google Account settings
   - Security → App passwords
   - Generate password for "Mail"
3. **Update `.env.local`**:
   ```
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-16-digit-app-password
   ```

### Method 2: Alternative Services

You can replace the email implementation with:

- **EmailJS** (client-side)
- **SendGrid** (API)
- **Mailgun** (API)
- **Resend** (modern alternative)

### Current Fallback

If email credentials aren't configured, the system will:

- Log messages to console
- Still show success message to users
- Store form data for manual review

## Resume Download

The resume download has been implemented with:

- Primary: API route `/api/download-resume`
- Fallback: Direct PDF link
- Error handling for missing files

### Setting Up Resume

1. Place your resume PDF in: `public/resume/Devendra_Hosamani_Resume.pdf`
2. Or update the filename in both:
   - `components/hero.tsx`
   - `app/api/download-resume/route.ts`

## Testing

1. **Email**: Check browser console for logged messages
2. **Resume**: Test download button functionality
3. **Forms**: Verify validation and error handling

## Production Deployment

1. Set environment variables in your hosting platform
2. Ensure PDF files are included in build
3. Test email functionality in production environment

# EmailJS Setup Guide

## 🚀 Quick Setup Steps

### 1. Create EmailJS Account
1. Go to [EmailJS.com](https://www.emailjs.com/)
2. Sign up for a free account
3. Verify your email

### 2. Add Email Service
1. Go to **Email Services** in your dashboard
2. Click **Add New Service**
3. Choose **Gmail** (or your preferred email provider)
4. Connect your Gmail account
5. **Copy your Service ID** (e.g., `service_xxxxxxx`)

### 3. Create Email Template
1. Go to **Email Templates** in your dashboard
2. Click **Create New Template**
3. Use this **Chat-Style Template**:

**Subject:** New Message from {{from_name}} - {{subject}}

**HTML Content:**
```html
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; margin: 0; padding: 20px; background: #f5f5f5; }
        .container { max-width: 600px; margin: 0 auto; background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.1); }
        .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; text-align: center; }
        .header h1 { margin: 0; font-size: 24px; font-weight: 600; }
        .header p { margin: 5px 0 0 0; opacity: 0.9; font-size: 14px; }
        .chat-container { padding: 20px; }
        .message-bubble { background: #e3f2fd; border-radius: 18px; padding: 15px 20px; margin: 15px 0; position: relative; max-width: 80%; }
        .message-bubble::before { content: ''; position: absolute; left: -8px; top: 15px; width: 0; height: 0; border-top: 8px solid transparent; border-bottom: 8px solid transparent; border-right: 8px solid #e3f2fd; }
        .sender-info { margin-bottom: 10px; }
        .avatar { width: 40px; height: 40px; border-radius: 50%; background: #667eea; color: white; font-weight: bold; margin-right: 12px; font-size: 16px; text-transform: uppercase; overflow: hidden; }
        .sender-details h3 { margin: 0; font-size: 16px; color: #333; }
        .sender-details p { margin: 2px 0 0 0; font-size: 12px; color: #666; }
        .message-content { color: #333; line-height: 1.5; }
        .message-meta { font-size: 11px; color: #999; margin-top: 10px; text-align: right; }
        .footer { background: #f8f9fa; padding: 15px 20px; text-align: center; color: #666; font-size: 12px; border-top: 1px solid #eee; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>New Portfolio Message</h1>
            <p>Someone reached out through your contact form</p>
        </div>
        
        <div class="chat-container">
            <div class="message-bubble">
                <table cellpadding="0" cellspacing="0" border="0" width="100%">
                    <tr>
                        <td style="text-align: center; vertical-align: middle; padding: 0; width: 50px;">
                            <div style="width: 32px; height: 32px; background: #667eea; border-radius: 50%; display: inline-block; text-align: center; line-height: 32px; font-family: Arial, sans-serif; font-size: 14px; font-weight: bold; color: white;">{{avatar_initials}}</div>
                        </td>
                        <td style="padding-left: 12px; vertical-align: middle;">
                            <font size="4" color="#333" face="Arial, sans-serif"><b>{{from_name}}</b></font><br>
                            <font size="2" color="#666" face="Arial, sans-serif">{{from_email}}</font>
                        </td>
                    </tr>
                </table>
                
                <div class="message-content">
                    <strong>Subject:</strong> {{subject}}<br><br>
                    <strong>Message:</strong><br>
                    {{message}}
                </div>
                
                <div class="message-meta">
                    {{current_date}} at {{current_time}}
                </div>
            </div>
        </div>
        
        <div class="footer">
            This message was sent from your portfolio contact form<br>
            Reply directly to this email to respond to {{from_name}}
        </div>
    </div>
</body>
</html>
```

4. **Copy your Template ID** (e.g., `template_xxxxxxx`)

### 4. Get Public Key
1. Go to **Account** → **General**
2. **Copy your Public Key** (e.g., `user_xxxxxxx`)

### 5. Update Your Code
Replace these values in `src/components/Contact.jsx`:

```javascript
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';        // Replace with your Service ID
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';      // Replace with your Template ID  
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';        // Replace with your Public Key
```

### 6. Test Your Form
1. Save the file
2. Test the contact form
3. Check your email for the message

## 🔒 Security Notes
- ✅ **Public Key is safe to expose** - it's designed for frontend use
- ✅ **No sensitive data** - only public identifiers
- ✅ **Free tier**: 200 emails/month
- ✅ **No backend needed** - works directly from frontend

## 🎯 Template Variables
The form sends these variables to your template:
- `{{from_name}}` - Sender's full name
- `{{from_email}}` - Sender's email address
- `{{subject}}` - Message subject line
- `{{message}}` - The actual message content
- `{{to_email}}` - Your email (munimshahriar.shafin@gmail.com)
- `{{current_date}}` - Date when message was sent
- `{{current_time}}` - Time when message was sent
- `{{avatar_initials}}` - First letter of sender's name (for avatar)

## 🚨 Troubleshooting
- **Form not working?** Check console for errors
- **No emails received?** Check spam folder
- **Template errors?** Make sure variable names match exactly
- **Service errors?** Verify your Service ID is correct

## 📧 Support
- EmailJS Documentation: [docs.emailjs.com](https://docs.emailjs.com/)
- Free tier limits: 200 emails/month
- Upgrade options available if needed

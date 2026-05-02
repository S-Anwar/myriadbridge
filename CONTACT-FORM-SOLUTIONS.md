# Contact Form Submissions - Backend Solutions for S3

Since S3 is static-only, contact form submissions need a backend. Here are your options:

## Current Issue

Your website currently saves form data to **browser localStorage only**:
- ❌ Lost when browser cache is cleared
- ❌ Not visible on other devices
- ❌ No permanent server-side record
- ❌ Can't send email confirmations

**Solution:** Use a backend to store submissions and send emails.

---

## Solution Comparison

| Solution | Setup Time | Cost | Storage | Emails | Control |
|----------|-----------|------|---------|--------|---------|
| **Formspree** | 5 min | Free | ✓ | ✓ | ✗ |
| **EmailJS** | 10 min | Free | ✗ | ✓ | ✓ |
| **Lambda + DynamoDB** | 20 min | $0.01/mo | ✓ | ✓ | ✓ |
| **Backend API** | 30 min | $5-20/mo | ✓ | ✓ | ✓ |

---

## Option 1: Formspree (EASIEST)

### Setup (5 minutes)

1. **Visit formspree.io**
2. **Sign up** and create a new form
3. **Copy your form ID** (e.g., `f_abc123def`)
4. **Update contact.html:**

```html
<!-- Replace form tag in contact.html -->
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST" class="contact-form">
    <h2>Send us a Message</h2>
    
    <div class="form-group">
        <label for="name">Full Name *</label>
        <input type="text" id="name" name="name" required>
    </div>

    <div class="form-group">
        <label for="email">Email Address *</label>
        <input type="email" id="email" name="email" required>
    </div>

    <div class="form-group">
        <label for="subject">Subject *</label>
        <input type="text" id="subject" name="subject" required>
    </div>

    <div class="form-group">
        <label for="message">Message *</label>
        <textarea id="message" name="message" rows="6" required></textarea>
    </div>

    <button type="submit" class="submit-btn">Send Message</button>
</form>

<script>
window.addEventListener("message", event => {
  if (event.origin !== "https://formspree.io") return;
  if (event.data.success) {
    showNotification('Message sent successfully! We\'ll be in touch soon.', 'success');
  }
});
</script>
```

### Pros & Cons

✅ No backend needed  
✅ Automatic email notifications  
✅ Spam protection  
✅ Forms dashboard  
❌ Limited customization  
❌ Third-party dependent  

### Usage
- Submissions appear in your Formspree inbox
- Forward to team email
- Export CSV reports

---

## Option 2: EmailJS (Browser-Based)

### Setup (10 minutes)

1. **Sign up at emailjs.com**
2. **Create email service** (Gmail, Outlook, etc.)
3. **Get template ID**
4. **Update script.js:**

```javascript
// Add at top of script.js
emailjs.init("YOUR_PUBLIC_KEY"); // Get from EmailJS dashboard

async function handleContactFormSubmit(form) {
    const formData = new FormData(form);
    
    const templateParams = {
        to_email: 'your-email@myriadbridge.com',
        from_name: formData.get('name'),
        from_email: formData.get('email'),
        subject: formData.get('subject'),
        message: formData.get('message'),
        phone: formData.get('phone') || 'Not provided',
        service: formData.get('service') || 'Not specified'
    };

    try {
        const response = await emailjs.send(
            'YOUR_SERVICE_ID',
            'YOUR_TEMPLATE_ID',
            templateParams
        );
        
        showNotification('Message sent successfully! We\'ll be in touch soon.', 'success');
        form.reset();
        
    } catch (error) {
        showNotification('Error sending message: ' + error.message, 'error');
        console.error('EmailJS error:', error);
    }
}
```

### Email Template in EmailJS

Create template with these variables:
```
Subject: New Contact Submission - {{subject}}

From: {{from_name}} ({{from_email}})
Phone: {{phone}}
Service: {{service}}

Message:
{{message}}
```

### Pros & Cons

✅ Works entirely in browser  
✅ No backend needed  
✅ Direct email sending  
✅ Template customization  
❌ Email credentials in browser  
❌ Limited to email service  
❌ Poor for data storage  

---

## Option 3: AWS Lambda + API Gateway (RECOMMENDED)

### Architecture

```
Browser (S3)
    ↓ (POST request)
API Gateway
    ↓
Lambda Function
    ↓
DynamoDB (storage)
    ↓
SES (email)
```

### Setup (20 minutes)

#### 1. Create DynamoDB Table

```bash
aws dynamodb create-table \
  --table-name myriadbridge-contacts \
  --attribute-definitions \
    AttributeName=id,AttributeType=S \
  --key-schema \
    AttributeName=id,KeyType=HASH \
  --billing-mode PAY_PER_REQUEST
```

#### 2. Create Lambda Function

**Go to AWS Lambda Console → Create Function**

```python
import json
import boto3
import os
from datetime import datetime
from uuid import uuid4

dynamodb = boto3.resource('dynamodb')
ses = boto3.client('ses')

TABLE_NAME = os.environ.get('TABLE_NAME', 'myriadbridge-contacts')
table = dynamodb.Table(TABLE_NAME)

def lambda_handler(event, context):
    try:
        # Parse request
        body = json.loads(event['body']) if isinstance(event['body'], str) else event['body']
        
        # Validate required fields
        required_fields = ['name', 'email', 'subject', 'message']
        for field in required_fields:
            if not body.get(field):
                return {
                    'statusCode': 400,
                    'headers': {'Content-Type': 'application/json'},
                    'body': json.dumps({'error': f'Missing field: {field}'})
                }
        
        # Create submission record
        submission_id = str(uuid4())
        timestamp = datetime.now().isoformat()
        
        # Store in DynamoDB
        table.put_item(Item={
            'id': submission_id,
            'name': body['name'],
            'email': body['email'],
            'phone': body.get('phone', 'Not provided'),
            'subject': body['subject'],
            'service': body.get('service', 'Not specified'),
            'message': body['message'],
            'timestamp': timestamp,
            'ip': event.get('requestContext', {}).get('identity', {}).get('sourceIp', 'Unknown')
        })
        
        # Send confirmation email to user
        send_confirmation_email(body['email'], body['name'], submission_id)
        
        # Send notification to admin
        send_admin_notification(body)
        
        return {
            'statusCode': 200,
            'headers': {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*'
            },
            'body': json.dumps({
                'success': True,
                'message': 'Your message has been sent successfully!',
                'submission_id': submission_id
            })
        }
        
    except Exception as e:
        print(f'Error: {str(e)}')
        return {
            'statusCode': 500,
            'headers': {'Content-Type': 'application/json'},
            'body': json.dumps({'error': 'Internal server error'})
        }

def send_confirmation_email(to_email, name, submission_id):
    """Send confirmation email to user"""
    try:
        ses.send_email(
            Source='noreply@myriadbridge.com',
            Destination={'ToAddresses': [to_email]},
            Message={
                'Subject': {'Data': 'We received your message - MyriadBridge'},
                'Body': {'Html': {'Data': f"""
                    <html>
                        <body style="font-family: Arial, sans-serif;">
                            <h2>Thank you, {name}!</h2>
                            <p>We received your message and will get back to you soon.</p>
                            <p><strong>Reference ID:</strong> {submission_id}</p>
                            <p>Best regards,<br>The MyriadBridge Team</p>
                        </body>
                    </html>
                """}}
            }
        )
    except Exception as e:
        print(f'Error sending confirmation email: {str(e)}')

def send_admin_notification(data):
    """Send notification to admin"""
    try:
        ses.send_email(
            Source='noreply@myriadbridge.com',
            Destination={'ToAddresses': ['admin@myriadbridge.com']},
            Message={
                'Subject': {'Data': f"New Contact: {data['subject']}"},
                'Body': {'Text': {'Data': f"""
New Contact Form Submission

Name: {data['name']}
Email: {data['email']}
Phone: {data.get('phone', 'Not provided')}
Service: {data.get('service', 'Not specified')}

Message:
{data['message']}
                """}}
            }
        )
    except Exception as e:
        print(f'Error sending admin notification: {str(e)}')
```

#### 3. Set Lambda Environment Variables

In Lambda console → Configuration → Environment Variables:
```
TABLE_NAME = myriadbridge-contacts
```

#### 4. Set Lambda Permissions

**Create inline policy:**
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "dynamodb:PutItem",
        "ses:SendEmail"
      ],
      "Resource": [
        "arn:aws:dynamodb:us-east-1:ACCOUNT_ID:table/myriadbridge-contacts",
        "arn:aws:ses:us-east-1:ACCOUNT_ID:identity/*"
      ]
    }
  ]
}
```

#### 5. Create API Gateway

1. **Go to API Gateway Console**
2. **Create REST API**
3. **Create POST endpoint** pointing to Lambda
4. **Enable CORS** for your S3 domain
5. **Deploy and get API URL**

#### 6. Update script.js

```javascript
// Replace handleContactFormSubmit function
async function handleContactFormSubmit(form) {
    const formData = new FormData(form);
    
    const messageData = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone') || 'Not provided',
        subject: formData.get('subject'),
        service: formData.get('service') || 'Not specified',
        message: formData.get('message')
    };

    try {
        const response = await fetch('https://YOUR_API_GATEWAY_URL/contact', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(messageData)
        });

        const result = await response.json();

        if (response.ok && result.success) {
            showNotification('Message sent successfully! We\'ll be in touch soon.', 'success');
            form.reset();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            showNotification(result.error || 'Error sending message', 'error');
        }
    } catch (error) {
        showNotification('Error: ' + error.message, 'error');
        console.error('Form submission error:', error);
    }
}
```

### Cost Breakdown

- **DynamoDB:** $0.25/million writes (free tier covers 25 writes/sec)
- **SES:** Free tier: 62,000 emails/month
- **Lambda:** Free tier: 1 million requests/month
- **API Gateway:** Free tier: 1 million calls/month

**Total monthly cost for typical usage: ~$0.01-0.50**

### Pros & Cons

✅ Scalable and reliable  
✅ Persistent storage in DynamoDB  
✅ Automatic email notifications  
✅ Spam filtering possible  
✅ Access logs and monitoring  
❌ Slight complexity in setup  
❌ AWS account required  

---

## Option 4: Full Backend API

Deploy a backend server (Heroku, DigitalOcean, AWS EC2):

**Simple Node.js Example:**
```javascript
const express = require('express');
const nodemailer = require('nodemailer');
const app = express();

app.use(express.json());

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

app.post('/contact', async (req, res) => {
    const { name, email, subject, message } = req.body;
    
    try {
        // Send email
        await transporter.sendMail({
            to: 'admin@myriadbridge.com',
            subject: subject,
            html: `<p><strong>From:</strong> ${name} (${email})</p><p>${message}</p>`
        });
        
        res.json({ success: true, message: 'Email sent!' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.listen(3000, () => console.log('Server running'));
```

---

## Recommendation

**Use AWS Lambda + API Gateway + DynamoDB** because:
- ✅ Cost-effective (~$0.50/month typical usage)
- ✅ No server management needed
- ✅ Scales automatically
- ✅ Integrates with AWS ecosystem
- ✅ Secure and reliable

---

## Quick Decision Tree

```
Do you need to store data?
├─ NO → Use Formspree (5 min)
└─ YES → Need emails only?
    ├─ YES → Use EmailJS (10 min)
    └─ NO → Use Lambda + API Gateway (20 min)
```

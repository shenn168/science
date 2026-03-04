# Insect Identifier Web Application

A modern, nature-themed web application that uses the Kindwise Insect ID API to identify insect species from uploaded images. Features an immersive design inspired by the natural world with earthy greens, amber accents, and honeycomb patterns.

## Features

- AI-Powered Identification: Leverages Kindwise's advanced machine learning to identify insects from photos
- High Accuracy: Confidence scores help you understand identification reliability
- Comprehensive Taxonomy: Displays full taxonomic classification (Kingdom to Genus)
- Similar Images: Shows reference images for visual comparison
- Alternative Matches: Lists other possible species with confidence levels
- Drag & Drop Upload: Easy image upload with drag-and-drop support
- API Key Management: Secure local storage with optional persistence
- Responsive Design: Works seamlessly on desktop, tablet, and mobile devices
- Immersive Theme: Nature-inspired design with animated elements

## Project Structure
insect-identifier/ ├── index.html ├── css/ │ └── styles.css ├── js/ │ └── app.js └── README.md

## Getting Started

### Prerequisites

- A modern web browser (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)
- A Kindwise Insect API key (get one free at kindwise.com)
- A local web server (required for API calls)

### Installation

1. Clone or download this repository

```bash
git clone https://github.com/yourusername/insect-identifier.git
cd insect-identifier

Start a local web server
Using Python: python -m http.server 8000

Open your browser and navigate to http://localhost:8000

Configure your API key

Enter your Kindwise API key in the configuration section
Click "Save API Key"
Optionally check "Remember API key" to persist locally
Getting Your Kindwise API Key
Visit kindwise.com
Sign up for a free account
Navigate to your dashboard
Select the Insect ID API
Copy your API key
Paste it into the application's configuration section
API Pricing

API Configuration
Endpoint
POST https://insect.kindwise.com/api/v1/identification
Request Format

{
  "images": ["BASE64_ENCODED_IMAGE"],
  "similar_images": true
}

Api-Key: YOUR_API_KEY
Content-Type: application/json

Response Data
The Kindwise API returns:

Species name (common and scientific)
Confidence probability (0-100%)
Taxonomic classification (Kingdom, Phylum, Class, Order, Family, Genus)
Description (when available)
Similar reference images
Alternative species suggestions
Supported Image Formats

Format
Extension
MIME Type
JPEG

.jpg, .jpeg

image/jpeg

PNG

.png

image/png

WebP

.webp

image/webp

Maximum file size: 10MB

Tips for Best Results
Use clear, well-lit, focused images
Get as close as possible to the insect
Capture wings, body, and head if possible
Use contrasting backgrounds
Ensure the insect is stationary to avoid motion blur
Use higher resolution images for better results
Try to capture the entire insect when possible
What Works Well
Butterflies with wings spread
Beetles on flat surfaces
Dragonflies at rest
Caterpillars on leaves
Bees on flowers
What May Be Challenging
Very small insects (mites, springtails)
Insects in flight
Heavily camouflaged species
Larval stages of some species
Damaged or partial specimens
Theme Customization
The application uses CSS custom properties for easy theming. Edit the :root section in styles.css:

:root {
    --primary-dark: #2c3e2d;
    --primary-green: #3d5a3e;
    --secondary-green: #5a7d5b;
    --amber-dark: #b8860b;
    --amber: #daa520;
    --amber-light: #f0c14b;
}

Security Notes
API Key Storage: Keys are stored in browser localStorage when "Remember" is checked
HTTPS: All API calls are made over HTTPS
No Server Storage: Your images and API keys are never stored on external servers
Client-Side Only: All processing happens in your browser
Best Practices
Never commit your API key to version control
Use environment variables in production deployments
Rotate API keys periodically
Monitor your API usage on the Kindwise dashboard
Troubleshooting
Invalid API key Error
Verify your API key is correct (no extra spaces)
Ensure your Kindwise account is active
Confirm you're using an Insect ID API key (not Plant or Bird)
Check your API quota hasn't been exceeded
No insect detected Error
Try a clearer image with better lighting
Ensure the insect is prominent in the frame
Check that the image isn't corrupted
Try a different angle or closer shot
API error 404
Verify the API endpoint URL is correct
Check your internet connection
The API service may be temporarily unavailable
API error 429
You've exceeded your rate limit
Wait a few minutes and try again
Consider upgrading your API plan
CORS Errors
Ensure you're running the app via a web server
Don't open index.html directly in browser (use http://localhost)
Check browser console for specific CORS messages
Images Not Loading
Check file size is under 10MB
Verify the image format is supported
Try converting to JPEG format
Clear browser cache and retry
Browser Compatibility


Browser
Minimum Version
Status
Chrome

90+

Fully Supported

Firefox

88+

Fully Supported

Safari

14+

Fully Supported

Edge

90+

Fully Supported

Opera

76+

Fully Supported

Development
Running in Development Mode
git clone https://github.com/yourusername/insect-identifier.git
cd insect-identifier
python -m http.server 8000

Then open http://localhost:8000 in your browser.

Building for Production
This is a static web application with no build step required. For production deployment:

Minify CSS and JavaScript files
Optimize images
Enable GZIP compression on your server
Set appropriate cache headers
Testing the API
You can test the API directly using curl:
curl -X POST "https://insect.kindwise.com/api/v1/identification" \
  -H "Api-Key: YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "images": ["BASE64_ENCODED_IMAGE_DATA"],
    "similar_images": true
  }'
  API Reference
Kindwise Insect ID API
POST

/api/v1/identification

Identify insect from image

Request Parameters

images

array

Yes

Array of base64 encoded images

similar_images

boolean

No

Return similar reference images

latitude

number

No

GPS latitude for location context

longitude

number

No

GPS longitude for location context

Response Structure
{
  "result": {
    "classification": {
      "suggestions": [
        {
          "name": "Species name",
          "probability": 0.95,
          "similar_images": [],
          "details": {
            "common_names": ["Common Name"],
            "taxonomy": {
              "kingdom": "Animalia",
              "phylum": "Arthropoda",
              "class": "Insecta",
              "order": "Coleoptera",
              "family": "Coccinellidae",
              "genus": "Coccinella",
              "scientific_name": "Coccinella septempunctata"
            },
            "description": {
              "value": "Description text..."
            },
            "url": "https://wikipedia.org/..."
          }
        }
      ]
    }
  }
}

Contributing
Contributions are welcome! Please feel free to submit a Pull Request.

Fork the repository
Create your feature branch (git checkout -b feature/AmazingFeature)
Commit your changes (git commit -m 'Add some AmazingFeature')
Push to the branch (git push origin feature/AmazingFeature)
Open a Pull Request
Code Style
Use consistent indentation (2 spaces)
Follow existing naming conventions
Comment complex logic
Test across multiple browsers
License
This project is open source and available under the MIT License.

MIT License

Copyright (c) 2026 Insect Identifier

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

Credits
Insect Identification: Powered by Kindwise (https://www.kindwise.com/)
Icons: Font Awesome (https://fontawesome.com/)
Fonts: Google Fonts (https://fonts.google.com/) - Playfair Display, Poppins
Emoji Graphics: Native system emojis
Support
If you encounter any issues or have questions:

Check the Troubleshooting section above
Review Kindwise API Documentation at https://www.kindwise.com/docs
Open an issue on GitHub
Contact Kindwise support for API-related issues
Roadmap
Future enhancements planned:

Camera capture support for mobile devices
Offline mode with cached identifications
History of previous identifications
Export results as PDF
Multi-language support
Dark/Light theme toggle
Batch image processing
Integration with iNaturalist observations


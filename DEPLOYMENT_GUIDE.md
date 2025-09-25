# NCA-ECC Workforce Optimization System - Vercel Deployment Guide

## Prerequisites

1. **Node.js and npm** - Required for Vercel CLI
   - Download from [nodejs.org](https://nodejs.org/)
   - Verify installation: `node --version` and `npm --version`

2. **Git** - For version control and Vercel integration
   - Download from [git-scm.com](https://git-scm.com/)
   - Verify installation: `git --version`

## Deployment Steps

### Option 1: Deploy using Vercel CLI (Recommended)

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Navigate to your project directory**
   ```bash
   cd path/to/your/saudi-project
   ```

3. **Login to Vercel**
   ```bash
   vercel login
   ```
   This will open a browser window for authentication.

4. **Deploy to Vercel**
   ```bash
   # First deployment (creates new project)
   vercel
   
   # Subsequent deployments (to existing project)
   vercel --prod
   ```

5. **Follow the prompts**
   - Set up and deploy? Yes
   - Which scope? Your personal account or team
   - Link to existing project? No (for first deployment)
   - What's your project's name? (accept default or provide custom name)
   - In which directory is your code located? ./
   - Want to override the settings? No

### Option 2: Deploy using Git Integration

1. **Push your code to a Git repository**
   - GitHub, GitLab, or Bitbucket
   ```bash
   git init
   git add .
   git commit -m "Initial commit for Vercel deployment"
   git remote add origin YOUR_REPOSITORY_URL
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your Git repository
   - Vercel will automatically detect the Flask application
   - Click "Deploy"

## Configuration Files Explained

### vercel.json
This is the main configuration file for Vercel deployment:
```json
{
  "version": 2,
  "builds": [
    {
      "src": "web_server.py",
      "use": "@vercel/python",
      "config": {
        "runtime": "python3.9",
        "maxLambdaSize": "50mb"
      }
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "web_server.py"
    }
  ],
  "env": {
    "FLASK_APP": "web_server.py",
    "FLASK_ENV": "production"
  },
  "buildCommand": "pip install -r vercel_requirements.txt"
}
```

### vercel_requirements.txt
Contains all Python dependencies needed for the application:
- Flask framework for web serving
- Scientific libraries (numpy, pandas, scipy)
- Optimization libraries (pulp)
- And other supporting libraries

### .vercelignore
Specifies files and directories that should not be included in the deployment:
- Python cache files
- Virtual environment directories
- Log files
- IDE configuration files
- Test files

## Environment Variables

The application doesn't require special environment variables for basic deployment. However, you can set custom environment variables in the Vercel dashboard if needed:
1. Go to your project in the Vercel dashboard
2. Click "Settings"
3. Click "Environment Variables"
4. Add your variables

## Custom Domain (Optional)

To use a custom domain:
1. Go to your project in the Vercel dashboard
2. Click "Settings"
3. Click "Domains"
4. Add your custom domain
5. Follow the DNS configuration instructions

## Troubleshooting

### Common Issues

1. **Build Failures**
   - Check the build logs in the Vercel dashboard
   - Ensure all dependencies are listed in vercel_requirements.txt
   - Verify Python version compatibility

2. **Runtime Errors**
   - Check the function logs in the Vercel dashboard
   - Ensure file paths are correct in web_server.py
   - Verify static file serving configuration

3. **Performance Issues**
   - Check Lambda execution time limits
   - Optimize data processing in API endpoints
   - Consider caching strategies for static data

### Local Testing

Before deploying, you can test the Vercel configuration locally:
```bash
# Install dependencies
pip install -r vercel_requirements.txt

# Run the application
python web_server.py
```

## Scaling and Performance

Vercel automatically handles scaling for your application:
- Serverless functions scale automatically based on demand
- Static files are served through Vercel's global CDN
- Cold starts are minimized with Vercel's infrastructure

## Monitoring and Analytics

Vercel provides built-in monitoring:
- Real-time logs
- Performance metrics
- Error tracking
- Deployment history

## Updating Your Deployment

To update your deployed application:

1. **Make changes to your code**
2. **Commit and push to your Git repository**
   ```bash
   git add .
   git commit -m "Update description"
   git push origin main
   ```
3. **If using CLI deployment**
   ```bash
   vercel --prod
   ```

## Support

For issues with this deployment:
1. Check the Vercel documentation: [vercel.com/docs](https://vercel.com/docs)
2. Review the project README.md file
3. Contact Vercel support through their dashboard

For issues with the NCA-ECC Workforce Optimization System:
1. Review the project documentation
2. Check the code_explanation.md file
3. Contact the project maintainers
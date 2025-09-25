# NCA-ECC Workforce Optimization System

The NCA-ECC Workforce Optimization System is a comprehensive solution for optimizing cybersecurity workforce allocation based on the Saudi National Cybersecurity Authority (NCA) and Electronic Communications Committee (ECC) compliance requirements.

## Features

- Mathematical optimization using multiple algorithms (PULP, SciPy, Greedy)
- Real-world optimization strategies
- Gap analysis for workforce requirements
- Interactive web interface
- Detailed reporting and visualization

## Quick Start

1. **Install Dependencies**
   ```bash
   pip install -r requirements.txt
   ```

2. **Run the Application**
   ```bash
   python web_server.py
   ```

3. **Access the Interface**
   Open your browser and navigate to `http://localhost:5000`

## Project Structure

```
├── web_server.py          # Flask web server
├── workforce_optimizer.py # Mathematical optimization engine
├── real_world_optimizer.py # Real-world optimization strategies
├── gap_analyzer.py        # Gap analysis functionality
├── index.html             # Main web interface
├── styles.css             # CSS styling
├── script.js              # JavaScript functionality
├── requirements.txt       # Python dependencies
└── README.md              # This file
```

## API Endpoints

- `GET /` - Main web interface
- `GET /api/optimization/mathematical` - Mathematical optimization results
- `GET /api/optimization/real-world-strategies` - Real-world optimization strategies
- `GET /api/data/roles` - SCyWF roles data
- `GET /api/data/controls` - NCA-ECC controls data

## Vercel Deployment

This application is configured for deployment to Vercel. For detailed deployment instructions, see [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md).

### Quick Deployment Steps

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Login to Vercel:
   ```bash
   vercel login
   ```

3. Deploy:
   ```bash
   vercel
   ```

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, please contact the project maintainers or open an issue in the repository.
# Currency Exchange Website - Setup Guide

This guide provides two methods to run the Currency Exchange Website: using Docker Compose (recommended) or running the applications separately using Visual Studio and VS Code.

## Option 1: Docker Compose (Recommended)

### Prerequisites
- [Docker Desktop](https://www.docker.com/products/docker-desktop) installed and running
- Git installed

### Steps

1. **Clone the Repository**
   ```bash
   git clone https://github.com/michalw100/Exchange_Rates_Website.git
   cd Exchange_Rates_Website
   ```

2. **Build and Run with Docker Compose**
   ```bash
   docker-compose up --build
   ```
   This command will:
   - Build both client and server images
   - Start all required services
   - Set up the network between services

3. **Access the Application**
   - Open your browser and navigate to [http://localhost:5173](http://localhost:5173)
   - The API server will be running on [http://localhost:7082](http://localhost:7082)
   - [http://localhost:7082/api/ExchangeRates/currency/USD](http://localhost:7082/api/ExchangeRates/currency/USD)
   - [http://localhost:7082/api/ExchangeRates/currencies](http://localhost:7082/api/ExchangeRates/currencies)

4. **Stop the Services**
   ```bash
   docker-compose down
   ```

## Option 2: Manual Setup with Visual Studio/VS Code

### Prerequisites
- [Visual Studio 2022](https://visualstudio.microsoft.com/downloads/) with ASP.NET Core workload
- [Visual Studio Code](https://code.visualstudio.com/download)
- [Node.js](https://nodejs.org/) (version 18 or later)
- [.NET 8 SDK](https://dotnet.microsoft.com/download/dotnet/8.0)
- Git installed

### Client Setup (React Application)

1. **Open Client Project**
   ```bash
   cd client
   code .  # Opens VS Code
   ```

2. **Install Dependencies and Start Development Server**
   ```bash
   npm install
   npm run dev
   ```
   The client application will be available at [http://localhost:5173](http://localhost:5173)

### Server Setup (ASP.NET Core API)

1. Open the `server.sln` file in Visual Studio
2. Set the startup project to `server`
3. Press F5 or click the "Start Debugging" button
   
The API server will start at [http://localhost:7082](http://localhost:7082)

## Troubleshooting

- If you encounter CORS issues, ensure the server is properly configured to accept requests from the client
- For Docker setup, make sure Docker Desktop is running and ports 5173 and 7082 are available
- Check the console logs in both client and server applications for error messages

## Additional Notes

- The Docker setup uses nginx to serve the client application
- Development mode is enabled by default when running manually
- API documentation is available at [http://localhost:7082/swagger](http://localhost:7082/swagger)

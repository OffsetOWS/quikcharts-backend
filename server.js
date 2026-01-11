const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const VARIATIONAL_API = 'https://omni-client-api.prod.ap-northeast-1.variational.io';

app.get('/', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'QuikChart API Proxy Server',
    endpoints: ['/api/stats']
  });
});

app.get('/api/stats', async (req, res) => {
  try {
    console.log('Fetching data from Variational API...');
    
    const response = await fetch(`${VARIATIONAL_API}/metadata/stats`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'User-Agent': 'QuikChart/1.0'
      }
    });

    if (!response.ok) {
      throw new Error(`Variational API responded with status: ${response.status}`);
    }

    const data = await response.json();
    console.log(`Successfully fetched ${data.listings?.length || 0} listings`);
    res.json(data);
    
  } catch (error) {
    console.error('Error:', error.message);
    res.status(500).json({
      error: 'Failed to fetch data from Variational API',
      message: error.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`QuikChart API Proxy running on port ${PORT}`);
});
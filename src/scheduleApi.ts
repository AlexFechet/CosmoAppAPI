import cron from 'node-cron';
import * as fs from 'fs';

function getUnixTimestamp(): number {
  return Math.floor(Date.now() / 1000);
}

interface Layer {
  id: string;
  description: string;
  link: string;
}

interface EONETResponse {
  layers: Layer[];
}

let timestamps : number[] = [];
let api_responses : Response[] = [];

cron.schedule('*/30 * * * *', async () => {
  const timestamp = getUnixTimestamp();

  timestamps.push(timestamp);

  const url = "https://eonet.gsfc.nasa.gov/api/v2.1/layers";
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data: EONETResponse = await response.json();
    api_responses.push(response);
  } catch (error) {
    console.error("Error fetching EONET layers:", error);
    return null;
  }

  const combined = timestamps.map((timestamp, index) => ({
    timestamp,
    response: api_responses[index]
  }));


  const jsonString = JSON.stringify(combined, null, 2);
  try {
    fs.writeFileSync('data.json', jsonString, 'utf-8');
    console.log('Array saved to data.json successfully.');
  } catch (error) {
    console.error('Error saving JSON:', error);
  }

});



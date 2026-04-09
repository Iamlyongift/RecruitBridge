const axios = require('axios');

const getAIJobMatches = async (jobId) => {
  try {
    const apiUrl = 'https://example.com/api/notify-job';
    const response = await axios.post(apiUrl, { jobId });
    return response.data;
  } catch (error) {
    console.error('Error calling external API:', error.message);
    throw new Error('Failed to notify external API');
  }
};

module.exports = getAIJobMatches;

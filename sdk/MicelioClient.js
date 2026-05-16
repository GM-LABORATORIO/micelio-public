/**
 * Micelio CaaS SDK
 * High-frequency climate asset settlement engine.
 */

class MicelioClient {
  constructor({ apiKey, environment = 'production' }) {
    if (!apiKey) throw new Error('Micelio API Key is required');
    
    this.apiKey = apiKey;
    this.baseUrl = environment === 'production' 
      ? 'https://api.micelio.app/v1' 
      : 'https://sandbox.micelio.app/v1';
  }

  async _request(endpoint, options = {}) {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        'X-API-KEY': this.apiKey,
        ...options.headers
      }
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Micelio API Request Failed');
    }

    return response.json();
  }

  /**
   * Settle a carbon compensation transaction.
   * @param {Object} data - { amount, currency, project, merchant_id, metadata }
   */
  async settle(data) {
    return this._request('/settle', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }

  /**
   * List available environmental projects and their stock.
   */
  async listProjects() {
    return this._request('/projects');
  }

  /**
   * Get impact data for a specific transaction hash.
   * @param {string} hash - The transaction hash.
   */
  async getImpact(hash) {
    return this._request(`/impact/${hash}`);
  }
}

export default MicelioClient;

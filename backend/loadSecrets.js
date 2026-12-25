'use strict';

// Load .env first so non-secret vars (PORT, AWS_REGION, etc.) are available.
require('dotenv').config();

async function loadSecrets() {
    const secretName = process.env.AWS_SECRET_NAME;
    if (!secretName) {
        // No secret name set — fall back to .env only.
        return;
    }

    const { SecretsManagerClient, GetSecretValueCommand } = require('@aws-sdk/client-secrets-manager');
    const client = new SecretsManagerClient({ region: process.env.AWS_REGION });

    let secret;
    try {
        const response = await client.send(new GetSecretValueCommand({ SecretId: secretName }));
        secret = JSON.parse(response.SecretString);
    } catch (err) {
        console.error(`Failed to load secret "${secretName}" from Secrets Manager:`, err.message);
        process.exit(1);
    }

    // Inject into process.env without logging values.
    for (const [key, value] of Object.entries(secret)) {
        process.env[key] = value;
    }
}

module.exports = loadSecrets;

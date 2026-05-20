const revokedAccessTokens = new Set();

function revokeAccessToken(token) {
  if (token) revokedAccessTokens.add(token);
}

function isAccessTokenRevoked(token) {
  return revokedAccessTokens.has(token);
}

module.exports = { revokeAccessToken, isAccessTokenRevoked };

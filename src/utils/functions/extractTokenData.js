const extractToken = (authorizationHeader) => {
    if (authorizationHeader && authorizationHeader.startsWith("Bearer")) {
      return authorizationHeader.split(" ")[1];
    }
    return null;
  };
  
  module.exports = extractToken;
  
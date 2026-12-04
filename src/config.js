const dev = {
  webSocket: {
    lobbyUrl: `ws://localhost:8080/lobby`,
    serverUrl: `ws://localhost:8080`,
  },
};

const prod = {
  webSocket: {
    lobbyUrl: `ws://localhost:8080/lobby`,
    serverUrl: `ws://localhost:8080`,
  },
};

const Configuration = import.meta.env.PROD ? prod : dev;

const config = {
  // Add common config values here
  port: 8080,
  ...Configuration,
};

export default config;

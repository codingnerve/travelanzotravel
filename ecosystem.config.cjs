// PM2 process config for the production server.
// Start:   pm2 start ecosystem.config.cjs
// Reload:  pm2 reload travelanzotravel
module.exports = {
  apps: [
    {
      name: "travelanzotravel",
      script: "node_modules/next/dist/bin/next",
      args: "start",
      cwd: __dirname,
      instances: 1,
      exec_mode: "fork",
      autorestart: true,
      max_memory_restart: "512M",
      env: {
        NODE_ENV: "production",
        PORT: 3400,
        HOSTNAME: "127.0.0.1",
      },
    },
  ],
};

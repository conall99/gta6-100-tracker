FROM node:22-alpine

WORKDIR /app

# Copy application files owned by node and readable across all directories
# (important when building from Termux where host files default to 0600/0700)
COPY --chown=node:node package.json server.js index.html styles.css ./
COPY --chown=node:node lib ./lib
COPY --chown=node:node js ./js
COPY --chown=node:node data ./data
COPY --chown=node:node assets ./assets

RUN chmod -R a+rX /app

USER node

ENV NODE_ENV=production
ENV PORT=8080
EXPOSE 8080

CMD ["node", "server.js"]

FROM node:alpine
ENV key=development

WORKDIR /express-doccker
COPY  . .
RUN npm install
CMD [ "node", "index.js" ]
EXPOSE 142
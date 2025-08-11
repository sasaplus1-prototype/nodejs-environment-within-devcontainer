FROM node:24

COPY ./index.mjs .

CMD ["node", "./index.mjs"]

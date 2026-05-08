FROM node:24-alpine

RUN apk add --no-cache \
    python3 \
    make \
    g++ \
    ffmpeg \
    libsodium-dev \
    opus-dev

WORKDIR /bot

COPY package*.json ./
RUN npm install

COPY . .
# Stage 1: Build React client
FROM node:20-alpine AS client-build
WORKDIR /app/client
COPY client/package.json client/package-lock.json* ./
RUN npm install
COPY client/ ./
RUN npm run build

# Stage 2: Build Go server
FROM golang:1.21-alpine AS server-build
WORKDIR /app/server
COPY server/go.mod server/go.sum* ./
RUN go mod download
COPY server/ ./
RUN CGO_ENABLED=0 go build -o /app/server-bin .

# Stage 3: Production image
FROM alpine:3.19
RUN apk add --no-cache ca-certificates
WORKDIR /app
COPY --from=server-build /app/server-bin ./server
COPY --from=client-build /app/client/dist ./static
EXPOSE 8080
CMD ["./server"]

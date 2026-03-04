FROM golang:1.18-alpine
WORKDIR /app
COPY main.go .
RUN go get github.com/go-redis/redis/v8
EXPOSE 5004
CMD ["go", "run", "main.go"]
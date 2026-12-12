APP_NAME := spidershot
BIN_DIR := bin

.PHONY: all build build-client sync-web build-server build-all test test-client test-server run clean

all: build

build-client:
	cd client && npm run build

sync-web: build-client
	find server/web -mindepth 1 ! -name '.gitkeep' -delete
	cp -R client/dist/* server/web/

build-server: sync-web
	mkdir -p $(BIN_DIR)
	cd server && go build -o ../$(BIN_DIR)/$(APP_NAME) .

build: build-server

# Cross-compile standalone executables for macOS (Apple Silicon & Intel), Windows, and Linux.
build-all: sync-web
	mkdir -p $(BIN_DIR)
	cd server && GOOS=darwin GOARCH=arm64 go build -o ../$(BIN_DIR)/$(APP_NAME)-macos-arm64 .
	cd server && GOOS=darwin GOARCH=amd64 go build -o ../$(BIN_DIR)/$(APP_NAME)-macos-amd64 .
	cd server && GOOS=windows GOARCH=amd64 go build -o ../$(BIN_DIR)/$(APP_NAME)-windows-amd64.exe .
	cd server && GOOS=linux GOARCH=amd64 go build -o ../$(BIN_DIR)/$(APP_NAME)-linux-amd64 .

test-client:
	cd client && npm test

test-server:
	cd server && go test -v -race ./...

test: test-client test-server

run: build
	./$(BIN_DIR)/$(APP_NAME) -port 10241 -open

clean:
	rm -rf $(BIN_DIR) client/dist
	find server/web -mindepth 1 ! -name '.gitkeep' -delete

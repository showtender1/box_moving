from fastapi import FastAPI, WebSocket
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
import asyncio
import threading
import sys
import json
import os

app = FastAPI()

app.mount("/static", StaticFiles(directory="static"), name="static")

clients = set()
main_loop = None


@app.get("/")
async def root():
    return FileResponse("static/index.html")


@app.on_event("startup")
async def startup_event():
    global main_loop
    main_loop = asyncio.get_running_loop()
    print("Server started. Type w/a/s/d and press Enter.")
    threading.Thread(target=keyboard_listener, daemon=True).start()


@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    clients.add(websocket)
    print("Client connected")

    try:
        while True:
            await websocket.receive_text()
    except:
        clients.remove(websocket)
        print("Client disconnected")


async def broadcast(message: str):
    print("Broadcasting:", message)
    for client in list(clients):
        await client.send_text(message)


def keyboard_listener():
    while True:
        key = sys.stdin.readline().strip().lower()

        if key in ["w", "a", "s", "d"]:
            data_dict = {"direction": key}
            json_data = json.dumps(data_dict)

            print("SEND:", json_data)

            asyncio.run_coroutine_threadsafe(
                broadcast(json_data),
                main_loop
            )

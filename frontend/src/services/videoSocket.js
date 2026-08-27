let socket = null;

export function connectVideo(onFrame) {
  if (socket && socket.readyState === WebSocket.OPEN) {
    return;
  }

  socket = new WebSocket("ws://127.0.0.1:8000/video");

  socket.onopen = () => {
    console.log("📹 Video WebSocket Connected");
  };

  socket.onmessage = (event) => {
    onFrame(event.data);
  };

  socket.onerror = (error) => {
    console.error("Video WebSocket Error:", error);
  };

  socket.onclose = () => {
    console.log("📹 Video WebSocket Disconnected");

    socket = null;

    // Auto reconnect after 2 seconds
    setTimeout(() => {
      connectVideo(onFrame);
    }, 2000);
  };
}

export function disconnectVideo() {
  if (socket) {
    socket.onclose = null;
    socket.close();
    socket = null;
  }
}
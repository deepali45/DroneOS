let socket = null;

export function connectTelemetry(onData) {

  socket = new WebSocket("ws://127.0.0.1:8000/ws");

  socket.onopen = () => {
    console.log("✅ WebSocket Connected");
  };

  socket.onmessage = (event) => {

    const packet = JSON.parse(event.data);

    onData(packet);

  };

  socket.onclose = () => {

    console.log("Disconnected");

    setTimeout(() => {
      connectTelemetry(onData);
    }, 2000);

  };

  socket.onerror = console.error;
}

export function disconnectTelemetry() {

  if (socket) {

    socket.close();

    socket = null;

  }

}
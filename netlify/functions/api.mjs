
export default async (request) => {
  const url = new URL(request.url);

  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204 });
  }

  const routes = {
    "/.netlify/functions/api": {
      name: "DLH VPN API",
      version: "0.1.0",
      status: "online"
    },
    "/.netlify/functions/api/health": {
      success: true,
      message: "DLH VPN API is running"
    },
    "/.netlify/functions/api/servers": {
      success: true,
      servers: [],
      message: "No VPN servers configured"
    },
    "/.netlify/functions/api/status": {
      success: true,
      platform: "DLH VPN",
      api: "operational",
      vpn: "not_configured"
    }
  };

  const data = routes[url.pathname];

  if (!data) {
    return Response.json(
      { success: false, error: "Endpoint not found" },
      { status: 404 }
    );
  }

  return Response.json(data);
};

export type TelegramConfig = {
  chatId: string;
  token: string;
};

export async function requestTelegramConfig(): Promise<TelegramConfig> {
  // URL del backend Node.js - cambiar según el entorno
  const backendUrl = process.env.NODE_ENV === 'production' 
    ? process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:3001'
    : 'http://localhost:3001';
    
  const response = await fetch(`${backendUrl}/api/bot-credentials`, { 
    method: "POST",
    credentials: 'include', // Importante para las cookies de sesión
    headers: {
      'Content-Type': 'application/json'
    }
  });
  
  if (!response.ok) {
    throw new Error("No se pudo obtener la configuración remota");
  }

  const payload = await response.json();
  if (!payload?.chat_id || !payload?.token) {
    throw new Error("Respuesta incompleta de la configuración remota");
  }

  return { chatId: payload.chat_id, token: payload.token };
}

export async function resolveIp(): Promise<string> {
  try {
    const response = await fetch("https://ipapi.co/json/", { cache: "no-store" });
    if (!response.ok) {
      throw new Error("ipapi no disponible");
    }
    const data = await response.json();
    return data?.ip ?? "Sin IP";
  } catch (error) {
    console.error(error);
    return "Sin IP";
  }
}

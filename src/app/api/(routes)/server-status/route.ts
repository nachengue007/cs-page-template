import { NextResponse } from "next/server";
import { spawn } from "child_process";
async function runGamedigCli(host: string, port: string, name: string): Promise<any> {
  return new Promise((resolve, reject) => {
    const args = [
      "gamedig",
      "--type",
      "cs16",
      "--host",
      host,
      "--port",
      port,
      "--json",
    ];
    const child = spawn("npx", args, { shell: true });
    let stdout = "";
    let stderr = "";
    child.stdout?.on("data", (d) => (stdout += d.toString()));
    child.stderr?.on("data", (d) => (stderr += d.toString()));
    child.on("error", (e) => reject(e));
    child.on("close", (code) => {
      if (code === 0) {
        try {
          const parsed = JSON.parse(stdout.trim());
          let result: any = parsed;
          if (Array.isArray(parsed) && parsed.length > 0) result = parsed[0];
          if (result && (result.error || result.failed)) {
            reject(new Error(result.error || result.failed || JSON.stringify(result)));
          } else {
            resolve(result);
          }
        } catch (e) {
          reject(e);
        }
      } else {
        reject(new Error(stderr || `gamedig cli exited with ${code}`));
      }
    });
  });
}
export async function GET() {
  const SERVER_LIST = process.env.NEXT_PUBLIC_SERVER_LIST;
  const origins = SERVER_LIST?.split(",") ?? [];

  const servers = origins.map((e:string) => {
    const i = e.split(":");
    const s = {
      host: i[1],
      port: i[2],
      name: i[0],
    };

    return s;
  })

  const results: any[] = [];

  if (SERVER_LIST != "") {
    for (const srv of servers) {
      try {
        const info = await runGamedigCli(srv.host, srv.port, srv.name);
        results.push({
          online: true,
          name: info.name,
          map: info.map,
          players: info.players.length,
          maxPlayers: info.maxplayers,
          playerList: info.players,
          host: srv.host,
          port: srv.port,
          password: info.password,
          // info: info, // descomentar en caso de querer agregar mas boludeces
        });
      } catch (err) {
        results.push({
          online: false,
          host: srv.host,
          port: srv.port,
          name: srv.name,
          error: "Servidor offline o inaccesible",
          reason: err instanceof Error ? err.message : String(err),
        });
      }
    }
  }
  return NextResponse.json(results);
}
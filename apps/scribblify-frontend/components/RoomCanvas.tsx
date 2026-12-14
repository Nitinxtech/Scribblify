"use client"

import { WS_URL } from "@/config";
import { getToken } from "@/lib/auth";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Canvas } from "./Canvas";

export function RoomCanvas({roomId}: {
    roomId: string
}) {

    const [socket, setSocket] = useState<WebSocket | null>(null);
    const [signedOut, setSignedOut] = useState(false);

    useEffect(() => {
        const token = getToken();

        if (!token) {
            setSignedOut(true);
            return;
        }

        const ws = new WebSocket(`${WS_URL}?token=${encodeURIComponent(token)}`);

        ws.onopen = () => {
            setSocket(ws);
            ws.send(JSON.stringify({
                type: "join_room",
                roomId
            }))
        }

        return () => {
            ws.close();
        }
    }, [roomId])

    if(signedOut) {
        return <div>
            Please <Link href={"/signin"}>sign in</Link> to join this room.
        </div>
    }

    if(!socket) {
        return <div>
            Connecting to server...
        </div>
    }

    return <div>
        <Canvas roomId={roomId} socket={socket}/>
    </div>
}

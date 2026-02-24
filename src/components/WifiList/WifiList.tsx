import WifiAccordion from "./WifiAccordion.tsx";

import { useEffect, useState } from "react";

type ScanResult = { ssid: string };

function WifiList() {
    const [ssids, setSsids] = useState<string[]>([]);

    useEffect(() => {
        fetch("http://localhost:8000/wifi/networks")
            .then((r) => r.json())
            .then((data: ScanResult[]) => setSsids(data.map((x) => x.ssid)))
            .catch(console.error);
    }, []);

    async function onConnect(ssid: string, password: string): Promise<boolean> {
        const res = await fetch("http://localhost:8000/wifi/connect", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ssid, password }),
        });

        if (!res.ok) {
            let message = `Request Failed (${res.status})`;
            try {
                const data = await res.json();
                if (data?.detail) {
                    message = data.detail;
                }
            } catch {
                // fallback if response isn't JSON
            }
            throw new Error(message);
        }
        return true;
    }

    return (
        <div className="container p-4">
            <h1>Wifi Networks</h1>
            {ssids.length === 0 && <p>No items</p>}
            <div className="accordion" id="wifiAccordion">
                {ssids.map((item, index) => (
                    <WifiAccordion ssid={item} index={index} onConnect={onConnect} key={index}/>
                ))}
            </div>
        </div>
    );
}


            export default WifiList;
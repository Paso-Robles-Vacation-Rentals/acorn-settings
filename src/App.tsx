import WifiList  from "./components/WifiList/WifiList.tsx";
function App() {
    const wifiList: string[] = ['This_Lan_Is_My_LAN', 'FBI Van 3', 'Tell your WiFi love her', 'Skynet', 'StopStealingMyInternetTom'];
    return <WifiList ssids={wifiList} />;
}

export default App;
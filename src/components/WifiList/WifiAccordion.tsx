import PasswordInput from "./PasswordInput";

interface Props {
    ssid: string;
    index: number;
    onConnect: (ssid: string, password: string) => Promise<boolean>;
}

function WifiAccordion(props: Props) {
    const ssid = props.ssid;
    const index = props.index;

    async function onConnect(password: string) {
        return await props.onConnect(ssid, password);
    }

    return(
        <div className="accordion-item">
            <h2 className="accordion-header" id={"heading" + index}>
                <button
                    className="accordion-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target={"#collapse" + index}
                    aria-expanded="false"
                    aria-controls={"collapse" + index}
                >
                    {ssid}
                </button>
            </h2>
            <div id={"collapse" + index}
                 className="accordion-collapse collapse"
                 aria-labelledby={"heading" + index}
                 data-bs-parent="#accordionExample">
                <div className="accordion-body">
                    <PasswordInput onConnect={onConnect} />
                </div>
            </div>
        </div>
    )
}

export default WifiAccordion;
import { useState } from "react";

interface Props {
    onConnect: (password: string) => Promise<boolean>;
}

function PasswordInput(props: Props) {
    const [password, setPassword] = useState("");
    const [buttonText, setButtonText] = useState("Connect");
    const [error, setError] = useState<string | null>(null);

    async function onConnect(password: string) {
        setButtonText("Connecting...");
        setError(null);
        try {
            if (await props.onConnect(password)) {
                setButtonText("Connected!");
                setPassword("");
            }
        } catch (e) {
            setError(e instanceof Error ? e.message : "Failed to connect");
            setPassword("");
            setButtonText("Connect");
        }
    }

    return (
        <>
            <div className="input-group mb-3">
                <input
                    type="password" className="form-control" placeholder="Password"
                    aria-label="Password" aria-describedby="button-addon2"
                    onChange={(e) => setPassword(e.target.value)}
                />
                <button
                    className="btn btn-outline-secondary" type="button" id="button-addon2"
                    onClick={() => onConnect(password)}
                >
                    {buttonText}
                </button>
            </div>
            {error && <div className="text-danger small">{error}</div>}
        </>
    )
}

export default PasswordInput;
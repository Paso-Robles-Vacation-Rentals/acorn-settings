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
            const ok = await props.onConnect(password);

            if (ok) {
                setButtonText("Connected!");
                setPassword("");
            } else {
                setButtonText("Connect");
            }
        } catch (e) {
            setError(e instanceof Error ? e.message : "Failed to connect");
            setPassword("");
            setButtonText("Connect");
        }
    }

    function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
        if (e.key === "Enter") {
            void onConnect(password);
        }
    }

    return (
        <>
            <div className="input-group mb-3">
                <input
                    type="password"
                    className="form-control"
                    placeholder="Password"
                    aria-label="Password"
                    aria-describedby="button-addon2"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onKeyDown={handleKeyDown}
                />
                <button
                    className="btn btn-outline-secondary"
                    type="button"
                    id="button-addon2"
                    onClick={() => void onConnect(password)}
                >
                    {buttonText}
                </button>
            </div>
            {error && <div className="text-danger small">{error}</div>}
        </>
    );
}

export default PasswordInput;
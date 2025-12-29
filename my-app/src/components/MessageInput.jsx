import { useState } from "react";
import styles from "./MessageInput.module.css";

function MessageInput({ setMessage }) {
    const [inputvalue, setinputvalue] = useState("");

    return (
        <div className={styles.container}>
            <input
                type="text"
                value={inputvalue}
                onChange={(e) => setinputvalue(e.target.value)}
                placeholder="메시지를 입력하세요..."
                className={styles.input}
            />
            <button
                onClick={() => {
                    if (inputvalue.trim()) {
                        setMessage((prev) => [
                            ...prev,
                            {
                                id: prev.length + 1,
                                text: inputvalue,
                                createdAt: new Date(),
                            },
                        ]);
                        setinputvalue("");
                    }
                }}
            >
                전송
            </button>
        </div>
    )
}

export default MessageInput;

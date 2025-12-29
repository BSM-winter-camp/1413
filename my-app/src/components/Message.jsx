import styles from "./Message.module.css";

function Message({ sectiedid, text, setShowModal }) {
    const handleModalOpen = () => {
        setShowModal((prev) => {
            return prev.filter((message) => message.id !== sectiedid);
        });
        setShowModal(false);
    };
    const handleModalClose = () => {
        setShowModal(false);
    };
    return (
        <section clasName={styles.container}>
            <span>정말 삭제 하시겠습니까?</span>
            <div className={styles.buttonSection}>
                <button onClick={handleModalClose}>취소</button>
                <button onClick={handleModalOpen}>삭제</button>
            </div>
        </section>

    )
}

export default Message;

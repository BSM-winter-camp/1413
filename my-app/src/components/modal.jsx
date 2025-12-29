import styles from "./Modal.module.css"
function Modal() {
    return (
        <section className={styles.container}>
            <span>정말 삭제 하시겠습니까?</span>
            <div className={styles.buttonSection}>
                <button>확인</button>
                <button>취소</button>
            </div>
        </section>
    )
}

export default Modal
import "./App.css"
import styles from "./App.module.css"
import Message from "./components/Message"
function App() {
  const [showModal, setShowModal] = useState(false);

  return (
    <main className={styles.container}>
      <section className={styles.chattingSection}>
        <div className={styles.messageSection}>
          {messages.map((message) => (
            <Message key={message.id}
              id={message.id}
              text={message.text}
              setMessage={setMessage}
              setShowModal={setShowModal}
            />
          ))};
        </div>
        <MessageInput setMessage={setMessage} />
      </section>
    </main>
  )
}

export default App

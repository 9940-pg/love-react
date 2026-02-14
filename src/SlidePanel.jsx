import { useState } from "react"

export default function SlidePanel({ onGenerate }) {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState("")
  const [msg, setMsg] = useState("")

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-5 right-5 bg-pink-600 text-white px-5 py-3 rounded-full shadow-lg"
      >
        Create Yours 💖
      </button>

      <div className={`panel ${open ? "show" : ""}`}>
        <h2>Create Love Page 💌</h2>

        <input
          placeholder="Partner name"
          value={name}
          onChange={e => setName(e.target.value)}
        />

        <textarea
          placeholder="Your message"
          value={msg}
          onChange={e => setMsg(e.target.value)}
        />

        <button
          onClick={() => onGenerate(name, msg)}
        >
          Generate Link 💞
        </button>

        <button onClick={() => setOpen(false)}>Close</button>
      </div>
    </>
  )
}

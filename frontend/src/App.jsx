import { useState } from "react";
import axios from "axios";

function App() {

const [messages, setMessages] = useState([]);
const [input, setInput] = useState("");
const [loading, setLoading] = useState(false);

const sendMessage = async () => {


if (!input.trim()) return;

const userMessage = {
  role: "user",
  content: input
};

setMessages((prev) => [...prev, userMessage]);

setLoading(true);

try {

  const response = await axios.post(
    "http://localhost:5000/api/candidate",
    {
      message: input
    }
  );

  const aiMessage = {
    role: "assistant",
    content: response.data.reply
  };

  setMessages((prev) => [...prev, aiMessage]);

} catch (error) {

  console.log(error);

}

setInput("");
setLoading(false);


};

return ( <div className="min-h-screen bg-black text-white flex flex-col items-center p-10">


  <h1 className="text-4xl font-bold mb-10">
    AI Interview Assistant
  </h1>

  <div className="w-full max-w-3xl bg-zinc-900 rounded-2xl p-6 h-[500px] overflow-y-auto">

    {messages.length === 0 ? (
      <p className="text-zinc-400">
        Start your interview...
      </p>
    ) : (
      messages.map((msg, index) => (
        <div
          key={index}
          className={`mb-4 p-3 rounded-xl max-w-[80%] ${
            msg.role === "user"
              ? "bg-blue-600 ml-auto"
              : "bg-zinc-700"
          }`}
        >
          {msg.content}
        </div>
      ))
    )}

  </div>

  <div className="flex gap-4 mt-6 w-full max-w-3xl">

    <input
      type="text"
      placeholder="Type your answer..."
      value={input}
      onChange={(e) => setInput(e.target.value)}
      className="flex-1 p-4 rounded-xl bg-zinc-800 outline-none"
    />

    <button
      onClick={sendMessage}
      disabled={loading}
      className="bg-white text-black px-6 rounded-xl font-semibold"
    >
      {loading ? "..." : "Send"}
    </button>

  </div>

</div>


);
}

export default App;

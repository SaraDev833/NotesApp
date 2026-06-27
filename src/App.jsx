import { useEffect, useState } from 'react'


function App() {
  const [input, setInput] = useState("");
  const [description, setDescription] = useState("");
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem('notes');
    return saved ? JSON.parse(saved) : []
  })
  const[searchedNote, setSearchedNote] = useState("");
  const [editId, setEditId] = useState(null);
console.log(searchedNote)


  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes))
  }, [notes])


  // handleClick
  const handleClick = () => {
    if (!input.trim() || !description.trim()) {
      alert("you must fill both fields");
      return
    }

    const newNotes = {
      id: Date.now(),
      Title: input,
      Description: description
    }

    setNotes([...notes, newNotes]);
    setInput("")
    setDescription("");


  }
  const filteredNotes = notes.filter((note)=>(
    note.Title?.toLowerCase().includes(searchedNote.toLowerCase())
  
  ))
  const handleUpdate = () => {
    const updatedNotes = notes.map(note => {
      if (note.id === editId) {
        return {
          ...note,
          Title: input,
          Description: description
        }
      }
      return note
    })
    setNotes(updatedNotes)
    setEditId(null)
    setInput("")
    setDescription("")

  }
   const handleDelete=(id)=>{
   const deletedNote= notes.filter((note)=>(
       note.id !== id
   ))
   return setNotes(deletedNote)
   }

  return (
    <>
      <div className="min-h-screen bg-slate-100 p-6">

        <div className="max-w-5xl mx-auto">

          {/* Header */}
          <div className="bg-linear-to-r from-purple-600 to-indigo-600 text-white p-8 rounded-2xl shadow-xl">
            <h1 className="text-4xl font-bold">Notes App</h1>
            <p className="opacity-80 mt-2">
              Write, save and manage your daily notes easily.
            </p>
          </div>

          {/* Add Note Section */}
          <div className="bg-white mt-8 p-6 rounded-xl shadow">

            <h2 className="text-2xl font-semibold mb-4">
              Add New Note
            </h2>

            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              type="text"
              placeholder="Note Title"
              className="w-full border p-3 rounded-lg mb-4 outline-none focus:ring-2 focus:ring-indigo-500"
            />

            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows="4"
              placeholder="Write your note..."
              className="w-full border p-3 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
            />

            <button className="mt-4 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg" onClick={editId ? handleUpdate : handleClick}>
              {editId ? "update Notes" : "Add Note"}
            </button>

          </div>

          {/* Search */}
          <div className="mt-6">
            <input
              onChange={(e)=>setSearchedNote(e.target.value)}
              onKeyDown={(e)=>{
                if(e.key=== "Enter"){
                  setSearchedNote(e.target.value)
                }
              }}
              type="text"
              placeholder="Search notes..."
              className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Notes Grid */}
          <div className="grid md:grid-cols-3 gap-5 mt-8">

            {/* Note Card */}
            {filteredNotes?.map((note) => (
              <div key={note.id} className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition">
                <h2 className="font-bold text-lg">{note.Title}</h2>
                <p className="text-gray-600 mt-2 text-sm">
                  {note.Description}
                </p>

                <div className="flex justify-between mt-4">
                  <button className="text-yellow-600 font-medium" onClick={() => {
                    setEditId(note.id);
                    setInput(note.Title);
                    setDescription(note.Description);
                  }}>
                    Edit
                  </button>
                  <button className="text-red-600 font-medium" onClick={()=>handleDelete(note.id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}




          </div>

        </div>
      </div>
    </>
  )
}

export default App

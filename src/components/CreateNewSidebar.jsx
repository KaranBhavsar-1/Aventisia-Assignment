export default function CreateNewSidebar({ onClose }) {
  return (
    <div className="fixed top-0 right-0 h-full w-[28rem] bg-white shadow-lg z-50 flex flex-col rounded-l">
      <div className="pl-3">
        <div className="flex items-center justify-between">
          <h5 className="text-s font-semibold">Create New Knowledge Base</h5>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-xl font-bold pr-3"
            aria-label="Close create new sidebar"
          >
            ×
          </button>
        </div>

        <h5 className="text-xs font-semibold text-gray-600 mt-1">
          Best for quick answers from documents, websites and text files.
        </h5>
      </div>
      <hr className="mt-2" />
      <form className="flex flex-col flex-1 p-4 gap-4">
        <label className="text-sm font-medium w-full">
          Name <small className="mt-1">(Cannot be edited later)</small>
          <span className="text-red-500">*</span>
          <input
            type="text"
            placeholder="Name"
            className="border rounded px-3 py-2 mt-1 w-full"
            required
            title="Cannot be edited later"
          />
        </label>

        <label className="text-sm font-medium flex flex-col w-full">
          Description
          <textarea
            placeholder="Description"
            className="border rounded px-3 py-2 mt-1 w-full"
          />
        </label>

        <label className="text-sm font-medium  w-full">
          Vector Store <span className="text-red-500">*</span>
          <select className="border rounded px-3 py-2 mt-1 w-full" required>
            <option>Qdrant</option>
            <option>Pinecone</option>
            <option>Weaviate</option>
          </select>
        </label>

        <label className="text-sm font-medium w-full">
          LLM Embedding Model <span className="text-red-500">*</span>
          <select className="border rounded px-3 py-2 mt-1 w-full" required>
            <option>text-embedding-ada-002</option>
            <option>text-embedding-babbage-001</option>
            <option>text-embedding-curie-001</option>
          </select>
        </label>
        <div className="mt-auto flex justify-end">
          <button
            type="submit"
            className="bg-[#5348d9ff] text-white py-2 px-6 rounded hover:bg-[#3b33b0]"
          >
            Create
          </button>
        </div>
      </form>
    </div>
  );
}

export default function PopUp(props) {
  return (
    <div className="h-screen fixed z-50 bg-black/40 w-full text-white flex items-center justify-center">
      <div className="w-[80vw] h-[40vh] lg:w-[40vw] lg:h-[60vh] bg-black shadow-2xl rounded-2xl p-8 gap-4 flex flex-col justify-center border border-gray-300">
        <div className="flex justify-between items-center px-4 py-4">
          <h1 className="font-bold text-3xl">ADD TASK</h1>
          <button
            className="bg-red-600 py-2 px-4 rounded-full font-bold"
            onClick={props.close}
          >
            Close
          </button>
        </div>
        <hr className="w-full border-1 shadow-2xl"></hr>
        <textarea
          className="border-2 w-full  border-white placeholder:text-white/60 placeholder:font-bold p-4 rounded-md"
          rows={8}
          placeholder="What do you wanna do today?...."
          onChange={props.onChange}
        ></textarea>
        <button
          className="bg-red-600 rounded-4xl font-bold text-2xl p-3"
          onClick={props.add}
        >
          ADD
        </button>
      </div>
    </div>
  );
}

export default function Task(props){
    return(
        <div className="flex justify-between w-[80vw] lg:w-[60vw] shadow-2xl  rounded-md border border-amber-100 py-4 px-8 bg-black/40">
          <div className="flex flex-col justify-between">
            <p className="font-bold text-white text-2xl">{props.taskContent}</p>
            <p>{props.date}</p>
          </div>
          <div className="flex flex-col justify-between items-center gap-4">
            <input type="checkbox" className="w-7 h-7" onChange={props.onChange} checked={props.checked}></input>
            <button className="bg-red-600 p-3 text-white rounded-2xl" onClick={props.delete}>
              Delete
            </button>
          </div>
          </div>

    );
}
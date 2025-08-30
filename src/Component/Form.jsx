import { React, useState, useEffect } from 'react'
import { ToastContainer, toast, Bounce, Zoom } from 'react-toastify';
import { getDatabase, ref, set, push, onValue, remove, update } from 'firebase/database'
import { FaRegTrashAlt } from 'react-icons/fa'
import { MdEditSquare } from 'react-icons/md'

const Form = () => {

  const [task, setTask] = useState("");
  const [taskError, setTaskError] = useState("");
  const [allTasks, setAllTasks] = useState([]);
  const [editBtn, setEditBtn] = useState(false);
  const [id, setId] = useState(0);
  const [editTask, setEditTask] = useState("");

  const notify = () => {
    task == "" ?
      toast.warn('Enter Your Task!', {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false, 
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
        transition: Bounce,
      }) :
      toast.success('Task added Successfully', {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
        transition: Zoom,
      });
  }

  const handleTask = (e) => {
    setTask(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!task) {
      setTaskError("Please enter a task");
      notify();
    } else {
      const db = getDatabase();
      set(
        push(ref(db, 'todo/')), {
        todoname: task,
      }).then(() => {
        notify();
        setTask("");
      })
    }
  };


  useEffect(() => {
    const db = getDatabase();
    const todoRef = ref(db, 'todo/');

    onValue(todoRef, (snapshot) => {
      const Arr = [];
      snapshot.forEach((item) => {
        Arr.push({ value: item.val(), id: item.key });
      });
      setAllTasks(Arr);
    });
  }, []);

  const handleDelete = (id) => {
    const db = getDatabase();
    remove(ref(db, 'todo/' + id)).then(() => {
      toast.error('Task Deleted Successfully!', {
        icon: <FaRegTrashAlt className="text-red-500" />,
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
        transition: Bounce,
      });
    });
  }

  const handleEditBtn = (id, task) => {
    setEditBtn(true);
    setId(id);
    setEditTask(task);
  }

  const handleUpdate = (e) => {
    e.preventDefault();
    const db = getDatabase();
    update(ref(db, 'todo/' + id), {
      todoname: editTask,
    }).then(() => {
      toast.success('Task Updated Successfully!', {
        icon: <MdEditSquare className="text-green-500" />,
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
        transition: Bounce,
      });
      setEditTask("");
    });
  }


  return (
    <>
      <h1 className='text-center text-5xl !mt-25'>Todo Application</h1>
      <form className="max-w-sm mx-auto border-4 rounded-3xl px-25 py-15 mt-30 bg-black">
        <ToastContainer
          position="top-right"
          autoClose={2000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick={false}
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="dark"
          transition={Bounce}
        />
        <div>
          <label
            htmlFor="email"
            className="block mb-2 text-xl font-medium text-white pb-5"
          >
            Enter Your Task
          </label>
          {!editBtn ? (
            <input
              value={task}
              onChange={handleTask}
              type="email"
              id="email"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 mb-10"
              placeholder="Enter Your Task Here"
            />
          ) : (
            <input
              value={editTask}
              onChange={(e) => setEditTask(e.target.value)}
              type="text"
              id="email"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 mb-10"
              placeholder="Update Your Task Here"
            />
          )}
        </div>
        {!editBtn ? (
          <button
            onClick={handleSubmit}
            type="submit"
            className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800 mb-10"
          >
            Submit
          </button>
        ) : (
          <button
            onClick={handleUpdate}
            type="submit"
            className="text-white bg-green-700 hover:bg-green-800 focus:ring-4 focus:outline-none focus:ring-green-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-green-600 dark:hover:bg-green-700 dark:focus:ring-green-800 mb-10"
          >
            Update
          </button>
        )}
        <ul className="!mt-5 w-full max-w-sm mx-auto">
          {allTasks.map((item, index) => {
          return (
            <li
              key={index}
              className="w-full px-4 py-2 border-b flex justify-between bg-gray-800 text-white rounded-lg"
            >
              {item.value.todoname}
              <div className="flex space-x-2">
                <button
                  type="button"
                  onClick={() => handleEditBtn(item.id, item.value.todoname)}
                  className="text-yellow-500 hover:text-yellow-700"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  Delete
                </button>
              </div>
            </li>
            );
          })}
        </ul>
      </form>
    </>
  );
};

export default Form

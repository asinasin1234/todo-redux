import React, { useState } from "react";
import { Button, Card, CardBody } from "react-bootstrap";
import { IoMdAdd } from "react-icons/io";
import { useDispatch, useSelector } from "react-redux";
import { addTodo } from "../../redux/feature/todo/todoSlice";

function TodoInput() {
  const [item, setItem] = useState("");

  const dispatch = useDispatch();

  const handleAdd = () => {
    if (item.trim() === "") return;

    dispatch(addTodo({ id: Date.now(), task: item, completed: false }));
    setItem("");
  };

  return (
    <div>
      <Card>
        <CardBody>
          <input
            type="text"
            value={item}
            placeholder="enter your task"
            onChange={(e) => setItem(e.target.value)}
          />
          <Button onClick={handleAdd}>
            <IoMdAdd />
          </Button>
        </CardBody>
      </Card>
    </div>
  );
}

export default TodoInput;

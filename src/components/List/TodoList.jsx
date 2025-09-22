import React, { use, useState } from "react";
import { Button, Card, CardBody } from "react-bootstrap";
import { FaTrashAlt } from "react-icons/fa";

import { useDispatch, useSelector } from "react-redux";
import { toggleTodo, removeTodo } from "../../redux/feature/todo/todoSlice";

function TodoList({ item }) {
  const todo = useSelector((state) => state.todos.items);
  console.log("todo", todo);
  const dispatch = useDispatch();
  return (
    <div>
      <Card>
        <CardBody>
          <h3>List Items</h3>
          {todo.length === 0 ? (
            <p>No tasks yet </p>
          ) : (
            <ul>
              {todo.map((items, index) => (
                <li key={index}>
                  <span
                    style={{
                      textDecoration: items.completed ? "line-through" : "none",
                    }}
                  >
                    {items.task}
                  </span>

                  <input
                    type="checkbox"
                    checked={items.completed}
                    onChange={() => dispatch(toggleTodo(items.id))}
                  />
                  <Button onClick={() => dispatch(removeTodo(items.id))}>
                    <FaTrashAlt />
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </CardBody>
      </Card>
    </div>
  );
}

export default TodoList;

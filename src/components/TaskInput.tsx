import React, { useState } from 'react'
import { Input } from './ui/input'
import { Button } from './ui/button';
interface Props{
    onAdd: (title: string) =>void
}

function TaskInput({onAdd}: Props) {
    const[value, setValue]= useState("");
    const handleAdd =() => {
        if(!value.trim()) return;
        onAdd(value);
        setValue("");
    }
  return (
    <><div>
          <Input
              placeholder="Add new task"
              value={value}
              onChange={(e) => setValue(e.target.value)} />
      </div><Button onClick={handleAdd}>Add</Button></>
  )
}

export default TaskInput

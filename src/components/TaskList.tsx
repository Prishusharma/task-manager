
import type { Task } from '@/types/task';
import TaskItems from './TaskItems';


interface Props {
  tasks: Task[];
  onToggle: (id:number) =>void;
  onDelete: (id:number) =>void;
}

function TaskList({ tasks, onToggle, onDelete}: Props) {
  return (
    <div>
      {tasks.map((t) => (
        <TaskItems onToggle={onToggle} 
        onDelete= {onDelete}
        id={t.id}
        completed={t.completed}
        title={t.title}
        />
      ))}
    </div>
  )
}

export default TaskList;
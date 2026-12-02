import { useState } from 'react';
    import Counter from './Counter.jsx';
    import NameForm from './NameForm.jsx';

    export default function App() {
      const [students, setStudents] = useState(['Alex', 'Ravi']);

         const addStudent = (name) => setStudents([...students, name]);
         const removeStudent = (name) => setStudents(students.filter((s) => s !== name));

         return (
            <div>
              <Counter />
              <NameForm onAdd={addStudent} />
              <ul>
                {students.map((s) => (
                   <li key={s}>
                     {s} <button onClick={() => removeStudent(s)}>Delete</button>
                   </li>
                ))}
              </ul>
            </div>
         );
    }

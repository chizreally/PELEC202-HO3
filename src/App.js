import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTask, toggleDone, deleteTask } from './store/taskSlice';
import './App.css';

const TAG_OPTIONS = ['Work', 'Personal', 'Urgent', 'Study', 'Other'];

function App() {
  const [input, setInput] = useState('');
  const [tagInput, setTagInput] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);
  const dispatch = useDispatch();
  const tasks = useSelector((state) => state.tasks.tasks);

  const handleAddTask = () => {
    if (input.trim() === '') return;
    dispatch(addTask({ text: input.trim(), tags: selectedTags }));
    setInput('');
    setSelectedTags([]);
    setTagInput('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleAddTask();
  };

  const handleTagInputKeyDown = (e) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault();
      addTag(tagInput.trim());
    }
  };

  const addTag = (tag) => {
    if (!selectedTags.includes(tag)) {
      setSelectedTags([...selectedTags, tag]);
    }
    setTagInput('');
  };

  const removeTag = (tag) => {
    setSelectedTags(selectedTags.filter((t) => t !== tag));
  };

  return (
    <div className="app">
      <h1>Task Manager</h1>

      <div className="input-section">
        <div className="input-area">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Enter a task..."
          />
          <button onClick={handleAddTask}>Add Task</button>
        </div>

        <div className="tag-section">
          <div className="tag-presets">
            {TAG_OPTIONS.map((tag) => (
              <button
                key={tag}
                className={`preset-tag ${selectedTags.includes(tag) ? 'active' : ''}`}
                onClick={() =>
                  selectedTags.includes(tag) ? removeTag(tag) : addTag(tag)
                }
              >
                {tag}
              </button>
            ))}
          </div>

          <div className="custom-tag-row">
            <input
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={handleTagInputKeyDown}
              placeholder="Custom tag... (press Enter)"
              className="tag-input"
            />
          </div>

          {selectedTags.length > 0 && (
            <div className="selected-tags">
              {selectedTags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                  <button onClick={() => removeTag(tag)}>×</button>
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      <ul className="task-list">
        {tasks.length === 0 && (
          <p className="empty">No tasks yet. Add one above!</p>
        )}
        {tasks.map((task) => (
          <li key={task.id} className={task.done ? 'done' : ''}>
            <div className="task-content">
              <span className="task-text">{task.text}</span>
              {task.tags.length > 0 && (
                <div className="task-tags">
                  {task.tags.map((tag) => (
                    <span key={tag} className="tag small">{tag}</span>
                  ))}
                </div>
              )}
            </div>
            <div className="task-actions">
              <button
                className={`btn-done ${task.done ? 'undone' : ''}`}
                onClick={() => dispatch(toggleDone(task.id))}
              >
                {task.done ? 'Undo' : '✓ Done'}
              </button>
              <button
                className="btn-delete"
                onClick={() => dispatch(deleteTask(task.id))}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

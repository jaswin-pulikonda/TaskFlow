
import React, { useEffect, useState } from 'react'
import {
  fetchTasks,
  createTask,
  updateTask,
  deleteTask,
} from './api/taskApi.js'

function App() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [actionId, setActionId] = useState(null)
  const [error, setError] = useState('')
  const [editingId, setEditingId] = useState(null)

  const [filters, setFilters] = useState({
    status: 'all',
    priority: 'all',
  })

  const emptyForm = {
    title: '',
    description: '',
    priority: 'Medium',
    status: 'pending',
    dueDate: '',
  }

  const [form, setForm] = useState(emptyForm)

  async function loadTasks(showLoading = true) {
    try {
      if (showLoading) setLoading(true)

      setError('')
      const data = await fetchTasks()
      setTasks(data)
    } catch (err) {
      setError(err.message || 'Unable to load tasks.')
    } finally {
      if (showLoading) setLoading(false)
    }
  }

  useEffect(() => {
    loadTasks()
  }, [])

  function handleChange(e) {
    const { name, value } = e.target
    setForm((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  async function handleSubmit(e) {
    e.preventDefault()

    if (submitting) return

    const title = form.title.trim()
    const description = form.description.trim()

    if (!title) {
      setError('Please enter a task title.')
      return
    }

    if (title.length > 100) {
      setError('Task title cannot exceed 100 characters.')
      return
    }

    if (description.length > 500) {
      setError('Description cannot exceed 500 characters.')
      return
    }

    try {
      setSubmitting(true)
      setError('')

      const taskData = {
        ...form,
        title,
        description,
        dueDate: form.dueDate || null,
      }

      if (editingId) {
        await updateTask(editingId, taskData)
      } else {
        await createTask(taskData)
      }

      setEditingId(null)
      setForm(emptyForm)
      await loadTasks(false)
    } catch (err) {
      setError(err.message || 'Unable to save task. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  function handleEdit(task) {
    setEditingId(task._id)

    setForm({
      title: task.title || '',
      description: task.description || '',
      priority: task.priority || 'Medium',
      status: task.status || 'pending',
      dueDate: task.dueDate
        ? new Date(task.dueDate).toISOString().slice(0, 10)
        : '',
    })

    setError('')

    document.getElementById('create-task')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

  async function handleDelete(id) {
    if (actionId || submitting) return

    if (!window.confirm('Are you sure you want to delete this task?')) {
      return
    }

    try {
      setActionId(id)
      setError('')

      await deleteTask(id)
      await loadTasks(false)
    } catch (err) {
      setError(err.message || 'Unable to delete task.')
    } finally {
      setActionId(null)
    }
  }

  async function toggleStatus(task) {
    if (actionId || submitting) return

    const newStatus =
      task.status === 'completed' ? 'pending' : 'completed'

    try {
      setActionId(task._id)
      setError('')

      await updateTask(task._id, { status: newStatus })
      await loadTasks(false)
    } catch (err) {
      setError(err.message || 'Unable to update task status.')
    } finally {
      setActionId(null)
    }
  }

  function cancelEdit() {
    setEditingId(null)
    setForm(emptyForm)
    setError('')
  }

  const filteredTasks = tasks.filter((task) => {
    const statusMatch =
      filters.status === 'all' || task.status === filters.status

    const priorityMatch =
      filters.priority === 'all' || task.priority === filters.priority

    return statusMatch && priorityMatch
  })

  const totalTasks = tasks.length
  const completedTasks = tasks.filter(
    (task) => task.status === 'completed'
  ).length
  const pendingTasks = totalTasks - completedTasks

  const completionRate = totalTasks
    ? Math.round((completedTasks / totalTasks) * 100)
    : 0

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })

  return (
    <div className="dashboard-layout">

      {/* SIDEBAR */}
      <aside className="sidebar">
        <a href="#overview" className="brand">
          <span className="brand-icon">T</span>
          <span>TaskFlow<span className="brand-dot">.</span></span>
        </a>

        <div className="sidebar-label">WORKSPACE</div>

        <nav className="sidebar-nav">
          <a href="#overview" className="nav-link active">
            <span className="nav-icon">▦</span>
            Dashboard
          </a>

          <a href="#my-tasks" className="nav-link">
            <span className="nav-icon">☷</span>
            My Tasks
            <span className="nav-count">{totalTasks}</span>
          </a>

          <a href="#create-task" className="nav-link">
            <span className="nav-icon">＋</span>
            Create Task
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-help">
            <div className="help-icon">✦</div>
            <h4>Stay productive!</h4>
            <p>Small steps every day lead to big results.</p>
          </div>

          <div className="sidebar-footer">
            <span className="profile-avatar">TF</span>
            <div>
              <strong>My Workspace</strong>
              <small>Personal account</small>
            </div>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">

        {/* TOP BAR */}
        <header className="topbar">
          <div>
            <span className="breadcrumb">Workspace / </span>
            <strong>Dashboard</strong>
          </div>

          <div className="topbar-date">
            <span className="date-icon">▦</span>
            {today}
          </div>
        </header>

        {/* DASHBOARD OVERVIEW */}
        <section className="welcome-section" id="overview">
          <div>
            <p className="welcome-eyebrow">YOUR PERSONAL WORKSPACE</p>
            <h1>Good things take <span>focus.</span></h1>
            <p className="welcome-subtitle">
              Plan your day, manage your tasks, and make progress.
            </p>
          </div>

          <a href="#create-task" className="welcome-button">
            <span>＋</span> New Task
          </a>
        </section>

        {/* STATISTICS */}
        <section className="stats-grid">
          <article className="stat-card total-card">
            <div className="stat-top">
              <span className="stat-icon purple-icon">▦</span>
              <span className="stat-tag">ALL TASKS</span>
            </div>
            <strong className="stat-number">{totalTasks}</strong>
            <span className="stat-description">Total tasks created</span>
          </article>

          <article className="stat-card pending-card">
            <div className="stat-top">
              <span className="stat-icon orange-icon">◷</span>
              <span className="stat-tag">IN PROGRESS</span>
            </div>
            <strong className="stat-number">{pendingTasks}</strong>
            <span className="stat-description">Tasks waiting for completion</span>
          </article>

          <article className="stat-card completed-card">
            <div className="stat-top">
              <span className="stat-icon green-icon">✓</span>
              <span className="stat-tag">COMPLETED</span>
            </div>
            <strong className="stat-number">{completedTasks}</strong>
            <span className="stat-description">Tasks successfully completed</span>
          </article>
        </section>

        {/* PROGRESS CARD */}
        <section className="progress-card">
          <div className="progress-info">
            <div>
              <span className="progress-label">YOUR PROGRESS</span>
              <h3>You're making progress!</h3>
              <p>Keep going. Every completed task counts.</p>
            </div>
            <strong className="progress-percentage">{completionRate}%</strong>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${completionRate}%` }}
            />
          </div>
        </section>

        {/* WORKSPACE GRID */}
        <div className="workspace-grid">

          {/* CREATE TASK PANEL */}
          <section className="panel form-panel" id="create-task">
            <div className="panel-heading">
              <div>
                <span className="panel-eyebrow">GET STARTED</span>
                <h2>{editingId ? 'Edit Task' : 'Create a Task'}</h2>
                <p>
                  {editingId
                    ? 'Update your task details below.'
                    : 'Add something you want to accomplish.'}
                </p>
              </div>
              <span className="panel-icon">✎</span>
            </div>

            <form onSubmit={handleSubmit} className="modern-form">
              <label htmlFor="title">Task title <span>*</span></label>
              <input
                id="title"
                name="title"
                type="text"
                placeholder="e.g. Complete project report"
                value={form.title}
                onChange={handleChange}
                maxLength={100}
                required
              />

              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                name="description"
                placeholder="Add a few details about your task..."
                rows="4"
                value={form.description}
                onChange={handleChange}
                maxLength={500}
              />

              <div className="modern-form-row">
                <div>
                  <label htmlFor="priority">Priority</label>
                  <select
                    id="priority"
                    name="priority"
                    value={form.priority}
                    onChange={handleChange}
                  >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="dueDate">Due date</label>
                  <input
                    id="dueDate"
                    name="dueDate"
                    type="date"
                    value={form.dueDate}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {error && <p className="error-message" role="alert">{error}</p>}

              <div className="modern-form-actions">
                <button
                  type="submit"
                  className="submit-button"
                  disabled={submitting}
                >
                  {submitting
                    ? 'Saving...'
                    : editingId
                      ? 'Save Changes'
                      : '＋ Create Task'}
                </button>

                {editingId && (
                  <button
                    type="button"
                    className="cancel-button"
                    onClick={cancelEdit}
                    disabled={submitting}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            <div className="form-tip">
              <span>✦</span>
              Tip: Break big goals into smaller tasks.
            </div>
          </section>

          {/* TASK LIST PANEL */}
          <section className="panel tasks-panel" id="my-tasks">
            <div className="panel-heading tasks-heading">
              <div>
                <span className="panel-eyebrow">YOUR WORKSPACE</span>
                <h2>My Tasks <span className="task-total">{filteredTasks.length}</span></h2>
                <p>Keep track of everything that matters.</p>
              </div>
            </div>

            {/* FILTERS */}
            <div className="modern-filters">
              <label>
                <span>Status</span>
                <select
                  value={filters.status}
                  onChange={(e) =>
                    setFilters({ ...filters, status: e.target.value })
                  }
                >
                  <option value="all">All Status</option>
                  <option value="pending">Pending</option>
                  <option value="completed">Completed</option>
                </select>
              </label>

              <label>
                <span>Priority</span>
                <select
                  value={filters.priority}
                  onChange={(e) =>
                    setFilters({ ...filters, priority: e.target.value })
                  }
                >
                  <option value="all">All Priorities</option>
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </label>
            </div>

            {/* TASK ITEMS */}
            {loading ? (
              <div className="modern-empty">
                <div className="loading-spinner" />
                <p>Loading your tasks...</p>
              </div>
            ) : filteredTasks.length === 0 ? (
              <div className="modern-empty">
                <div className="empty-icon">☷</div>
                <h3>No tasks found</h3>
                <p>Add a new task or try changing your filters.</p>
                <a href="#create-task" className="empty-add-button">
                  ＋ Create your first task
                </a>
              </div>
            ) : (
              <div className="modern-task-list">
                {filteredTasks.map((task) => (
                  <article
                    className={`modern-task-item ${
                      task.status === 'completed' ? 'is-completed' : ''
                    }`}
                    key={task._id}
                  >
                    <div className="task-main-row">
                      <div className="task-status-indicator">
                        {task.status === 'completed' ? '✓' : '○'}
                      </div>

                      <div className="modern-task-details">
                        <h3>{task.title}</h3>

                        {task.description && (
                          <p>{task.description}</p>
                        )}

                        <div className="modern-task-meta">
                          <span className={`modern-badge ${task.status}`}>
                            {task.status}
                          </span>

                          <span className={`modern-badge ${(task.priority || 'Medium').toLowerCase()}`}>
                            {task.priority || 'Medium'} priority
                          </span>

                          {task.dueDate && (
                            <span className="due-date">
                              ▦ {new Date(task.dueDate).toLocaleDateString()}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="modern-task-actions">
                      <button
                        type="button"
                        className="complete-action"
                        onClick={() => toggleStatus(task)}
                        disabled={actionId !== null || submitting}
                      >
                        {actionId === task._id
                          ? 'Updating...'
                          : task.status === 'completed'
                            ? 'Reopen'
                            : '✓ Complete'}
                      </button>

                      <button
                        type="button"
                        className="edit-action"
                        onClick={() => handleEdit(task)}
                        disabled={actionId !== null || submitting}
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        className="delete-action"
                        onClick={() => handleDelete(task._id)}
                        disabled={actionId !== null || submitting}
                      >
                        {actionId === task._id ? 'Deleting...' : 'Delete'}
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* FOOTER */}
        <footer className="modern-footer">
          <span>TaskFlow<span className="brand-dot">.</span></span>
          <p>Made for better focus and productivity.</p>
        </footer>
      </main>
    </div>
  )
}

export default App

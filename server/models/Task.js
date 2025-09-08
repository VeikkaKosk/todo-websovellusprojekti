import { pool } from '../helper/db.js'

const selectAllTasks = async () => {
    return await pool.query('SELECT * FROM task ORDER BY id')
}

const insertTask = async (description) => {
    return await pool.query(
        'INSERT INTO task (description) VALUES ($1) RETURNING *', 
        [description]
    )
}

const deleteTask = async (id) => {
    return await pool.query('DELETE FROM task WHERE id = $1', [id])
}

const updateTask = async (id, description, completed) => {
    let query, params;
    
    if (description !== undefined && completed !== undefined) {
        query = 'UPDATE task SET description = $1, completed = $2 WHERE id = $3 RETURNING *';
        params = [description, completed, id];
    } else if (description !== undefined) {
        query = 'UPDATE task SET description = $1 WHERE id = $2 RETURNING *';
        params = [description, id];
    } else if (completed !== undefined) {
        query = 'UPDATE task SET completed = $1 WHERE id = $2 RETURNING *';
        params = [completed, id];
    } else {
        throw new Error('No fields to update');
    }
    
    return await pool.query(query, params);
}

export { selectAllTasks, insertTask, deleteTask, updateTask }
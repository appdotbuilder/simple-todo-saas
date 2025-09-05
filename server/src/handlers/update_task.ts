import { type UpdateTaskInput, type Task } from '../schema';

/**
 * Handler for updating an existing task
 * Can update title, description, and status
 * Automatically sets completed_at when status changes to 'completed'
 * Updates the updated_at timestamp
 */
export const updateTask = async (input: UpdateTaskInput): Promise<Task> => {
    // This is a placeholder declaration! Real code should be implemented here.
    // The goal of this handler is updating an existing task in the database:
    // - Update only provided fields (partial update)
    // - Set completed_at to current timestamp when status changes to 'completed'
    // - Clear completed_at when status changes to 'pending'
    // - Always update the updated_at timestamp
    // - Return the updated task
    return Promise.resolve({
        id: input.id,
        title: input.title || 'Updated Task',
        description: input.description !== undefined ? input.description : null,
        status: input.status || 'pending',
        created_at: new Date(),
        updated_at: new Date(), // Always updated
        completed_at: input.status === 'completed' ? new Date() : null
    } as Task);
};
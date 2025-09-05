import { type GetTaskInput, type Task } from '../schema';

/**
 * Handler for retrieving a single task by ID
 * Returns the task if found, throws error if task doesn't exist
 */
export const getTask = async (input: GetTaskInput): Promise<Task> => {
    // This is a placeholder declaration! Real code should be implemented here.
    // The goal of this handler is fetching a single task by ID from the database.
    // Should throw an error if task is not found.
    return Promise.resolve({
        id: input.id,
        title: 'Sample Task',
        description: null,
        status: 'pending' as const,
        created_at: new Date(),
        updated_at: new Date(),
        completed_at: null
    } as Task);
};
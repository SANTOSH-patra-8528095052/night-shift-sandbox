import { describe, expect, it } from 'vitest';
import request from 'supertest';
import { createApp } from '../src/app';

describe('routes: tasks', () => {
  it('supports CRUD', async () => {
    const { app } = createApp();

    const createRes = await request(app)
      .post('/tasks')
      .send({ title: 'Task 1', description: 'D' });
    expect(createRes.status).toBe(201);
    expect(createRes.body.task.title).toBe('Task 1');

    const id = createRes.body.task.id;

    const listRes = await request(app).get('/tasks');
    expect(listRes.status).toBe(200);
    expect(listRes.body.tasks).toHaveLength(1);

    const getRes = await request(app).get(`/tasks/${id}`);
    expect(getRes.status).toBe(200);
    expect(getRes.body.task.id).toBe(id);

    const updateRes = await request(app).put(`/tasks/${id}`).send({ status: 'done' });
    expect(updateRes.status).toBe(200);
    expect(updateRes.body.task.status).toBe('done');

    const delRes = await request(app).delete(`/tasks/${id}`);
    expect(delRes.status).toBe(204);

    const notFound = await request(app).get(`/tasks/${id}`);
    expect(notFound.status).toBe(404);
  });

  it('returns 400 for invalid input', async () => {
    const { app } = createApp();

    const res = await request(app).post('/tasks').send({ title: '   ' });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe('title_required');
  });
});

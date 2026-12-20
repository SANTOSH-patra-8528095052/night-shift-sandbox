import { describe, expect, it } from 'vitest';
import request from 'supertest';
import { createApp } from '../src/app';

describe('routes: users', () => {
  it('supports CRUD', async () => {
    const { app } = createApp();

    const createRes = await request(app)
      .post('/users')
      .send({ name: 'Alice', email: 'alice@example.com' });

    expect(createRes.status).toBe(201);
    expect(createRes.body.user.id).toBeDefined();

    const id = createRes.body.user.id;

    const listRes = await request(app).get('/users');
    expect(listRes.status).toBe(200);
    expect(listRes.body.users).toHaveLength(1);

    const getRes = await request(app).get(`/users/${id}`);
    expect(getRes.status).toBe(200);
    expect(getRes.body.user.email).toBe('alice@example.com');

    const updateRes = await request(app)
      .put(`/users/${id}`)
      .send({ email: 'alice2@example.com' });
    expect(updateRes.status).toBe(200);
    expect(updateRes.body.user.email).toBe('alice2@example.com');

    const delRes = await request(app).delete(`/users/${id}`);
    expect(delRes.status).toBe(204);

    const notFound = await request(app).get(`/users/${id}`);
    expect(notFound.status).toBe(404);
  });

  it('returns 400 for invalid email', async () => {
    const { app } = createApp();

    const res = await request(app)
      .post('/users')
      .send({ name: 'A', email: 'not-an-email' });

    expect(res.status).toBe(400);
    expect(res.body.error).toBe('invalid_email');
  });
});

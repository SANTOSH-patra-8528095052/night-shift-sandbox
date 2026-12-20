# Night Shift Agents — REST API Fixture

A small REST API in TypeScript/Node used as a fixture for static-analysis demos.

## Run

```bash
npm test
```

Vitest runs the test suite with coverage output to `coverage/lcov.info`.

## Endpoints

- `GET /health`
- `GET /tasks`, `POST /tasks`, `GET /tasks/:id`, `PUT /tasks/:id`, `DELETE /tasks/:id`
- `GET /users`, `POST /users`, `GET /users/:id`, `PUT /users/:id`, `DELETE /users/:id`


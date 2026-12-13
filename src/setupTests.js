import '@testing-library/jest-dom';
import { server } from './mocks/server';
import { resetEntrenamientosMock } from './mocks/handlers';

beforeAll(() => {
  resetEntrenamientosMock();
  server.listen();
});
afterEach(() => {
  server.resetHandlers();
  resetEntrenamientosMock();
});
afterAll(() => {
  server.close();
});
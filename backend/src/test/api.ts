import request from "supertest";
import type { Application } from "express";

export type TestResponse = {
  status: number;
  body: any;
  text: string;
  headers: Record<string, string>;
};

export type TestRequest = PromiseLike<TestResponse> & {
  send(body?: unknown): TestRequest;
  set(field: string, value: string): TestRequest;
  query(params: Record<string, unknown>): TestRequest;
  expect(status: number): TestRequest;
};

export type ApiClient = {
  get(url: string): TestRequest;
  post(url: string): TestRequest;
  put(url: string): TestRequest;
  patch(url: string): TestRequest;
  delete(url: string): TestRequest;
};

/**
 * Typed SuperTest wrapper.
 * Avoids broken SuperTest Test typings where .get/.post disappear in the IDE.
 */
export function api(app: Application): ApiClient {
  return request(app) as unknown as ApiClient;
}

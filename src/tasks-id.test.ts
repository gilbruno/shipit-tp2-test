import { describe, expect, it } from "vitest";
import { buildApp } from "./app.js";

describe("/tasks/:id", () => {
  it("met à jour une tâche", async () => {
    const app = buildApp();
    const created = await app.inject({
      method: "POST",
      url: "/tasks",
      payload: { title: "A" },
    });
    const { id } = created.json();
    const res = await app.inject({
      method: "PATCH",
      url: `/tasks/${id}`,
      payload: { done: true },
    });
    expect(res.statusCode).toBe(200);
    expect(res.json().done).toBe(true);
  });

  it("supprime une tâche puis répond 404", async () => {
    const app = buildApp();
    const created = await app.inject({
      method: "POST",
      url: "/tasks",
      payload: { title: "A" },
    });
    const { id } = created.json();
    expect((await app.inject({ method: "DELETE", url: `/tasks/${id}` })).statusCode).toBe(
      204,
    );
    expect((await app.inject({ method: "GET", url: `/tasks/${id}` })).statusCode).toBe(
      404,
    );
  });

  it("répond 404 pour une tâche inconnue", async () => {
    const res = await buildApp().inject({
      method: "PATCH",
      url: "/tasks/inconnue",
      payload: {},
    });
    expect(res.statusCode).toBe(404);
  });
});

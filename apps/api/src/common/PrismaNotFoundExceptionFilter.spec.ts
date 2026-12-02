import type { ArgumentsHost } from "@nestjs/common";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/client";
import { PrismaNotFoundExceptionFilter } from "./PrismaNotFoundExceptionFilter";

const run = (code: string) => {
  const json = jest.fn();
  const status = jest.fn(() => ({ json }));
  const host = {
    switchToHttp: () => ({ getResponse: () => ({ status }) }),
  } as unknown as ArgumentsHost;
  new PrismaNotFoundExceptionFilter().catch(
    new PrismaClientKnownRequestError("secret detail", {
      code,
      clientVersion: "test",
    }),
    host,
  );
  return { status, json };
};

describe("PrismaNotFoundExceptionFilter", () => {
  it("answers 404 for a missing record", () => {
    const { status, json } = run("P2025");
    expect(status).toHaveBeenCalledWith(404);
    expect(JSON.stringify(json.mock.calls)).not.toContain("secret");
  });

  it("keeps other Prisma errors as 500 without leaking details", () => {
    const { status, json } = run("P2002");
    expect(status).toHaveBeenCalledWith(500);
    expect(JSON.stringify(json.mock.calls)).not.toContain("secret");
  });
});

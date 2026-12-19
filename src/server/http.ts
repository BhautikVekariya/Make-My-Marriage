import "server-only";
import { NextResponse } from "next/server";
import { z } from "zod";

export class ApiError extends Error {
  constructor(
    public status: number,
    public code: string,
    message: string,
  ) {
    super(message);
  }
}

export function respond(handler: (request: Request) => Promise<Response>) {
  return async (request: Request) => {
    try {
      return await handler(request);
    } catch (error) {
      if (error instanceof ApiError) {
        return NextResponse.json(
          { error: { code: error.code, message: error.message } },
          { status: error.status },
        );
      }
      console.error("API request failed", {
        method: request.method,
        path: new URL(request.url).pathname,
      });
      return NextResponse.json(
        {
          error: {
            code: "INTERNAL_ERROR",
            message: "Something went wrong. Please try again.",
          },
        },
        { status: 500 },
      );
    }
  };
}

export function requireSameOrigin(request: Request) {
  const expected = new URL(process.env.NEXT_PUBLIC_APP_URL || request.url)
    .origin;
  if (request.headers.get("origin") !== expected) {
    throw new ApiError(403, "FORBIDDEN", "This request is not allowed.");
  }
}

export async function readJson<T>(request: Request, schema: z.ZodType<T>) {
  const value: unknown = await request.json().catch(() => null);
  const result = schema.safeParse(value);
  if (!result.success) {
    throw new ApiError(
      400,
      "VALIDATION_ERROR",
      result.error.issues[0]?.message ?? "Check your input.",
    );
  }
  return result.data;
}

import { ArgumentsHost, Catch, ExceptionFilter } from "@nestjs/common";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/client";
import { Response } from "express";

/**
 * `findUniqueOrThrow` and friends throw P2025 when the record does not exist
 * (e.g. `/teams/undefined/board`). Answer 404 instead of a generic 500.
 */
@Catch(PrismaClientKnownRequestError)
export class PrismaNotFoundExceptionFilter implements ExceptionFilter {
  catch(exception: PrismaClientKnownRequestError, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse<Response>();

    if (exception.code !== "P2025") {
      response.status(500).json({
        statusCode: 500,
        message: "Internal server error",
      });
      return;
    }

    response.status(404).json({
      statusCode: 404,
      timestamp: new Date().toISOString(),
      message: "Not found",
    });
  }
}

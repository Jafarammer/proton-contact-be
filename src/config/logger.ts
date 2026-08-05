import winston, { type Logger } from "winston";
import { NODE_ENV } from "../utils/env.js";

export class AppLogger {
  private static instance: Logger;

  public static getInstance(): Logger {
    if (!AppLogger.instance) {
      AppLogger.instance = winston.createLogger({
        level: NODE_ENV === "production" ? "info" : "debug",
        format: winston.format.combine(
          winston.format.timestamp({
            format: "YYYY-MM-DD HH:mm:ss",
          }),
          winston.format.errors({
            stack: true,
          }),
          winston.format.json(),
        ),
        transports: [
          new winston.transports.Console({
            format: winston.format.combine(
              winston.format.colorize(),
              winston.format.timestamp({
                format: "YYYY-MM-DD HH:mm:ss",
              }),
              winston.format.printf(
                ({ timestamp, level, message, stack, ...metadata }) => {
                  const metaDataText =
                    Object.keys(metadata).length > 0
                      ? ` ${JSON.stringify(metadata)}`
                      : "";

                  return `${timestamp} [${level}]: ${
                    stack ?? message
                  }${metaDataText}`;
                },
              ),
            ),
          }),
          new winston.transports.File({
            filename: "logs/error.log",
            level: "error",
          }),
          new winston.transports.File({
            filename: "logs/application.log",
          }),
        ],
        exitOnError: false,
      });
    }

    return AppLogger.instance;
  }
}

export const logger = AppLogger.getInstance();

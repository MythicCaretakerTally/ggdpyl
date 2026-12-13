// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { z } from "zod";
import { atomicString } from "./balance";

export const atomicStringSchema = (pattern?: RegExp) =>
  z
    .unknown()
    .optional()
    .transform((value) => atomicString(value, pattern));

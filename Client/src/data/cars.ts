import { Car } from "./types";
import { CARS_BATCH_1 } from "./carsBatch1";
import { CARS_BATCH_2 } from "./carsBatch2";

export const CARS: Car[] = [...CARS_BATCH_1, ...CARS_BATCH_2];

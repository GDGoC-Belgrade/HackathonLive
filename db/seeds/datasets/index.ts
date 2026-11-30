import { demoDataset } from "./demo";
import { gamejamDataset } from "./gamejam";

export const datasets = {
  demo: demoDataset,
  gamejam: gamejamDataset,
};

export type SeedDatasetName = keyof typeof datasets;

import type { CompatibilityStatus } from "@/domain/types";

export const resultLabels: Record<CompatibilityStatus, string> = {
  COMPATIBLE: "Проверки пройдены",
  INCOMPATIBLE: "Обнаружена несовместимость",
  WARNING: "Требуется проверка",
  UNKNOWN: "Недостаточно данных",
};

export const optionLabels: Record<CompatibilityStatus, string> = {
  COMPATIBLE: "Подходит к выбранным",
  INCOMPATIBLE: "Конфликт с выбранными",
  WARNING: "Требуется проверка",
  UNKNOWN: "Совместимость не подтверждена",
};

export const statusTone: Record<CompatibilityStatus, string> = {
  COMPATIBLE: "good",
  INCOMPATIBLE: "error",
  WARNING: "warning",
  UNKNOWN: "pending",
};

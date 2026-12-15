import dayjs from "dayjs";

/** Formatea una fecha ISO (YYYY-MM-DD) como DD/MM/YYYY. */
export const formatDate = (value?: string | null, fallback = "—") =>
  value ? dayjs(value).format("DD/MM/YYYY") : fallback;

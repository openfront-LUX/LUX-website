"use client";

import { DataTable, type DataTableColumn } from "@/components/shared/DataTable";
import { EmptyState } from "@/components/shared/EmptyState";
import { Pill, type PillVariant } from "@/components/shared/Pill";
import { formatUtcDate } from "@/lib/format";
import type { EventResult } from "@/lib/types";

const RESULT_VARIANT: Record<EventResult["result"], PillVariant> = {
  win: "positive",
  loss: "negative",
  draw: "gold",
};

const RESULT_LABEL: Record<EventResult["result"], string> = {
  win: "Win",
  loss: "Loss",
  draw: "Draw",
};

const COLUMNS: readonly DataTableColumn<EventResult>[] = [
  {
    id: "date",
    label: "Date (UTC)",
    render: (row) => (
      <time dateTime={row.date} className="whitespace-nowrap text-secondary tabular-nums">
        {formatUtcDate(row.date, false)}
      </time>
    ),
  },
  {
    id: "title",
    label: "Event",
    render: (row) => <span className="font-medium text-ivory">{row.title}</span>,
  },
  {
    id: "opponent",
    label: "Opponent",
    render: (row) => (
      <span className="text-secondary">{row.opponent ?? "—"}</span>
    ),
  },
  {
    id: "score",
    label: "Score",
    align: "right",
    render: (row) => (
      <span className="font-medium text-ivory tabular-nums">{row.score}</span>
    ),
  },
  {
    id: "result",
    label: "Result",
    align: "right",
    render: (row) => (
      <Pill variant={RESULT_VARIANT[row.result]}>
        {RESULT_LABEL[row.result]}
      </Pill>
    ),
  },
];

interface PastResultsTableProps {
  results: readonly EventResult[];
}

export function PastResultsTable({ results }: PastResultsTableProps) {
  if (results.length === 0) {
    return (
      <EmptyState
        title="No past results yet"
        message="Completed clan wars and tournament series will appear here once recorded."
      />
    );
  }

  return (
    <DataTable
      columns={COLUMNS}
      rows={results}
      rowKey={(row) => row.id}
      caption="Past clan event results"
    />
  );
}

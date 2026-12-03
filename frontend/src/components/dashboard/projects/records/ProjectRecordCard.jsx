function ProjectRecordCard({ record }) {
  const formattedDate = record.date
    ? new Date(record.date).toLocaleDateString()
    : "Date not set";

  return (
    <div className="rounded-xl border border-gray-100 p-4">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
        <div>
          <h3 className="font-semibold text-[#17251E]">{record.title}</h3>

          <p className="mt-1 text-sm text-[#718078]">
            {record.recordType} · {formattedDate}
          </p>
        </div>

        {record.amount !== undefined && record.amount !== null && (
          <p className="font-bold text-[#138447]">
            M{Number(record.amount).toLocaleString()}
          </p>
        )}
      </div>

      {record.quantity !== undefined && record.quantity !== null && (
        <p className="mt-2 text-sm text-[#34443A]">
          Quantity: {record.quantity} {record.unit || ""}
        </p>
      )}

      {record.partyName && (
        <p className="mt-1 text-sm text-[#34443A]">
          Person / Business: {record.partyName}
        </p>
      )}

      {record.description && (
        <p className="mt-2 text-sm text-[#718078]">{record.description}</p>
      )}

      {record.notes && (
        <p className="mt-2 whitespace-pre-wrap text-sm text-[#718078]">
          {record.notes}
        </p>
      )}
    </div>
  );
}

export default ProjectRecordCard;

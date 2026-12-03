import ProjectRecordCard from "./ProjectRecordCard";

function ProjectRecordList({ records }) {
  if (!records || records.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-gray-200 bg-[#FAFCFA] px-5 py-8 text-center">
        <p className="font-semibold text-[#34443A]">No project records yet</p>

        <p className="mt-1 text-sm text-[#718078]">
          Records you add to this project will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {records.map((record) => (
        <ProjectRecordCard key={record._id} record={record} />
      ))}
    </div>
  );
}

export default ProjectRecordList;

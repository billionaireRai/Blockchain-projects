export default function WorkspaceLoader () {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3 animate-pulse">
      {[1, 2, 3, 4, 5, 6].map((item) => (
        <div key={item} className="rounded-2xl border border-gray-200 bg-white p-4" >
          {/* HEADER */}
          <div className="flex items-start gap-4">
            <div className="size-17 shrink-0 rounded-full bg-gray-100" />
            <div className="flex flex-1 flex-col gap-3 pt-1">
              <div className="rounded-xl flex items-center justify-between">
                <span className="h-5 w-45 rounded-md bg-gray-100" />
                <span className="h-10 w-10 rounded-full bg-gray-100" />
              </div>
              <div className="h-3 w-full rounded-md bg-gray-100" />
              <div className="h-3 w-3/4 rounded-md bg-gray-100" />
            </div>
          </div>

          {/* DIVIDER */}
          <div className="my-5 h-px bg-[#EEEEF1]" />
          {/* STATISTICS */}
          <div className="grid grid-cols-4 gap-3">
            {[1, 2, 3, 4].map((stat) => (
              <div key={stat} className="flex flex-col items-center gap-2">
                <div className="rounded-xl flex items-center gap-2 justify-between">
                   <span className="size-8 rounded-full bg-gray-100" />
                   <span className="h-3 w-12  rounded-md bg-gray-100" />
                </div>
                <div className="h-4 w-10 rounded-md bg-gray-100" />
              </div>
            ))}
          </div>
          {/* DIVIDER */}
          <div className="my-5 h-px bg-gray-100" />
          {/* FOOTER */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex -space-x-2">
              {[1, 2, 3].map((avatar) => (
                <div
                  key={avatar}
                  className="size-8 rounded-full border-2 border-white bg-gray-100"
                />
              ))}
            </div>
            <div className="h-3 w-20 rounded-md bg-gray-100" />
            <div className="h-9 w-20 rounded-full bg-gray-100" />
          </div>
        </div>
      ))}
    </div>
  );
};
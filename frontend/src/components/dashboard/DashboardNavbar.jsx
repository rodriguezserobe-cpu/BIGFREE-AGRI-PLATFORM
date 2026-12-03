import { useState } from "react";
import { Menu, Search, Bell, UserRound } from "lucide-react";

function DashboardNavbar({
  farmerName = "Farmer",
  farmName = "My Farm",
  notificationCount = 3,
  onMenuClick,
  onSearch,
}) {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();

    if (searchQuery.trim()) {
      onSearch?.(searchQuery.trim());
    }
  };

  const initials = farmerName
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="fixed top-0 left-0 right-0 z-40 flex h-20 w-full min-w-0 items-center justify-between gap-3 border-b border-gray-100 bg-white px-4 shadow-sm sm:px-6 lg:left-[270px] lg:w-[calc(100%-270px)] lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="shrink-0 rounded-lg p-2 text-[#123A2B] transition hover:bg-[#EAF5EF] lg:hidden"
          aria-label="Open navigation menu"
        >
          <Menu size={23} />
        </button>

        <div className="min-w-0">
          <h2 className="truncate text-base font-bold text-[#17251E] sm:text-lg">
            Welcome, {farmerName}
          </h2>

          <p className="hidden truncate text-xs text-[#718078] sm:block">
            Here's what's happening on {farmName} today.
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:gap-4">
        <form
          onSubmit={handleSearch}
          className="hidden h-11 items-center rounded-xl border border-gray-200 bg-[#F8FAF8] px-3 md:flex"
        >
          <Search size={18} className="shrink-0 text-[#718078]" />

          <input
            type="search"
            placeholder="Search farm records..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="ml-2 w-36 bg-transparent text-sm text-[#17251E] outline-none placeholder:text-[#A0AAA4] lg:w-52"
          />
        </form>

        <button
          type="button"
          className="relative rounded-xl p-2.5 text-[#718078] transition hover:bg-[#EAF5EF] hover:text-[#138447]"
          aria-label={`${notificationCount} notifications`}
        >
          <Bell size={21} />

          {notificationCount > 0 && (
            <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#E8AD24] px-1 text-[9px] font-bold text-[#17251E]">
              {notificationCount > 9 ? "9+" : notificationCount}
            </span>
          )}
        </button>

        <div className="flex shrink-0 items-center gap-2 border-l border-gray-200 pl-3 sm:gap-3 sm:pl-5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EAF5EF] text-sm font-bold text-[#138447] sm:h-10 sm:w-10">
            {initials || <UserRound size={20} />}
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-bold text-[#17251E]">{farmerName}</p>
            <p className="text-xs text-[#718078]">Farm Owner</p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default DashboardNavbar;

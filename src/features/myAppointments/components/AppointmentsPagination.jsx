import { ChevronLeft,ChevronRight } from "lucide-react";

function AppointmentsPagination() {
    return (
      <div className="flex items-center justify-between text-[14px]">
        <span className="text-subText">Showing 1 - 6 of 8 viewing appointments</span>
        <div className="flex items-center gap-2">
          <button className="p-2 bg-white rounded-lg text-subText">
            <ChevronLeft />
          </button>
          <button className="w-10 rounded-lg aspect-square bg-primary text-white font-bold">1</button>
          <button className="p-2 bg-white rounded-lg text-subText">
            <ChevronRight />
          </button>
        </div>
      </div>
    );
}

export default AppointmentsPagination;
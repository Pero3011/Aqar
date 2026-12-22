import { Circle } from "lucide-react";
import CustomPieChart from "./CustomPieChart";

function AppointmentAnalytics({ stats = {} }) {
  const appointmentData = [
    {
      name: "Confirmed / Attended",
      value: stats.confirmedAppointments ?? 0,
      color: "#065F46",
    },
    {
      name: "Pending Confirmation",
      value: stats.pendingAppointments ?? 0,
      color: "#D97706",
    },
    {
      name: "Cancelled by Client",
      value: stats.cancelledAppointments ?? 0,
      color: "#DC2626",
    },
  ];

  const total = appointmentData.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col gap-4">
      <div>
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-xl font-semibold text-primary">
            Appointment Analytics
          </h2>
          <span className="text-xs text-secondary font-bold uppercase shrink-0">
            {total} Scheduled
          </span>
        </div>
        <p className="text-subText text-sm mt-1">
          Viewing attendance distribution across all booked properties.
        </p>
      </div>

      {/* Pie Chart */}
      <CustomPieChart data={appointmentData} />

      {/* Chart Dimensions */}
      <div className="flex flex-col gap-2">
        {appointmentData.map((item) => {
          const percentage = total > 0 ? ((item.value / total) * 100).toFixed(1) : "0.0";
          return (
            <div
              key={item.name}
              className="flex items-center justify-between gap-2 px-4 py-3 bg-neutral rounded-xl"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <Circle
                  size={12}
                  color={item.color}
                  fill={item.color}
                  className="shrink-0"
                />
                <span className="text-sm font-medium text-subText truncate">
                  {item.name}
                </span>
              </div>
              <span className="text-sm font-semibold text-primary shrink-0">
                {item.value} ({percentage}%)
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default AppointmentAnalytics;

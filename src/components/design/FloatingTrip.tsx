import React from "react";

const FloatingTrip = () => {
  return (
    <div className="absolute -bottom-10 -left-10 bg-white rounded-2xl shadow-2xl p-6 hidden lg:block animate-float-card">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-amber-500 rounded-full" />
        <div>
          <p className="text-gray-400 text-xs">Ongoing</p>
          <p className="text-indigo-950 font-semibold">Trip to Rome</p>
          <div className="flex items-center gap-1 mt-1">
            <div className="text-red-400 text-sm">40%</div>
            <div className="text-gray-400 text-xs">completed</div>
          </div>
        </div>
      </div>
      <div className="w-full bg-gray-100 h-1.5 rounded-full mt-3">
        <div className="w-2/5 bg-red-400 h-1.5 rounded-full" />
      </div>
    </div>
  );
};

export default FloatingTrip;

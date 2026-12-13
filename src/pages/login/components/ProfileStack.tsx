const PROFILES = [
  {
    left: 0,
    top: 58,
    rotate: -5,
    zIndex: 1,
    delay: "-1.5s",
    active: false,
    primaryWidth: "70%",
    secondaryWidth: "45%",
  },
  {
    left: 175,
    top: 8,
    rotate: 0,
    zIndex: 3,
    delay: "0s",
    active: true,
    primaryWidth: "80%",
    secondaryWidth: "55%",
  },
  {
    left: 350,
    top: 64,
    rotate: 5,
    zIndex: 2,
    delay: "-3.5s",
    active: false,
    primaryWidth: "60%",
    secondaryWidth: "40%",
  },
];

export const ProfileStack = () => (
  <div aria-hidden="true" className="relative mt-3 h-47.5">
    {PROFILES.map((profile) => (
      <div
        key={profile.left}
        className="animate-float absolute motion-reduce:animate-none"
        style={{
          left: profile.left,
          top: profile.top,
          zIndex: profile.zIndex,
          animationDelay: profile.delay,
        }}
      >
        <div
          className="flex w-62.5 items-center gap-3 rounded-2xl border border-[#e6ede8] bg-white p-4 shadow-[0_1px_3px_rgba(16,24,20,.06),0_14px_30px_-12px_rgba(16,24,20,.16)]"
          style={{ transform: `rotate(${profile.rotate}deg)` }}
        >
          <span
            className={`relative size-11 shrink-0 rounded-full ${profile.active ? "bg-jade-50" : "bg-[#f1f4f2]"}`}
          >
            <span
              className={`absolute right-0 bottom-0 size-2.5 rounded-full border-2 border-white ${profile.active ? "bg-jade-600" : "bg-[#c9d4cd]"}`}
            />
          </span>
          <span className="flex flex-1 flex-col gap-2">
            <span
              className="h-2 rounded bg-[#e3e9e5]"
              style={{ width: profile.primaryWidth }}
            />
            <span
              className="h-2 rounded bg-[#eff3f0]"
              style={{ width: profile.secondaryWidth }}
            />
          </span>
        </div>
      </div>
    ))}
  </div>
);

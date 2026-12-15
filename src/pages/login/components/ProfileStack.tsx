const PROFILES = [
  {
    left: 0,
    top: 58,
    rotate: -5,
    zIndex: 1,
    delay: "-1.5s",
    active: false,
    initials: "MR",
    name: "María Ríos",
    role: "Analista de Calidad",
    area: "Tecnología",
    avatar: "bg-[#edf2ff] text-[#2c55b0]",
  },
  {
    left: 175,
    top: 8,
    rotate: 0,
    zIndex: 3,
    delay: "0s",
    active: true,
    initials: "JC",
    name: "Jorge Castillo",
    role: "Jefe de Producto",
    area: "Producto",
    avatar: "bg-jade-100 text-jade-800",
  },
  {
    left: 350,
    top: 64,
    rotate: 5,
    zIndex: 2,
    delay: "-3.5s",
    active: false,
    initials: "LP",
    name: "Lucía Paredes",
    role: "Ejecutiva de Ventas",
    area: "Comercial",
    avatar: "bg-[#fff2e3] text-[#934a0b]",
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
          className="relative flex w-62.5 items-center gap-3 rounded-2xl border border-[#e6ede8] bg-white p-4 shadow-[0_1px_3px_rgba(16,24,20,.06),0_14px_30px_-12px_rgba(16,24,20,.16)]"
          style={{ transform: `rotate(${profile.rotate}deg)` }}
        >
          {profile.active && (
            <span className="bg-jade-600 absolute -top-2.5 right-4 rounded-full px-2 py-0.5 text-[10px] font-semibold text-white shadow-sm">
              Nuevo ingreso
            </span>
          )}
          <span
            className={`font-display relative flex size-11 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${profile.avatar}`}
          >
            {profile.initials}
            <span
              className={`absolute right-0 bottom-0 size-2.5 rounded-full border-2 border-white ${profile.active ? "bg-jade-600" : "bg-[#c9d4cd]"}`}
            />
          </span>
          <span className="flex min-w-0 flex-1 flex-col gap-0.5">
            <span className="truncate text-sm font-semibold text-[#1f2a24]">
              {profile.name}
            </span>
            <span className="truncate text-xs text-[#5b6b63]">
              {profile.role}
            </span>
            <span className="mt-1 self-start rounded-full bg-[#f1f4f2] px-2 py-0.5 text-[10px] font-medium text-[#4a5650]">
              {profile.area}
            </span>
          </span>
        </div>
      </div>
    ))}
  </div>
);

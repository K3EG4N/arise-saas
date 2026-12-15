import {
  Button,
  Checkbox,
  DatePicker,
  Input,
  Popover,
  Radio,
  type InputRef,
} from "antd";
import { DeleteOutlined, DownOutlined, PlusOutlined } from "@ant-design/icons";
import { useEffect, useRef, useState } from "react";
import dayjs from "dayjs";
import { PillTransition } from "./PillTransition";
import {
  hasFilterValue,
  type IDateRange,
  type IFilterDefinition,
  type ITableFilters,
} from "@/interfaces/ui/IFilters";

const ADD_MENU = "__add__";
const PILL_EXIT_MS = 200;
const DISPLAY_DATE = "DD/MM/YYYY";

const formatDate = (date?: string) =>
  date ? dayjs(date).format(DISPLAY_DATE) : "…";

const normalize = (text: string) =>
  text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();

interface IFilterBar extends ITableFilters {
  visible: boolean;
}

export const FilterBar = ({
  definitions,
  values,
  onChange,
  visible,
}: IFilterBar) => {
  const searchRef = useRef<InputRef>(null);
  const pillRefs = useRef(new Map<string, HTMLElement | null>());
  const optionSearchRefs = useRef(new Map<string, InputRef | null>());
  const pickerOpen = useRef(false);
  const [prevVisible, setPrevVisible] = useState(visible);
  const exitTimers = useRef(new Map<string, ReturnType<typeof setTimeout>>());
  const [active, setActive] = useState<string[]>([]);
  const [leaving, setLeaving] = useState<string[]>([]);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [optionSearch, setOptionSearch] = useState<Record<string, string>>({});

  if (visible !== prevVisible) {
    setPrevVisible(visible);
    if (!visible) setOpenMenu(null);
  }

  useEffect(() => {
    if (!openMenu) {
      pickerOpen.current = false;
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || pickerOpen.current) return;
      const key = openMenu;
      setOpenMenu(null);
      pillRefs.current.get(key)?.focus();
    };
    document.addEventListener("keydown", onKeyDown, true);
    return () => document.removeEventListener("keydown", onKeyDown, true);
  }, [openMenu]);

  const handleOpenChange = (key: string) => (open: boolean) =>
    setOpenMenu((prev) => (open ? key : prev === key ? null : prev));

  useEffect(() => {
    const timers = exitTimers.current;
    return () => timers.forEach(clearTimeout);
  }, []);

  const available = definitions.filter(
    (d) => !active.includes(d.key) || leaving.includes(d.key),
  );
  const matches = available.filter((d) =>
    d.label.toLowerCase().includes(search.trim().toLowerCase()),
  );

  const addFilter = (key: string) => {
    clearTimeout(exitTimers.current.get(key));
    exitTimers.current.delete(key);
    setSearch("");
    setLeaving((prev) => prev.filter((k) => k !== key));
    setActive((prev) => (prev.includes(key) ? prev : [...prev, key]));
    setOpenMenu(key);
  };

  const removeFilter = (key: string) => {
    setOpenMenu(null);
    onChange(key, undefined);
    setLeaving((prev) => [...prev, key]);
    exitTimers.current.set(
      key,
      setTimeout(() => {
        exitTimers.current.delete(key);
        setActive((prev) => prev.filter((k) => k !== key));
        setLeaving((prev) => prev.filter((k) => k !== key));
      }, PILL_EXIT_MS),
    );
  };

  const valueText = (definition: IFilterDefinition) => {
    const value = values[definition.key];

    if (definition.type === "dateRange") {
      const range = value as IDateRange;
      return `${formatDate(range.from)} – ${formatDate(range.to)}`;
    }

    const selected = value as string[];
    return selected.length === 1
      ? (definition.options.find((o) => o.value === selected[0])?.label ??
          selected[0])
      : `${selected.length} seleccionados`;
  };

  const pillText = (definition: IFilterDefinition) => {
    if (!hasFilterValue(values[definition.key])) return definition.label;

    return (
      <>
        {definition.label}
        <span className="text-gray-500">: </span>
        <span className="text-jade-700 text-xs font-semibold">
          {valueText(definition)}
        </span>
      </>
    );
  };

  const renderOptions = (
    definition: Extract<IFilterDefinition, { options: unknown }>,
  ) => {
    const { key } = definition;
    const selected = (values[key] as string[] | undefined) ?? [];
    const term = normalize(optionSearch[key] ?? "");
    const visibleOptions = definition.options.filter((option) =>
      normalize(option.label).includes(term),
    );

    const toggle = (value: string, checked: boolean) => {
      const next = checked
        ? [...selected, value]
        : selected.filter((v) => v !== value);
      onChange(key, next.length > 0 ? next : undefined);
    };

    return (
      <>
        <Input
          ref={(el) => {
            optionSearchRefs.current.set(key, el);
          }}
          size="small"
          allowClear
          placeholder="Buscar"
          aria-label={`Buscar ${definition.label}`}
          value={optionSearch[key] ?? ""}
          onChange={(e) =>
            setOptionSearch((prev) => ({ ...prev, [key]: e.target.value }))
          }
          className="mb-2! h-7.5!"
        />
        <div className="flex max-h-60 flex-col gap-1 overflow-y-auto overscroll-contain pr-1">
          {visibleOptions.length === 0 ? (
            <span className="px-2 py-1.5 text-gray-500">Sin resultados</span>
          ) : (
            visibleOptions.map((option) => (
              <Checkbox
                key={option.value}
                checked={selected.includes(option.value)}
                onChange={(e) => toggle(option.value, e.target.checked)}
                className="shrink-0 rounded px-2 py-1.5 hover:bg-gray-50"
              >
                {option.label}
              </Checkbox>
            ))
          )}
        </div>
      </>
    );
  };

  const renderSingle = (
    definition: Extract<IFilterDefinition, { type: "single" }>,
  ) => {
    const { key } = definition;
    const selected = (values[key] as string[] | undefined)?.[0];

    return (
      <Radio.Group
        value={selected}
        aria-label={definition.label}
        onChange={(e) => onChange(key, [e.target.value])}
        className="flex! flex-col gap-1"
      >
        {definition.options.map((option) => (
          <Radio
            key={option.value}
            value={option.value}
            className="rounded px-2 py-1.5 hover:bg-gray-50"
          >
            {option.label}
          </Radio>
        ))}
      </Radio.Group>
    );
  };

  const renderDateRange = (key: string) => {
    const range = (values[key] as IDateRange | undefined) ?? {};

    return (
      <DatePicker.RangePicker
        size="small"
        className="w-full"
        format={DISPLAY_DATE}
        placeholder={["Desde", "Hasta"]}
        allowEmpty={[true, true]}
        style={{ height: "34px" }}
        value={[
          range.from ? dayjs(range.from) : null,
          range.to ? dayjs(range.to) : null,
        ]}
        getPopupContainer={(node) => node.parentElement ?? document.body}
        onOpenChange={(open) => {
          pickerOpen.current = open;
        }}
        onChange={(dates) => {
          const next: IDateRange = {
            from: dates?.[0]?.format("YYYY-MM-DD"),
            to: dates?.[1]?.format("YYYY-MM-DD"),
          };
          onChange(key, hasFilterValue(next) ? next : undefined);
        }}
      />
    );
  };

  return (
    <div
      inert={!visible}
      className={`grid transition-[grid-template-rows,opacity,margin] duration-200 ease-out motion-reduce:transition-none ${
        visible
          ? "mt-1 grid-rows-[1fr] opacity-100"
          : "-mt-2 grid-rows-[0fr] opacity-0"
      }`}
    >
      <div className="min-h-0 overflow-hidden">
        <div
          className={`flex flex-wrap items-center gap-y-2 p-0.5 transition-transform duration-200 ease-out motion-reduce:transition-none ${
            visible ? "translate-y-0" : "-translate-y-1"
          }`}
        >
          {active.map((key) => {
            const definition = definitions.find((d) => d.key === key);
            if (!definition) return null;
            const isOpen = openMenu === key;
            const hasValue = hasFilterValue(values[key]);

            return (
              <PillTransition key={key} show={!leaving.includes(key)}>
                <Popover
                  trigger="click"
                  placement="bottomLeft"
                  arrow={false}
                  open={isOpen}
                  onOpenChange={handleOpenChange(key)}
                  afterOpenChange={(open) => {
                    if (open) {
                      optionSearchRefs.current.get(key)?.focus();
                    } else {
                      setOptionSearch((prev) => ({ ...prev, [key]: "" }));
                    }
                  }}
                  content={
                    <div
                      className={`flex flex-col ${definition.type === "dateRange" ? "w-64" : "w-fit"}`}
                    >
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <span className="px-1 text-sm text-gray-500">
                          {definition.label}
                        </span>
                        <Button
                          type="text"
                          size="small"
                          icon={<DeleteOutlined />}
                          className="text-gray-500! hover:text-red-500!"
                          onClick={() => removeFilter(key)}
                        />
                      </div>
                      {definition.type === "dateRange"
                        ? renderDateRange(key)
                        : definition.type === "single"
                          ? renderSingle(definition)
                          : renderOptions(definition)}
                    </div>
                  }
                >
                  <Button
                    ref={(el) => {
                      pillRefs.current.set(key, el);
                    }}
                    shape="round"
                    size="small"
                    aria-expanded={isOpen}
                    className={`h-7.5! gap-2! px-3! text-gray-700! ${hasValue ? "bg-gray-50!" : ""}`}
                  >
                    {pillText(definition)}
                    <DownOutlined
                      className={`mt-0.5! text-[10px] text-gray-500 transition-transform duration-150 ${isOpen ? "rotate-180" : ""}`}
                    />
                  </Button>
                </Popover>
              </PillTransition>
            );
          })}

          <PillTransition show={available.length > 0}>
            <Popover
              trigger="click"
              placement="bottomLeft"
              arrow={false}
              open={openMenu === ADD_MENU}
              onOpenChange={handleOpenChange(ADD_MENU)}
              afterOpenChange={(open) => {
                if (open) searchRef.current?.focus();
                else setSearch("");
              }}
              content={
                <div className="flex w-55 flex-col gap-1">
                  <Input
                    ref={searchRef}
                    size="small"
                    placeholder="Filtrar por…"
                    aria-label="Buscar filtro"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="mb-1! h-7.5!"
                  />
                  {matches.length === 0 ? (
                    <span className="px-2 py-1.5 text-gray-500">
                      Sin resultados
                    </span>
                  ) : (
                    matches.map((d) => (
                      <Button
                        key={d.key}
                        type="text"
                        block
                        className="h-8! justify-start!"
                        onClick={() => addFilter(d.key)}
                      >
                        {d.label}
                      </Button>
                    ))
                  )}
                </div>
              }
            >
              <Button
                type="dashed"
                shape="round"
                size="small"
                icon={<PlusOutlined />}
                aria-expanded={openMenu === ADD_MENU}
                className="h-7.5! px-3! text-gray-500!"
              >
                Filtro
              </Button>
            </Popover>
          </PillTransition>
        </div>
      </div>
    </div>
  );
};

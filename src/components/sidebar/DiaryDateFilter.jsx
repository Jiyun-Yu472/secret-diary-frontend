import React, { useMemo, useState } from "react";
import { CalendarDays, ChevronDown, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, X } from "lucide-react";
import { formatDate } from "../../utils/date.js";

const weekDays = ["일", "월", "화", "수", "목", "금", "토"];

function toDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getMonthCells(monthDate) {
  const year = monthDate.getFullYear();
  const month = monthDate.getMonth();
  const firstDate = new Date(year, month, 1);
  const lastDate = new Date(year, month + 1, 0);
  const cells = [];

  for (let i = 0; i < firstDate.getDay(); i += 1) {
    cells.push(null);
  }

  for (let day = 1; day <= lastDate.getDate(); day += 1) {
    cells.push(new Date(year, month, day));
  }

  while (cells.length % 7 !== 0) {
    cells.push(null);
  }

  return cells;
}

export function DiaryDateFilter({ entries, selectedDate, onDateChange }) {
  const [open, setOpen] = useState(false);
  const [monthDate, setMonthDate] = useState(() => {
    const baseDate = selectedDate ? new Date(`${selectedDate}T00:00:00`) : new Date();
    return new Date(baseDate.getFullYear(), baseDate.getMonth(), 1);
  });

  const entryCountByDate = useMemo(() => {
    return entries.reduce((dates, entry) => {
      dates[entry.date] = (dates[entry.date] ?? 0) + 1;
      return dates;
    }, {});
  }, [entries]);

  const monthLabel = new Intl.DateTimeFormat("ko-KR", {
    month: "long",
    year: "numeric"
  }).format(monthDate);

  const cells = getMonthCells(monthDate);
  const selectedLabel = selectedDate ? formatDate(selectedDate) : "작성일로 찾기";

  function moveMonth(amount) {
    setMonthDate((current) => new Date(current.getFullYear(), current.getMonth() + amount, 1));
  }

  function moveYear(amount) {
    setMonthDate((current) => new Date(current.getFullYear() + amount, current.getMonth(), 1));
  }

  function selectDate(date) {
    if (!date) return;
    const key = toDateKey(date);
    onDateChange(selectedDate === key ? "" : key);
  }

  function clearDate(event) {
    event.stopPropagation();
    onDateChange("");
  }

  return (
    <section className={`calendar-filter ${open ? "open" : ""}`} aria-label="일기 작성일 캘린더">
      <div className="calendar-trigger">
        <button
          className="calendar-trigger-main"
          type="button"
          onClick={() => setOpen((current) => !current)}
          aria-expanded={open}
        >
          <CalendarDays size={17} />
          <span>{selectedLabel}</span>
          <ChevronDown size={16} className="calendar-trigger-icon" />
        </button>
        {selectedDate && (
          <button className="calendar-clear" type="button" onClick={clearDate} aria-label="날짜 필터 해제">
            <X size={14} />
          </button>
        )}
      </div>

      {open && (
        <div className="calendar-body">
          <div className="calendar-header">
            <button type="button" onClick={() => moveYear(-1)} aria-label="이전 해">
              <ChevronsLeft size={16} />
            </button>
            <button type="button" onClick={() => moveMonth(-1)} aria-label="이전 달">
              <ChevronLeft size={16} />
            </button>
            <strong>{monthLabel}</strong>
            <button type="button" onClick={() => moveMonth(1)} aria-label="다음 달">
              <ChevronRight size={16} />
            </button>
            <button type="button" onClick={() => moveYear(1)} aria-label="다음 해">
              <ChevronsRight size={16} />
            </button>
          </div>

          <div className="calendar-weekdays" aria-hidden="true">
            {weekDays.map((day) => (
              <span key={day}>{day}</span>
            ))}
          </div>

          <div className="calendar-grid">
            {cells.map((date, index) => {
              const key = date ? toDateKey(date) : `empty-${index}`;
              const count = date ? entryCountByDate[key] ?? 0 : 0;
              const selected = selectedDate === key;

              return (
                <button
                  key={key}
                  className={`calendar-day ${count > 0 ? "has-entry" : ""} ${selected ? "selected" : ""}`}
                  type="button"
                  disabled={!date}
                  onClick={() => selectDate(date)}
                  aria-label={date ? `${formatDate(key)}, 일기 ${count}개` : "빈 날짜"}
                >
                  {date && <span>{date.getDate()}</span>}
                  {count > 0 && <i>{count}</i>}
                </button>
              );
            })}
          </div>

          <div className="calendar-summary">
            <span>{selectedDate ? `${formatDate(selectedDate)} 선택됨` : "점이 있는 날짜에 일기가 있어요"}</span>
          </div>
        </div>
      )}
    </section>
  );
}

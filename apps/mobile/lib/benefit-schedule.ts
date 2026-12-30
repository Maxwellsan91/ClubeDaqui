// One entry for each day the benefit is valid. Day 0 is Monday, and the time is
// a window such as "12:00–22:30", or free text when there are no fixed hours.
export type Schedule = { day: number; time: string }[];

const names = [
  "segunda",
  "terça",
  "quarta",
  "quinta",
  "sexta",
  "sábado",
  "domingo",
];
const shortDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

// The API checks the time in Lisbon, wherever the phone is.
function lisbonNow(now: Date) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Lisbon",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const part = (type: string) =>
    parts.find((item) => item.type === type)?.value ?? "";
  return {
    day: shortDays.indexOf(part("weekday")),
    time: `${part("hour")}:${part("minute")}`,
  };
}

function hours(time: string) {
  const match = /^(\d\d:\d\d)\D+(\d\d:\d\d)$/.exec(time);
  return match ? { from: match[1], to: match[2] } : undefined;
}

export function benefitStatus(schedule: Schedule, now = new Date()) {
  if (schedule.length === 0) return undefined;
  const { day, time } = lisbonNow(now);
  const today = schedule.find((item) => item.day === day);
  if (today) {
    const window = hours(today.time);
    if (!window) return { open: true, text: "Disponível hoje" };
    const { from, to } = window;
    const open =
      from <= to ? time >= from && time <= to : time >= from || time <= to;
    if (open) return { open, text: `Disponível agora, até às ${to}` };
    if (time < from)
      return { open, text: `Disponível hoje a partir das ${from}` };
  }
  for (let offset = 1; offset <= 7; offset++) {
    const next = schedule.find((item) => item.day === (day + offset) % 7);
    if (!next) continue;
    const from = hours(next.time)?.from;
    const when = offset === 1 ? "amanhã" : `${names[next.day]}`;
    return {
      open: false,
      text: `Disponível ${when}${from ? ` a partir das ${from}` : ""}`,
    };
  }
  return undefined;
}

// "12:00 às 22:30", when every valid day has the same hours.
export function commonHours(schedule: Schedule) {
  const window = schedule[0] && hours(schedule[0].time);
  if (!window || schedule.some((item) => item.time !== schedule[0].time))
    return undefined;
  return `${window.from} às ${window.to}`;
}

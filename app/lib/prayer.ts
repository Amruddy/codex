import { CalculationMethod, Coordinates, PrayerTimes as AdhanPrayerTimes } from "adhan";
import { DUM_CHR_DATA } from "./dum-data";
import { cities, countdownPrayerOrder, translations, type CityKey, type Lang, type PrayerKey } from "./site-data";

export type MethodKey = "DUMChR" | "MWL";
export type PrayerTimesMap = Record<PrayerKey, string>;

export const fallbackPrayerTimes: PrayerTimesMap = {
  Fajr: "04:30",
  Sunrise: "06:10",
  Dhuhr: "12:30",
  Asr: "16:15",
  Maghrib: "19:05",
  Isha: "21:00",
};

export const milestoneColors: Record<number, string> = {
  33: "#6c8ebf",
  66: "#42b883",
  100: "#f6c945",
};

export const ringLength = 2 * Math.PI * 80;

const dumSchedule = DUM_CHR_DATA as Record<number, Record<number, string[]>>;

export function formatClockPart(value: number) {
  return String(value).padStart(2, "0");
}

export function getCoordsByCity(city: CityKey) {
  return cities.find((item) => item.key === city)?.coords ?? cities.find((item) => item.key === "Moscow")?.coords;
}

export function getHijriDate(locale: Lang = "ru") {
  try {
    return new Intl.DateTimeFormat(`${locale === "ce" ? "ru" : locale}-RU-u-ca-islamic`, {
      day: "numeric",
      month: "long",
      year: "numeric",
    })
      .format(new Date())
      .replace(" г. AH", "")
      .replace("AH", "")
      .trim();
  } catch {
    return translations[locale].hijriFallback;
  }
}

export function getPrayerTimesFromDum(date: Date): PrayerTimesMap | null {
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const values = dumSchedule[month]?.[day];

  if (!values) {
    return null;
  }

  return {
    Fajr: values[0],
    Sunrise: values[1],
    Dhuhr: values[2],
    Asr: values[3],
    Maghrib: values[4],
    Isha: values[5],
  };
}

export function getPrayerTimesByCoords(coords: Coordinates, date: Date): PrayerTimesMap {
  const params = CalculationMethod.MuslimWorldLeague();
  const times = new AdhanPrayerTimes(coords, date, params);
  const format = (value: Date) =>
    value.toLocaleTimeString("ru-RU", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });

  return {
    Fajr: format(times.fajr),
    Sunrise: format(times.sunrise),
    Dhuhr: format(times.dhuhr),
    Asr: format(times.asr),
    Maghrib: format(times.maghrib),
    Isha: format(times.isha),
  };
}

export function getPrayerTimesByRawCoords(lat: number, lng: number, date: Date) {
  return getPrayerTimesByCoords(new Coordinates(lat, lng), date);
}

export function getPrayerTimesForDate(city: CityKey, method: MethodKey, date: Date) {
  const coords = getCoordsByCity(city);

  if (!coords) {
    return fallbackPrayerTimes;
  }

  if (city === "Grozny" && method === "DUMChR") {
    return getPrayerTimesFromDum(date) ?? getPrayerTimesByCoords(new Coordinates(coords.lat, coords.lng), date);
  }

  return getPrayerTimesByCoords(new Coordinates(coords.lat, coords.lng), date);
}

export function getNextPrayer(now: Date, prayerTimes: PrayerTimesMap, lang: Lang) {
  const prayerNames = translations[lang].prayerNames;

  for (const key of countdownPrayerOrder) {
    const prayerDate = getPrayerDate(now, prayerTimes[key]);

    if (prayerDate > now) {
      return {
        key,
        label: prayerNames[key],
        date: prayerDate,
      };
    }
  }

  const firstKey = countdownPrayerOrder[0];
  const tomorrowPrayer = getPrayerDate(now, prayerTimes[firstKey], 1);

  return {
    key: firstKey,
    label: prayerNames[firstKey],
    date: tomorrowPrayer,
  };
}

export function getPrayerDate(baseDate: Date, timeValue: string, dayOffset = 0) {
  const [hours, minutes] = timeValue.split(":").map(Number);
  const nextDate = new Date(baseDate);
  nextDate.setDate(baseDate.getDate() + dayOffset);
  nextDate.setHours(hours, minutes, 0, 0);
  return nextDate;
}

export function getWeekPrayerSchedule(city: CityKey, method: MethodKey, startDate: Date) {
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(startDate);
    date.setDate(startDate.getDate() + index);

    return {
      date,
      prayers: getPrayerTimesForDate(city, method, date),
    };
  });
}

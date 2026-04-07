"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  BottomNavigation,
  InspirationSection,
  PrayerSection,
  SettingsSection,
  TasbihSection,
} from "./components/app-sections";
import {
  fallbackPrayerTimes,
  formatClockPart,
  getHijriDate,
  getNextPrayer,
  getPrayerTimesByRawCoords,
  getPrayerTimesForDate,
  getWeekPrayerSchedule,
  milestoneColors,
  type MethodKey,
} from "./lib/prayer";
import { inspirationAyats, inspirationDuas, translations, type CityKey, type Lang } from "./lib/site-data";

type TabKey = "prayer" | "tasbih" | "inspiration" | "settings";
type ThemeKey = "dark" | "light";

declare global {
  interface Window {
    __prayerNotificationTimer?: number;
  }
}

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabKey>("prayer");
  const [lang, setLang] = useState<Lang>("ru");
  const [theme, setTheme] = useState<ThemeKey>("dark");
  const [city, setCity] = useState<CityKey>("Moscow");
  const [method, setMethod] = useState<MethodKey>("DUMChR");
  const [prayerTimes, setPrayerTimes] = useState(fallbackPrayerTimes);
  const [statusText, setStatusText] = useState(getHijriDate());
  const [toast, setToast] = useState("");
  const [now, setNow] = useState(new Date());
  const [tasbihCount, setTasbihCount] = useState(0);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [inspirationOffset, setInspirationOffset] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [vibrationEnabled, setVibrationEnabled] = useState(true);
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [notificationPermission, setNotificationPermission] = useState<NotificationPermission | "unsupported">(
    "unsupported",
  );
  const notificationTimerRef = useRef<number | undefined>(undefined);

  const copy = translations[lang];
  const activePhrase = copy.phrases[phraseIndex % copy.phrases.length];

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("theme");
    const savedLang = window.localStorage.getItem("lang");
    const savedCity = window.localStorage.getItem("preferred-city");
    const savedTasbih = window.localStorage.getItem("tasbih-count");
    const savedVibration = window.localStorage.getItem("vibration-enabled");
    const savedNotifications = window.localStorage.getItem("notifications-enabled");

    if (savedTheme === "light" || savedTheme === "dark") {
      setTheme(savedTheme);
    }

    if (savedLang === "ru" || savedLang === "ce") {
      setLang(savedLang);
    }

    if (savedCity) {
      setCity(savedCity as CityKey);
    }

    if (savedTasbih) {
      setTasbihCount(Number(savedTasbih) || 0);
    }

    if (savedVibration === "false") {
      setVibrationEnabled(false);
    }

    if (savedNotifications === "true") {
      setNotificationsEnabled(true);
    }

    if ("Notification" in window) {
      setNotificationPermission(Notification.permission);
    }
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    window.localStorage.setItem("lang", lang);
  }, [lang]);

  useEffect(() => {
    window.localStorage.setItem("preferred-city", city);
  }, [city]);

  useEffect(() => {
    window.localStorage.setItem("tasbih-count", String(tasbihCount));
  }, [tasbihCount]);

  useEffect(() => {
    window.localStorage.setItem("vibration-enabled", String(vibrationEnabled));
  }, [vibrationEnabled]);

  useEffect(() => {
    window.localStorage.setItem("notifications-enabled", String(notificationsEnabled));
  }, [notificationsEnabled]);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!toast) {
      return;
    }

    const timer = window.setTimeout(() => setToast(""), 3500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    setStatusText(getHijriDate(lang));
  }, [lang]);

  useEffect(() => {
    if (!("serviceWorker" in navigator)) {
      return;
    }

    void navigator.serviceWorker.register("/sw.js").catch(() => {
      setToast("Service Worker не зарегистрирован.");
    });
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function loadPrayerTimes() {
      setIsLoading(true);

      try {
        let nextCity = city;

        if (city === "auto") {
          setStatusText(copy.locating);

          if (!navigator.geolocation) {
            throw new Error("geolocation not supported");
          }

          const coords = await new Promise<{ lat: number; lng: number }>((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(
              (position) =>
                resolve({
                  lat: position.coords.latitude,
                  lng: position.coords.longitude,
                }),
              reject,
              { timeout: 8000, maximumAge: 60000 },
            );
          }).catch(() => {
            if (!cancelled) {
              setToast(copy.errGeo);
            }
            nextCity = "Moscow";
            return null;
          });

          if (coords) {
            const date = new Date();
            const nextTimes = getPrayerTimesByRawCoords(coords.lat, coords.lng, date);

            if (!cancelled) {
              setPrayerTimes(nextTimes);
              setStatusText(getHijriDate(lang));
            }

            return;
          }
        }

        const date = new Date();
        const nextTimes = getPrayerTimesForDate(nextCity, method, date);

        if (!cancelled) {
          setPrayerTimes(nextTimes);
          setStatusText(getHijriDate(lang));
        }
      } catch {
        if (!cancelled) {
          setStatusText(copy.errCalc);
          setToast(copy.errCalc);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    void loadPrayerTimes();

    return () => {
      cancelled = true;
    };
  }, [city, method, lang, copy.errCalc, copy.errGeo, copy.locating]);

  const nextPrayer = useMemo(() => getNextPrayer(now, prayerTimes, lang), [lang, now, prayerTimes]);

  useEffect(() => {
    if (!notificationsEnabled || notificationPermission !== "granted") {
      if (notificationTimerRef.current) {
        window.clearTimeout(notificationTimerRef.current);
      }
      return;
    }

    const diff = nextPrayer.date.getTime() - Date.now();

    if (diff <= 0 || diff > 24 * 60 * 60 * 1000) {
      return;
    }

    if (notificationTimerRef.current) {
      window.clearTimeout(notificationTimerRef.current);
    }

    notificationTimerRef.current = window.setTimeout(() => {
      new Notification(copy.nextPrayer, {
        body: `${nextPrayer.label}: ${nextPrayer.date.toLocaleTimeString("ru-RU", {
          hour: "2-digit",
          minute: "2-digit",
        })}`,
        silent: false,
      });
    }, diff);

    return () => {
      if (notificationTimerRef.current) {
        window.clearTimeout(notificationTimerRef.current);
      }
    };
  }, [copy.nextPrayer, nextPrayer, notificationPermission, notificationsEnabled]);

  const countdownMs = Math.max(nextPrayer.date.getTime() - now.getTime(), 0);
  const countdown = `${formatClockPart(Math.floor(countdownMs / 3_600_000))}:${formatClockPart(
    Math.floor((countdownMs % 3_600_000) / 60_000),
  )}:${formatClockPart(Math.floor((countdownMs % 60_000) / 1000))}`;
  const currentTime = `${formatClockPart(now.getHours())}:${formatClockPart(now.getMinutes())}:${formatClockPart(
    now.getSeconds(),
  )}`;

  const dayOfYear = Math.floor((Date.now() - new Date(now.getFullYear(), 0, 0).getTime()) / 86_400_000);
  const currentAyat = inspirationAyats[(dayOfYear + inspirationOffset) % inspirationAyats.length];
  const currentDua = inspirationDuas[(dayOfYear + inspirationOffset) % inspirationDuas.length];
  const progress = Math.min(tasbihCount, 100) / 100;
  const ringColor =
    tasbihCount <= 33 ? milestoneColors[33] : tasbihCount <= 66 ? milestoneColors[66] : milestoneColors[100];
  const weekSchedule = useMemo(() => getWeekPrayerSchedule(city === "auto" ? "Moscow" : city, method, new Date()), [city, method]);

  async function enableNotifications() {
    if (!("Notification" in window)) {
      setNotificationPermission("unsupported");
      return;
    }

    const permission = await Notification.requestPermission();
    setNotificationPermission(permission);

    if (permission === "granted") {
      setNotificationsEnabled(true);
      setToast(copy.notificationsReady);
      return;
    }

    setToast(permission === "denied" ? copy.notificationsDenied : copy.notificationsUnsupported);
  }

  function incrementTasbih() {
    setTasbihCount((value) => {
      const nextValue = value >= 100 ? 0 : value + 1;

      if (vibrationEnabled && (nextValue === 33 || nextValue === 66 || nextValue === 100) && navigator.vibrate) {
        navigator.vibrate(nextValue === 100 ? [80, 40, 80] : [50, 30, 80]);
      }

      return nextValue;
    });
  }

  return (
    <main className="app-shell">
      <section className="mobile-app">
        <div className="app-frame">
          <div className="bg-orb orb-one" />
          <div className="bg-orb orb-two" />

          <header className="app-header">
            <div className="brand-lockup">
              <span className="brand-mark">AN</span>
              <div>
                <p className="eyebrow">antigraviti restore</p>
                <strong>{copy.appTitle}</strong>
              </div>
            </div>

            <div className="header-actions">
              <button
                className="icon-button small"
                onClick={() => setTheme((value) => (value === "dark" ? "light" : "dark"))}
                aria-label="Переключить тему"
              >
                {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
              </button>
              <button className="icon-button small text-button" onClick={() => setLang((value) => (value === "ru" ? "ce" : "ru"))}>
                {lang === "ru" ? "CE" : "RU"}
              </button>
            </div>
          </header>

          <div className="page-stack">
            <PrayerSection
              active={activeTab === "prayer"}
              city={city}
              lang={lang}
              method={method}
              statusText={statusText}
              currentTime={currentTime}
              countdown={countdown}
              prayerTimes={prayerTimes}
              nextPrayer={nextPrayer}
              isLoading={isLoading}
              copy={copy}
              onCityChange={setCity}
              onMethodChange={setMethod}
              weekSchedule={weekSchedule}
            />

            <TasbihSection
              active={activeTab === "tasbih"}
              count={tasbihCount}
              ringColor={ringColor}
              progress={progress}
              activePhrase={activePhrase}
              copy={copy}
              onIncrement={incrementTasbih}
              onReset={() => setTasbihCount(0)}
              onChangePhrase={() => {
                setPhraseIndex((value) => (value + 1) % copy.phrases.length);
                setTasbihCount(0);
              }}
            />

            <InspirationSection
              active={activeTab === "inspiration"}
              copy={copy}
              ayat={currentAyat}
              dua={currentDua}
              onRefresh={() => setInspirationOffset((value) => value + 1)}
            />

            <SettingsSection
              active={activeTab === "settings"}
              copy={copy}
              vibrationEnabled={vibrationEnabled}
              notificationsEnabled={notificationsEnabled}
              notificationPermission={notificationPermission}
              onToggleVibration={() => setVibrationEnabled((value) => !value)}
              onEnableNotifications={enableNotifications}
            />
          </div>

          <BottomNavigation activeTab={activeTab} copy={copy} onChange={setActiveTab} />
          <div className={toast ? "toast show" : "toast"}>{toast}</div>
        </div>
      </section>
    </main>
  );
}

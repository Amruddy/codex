"use client";

import { Bell, BookOpen, CircleDot, Clock3, LocateFixed, MapPin, RefreshCw, RotateCcw, Settings, Shuffle } from "lucide-react";
import { cities, prayerOrder, translations, type CityKey, type Lang, type PrayerKey } from "../lib/site-data";
import { ringLength, type MethodKey, type PrayerTimesMap } from "../lib/prayer";

type Copy = (typeof translations)[keyof typeof translations];

type NextPrayerData = {
  key: PrayerKey;
  label: string;
  date: Date;
};

type PrayerSectionProps = {
  active: boolean;
  city: CityKey;
  lang: Lang;
  method: MethodKey;
  statusText: string;
  currentTime: string;
  countdown: string;
  prayerTimes: PrayerTimesMap;
  nextPrayer: NextPrayerData;
  isLoading: boolean;
  copy: Copy;
  onCityChange: (value: CityKey) => void;
  onMethodChange: (value: MethodKey) => void;
  weekSchedule: Array<{ date: Date; prayers: PrayerTimesMap }>;
};

type TasbihSectionProps = {
  active: boolean;
  count: number;
  ringColor: string;
  progress: number;
  activePhrase: string;
  copy: Copy;
  onIncrement: () => void;
  onReset: () => void;
  onChangePhrase: () => void;
};

type InspirationSectionProps = {
  active: boolean;
  copy: Copy;
  ayat: { arabic: string; translation: string; source: string };
  dua: { arabic: string; translation: string; source: string };
  onRefresh: () => void;
};

type SettingsSectionProps = {
  active: boolean;
  copy: Copy;
  vibrationEnabled: boolean;
  notificationsEnabled: boolean;
  notificationPermission: NotificationPermission | "unsupported";
  onToggleVibration: () => void;
  onEnableNotifications: () => void;
};

type DesktopSidebarProps = {
  copy: Copy;
  currentTime: string;
  nextPrayer: NextPrayerData;
};

type NavigationProps = {
  activeTab: "prayer" | "tasbih" | "inspiration" | "settings";
  copy: Copy;
  onChange: (value: "prayer" | "tasbih" | "inspiration" | "settings") => void;
};

export function DesktopSidebar(_props: DesktopSidebarProps) {
  return null;
}

export function PrayerSection({
  active,
  city,
  lang,
  method,
  statusText,
  currentTime,
  countdown,
  prayerTimes,
  nextPrayer,
  isLoading,
  copy,
  onCityChange,
  onMethodChange,
  weekSchedule,
}: PrayerSectionProps) {
  return (
    <section className={`page-panel ${active ? "active" : ""}`}>
      <div className="panel-top">
        <div className="location-box">
          <MapPin size={16} />
          <select value={city} onChange={(event) => onCityChange(event.target.value as CityKey)}>
            {cities.map((item) => (
              <option key={item.key} value={item.key}>
                {item.key === "auto" ? copy.cityAuto : item.label[lang]}
              </option>
            ))}
          </select>
        </div>

        {city === "auto" && <LocateFixed size={18} className="status-icon" />}
      </div>

      {city === "Grozny" && (
        <label className="method-box">
          <span>{copy.methodLabel}</span>
          <select value={method} onChange={(event) => onMethodChange(event.target.value as MethodKey)}>
            <option value="DUMChR">{copy.methodDum}</option>
            <option value="MWL">{copy.methodMwl}</option>
          </select>
        </label>
      )}

      <p className="status-line">{statusText}</p>

      <section className="hero-clock">
        <p>{copy.nextPrayer}</p>
        <h2>{nextPrayer.label}</h2>
        <div className="countdown">{countdown}</div>
        <span>
          {copy.currentTime}: {currentTime}
        </span>
      </section>

      <section className="section-card">
        <div className="section-header">
          <h3>{copy.scheduleTitle}</h3>
          {isLoading && <span className="loading-pill">{copy.loading}</span>}
        </div>

        <div className="schedule-list">
          {prayerOrder.map((key) => (
            <article
              key={key}
              className={`schedule-item ${nextPrayer.key === key ? "active" : ""} ${key === "Sunrise" ? "sunrise" : ""}`}
            >
              <span>{copy.prayerNames[key]}</span>
              <strong>{prayerTimes[key]}</strong>
            </article>
          ))}
        </div>
      </section>

      <section className="section-card">
        <div className="section-header">
          <h3>{copy.weekTitle}</h3>
        </div>

        <div className="week-grid">
          {weekSchedule.map((item) => (
            <article className="week-card" key={item.date.toISOString()}>
              <div className="week-card-head">
                <strong>{copy.weekDays[item.date.getDay()]}</strong>
                <span>{item.date.toLocaleDateString("ru-RU", { day: "2-digit", month: "2-digit" })}</span>
              </div>
              <div className="week-prayers">
                {prayerOrder.filter((key) => key !== "Sunrise").map((key) => (
                  <div key={key} className="week-prayer-row">
                    <span>{copy.prayerNames[key]}</span>
                    <strong>{item.prayers[key]}</strong>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </section>
  );
}

export function TasbihSection({
  active,
  count,
  ringColor,
  progress,
  activePhrase,
  copy,
  onIncrement,
  onReset,
  onChangePhrase,
}: TasbihSectionProps) {
  return (
    <section className={`page-panel ${active ? "active" : ""}`}>
      <section className="section-card full-height">
        <div className="section-header">
          <h3>{copy.tasbihTitle}</h3>
        </div>

        <p className="section-copy">{copy.tasbihHint}</p>
        <div className="phrase-chip">{activePhrase}</div>

        <button className="tasbih-button" onClick={onIncrement}>
          <svg className="progress-ring" viewBox="0 0 200 200" aria-hidden="true">
            <circle className="progress-track" strokeWidth="8" fill="transparent" r="80" cx="100" cy="100" />
            <circle
              className="progress-value"
              strokeWidth="12"
              strokeLinecap="round"
              fill="transparent"
              r="80"
              cx="100"
              cy="100"
              style={{
                stroke: ringColor,
                strokeDasharray: `${ringLength} ${ringLength}`,
                strokeDashoffset: ringLength - progress * ringLength,
              }}
            />
          </svg>
          <span key={count}>{count}</span>
        </button>

        <div className="tasbih-controls">
          <button className="icon-button" onClick={onReset} aria-label="Сбросить">
            <RotateCcw size={20} />
          </button>
          <button className="icon-button" onClick={onChangePhrase} aria-label="Сменить фразу">
            <Shuffle size={20} />
          </button>
        </div>
      </section>
    </section>
  );
}

export function InspirationSection({ active, copy, ayat, dua, onRefresh }: InspirationSectionProps) {
  return (
    <section className={`page-panel ${active ? "active" : ""}`}>
      <section className="section-card">
        <div className="section-header">
          <h3>{copy.inspirationTitle}</h3>
          <button className="icon-button ghost" onClick={onRefresh} aria-label="Обновить вдохновение">
            <RefreshCw size={18} />
          </button>
        </div>

        <article className="quote-card">
          <span className="badge">{copy.ayatBadge}</span>
          <p className="arabic-text">{ayat.arabic}</p>
          <p className="quote-text">{ayat.translation}</p>
          <footer>{ayat.source}</footer>
        </article>

        <article className="quote-card">
          <span className="badge">{copy.duaBadge}</span>
          <p className="arabic-text">{dua.arabic}</p>
          <p className="quote-text">{dua.translation}</p>
          <footer>{dua.source}</footer>
        </article>
      </section>
    </section>
  );
}

export function SettingsSection({
  active,
  copy,
  vibrationEnabled,
  notificationsEnabled,
  notificationPermission,
  onToggleVibration,
  onEnableNotifications,
}: SettingsSectionProps) {
  const notificationText =
    notificationPermission === "unsupported"
      ? copy.notificationsUnsupported
      : notificationPermission === "denied"
        ? copy.notificationsDenied
        : notificationsEnabled
          ? copy.notificationsReady
          : copy.notificationsLabel;

  return (
    <section className={`page-panel ${active ? "active" : ""}`}>
      <section className="section-card">
        <div className="section-header">
          <h3>{copy.settingsTitle}</h3>
        </div>

        <div className="settings-list">
          <article className="settings-item">
            <div>
              <strong>{copy.vibrationLabel}</strong>
            </div>
            <button className={vibrationEnabled ? "toggle active" : "toggle"} onClick={onToggleVibration} aria-label={copy.vibrationLabel}>
              <span />
            </button>
          </article>

          <article className="settings-item settings-item-column">
            <div className="settings-item-line">
              <strong>{copy.notificationsLabel}</strong>
              <button
                className="inline-action"
                onClick={onEnableNotifications}
                disabled={notificationPermission === "unsupported" || notificationPermission === "denied" || notificationsEnabled}
              >
                <Bell size={16} />
                <span>{copy.requestPermission}</span>
              </button>
            </div>
            <p>{notificationText}</p>
          </article>

          <article className="settings-note">
            <h4>{copy.installTitle}</h4>
            <p>{copy.installText}</p>
          </article>

          <article className="settings-note">
            <h4>{copy.offlineTitle}</h4>
            <p>{copy.offlineText}</p>
          </article>
        </div>
      </section>
    </section>
  );
}

export function BottomNavigation({ activeTab, copy, onChange }: NavigationProps) {
  return (
    <nav className="bottom-nav">
      <button className={activeTab === "prayer" ? "nav-item active" : "nav-item"} onClick={() => onChange("prayer")}>
        <Clock3 size={20} />
        <span>{copy.navPrayer}</span>
      </button>
      <button className={activeTab === "tasbih" ? "nav-item active" : "nav-item"} onClick={() => onChange("tasbih")}>
        <CircleDot size={20} />
        <span>{copy.navTasbih}</span>
      </button>
      <button className={activeTab === "inspiration" ? "nav-item active" : "nav-item"} onClick={() => onChange("inspiration")}>
        <BookOpen size={20} />
        <span>{copy.navKnowledge}</span>
      </button>
      <button className={activeTab === "settings" ? "nav-item active" : "nav-item"} onClick={() => onChange("settings")}>
        <Settings size={20} />
        <span>{copy.navSettings}</span>
      </button>
    </nav>
  );
}

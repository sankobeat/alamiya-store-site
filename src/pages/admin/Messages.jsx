import { useMemo, useState } from "react";
import { useLanguage } from "../../i18n/LanguageContext";
import { useStore } from "../../store/StoreContext";
import { StatusPill } from "../../components/ui";
import { useToast } from "../../components/Toast";
import {
  IconSearch,
  IconReply,
  IconTrash,
  IconCheck,
  IconMessage,
} from "../../components/Icons";

export default function AdminMessages() {
  const { t } = useLanguage();
  const { messages, setMessageStatus, replyToMessage, deleteMessage } = useStore();
  const toast = useToast();

  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("all");
  const [activeId, setActiveId] = useState(messages[0]?.id ?? null);
  const [reply, setReply] = useState("");

  const visible = useMemo(() => {
    let list = [...messages];
    if (filter !== "all") list = list.filter((m) => m.status === filter);
    if (q.trim()) {
      const term = q.trim().toLowerCase();
      list = list.filter((m) =>
        [m.name, m.subject, m.message, m.phone]
          .filter(Boolean)
          .some((v) => v.toLowerCase().includes(term))
      );
    }
    return list;
  }, [messages, filter, q]);

  const active = messages.find((m) => m.id === activeId) ?? visible[0] ?? null;

  const open = (m) => {
    setActiveId(m.id);
    if (m.status === "unread") setMessageStatus(m.id, "read");
  };

  const send = (e) => {
    e.preventDefault();
    if (!reply.trim() || !active) return;
    replyToMessage(active.id, reply.trim());
    setReply("");
    toast.success(t.admin.toastReplied);
  };

  const remove = (m) => {
    if (window.confirm(t.admin.confirmDelete)) {
      deleteMessage(m.id);
      if (activeId === m.id) setActiveId(null);
      toast.success(t.admin.toastMsgDeleted);
    }
  };

  const toggleRead = (m) => {
    const next = m.status === "unread" ? "read" : "unread";
    setMessageStatus(m.id, next);
    toast.info(next === "read" ? t.admin.toastMsgRead : t.admin.toastMsgUnread);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">{t.admin.messages}</h1>
        <p className="mt-1 text-sm text-slate-500">
          {messages.length} {t.admin.statMessages}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative min-w-[220px] flex-1">
          <IconSearch className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t.admin.searchMessages}
            className="field ps-9 py-2.5"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {["all", "unread", "read", "replied"].map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={
                "chip " +
                (filter === f
                  ? "border-brand-700 bg-brand-700 text-white"
                  : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50")
              }
            >
              {f === "all" ? t.common.all : t.admin[f]}
            </button>
          ))}
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="card p-10 text-center">
          <IconMessage className="mx-auto h-10 w-10 text-slate-300" />
          <p className="mt-4 text-sm text-slate-400">{t.admin.emptyMessages}</p>
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-[340px_1fr]">
          {/* list */}
          <ul className="m-0 list-none space-y-2.5 p-0">
            {visible.map((m) => (
              <li key={m.id}>
                <button
                  type="button"
                  onClick={() => open(m)}
                  className={
                    "w-full rounded-xl border p-4 text-start transition-colors " +
                    (active && active.id === m.id
                      ? "border-brand-300 bg-brand-50"
                      : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50")
                  }
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-sm font-bold text-slate-900">{m.name}</span>
                    <StatusPill status={m.status} label={t.admin[m.status]} />
                  </div>
                  <p className="mt-1 line-clamp-1 text-xs font-bold text-brand-700">
                    {m.subject}
                  </p>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-400">{m.message}</p>
                  <p className="mt-2 text-[0.68rem] text-slate-300">{m.date}</p>
                </button>
              </li>
            ))}
          </ul>

          {/* detail */}
          {active && (
            <div className="space-y-5">
              <div className="card p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">{active.subject}</h2>
                    <p className="mt-1 text-sm text-slate-500">
                      {active.name} — <span dir="ltr">{active.phone}</span>
                    </p>
                    <p className="mt-1 text-xs text-slate-400">{active.date}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleRead(active)}
                      className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-slate-500 hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
                      title={active.status === "unread" ? t.admin.markRead : t.admin.markUnread}
                      aria-label={active.status === "unread" ? t.admin.markRead : t.admin.markUnread}
                    >
                      <IconCheck className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => remove(active)}
                      className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-slate-500 hover:border-red-300 hover:bg-red-50 hover:text-red-600"
                      aria-label={t.admin.delete}
                      title={t.admin.delete}
                    >
                      <IconTrash className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <p className="mt-5 whitespace-pre-wrap rounded-xl border border-slate-100 bg-slate-50 p-4 text-sm leading-relaxed text-slate-700">
                  {active.message}
                </p>

                {(active.replies || []).length > 0 && (
                  <div className="mt-5 space-y-3">
                    <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
                      {t.admin.replied}
                    </p>
                    {active.replies.map((r, i) => (
                      <div
                        key={i}
                        className="rounded-xl border border-brand-200 bg-brand-50 p-4"
                      >
                        <p className="whitespace-pre-wrap text-sm text-slate-700">{r.text}</p>
                        <p className="mt-2 text-[0.68rem] text-slate-400">{r.date}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* reply box */}
              <form onSubmit={send} className="card p-6">
                <label
                  htmlFor="reply"
                  className="mb-2 block text-sm font-bold text-slate-700"
                >
                  {t.admin.replyTo} {active.name}
                </label>
                <textarea
                  id="reply"
                  rows={4}
                  value={reply}
                  onChange={(e) => setReply(e.target.value)}
                  placeholder={t.contact.placeholders.message}
                  className="field resize-y"
                />
                <button
                  type="submit"
                  disabled={!reply.trim()}
                  className="btn-primary mt-4 disabled:cursor-not-allowed disabled:bg-slate-300"
                >
                  <IconReply className="h-4 w-4" />
                  {t.admin.reply}
                </button>
              </form>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
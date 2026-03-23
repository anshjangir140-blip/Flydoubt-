import { useListOpenaiConversations, useDeleteOpenaiConversation } from '@workspace/api-client-react';
import { Link, useLocation } from 'wouter';
import { formatDistanceToNow } from 'date-fns';
import {
  MessageSquare, Trash2, Loader2, BrainCircuit,
  MoreHorizontal, LogIn, UserPlus, Info, ShieldCheck, Mail, X,
  PenSquare, Keyboard, BookOpen, Flame, Moon, FileText, Trophy, Clock
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useQueryClient } from '@tanstack/react-query';
import { getListOpenaiConversationsQueryKey } from '@workspace/api-client-react';
import { useState, useRef, useEffect } from 'react';

type AuthMode = 'login' | 'signup' | null;

function AuthModal({ mode, onClose, onSwitch }: { mode: AuthMode; onClose: () => void; onSwitch: () => void }) {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const isLogin = mode === 'login';
  if (!mode) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-card border border-border rounded-2xl w-full max-w-sm mx-4 p-7 shadow-2xl">
        <button onClick={onClose} className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors">
          <X className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-3 mb-7">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/20">
            <BrainCircuit className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-bold">{isLogin ? 'Welcome back' : 'Join Flydoubt'}</h2>
            <p className="text-xs text-muted-foreground">{isLogin ? 'Sign in to save your progress' : 'Free forever for students'}</p>
          </div>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); onClose(); }} className="space-y-4">
          {!isLogin && (
            <div>
              <label className="block text-sm font-medium mb-1.5">Full Name</label>
              <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Rahul Sharma"
                className="w-full px-4 py-2.5 rounded-xl bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all text-sm" />
            </div>
          )}
          <div>
            <label className="block text-sm font-medium mb-1.5">Email</label>
            <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@example.com"
              className="w-full px-4 py-2.5 rounded-xl bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Password</label>
            <input type="password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="••••••••"
              className="w-full px-4 py-2.5 rounded-xl bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all text-sm" />
          </div>
          <button type="submit" className="w-full py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity text-sm">
            {isLogin ? 'Sign In' : 'Create Account'}
          </button>
        </form>
        <p className="text-center text-xs text-muted-foreground mt-5">
          {isLogin ? "Don't have an account? " : 'Already have an account? '}
          <button onClick={onSwitch} className="text-primary hover:underline font-semibold">
            {isLogin ? 'Sign Up' : 'Sign In'}
          </button>
        </p>
      </div>
    </div>
  );
}

function ShortcutsModal({ onClose }: { onClose: () => void }) {
  const shortcuts = [
    { keys: ['Ctrl', 'Enter'], label: 'Send message' },
    { keys: ['Ctrl', 'N'], label: 'New chat' },
    { keys: ['Ctrl', '/'], label: 'Focus input' },
    { keys: ['Esc'], label: 'Cancel streaming' },
  ];
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-card border border-border rounded-2xl w-full max-w-sm mx-4 p-6 shadow-2xl">
        <button onClick={onClose} className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"><X className="w-5 h-5" /></button>
        <h2 className="text-lg font-bold mb-5 flex items-center gap-2"><Keyboard className="w-5 h-5 text-primary" /> Keyboard Shortcuts</h2>
        <div className="space-y-3">
          {shortcuts.map((s) => (
            <div key={s.label} className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">{s.label}</span>
              <div className="flex gap-1">{s.keys.map((k) => <kbd key={k} className="px-2 py-1 text-xs font-mono bg-secondary border border-border rounded-lg">{k}</kbd>)}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function TopMenu({ onNewChat }: { onNewChat: () => void }) {
  const [open, setOpen] = useState(false);
  const [authMode, setAuthMode] = useState<AuthMode>(null);
  const [showShortcuts, setShowShortcuts] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const queryClient = useQueryClient();
  const deleteMutation = useDeleteOpenaiConversation();
  const { data: conversations, isLoading } = useListOpenaiConversations();
  const [location, setLocation] = useLocation();

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setOpen(false);
    }
    if (open) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open]);

  const close = () => setOpen(false);
  const openAuth = (mode: AuthMode) => { close(); setAuthMode(mode); };

  const handleDelete = async (e: React.MouseEvent, id: number) => {
    e.preventDefault();
    e.stopPropagation();
    if (confirm('Delete this conversation?')) {
      await deleteMutation.mutateAsync({ id });
      queryClient.invalidateQueries({ queryKey: getListOpenaiConversationsQueryKey() });
      if (location === `/c/${id}`) setLocation('/');
    }
  };

  const handleClearAll = async () => {
    close();
    if (!conversations?.length) return;
    if (!confirm(`Delete all ${conversations.length} conversation(s)?`)) return;
    for (const c of conversations) await deleteMutation.mutateAsync({ id: c.id });
    queryClient.invalidateQueries({ queryKey: getListOpenaiConversationsQueryKey() });
    setLocation('/');
  };

  const Divider = () => <div className="border-t border-white/8 my-1 mx-2" />;

  const SectionLabel = ({ label }: { label: string }) => (
    <div className="px-4 pt-2 pb-1 text-[10px] font-bold uppercase tracking-widest text-white/30">{label}</div>
  );

  type MenuItemProps = {
    icon: React.ReactNode;
    label: string;
    onClick?: () => void;
    danger?: boolean;
    href?: string;
    right?: React.ReactNode;
  };

  const MenuItem = ({ icon, label, onClick, danger = false, href, right }: MenuItemProps) => {
    const cls = cn(
      "w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors text-left rounded-lg",
      danger
        ? "hover:bg-red-500/10 text-red-400"
        : "hover:bg-white/6 text-white/75 hover:text-white"
    );
    const inner = (
      <>
        <span className={cn("shrink-0", danger ? "text-red-400" : "text-primary/70")}>{icon}</span>
        <span className="flex-1">{label}</span>
        {right && <span className="text-white/30 text-xs">{right}</span>}
      </>
    );
    if (href) return <Link href={href}><button onClick={onClick} className={cls}>{inner}</button></Link>;
    return <button onClick={onClick} className={cls}>{inner}</button>;
  };

  return (
    <>
      <div ref={menuRef} className="relative">
        <button
          onClick={() => setOpen((v) => !v)}
          className={cn(
            "w-8 h-8 flex items-center justify-center rounded-lg transition-all",
            open ? "bg-white/12 text-white" : "text-white/40 hover:text-white hover:bg-white/8"
          )}
          title="Menu"
        >
          <MoreHorizontal className="w-5 h-5" />
        </button>

        {open && (
          <div
            className="absolute top-10 left-0 z-50 py-2 rounded-xl shadow-2xl border border-white/8 min-w-[240px]"
            style={{ background: 'hsl(224, 50%, 7%)' }}
          >
            {/* New Chat */}
            <SectionLabel label="Actions" />
            <MenuItem icon={<PenSquare className="w-4 h-4" />} label="New Chat" onClick={() => { close(); onNewChat(); }} />

            <Divider />

            {/* History */}
            <SectionLabel label="Recent Chats" />
            <div className="max-h-52 overflow-y-auto px-2">
              {isLoading ? (
                <div className="flex justify-center py-4">
                  <Loader2 className="w-4 h-4 animate-spin text-white/30" />
                </div>
              ) : !conversations?.length ? (
                <p className="text-center text-xs text-white/30 py-4 px-2">No chats yet. Start asking!</p>
              ) : (
                conversations.map((chat) => {
                  const isActive = location === `/c/${chat.id}`;
                  return (
                    <Link key={chat.id} href={`/c/${chat.id}`}>
                      <div
                        onClick={close}
                        className={cn(
                          "group flex items-center gap-2.5 px-3 py-2.5 rounded-xl cursor-pointer transition-all",
                          isActive ? "bg-white/10 text-white" : "hover:bg-white/6 text-white/55 hover:text-white"
                        )}
                      >
                        <MessageSquare className={cn("w-3.5 h-3.5 shrink-0", isActive ? "text-primary" : "text-white/25")} />
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium truncate">{chat.title || 'New Conversation'}</div>
                          <div className="text-[10px] opacity-40 mt-0.5">{formatDistanceToNow(new Date(chat.createdAt), { addSuffix: true })}</div>
                        </div>
                        <button
                          onClick={(e) => handleDelete(e, chat.id)}
                          className="opacity-0 group-hover:opacity-100 p-1 hover:text-red-400 transition-all shrink-0 rounded"
                          title="Delete"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </Link>
                  );
                })
              )}
            </div>

            <Divider />

            {/* Account */}
            <SectionLabel label="Account" />
            <MenuItem icon={<LogIn className="w-4 h-4" />} label="Log In" onClick={() => openAuth('login')} />
            <MenuItem icon={<UserPlus className="w-4 h-4" />} label="Sign Up" onClick={() => openAuth('signup')} />

            <Divider />

            {/* Study Resources */}
            <SectionLabel label="Study Resources" />
            <MenuItem icon={<FileText className="w-4 h-4" />} label="NEET Important Questions" href="/about" onClick={close} />
            <MenuItem icon={<FileText className="w-4 h-4" />} label="JEE Important Questions" href="/about" onClick={close} />
            <MenuItem icon={<Clock className="w-4 h-4" />} label="Previous Year Questions" href="/about" onClick={close} />
            <MenuItem icon={<Trophy className="w-4 h-4" />} label="NEET Crash Course" href="/about" onClick={close} />
            <MenuItem icon={<BookOpen className="w-4 h-4" />} label="JEE Study Tips" href="/about" onClick={close} />

            <Divider />

            {/* App */}
            <SectionLabel label="App" />
            <MenuItem icon={<Keyboard className="w-4 h-4" />} label="Keyboard Shortcuts" onClick={() => { close(); setShowShortcuts(true); }} />
            <MenuItem icon={<Moon className="w-4 h-4" />} label="Dark Mode" right="Active" onClick={close} />

            <Divider />

            {/* Company */}
            <SectionLabel label="Company" />
            <MenuItem icon={<Info className="w-4 h-4" />} label="About Us" href="/about" onClick={close} />
            <MenuItem icon={<ShieldCheck className="w-4 h-4" />} label="Privacy Policy" href="/privacy" onClick={close} />
            <MenuItem icon={<Mail className="w-4 h-4" />} label="Contact" href="/contact" onClick={close} />

            <Divider />
            <MenuItem icon={<Trash2 className="w-4 h-4" />} label="Clear All Chats" onClick={handleClearAll} danger />
          </div>
        )}
      </div>

      <AuthModal mode={authMode} onClose={() => setAuthMode(null)} onSwitch={() => setAuthMode(authMode === 'login' ? 'signup' : 'login')} />
      {showShortcuts && <ShortcutsModal onClose={() => setShowShortcuts(false)} />}
    </>
  );
}

export function Sidebar() {
  const [, setLocation] = useLocation();
  return (
    <div
      className="w-56 flex-shrink-0 border-r border-white/5 hidden md:flex flex-col h-full z-20"
      style={{ background: 'hsl(224, 70%, 4%)' }}
    >
      <div className="flex items-center justify-between px-3 py-4">
        <Link href="/" className="flex items-center gap-2.5 px-1 py-1 rounded-lg hover:bg-white/5 transition-colors">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-primary to-accent flex items-center justify-center shadow-md shadow-primary/20">
            <BrainCircuit className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-base tracking-tight text-white/90">Flydoubt</span>
        </Link>
        <TopMenu onNewChat={() => setLocation('/')} />
      </div>
    </div>
  );
}

export function MobileHeader() {
  const [, setLocation] = useLocation();
  return (
    <div
      className="flex md:hidden items-center justify-between px-4 py-3 border-b border-white/5 flex-shrink-0 z-20"
      style={{ background: 'hsl(224, 70%, 4%)' }}
    >
      <Link href="/" className="flex items-center gap-2.5">
        <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-primary to-accent flex items-center justify-center shadow-md shadow-primary/20">
          <BrainCircuit className="w-4 h-4 text-white" />
        </div>
        <span className="font-bold text-base tracking-tight text-white/90">Flydoubt</span>
      </Link>
      <TopMenu onNewChat={() => setLocation('/')} />
    </div>
  );
}

import { useState, useEffect, useCallback, FormEvent } from 'react';
import {
  Lock,
  KeyRound,
  FileSpreadsheet,
  Download,
  ShieldCheck,
  AlertCircle,
  ExternalLink,
  Clock,
  RefreshCw,
  LogOut,
  Trash2,
  UserPlus,
  Loader2,
} from 'lucide-react';
import {
  fetchJoinApplicationsFromCloud,
  updateJoinApplicationStatus,
  deleteJoinApplication,
  exportJoinSubmissionsToCSV,
  JoinSubmission,
} from '../services/joinSheetService';
import {
  listAdminCoordinators,
  addAdminCoordinator,
  removeAdminCoordinator,
  AdminCoordinatorRecord,
} from '../services/clubDatabaseService';
import { useAuth } from '../context/AuthContext';
import { useClubData } from '../context/ClubDataContext';
import type { JoinApplicationStatus } from '../utils/cloudValidation';
import UploadUpcomingEventModal from './UploadUpcomingEventModal';

export default function MemberAdminDrawer() {
  const {
    user,
    isAdmin,
    isPrimaryAdmin,
    isCheckingRole,
    authError,
    signInWithGoogle,
    signOutUser,
  } = useAuth();
  const { pushSheetToCloud, cloudMeta } = useClubData();

  const [isOpen, setIsOpen] = useState(false);
  const [submissions, setSubmissions] = useState<JoinSubmission[]>([]);
  const [loadingSubs, setLoadingSubs] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [syncMessage, setSyncMessage] = useState('');
  const [isSyncingSheet, setIsSyncingSheet] = useState(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const [showCoordinators, setShowCoordinators] = useState(false);
  const [coordinators, setCoordinators] = useState<AdminCoordinatorRecord[]>([]);
  const [newCoordUid, setNewCoordUid] = useState('');
  const [newCoordEmail, setNewCoordEmail] = useState('');
  const [coordError, setCoordError] = useState('');

  const loadSubmissions = useCallback(async () => {
    if (!isAdmin) return;
    setLoadingSubs(true);
    setErrorMsg('');
    try {
      const items = await fetchJoinApplicationsFromCloud();
      setSubmissions(items);
    } catch {
      setErrorMsg('Unable to load membership applications right now.');
    } finally {
      setLoadingSubs(false);
    }
  }, [isAdmin]);

  const loadCoordinators = useCallback(async () => {
    if (!isPrimaryAdmin) return;
    try {
      const items = await listAdminCoordinators();
      setCoordinators(items);
    } catch {
      setCoordError('Unable to load coordinators list.');
    }
  }, [isPrimaryAdmin]);

  useEffect(() => {
    if (isOpen && isAdmin) {
      void loadSubmissions();
    }
  }, [isOpen, isAdmin, loadSubmissions]);

  useEffect(() => {
    if (isOpen && isPrimaryAdmin && showCoordinators) {
      void loadCoordinators();
    }
  }, [isOpen, isPrimaryAdmin, showCoordinators, loadCoordinators]);

  const handleSyncSheet = async () => {
    if (!user || !isAdmin) return;
    setIsSyncingSheet(true);
    setErrorMsg('');
    setSyncMessage('');
    try {
      const res = await pushSheetToCloud(user.uid);
      setSyncMessage(
        `Synced ${res.boardCount} members, ${res.eventCount} events, and ${res.scrapbookCount} scrapbooks to all devices.`
      );
    } catch {
      setErrorMsg('Could not sync Google Sheet data to the database. Please try again.');
    } finally {
      setIsSyncingSheet(false);
    }
  };

  const handleStatusChange = async (id: string, status: JoinApplicationStatus) => {
    setErrorMsg('');
    try {
      await updateJoinApplicationStatus(id, status);
      setSubmissions((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status } : item))
      );
    } catch {
      setErrorMsg('Unable to update application status.');
    }
  };

  const handleDeleteSub = async (id: string) => {
    setErrorMsg('');
    try {
      await deleteJoinApplication(id);
      setSubmissions((prev) => prev.filter((item) => item.id !== id));
      setConfirmDeleteId(null);
    } catch {
      setErrorMsg('Unable to delete application.');
    }
  };

  const handleAddCoordinator = async (e: FormEvent) => {
    e.preventDefault();
    if (!user || !isPrimaryAdmin) return;
    setCoordError('');
    try {
      await addAdminCoordinator(newCoordUid, newCoordEmail || undefined, user.uid);
      setNewCoordUid('');
      setNewCoordEmail('');
      await loadCoordinators();
    } catch (err) {
      setCoordError(err instanceof Error ? err.message : 'Unable to add coordinator.');
    }
  };

  const handleRemoveCoordinator = async (uid: string) => {
    setCoordError('');
    try {
      await removeAdminCoordinator(uid);
      setCoordinators((prev) => prev.filter((c) => c.uid !== uid));
    } catch {
      setCoordError('Unable to remove coordinator.');
    }
  };

  return (
    <>
      <div className="pt-4 border-t border-slate-200">
        {!isOpen ? (
          <div className="text-center">
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="text-xs font-medium text-slate-500 hover:text-[#002855] inline-flex items-center gap-1.5 transition-colors cursor-pointer py-1 px-2"
            >
              <Lock className="w-3 h-3" />
              <span>Coordinator Portal</span>
            </button>
          </div>
        ) : (
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <span className="text-xs font-semibold text-slate-900 inline-flex items-center gap-1.5">
                <KeyRound className="w-3.5 h-3.5 text-[#002855]" />
                <span>Coordinator Portal</span>
              </span>
              <div className="flex items-center gap-3">
                {user && (
                  <button
                    type="button"
                    onClick={() => void signOutUser()}
                    className="text-xs text-slate-500 hover:text-slate-900 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <LogOut className="w-3 h-3" />
                    <span>Sign out</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="text-xs text-slate-500 hover:text-slate-900 cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>

            {!user ? (
              <div className="space-y-2.5 text-center py-1">
                <p className="text-xs text-slate-600">
                  Sign in with an authorized Google account to manage event timers, sync the club database, and review applications.
                </p>
                {authError && (
                  <p className="text-xs text-rose-600 inline-flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{authError}</span>
                  </p>
                )}
                <button
                  type="button"
                  onClick={() => void signInWithGoogle()}
                  className="w-full py-2 bg-[#002855] hover:bg-[#001d3d] text-white text-xs font-medium rounded-md transition-colors cursor-pointer"
                >
                  Sign in with Google
                </button>
              </div>
            ) : isCheckingRole ? (
              <div className="py-4 text-center">
                <Loader2 className="w-4 h-4 animate-spin text-[#002855] mx-auto" />
              </div>
            ) : !isAdmin ? (
              <div className="space-y-2 text-xs text-slate-600">
                <p>
                  Signed in as <strong>{user.email}</strong> (not yet authorized). Share your UID with the club admin to get coordinator access:
                </p>
                <p className="font-mono-code bg-white border border-slate-200 rounded px-2.5 py-1.5 text-[11px] break-all select-all">
                  {user.uid}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-emerald-700 font-semibold inline-flex items-center gap-1 truncate pr-2">
                    <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{user.email}</span>
                  </span>
                  <span className="text-slate-500 tabular-nums shrink-0">
                    {submissions.length} synced
                  </span>
                </div>

                {errorMsg && (
                  <p className="text-xs text-rose-600 inline-flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errorMsg}</span>
                  </p>
                )}

                {syncMessage && (
                  <p className="text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 rounded px-2.5 py-1.5">
                    {syncMessage}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setIsUploadModalOpen(true)}
                    className="bg-white hover:bg-slate-100 border border-slate-300 text-[#002855] py-2 px-3 rounded-md text-xs font-semibold transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Clock className="w-3.5 h-3.5" />
                    <span>Update Event Timer</span>
                  </button>

                  <button
                    type="button"
                    disabled={isSyncingSheet}
                    onClick={() => void handleSyncSheet()}
                    className="bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 py-2 px-3 rounded-md text-xs font-semibold transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isSyncingSheet ? 'animate-spin' : ''}`} />
                    <span>{isSyncingSheet ? 'Syncing...' : 'Sync Sheet to All'}</span>
                  </button>
                </div>

                {cloudMeta?.lastSyncedAt && (
                  <p className="text-[11px] text-slate-500">
                    Last database sync: {cloudMeta.lastSyncedAt.toLocaleString()}
                  </p>
                )}

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => exportJoinSubmissionsToCSV(submissions)}
                    disabled={submissions.length === 0}
                    className="flex-1 bg-white hover:bg-slate-100 disabled:opacity-40 text-slate-800 py-2 px-3 rounded-md text-xs font-medium transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer border border-slate-300"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Export CSV</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void loadSubmissions()}
                    disabled={loadingSubs}
                    className="bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 py-2 px-2.5 rounded-md text-xs cursor-pointer"
                    title="Refresh applications"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${loadingSubs ? 'animate-spin' : ''}`} />
                  </button>
                  <a
                    href="https://docs.google.com/spreadsheets/d/1TiGeJYL7T1AIp8QEYDecUZji01Tg5E3Na_vXjd2jXwA/edit?gid=0#gid=0"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-[#002855] hover:bg-[#001d3d] text-white py-2 px-3 rounded-md text-xs font-medium transition-colors inline-flex items-center justify-center gap-1.5"
                  >
                    <FileSpreadsheet className="w-3.5 h-3.5" />
                    <span>Open Sheet</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                {loadingSubs ? (
                  <div className="py-3 text-center">
                    <Loader2 className="w-4 h-4 animate-spin text-[#002855] mx-auto" />
                  </div>
                ) : submissions.length > 0 ? (
                  <div className="max-h-44 overflow-y-auto divide-y divide-slate-200 border border-slate-200 rounded-md bg-white text-xs">
                    {submissions.slice(0, 25).map((sub) => (
                      <div key={sub.id} className="p-2.5 space-y-1">
                        <div className="flex items-center justify-between gap-2 font-semibold text-slate-900">
                          <span className="truncate">{sub.name}</span>
                          <span className="text-[11px] text-[#002855] shrink-0">{sub.year}</span>
                        </div>
                        <div className="text-slate-500 truncate">{sub.department}</div>
                        <div className="flex justify-between text-[11px] text-slate-500">
                          <span className="truncate pr-2">{sub.personalEmail}</span>
                          <span className="font-mono-code tabular-nums text-slate-700 shrink-0">
                            {sub.contactNo}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-2 pt-1">
                          <select
                            aria-label={`Status for ${sub.name}`}
                            value={sub.status}
                            onChange={(e) =>
                              void handleStatusChange(sub.id, e.target.value as JoinApplicationStatus)
                            }
                            className="text-[11px] border border-slate-200 rounded px-1.5 py-0.5 bg-slate-50 text-slate-700 cursor-pointer"
                          >
                            <option value="pending">Pending</option>
                            <option value="reviewed">Reviewed</option>
                            <option value="contacted">Contacted</option>
                          </select>
                          {confirmDeleteId === sub.id ? (
                            <button
                              type="button"
                              onClick={() => void handleDeleteSub(sub.id)}
                              className="text-[11px] px-2 py-0.5 rounded bg-rose-600 text-white cursor-pointer"
                            >
                              Confirm
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(sub.id)}
                              className="text-slate-400 hover:text-rose-600 p-0.5 cursor-pointer"
                              aria-label={`Delete application from ${sub.name}`}
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-500 text-center py-1">
                    No applications submitted yet.
                  </p>
                )}

                {isPrimaryAdmin && (
                  <div className="pt-2 border-t border-slate-200 space-y-2">
                    <button
                      type="button"
                      onClick={() => setShowCoordinators((prev) => !prev)}
                      className="text-xs font-medium text-[#002855] hover:underline inline-flex items-center gap-1 cursor-pointer"
                    >
                      <UserPlus className="w-3.5 h-3.5" />
                      <span>{showCoordinators ? 'Hide Coordinators' : 'Manage Coordinators'}</span>
                    </button>

                    {showCoordinators && (
                      <div className="space-y-2 bg-white border border-slate-200 rounded-md p-2.5 text-xs">
                        <form onSubmit={(e) => void handleAddCoordinator(e)} className="space-y-1.5">
                          <input
                            type="text"
                            required
                            value={newCoordUid}
                            onChange={(e) => setNewCoordUid(e.target.value)}
                            placeholder="Coordinator Google UID"
                            className="w-full px-2.5 py-1.5 border border-slate-300 rounded text-xs"
                          />
                          <div className="flex gap-1.5">
                            <input
                              type="email"
                              value={newCoordEmail}
                              onChange={(e) => setNewCoordEmail(e.target.value)}
                              placeholder="Email (optional)"
                              className="flex-1 min-w-0 px-2.5 py-1.5 border border-slate-300 rounded text-xs"
                            />
                            <button
                              type="submit"
                              className="px-3 py-1.5 bg-[#002855] text-white rounded font-medium cursor-pointer"
                            >
                              Add
                            </button>
                          </div>
                        </form>
                        {coordError && <p className="text-rose-600 text-[11px]">{coordError}</p>}
                        {coordinators.length > 0 && (
                          <div className="divide-y divide-slate-100 max-h-28 overflow-y-auto">
                            {coordinators.map((c) => (
                              <div
                                key={c.uid}
                                className="py-1.5 flex items-center justify-between gap-2"
                              >
                                <span className="truncate text-[11px] text-slate-700">
                                  {c.email || c.uid}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => void handleRemoveCoordinator(c.uid)}
                                  className="text-rose-600 text-[11px] hover:underline cursor-pointer shrink-0"
                                >
                                  Remove
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      <UploadUpcomingEventModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
      />
    </>
  );
}

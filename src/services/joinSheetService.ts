import {
  collection,
  doc,
  getDocs,
  query,
  orderBy,
  limit,
  setDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import {
  JoinApplicationStatus,
  validateJoinApplicationInput,
  isValidDocId,
} from '../utils/cloudValidation';

export interface JoinSubmission {
  id: string;
  name: string;
  department: string;
  year: string;
  personalEmail: string;
  contactNo: string;
  timestamp: string;
  status: JoinApplicationStatus;
  syncedToGoogleSheet?: boolean;
  createdAt?: Date;
}

const JOIN_COLLECTION = 'joinApplications';

// Optional Google Apps Script Web App URL for mirroring entries into Google Sheets
export const DEFAULT_GOOGLE_SHEET_WEBHOOK =
  'https://script.google.com/macros/s/AKfycbxq9WzXEd1XqTM7P8dijkErxmqsGap7XhItSdCAq6Di_FawDcOOxBHKJeXtxA8wDCGxTg/exec';

function toDate(val: unknown): Date | undefined {
  if (val instanceof Timestamp) return val.toDate();
  return undefined;
}

/**
 * Submits a student membership application to Firestore (synced for all verified coordinators)
 * and mirrors to the club's Google Sheet webhook in the background.
 */
export async function submitJoinDetailsToGoogleSheet(data: {
  name: string;
  department: string;
  year: string;
  personalEmail: string;
  contactNo: string;
}): Promise<{
  success: boolean;
  submission?: JoinSubmission;
  synced: boolean;
  message: string;
  errors?: Record<string, string>;
}> {
  const validation = validateJoinApplicationInput(data);
  if (!validation.valid || !validation.sanitized) {
    return {
      success: false,
      synced: false,
      message: 'Please correct the highlighted fields.',
      errors: validation.errors,
    };
  }

  const sanitized = validation.sanitized;
  const id = `join_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  const timestamp = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

  const docPath = `${JOIN_COLLECTION}/${id}`;
  try {
    await setDoc(doc(db, JOIN_COLLECTION, id), {
      id,
      name: sanitized.name,
      department: sanitized.department,
      year: sanitized.year,
      personalEmail: sanitized.personalEmail,
      contactNo: sanitized.contactNo,
      status: 'pending',
      timestamp,
      syncedToGoogleSheet: false,
      createdAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, docPath);
  }

  // Mirror to Google Sheet webhook best-effort (never blocks or breaks Firestore persistence)
  let mirroredToSheet = false;
  if (DEFAULT_GOOGLE_SHEET_WEBHOOK) {
    try {
      await fetch(DEFAULT_GOOGLE_SHEET_WEBHOOK, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: sanitized.name,
          department: sanitized.department,
          year: sanitized.year,
          personalEmail: sanitized.personalEmail,
          contactNo: sanitized.contactNo,
          submittedAt: timestamp,
          sheetName: 'Join_Applications',
        }),
      });
      mirroredToSheet = true;
    } catch (err) {
      console.warn('Google Sheet mirror skipped (saved in cloud database):', err);
    }
  }

  const submission: JoinSubmission = {
    id,
    name: sanitized.name,
    department: sanitized.department,
    year: sanitized.year,
    personalEmail: sanitized.personalEmail,
    contactNo: sanitized.contactNo,
    timestamp,
    status: 'pending',
    syncedToGoogleSheet: mirroredToSheet,
  };

  return {
    success: true,
    submission,
    synced: true,
    message: 'Application saved to the club database and synced with coordinators.',
  };
}

/**
 * Admin-only: retrieves all synced membership applications from Firestore.
 */
export async function fetchJoinApplicationsFromCloud(): Promise<JoinSubmission[]> {
  try {
    const q = query(
      collection(db, JOIN_COLLECTION),
      orderBy('createdAt', 'desc'),
      limit(100)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data() as Record<string, unknown>;
      const statusRaw = data.status;
      const status: JoinApplicationStatus =
        statusRaw === 'reviewed' || statusRaw === 'contacted' ? statusRaw : 'pending';
      return {
        id: d.id,
        name: typeof data.name === 'string' ? data.name : '',
        department: typeof data.department === 'string' ? data.department : '',
        year: typeof data.year === 'string' ? data.year : '',
        personalEmail: typeof data.personalEmail === 'string' ? data.personalEmail : '',
        contactNo: typeof data.contactNo === 'string' ? data.contactNo : '',
        timestamp: typeof data.timestamp === 'string' ? data.timestamp : '',
        status,
        syncedToGoogleSheet: Boolean(data.syncedToGoogleSheet),
        createdAt: toDate(data.createdAt),
      };
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, JOIN_COLLECTION);
  }
}

/**
 * Admin-only: updates application review status in Firestore.
 */
export async function updateJoinApplicationStatus(
  applicationId: string,
  status: JoinApplicationStatus
): Promise<void> {
  if (!isValidDocId(applicationId)) return;
  try {
    await updateDoc(doc(db, JOIN_COLLECTION, applicationId), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `${JOIN_COLLECTION}/${applicationId}`);
  }
}

/**
 * Admin-only: deletes a membership application from Firestore.
 */
export async function deleteJoinApplication(applicationId: string): Promise<void> {
  if (!isValidDocId(applicationId)) return;
  try {
    await deleteDoc(doc(db, JOIN_COLLECTION, applicationId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `${JOIN_COLLECTION}/${applicationId}`);
  }
}

/**
 * Exports the provided live cloud submissions array as a CSV file.
 */
export function exportJoinSubmissionsToCSV(submissions: JoinSubmission[]): void {
  if (!submissions || submissions.length === 0) return;

  const headers = [
    'S.No',
    'Name',
    'Department',
    'Year',
    'Personal Mail ID',
    'Contact No',
    'Status',
    'Submitted Date & Time',
  ];
  const rows = submissions.map((item, idx) => [
    idx + 1,
    `"${item.name.replace(/"/g, '""')}"`,
    `"${item.department.replace(/"/g, '""')}"`,
    `"${item.year.replace(/"/g, '""')}"`,
    `"${item.personalEmail.replace(/"/g, '""')}"`,
    `"${item.contactNo.replace(/"/g, '""')}"`,
    `"${item.status}"`,
    `"${item.timestamp.replace(/"/g, '""')}"`,
  ]);

  const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute(
    'download',
    `Rotaract_SNSCT_Join_Applications_${new Date().toISOString().slice(0, 10)}.csv`
  );
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

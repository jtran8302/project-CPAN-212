import { promises as fs } from 'fs';
import { PATHS } from '../config.js';

// format: [timestamp] userId | workOrderId | OLD_STATUS -> NEW_STATUS
export const logAudit = async ({ userId, workOrderId, oldStatus, newStatus }) => {
    try {
        const entry = `[${new Date().toISOString()}] user=${userId} | workOrder=${workOrderId} | ${oldStatus} -> ${newStatus}\n`;
        await fs.appendFile(PATHS.AUDIT_LOG, entry, 'utf8');
    } catch (err) {
        // audit failure should not break the main request
        console.error('Audit log error:', err.message);
    }
};
import { pricingCategories, MULTI_ACTIVITY_MONTHLY_RATE } from '../src/data/pricing.js';
import { calculatePlanTotal } from '../src/lib/pricing.js';

export const NAME_MAX = 60;
export const PHONE_MAX = 20;
export const ALLOWED_MONTHS = [1, 3, 6, 12];
const ALLOWED_GENDERS = ['Homme', 'Femme'];

/** Google Sheets treats a leading =, +, -, @ as a formula, so neutralize it. */
export function sheetSafe(value) {
  const str = String(value ?? '');
  return /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
}

export function findPlan(planId) {
  for (const category of pricingCategories) {
    const plan = category.plans.find((p) => p.id === planId);
    if (plan) return { plan, category };
  }
  return null;
}

/**
 * Validate an incoming booking payload and resolve pricing server-side.
 * Prices are never taken from the request: they are looked up from
 * `pricingCategories` by `planId` and recomputed with `calculatePlanTotal`.
 *
 * @returns {{ error: string } | { booking: object }}
 */
export function parseBooking(body) {
  if (!body || typeof body !== 'object') return { error: 'Invalid payload.' };

  const { formData, planId, months, multiActivity, selectedDate, selectedTime, discountCode } = body;
  if (!formData || typeof formData !== 'object') return { error: 'Invalid payload.' };

  const fullName = typeof formData.fullName === 'string' ? formData.fullName.trim() : '';
  const phone = typeof formData.phone === 'string' ? formData.phone.trim() : '';
  const gender = typeof formData.gender === 'string' ? formData.gender.trim() : '';
  const bloodGroup = typeof formData.bloodGroup === 'string' ? formData.bloodGroup.trim() : '';
  const birthdate = typeof formData.birthdate === 'string' ? formData.birthdate.trim() : '';
  const digits = phone.replace(/\D/g, '');

  if (!fullName || fullName.length > NAME_MAX) return { error: 'Invalid name.' };
  if (phone.length > PHONE_MAX || digits.length < 9 || digits.length > 15) return { error: 'Invalid phone number.' };
  if (gender && !ALLOWED_GENDERS.includes(gender)) return { error: 'Invalid gender.' };
  if (bloodGroup && bloodGroup.length > 5) return { error: 'Invalid blood group.' };
  if (birthdate && birthdate.length > 15) return { error: 'Invalid birthdate.' };
  if (!ALLOWED_MONTHS.includes(months)) return { error: 'Invalid duration.' };

  const found = findPlan(planId);
  if (!found) return { error: 'Unknown plan.' };

  const { plan, category } = found;
  const useMultiActivity = Boolean(multiActivity) && plan.allowMultiActivity !== false;
  const effectiveMonthlyRate = plan.monthlyRate + (useMultiActivity ? MULTI_ACTIVITY_MONTHLY_RATE : 0);
  const resolvedPlanName = useMultiActivity
    ? `${category.name} + Option Multi-Activités`
    : category.name;

  return {
    booking: {
      fullName,
      phone,
      gender: gender || '-',
      bloodGroup: bloodGroup || '-',
      birthdate: birthdate || '-',
      months,
      multiActivity: useMultiActivity,
      planId: plan.id,
      planName: resolvedPlanName,
      planFrequency: plan.frequency,
      planSessions: plan.sessions || '-',
      total: calculatePlanTotal(effectiveMonthlyRate, months),
      discountCode: typeof discountCode === 'string' ? discountCode.trim().toUpperCase() : null,
      selectedDate: typeof selectedDate === 'string' ? selectedDate.slice(0, 32) : '',
      selectedTime: typeof selectedTime === 'string' ? selectedTime.slice(0, 32) : '',
    },
  };
}

export const POLICY_STATUS_IDLE = 1;
export const POLICY_STATUS_READY = 16;
export const POLICY_STATUS_ACTIVE = 2;
export const POLICY_STATUS_SUSPENDED = 4;
export const POLICY_STATUS_EXPIRED = 8;
export const POLICY_STATUS = [POLICY_STATUS_IDLE, POLICY_STATUS_READY, POLICY_STATUS_ACTIVE, POLICY_STATUS_SUSPENDED, POLICY_STATUS_EXPIRED]
export const POLICY_STAGE_NEW = 'N';
export const POLICY_STAGE_RENEW = 'R';
export const POLICY_STAGE_EXPIRE = 'F';
export const POLICY_STAGE = [POLICY_STAGE_NEW, POLICY_STAGE_RENEW, POLICY_STAGE_EXPIRE]
export const HIV_EMAIL = "newhivuser_XM7dw70J0M3N@gmail.com"
export const RIGHT_POLICY = 101201 // supposed to be 101200 ... but in practice
export const RIGHT_POLICY_SEARCH = 101201
export const RIGHT_POLICY_ADD = 101202
export const RIGHT_POLICY_EDIT = 101203
export const RIGHT_POLICY_DELETE = 101204
export const RIGHT_POLICY_RENEW = 101205
export const RIGHT_POLICY_SUSPEND = 101203
export const RIGHT_POLICY_EXPIRE = 101208

export const POLICY_RENEWALS_REPORT_SORTING_CRITERION_DATE = "D"
export const POLICY_RENEWALS_REPORT_SORTING_CRITERION_RECEIPT = "R"
export const POLICY_RENEWALS_REPORT_SORTING_CRITERION_OFFICER = "O"
export const POLICY_RENEWALS_REPORT_SORTING_CRITERIA = [
    POLICY_RENEWALS_REPORT_SORTING_CRITERION_DATE,
    POLICY_RENEWALS_REPORT_SORTING_CRITERION_RECEIPT,
    POLICY_RENEWALS_REPORT_SORTING_CRITERION_OFFICER
]
export const PREGNANCY_AGE = _.range(1, 43)

// Chèque Santé: pregnancy weeks covered by each trimester product (index 0 = 1st trimester).
// Can be overridden with the "chequeSanteTrimesterWeeks" fe-policy setting.
export const CHEQUE_SANTE_TRIMESTER_WEEKS = [[1, 15], [16, 27], [28, 42]];
// Chèque Santé: trimester product codes, ordered 1st, 2nd, 3rd.
// Can be overridden with the "chequeSanteTrimesterProductCodes" fe-policy setting.
// If any code is not found in the selected product's program, products are ordered by code instead.
export const CHEQUE_SANTE_TRIMESTER_PRODUCT_CODES = ["CSU-CST1", "CSU-CST2", "CSU-CST3"];

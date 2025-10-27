// Constants for the application

const COMPLAINT_TITLES = {
    ELECTRICITY_ISSUE: 'Electricity Issue',
    WIFI_ISSUE: 'WiFi Issue',
    CLEANLINESS_ISSUE: 'Cleanliness Issue',
    PLUMBING_ISSUE: 'Plumbing Issue',
    RAGGING_ISSUE: 'Ragging Issue',
    MESS_ISSUE: 'Mess Issue'
};

const COMPLAINT_STATUS = {
    INITIATED: 'INITIATED',
    IN_PROGRESS: 'IN_PROGRESS',
    RESOLVED: 'RESOLVED'
};

const FEE_STATUS = {
    INITIATED: 'INITIATED',
    IN_PROGRESS: 'IN_PROGRESS',
    RESOLVED: 'RESOLVED'
};

const ROLES = {
    STUDENT: 'Student',
    FACULTY: 'Faculty',
    WARDEN: 'Warden'
};

const COURSES = [
    'B.COM',
    'B.TECH',
    'BHMS',
    'BBA',
    'BSC',
    'BA',
    'M.COM',
    'M.TECH',
    'MBA',
    'MSC',
    'MA'
];

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        COMPLAINT_TITLES,
        COMPLAINT_STATUS,
        FEE_STATUS,
        ROLES,
        COURSES
    };
}


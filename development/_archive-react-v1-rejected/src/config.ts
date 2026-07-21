// Single place to change the physician-portal destination.
//
// NOTE FOR DAVE (per Context/project-decisions.md "Open items"): the correct
// Physician Portal URL is UNCONFIRMED. The scraped live-site Home page links to
// the LigoLab LIS (used below, and used in design/html/*.html), but the scraped
// live-site Services page instead links to http://www.coskinpath.com/my-account/.
// This constant is the ONLY place that needs to change if the client confirms
// a different destination.
export const PHYSICIAN_PORTAL_URL = 'https://csp.ligolab.com:5001/LigoLabServer/connect/login'

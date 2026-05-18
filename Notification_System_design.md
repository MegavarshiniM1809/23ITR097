 # Notification System Design — Stage 1
 
 Approach:
 
 - Priority rules: Placement > Result > Event.
 - Assign integer weights: Placement=3, Result=2, Event=1.
 - Combine priority and recency: higher weight first; for equal weight, newer Timestamp first.
 
 Algorithm (dynamic top-N):
 
 - Use a min-heap of size N (N=10). Iterate incoming notifications and push into the heap.
 - If heap size exceeds N, pop the smallest (lowest priority / oldest) — this maintains the top N efficiently.
 - Complexity: O(M log N) where M is number of notifications processed and N=10.
 
 Implementation notes:
 
 - Files added: `logging_middleware/index.js`, `notification_app_be/notifications_top10.js`, `notification_app_be/app.js`.
 - `logging_middleware.Log(stack, level, package, message)` is a reusable function that posts logs to `LOG_SERVER_URL` (configurable via env).
 - The Stage 1 runner fetches notifications from the evaluation API at `NOTIF_URL` (env `NOTIF_URL`), accepts `NOTIF_TOKEN` for authorization, computes top N, and prints JSON to stdout.
 
 Usage:
 
 1. Install dependencies (inside `notification_app_be`):
 
 ```bash
 cd notification_app_be
 npm install
 ```

Note: `logging_middleware` is a sibling package and also requires its own dependencies. From the workspace root run:

```bash
cd logging_middleware
npm install
```
 
 2. Run (example):
 
 ```bash
 NOTIF_URL="http://4.224.186.213/evaluation-service/notifications" \
 NOTIF_TOKEN="<token>" \
 TOP_N=10 \
 node notifications_top10.js
 ```
 
 Notes:
 
 - The evaluation API is a protected route; provide `NOTIF_TOKEN` if available. The script does not hardcode notifications.
 - The solution maintains the top N efficiently for streaming arrivals.
 - Screenshots: run the script and capture terminal output showing the `top` JSON array.

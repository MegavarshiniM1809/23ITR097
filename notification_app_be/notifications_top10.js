const DEFAULT_TOP_N = 10;

function parseTimestamp(value) {
  const millis = new Date(value).getTime();
  return Number.isFinite(millis) ? millis : 0;
}

function getTopNotificationsByTimestamp(notifications, topN = DEFAULT_TOP_N) {
  if (!Array.isArray(notifications)) return [];
  return [...notifications]
    .sort((a, b) => parseTimestamp(b.Timestamp) - parseTimestamp(a.Timestamp))
    .slice(0, topN);
}

async function fetchNotifications(url) {
  if (!url) {
    throw new Error('Missing NOTIF_URL environment variable');
  }

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch notifications: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  if (!data || !Array.isArray(data.notifications)) {
    throw new Error('Invalid API response: notifications array missing');
  }

  return data.notifications;
}

async function main() {
  const url = process.env.NOTIF_URL;
  const topN = parseInt(process.env.TOP_N || String(DEFAULT_TOP_N), 10);

  const notifications = await fetchNotifications(url);
  const top = getTopNotificationsByTimestamp(notifications, topN);

  console.log(JSON.stringify({ top_count: top.length, top }, null, 2));
}

module.exports = { getTopNotificationsByTimestamp, fetchNotifications, main };

if (require.main === module) {
  main().catch((err) => {
    console.error(err.message || err);
    process.exitCode = 1;
  });
}

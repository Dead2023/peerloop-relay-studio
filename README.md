# PeerLoop Relay Studio

[Open PeerLoop Live](https://dead2023.github.io/peerloop-relay-studio/)

PeerLoop matches learners to available mentors by topic, time and group capacity. Sign in with a verified email and start a blank workshop or import a PeerLoop JSON file. Finalizing a personal workshop saves a private Firestore backup. Use Export & Backup to restore a named snapshot.

The site directory contains the Live web application. GitHub Actions publishes only that directory. The local launcher, demo workshops, development tools and Python server are maintained separately. The Local guide runs in the browser. Online AI requires a separately configured backend.

Firestore access rules are included for review. Publishing the site does not deploy database rules. See [AI disclosure](AI_DISCLOSURE.md) for development credits.

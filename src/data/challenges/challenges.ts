import type { Challenge } from '../../types';

export const systemDesignChallenges: Challenge[] = [
  {
    id: 'url-shortener',
    slug: 'url-shortener',
    code: 'CH-01',
    title: 'Design a URL Shortener',
    description:
      'Architect a read-heavy redirect service supporting billions of short links, collision-free key generation, caching, and lightweight click analytics.',
    difficulty: 'Beginner',
    scaleTarget: '100M writes / mo · 10B redirects / mo',
    focusAreas: ['Key Generation', 'Read Caching', 'HTTP 301 vs 302'],
    estimatedTime: '45 min',
  },
  {
    id: 'scalable-chat',
    slug: 'scalable-chat-application',
    code: 'CH-02',
    title: 'Build a Scalable Chat Application',
    description:
      'Design low-latency 1:1 and group messaging with persistent WebSocket connections, presence indicators, offline delivery, and ordered message storage.',
    difficulty: 'Intermediate',
    scaleTarget: '50M DAU · 40B messages / day',
    focusAreas: ['WebSockets', 'Presence', 'Message Ordering'],
    estimatedTime: '60 min',
  },
  {
    id: 'notification-system',
    slug: 'notification-system',
    code: 'CH-03',
    title: 'Design a Notification System',
    description:
      'Coordinate multi-channel push, email, and SMS delivery with user preferences, rate limiting, template rendering, retries, and dead-letter queues.',
    difficulty: 'Intermediate',
    scaleTarget: '1B notifications / day',
    focusAreas: ['Message Queues', 'Retry Backoff', 'Rate Limiting'],
    estimatedTime: '50 min',
  },
  {
    id: 'video-streaming',
    slug: 'video-streaming-platform',
    code: 'CH-04',
    title: 'Design a Video Streaming Platform',
    description:
      'Handle large video uploads, asynchronous transcoding DAGs, adaptive bitrate packaging, global CDN edge delivery, and metadata search.',
    difficulty: 'Advanced',
    scaleTarget: '500K uploads / day · 1B views / day',
    focusAreas: ['Transcoding Pipelines', 'CDN Edge', 'Object Storage'],
    estimatedTime: '75 min',
  },
  {
    id: 'ride-booking',
    slug: 'ride-booking-system',
    code: 'CH-05',
    title: 'Design a Ride Booking System',
    description:
      'Match riders and nearby drivers in real time using geospatial indexing, high-frequency location ingestion, trip state machines, and surge pricing.',
    difficulty: 'Advanced',
    scaleTarget: '1M location pings / sec',
    focusAreas: ['Geospatial Index', 'State Machines', 'Low-Latency Dispatch'],
    estimatedTime: '75 min',
  },
];

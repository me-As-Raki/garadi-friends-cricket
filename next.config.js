/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    NEXT_PUBLIC_SUPABASE_URL: 'https://zmdkfurshvkjyhxzdqod.supabase.co',
    NEXT_PUBLIC_SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InptZGtmdXJzaHZranloeHpkcW9kIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQyMzg3MDcsImV4cCI6MjA4OTgxNDcwN30.oSchzxu0jHGjkUBRIIyF1I3KM6k_1m3SYkaBiVzzJa0',
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'zmdkfurshvkjyhxzdqod.supabase.co' },
      { protocol: 'https', hostname: 'api.dicebear.com' },
    ],
  },
};

module.exports = nextConfig;

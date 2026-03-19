// Optional media per block:
// media: { type: 'image', src: '/images/example.webp' }
// media: { type: 'sequence', frames: ['/images/a.avif', '/images/b.avif'], interval: 1500 }
// Files should live in /public/images and can use any browser-supported image format.
export const routines = [
  {
    id: 'pre-bed-reset',
    name: 'Pre-Bed Reset',
    blocks: [
      { name: 'Deep Squat Hold', duration: 60, cue: 'Relax hips, elbows inside knees, chest tall', media: { type: 'image', src: '/images/squats.png' } },
      { name: "World's Greatest Stretch - Left", duration: 30, cue: 'Step forward, rotate toward front knee', media: { type: 'image', src: '/images/worlds.webp' } },
      { name: "World's Greatest Stretch - Right", duration: 30, cue: 'Smooth rotation, follow hand with eyes', media: { type: 'image', src: '/images/worlds.webp' } },
      { name: "Bird Dog - Left", duration: 30, cue: "Reach long, no hip rotation", media: { type: 'image', src: '/images/bird.webp' } },
      { name: "Bird Dog - Right", duration: 30, cue: "Slow, controlled, pause briefly", media: { type: 'image', src: '/images/bird.webp' } },
      { name: "Elevated Pancake Stretch", duration: 60, cue: "Sit on support, tilt pelvis forward", media: { type: 'image', src: '/images/pancake.webp' } },
      { name: 'Thoracic Rotation (Open Book) - Left', duration: 30, cue: 'Keep hips still, rotate upper back', media: { type: 'image', src: '/images/book.webp' } },
      { name: 'Thoracic Rotation (Open Book) - Right', duration: 30, cue: 'Slow, controlled, breathe out as you open', media: { type: 'image', src: '/images/book.webp' } },
      { name: 'Child’s Pose (Breathing)', duration: 60, cue: 'Deep nasal breaths, expand lower back', media: { type: 'image', src: '/images/childs.webp' } },
    ],
  },
  {
    id: 'morning-wake-up',
    name: 'Morning Wake-Up',
    blocks: [
      { name: 'Standing Decompression (Reach Overhead)', duration: 60, cue: 'Reach high, slow breathing', media: { type: 'image', src: '/images/overhead.webp' } },
      { name: 'Shoulder CARs', duration: 60, cue: 'Big slow circles, full control', media: { type: 'image', src: '/images/cars.webp' } },
      { name: 'Hips CARs', duration: 60, cue: 'Big slow circles, full control', media: { type: 'image', src: '/images/hip-cars.webp' } },
      { name: "Cat-Cow", duration: 45, cue: "Light and smooth" },
      { name: "Walking Lunges (easy)", duration: 45, cue: "Wake the legs, not fatigue" },
    ],
  },
];
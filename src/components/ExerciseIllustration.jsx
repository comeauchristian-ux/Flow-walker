import { useState } from 'react';
import '../styles/exercise-illustration.css';

// Real exercise photos from Unsplash & Pexels
const exerciseImages = {
  'deep-squat-hold': 'https://images.unsplash.com/photo-1566241142559-40e89ecccc23?w=500&h=500&fit=crop',
  'worlds-greatest-stretch-left': 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&h=500&fit=crop',
  'worlds-greatest-stretch-right': 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&h=500&fit=crop',
  'cat-cow': 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&h=500&fit=crop',
  'childs-pose-breathing': 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&h=500&fit=crop',
  'dead-hang-passive': 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500&h=500&fit=crop',
  'standing-forward-fold': 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&h=500&fit=crop',
  'thoracic-rotation-open-book-left': 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&h=500&fit=crop',
  'thoracic-rotation-open-book-right': 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&h=500&fit=crop',
  '90-90-hip-rotations': 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&h=500&fit=crop',
  'walking-lunges-controlled': 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500&h=500&fit=crop',
  'thoracic-rotations-standing': 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&h=500&fit=crop',
  'shoulder-cars': 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&h=500&fit=crop',
  'band-pull-aparts': 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500&h=500&fit=crop',
  'scapular-push-ups': 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500&h=500&fit=crop',
  'mcgill-curl-up': 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500&h=500&fit=crop',
  'bird-dog-left': 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&h=500&fit=crop',
  'bird-dog-right': 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&h=500&fit=crop',
  'side-plank-left': 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500&h=500&fit=crop',
  'side-plank-right': 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500&h=500&fit=crop',
  'glute-bridge-hold': 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500&h=500&fit=crop',
  'hip-flexor-stretch-left': 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&h=500&fit=crop',
  'hip-flexor-stretch-right': 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&h=500&fit=crop',
  'standing-decompression-reach-overhead': 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&h=500&fit=crop',
};

function getExerciseKey(exerciseName) {
  return exerciseName.toLowerCase().replace(/[()]/g, '').replace(/\s+/g, '-').replace(/,/g, '');
}

export function ExerciseIllustration({ exerciseName, status = 'ready' }) {
  const [imageError, setImageError] = useState(false);
  const key = getExerciseKey(exerciseName);
  const imageUrl = exerciseImages[key];

  return (
    <div className={`exercise-illustration exercise-illustration--${status}`}>
      {imageUrl && !imageError ? (
        <img
          src={imageUrl}
          alt={exerciseName}
          className="exercise-image"
          onError={() => setImageError(true)}
        />
      ) : (
        <div className="exercise-placeholder">
          <div className="placeholder-text">{exerciseName}</div>
        </div>
      )}
    </div>
  );
}

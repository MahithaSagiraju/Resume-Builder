import { useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { FiCamera, FiTrash2 } from 'react-icons/fi';
import { setProfileImage } from '../../store/resumeSlice';

const ProfileImageUpload = () => {
  const profileImage = useSelector((state) => state.resume.personal.profileImage);
  const fullName = useSelector((state) => state.resume.personal.fullName);
  const dispatch = useDispatch();
  const inputRef = useRef(null);

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => dispatch(setProfileImage(reader.result));
    reader.readAsDataURL(file);
  };

  const initials = (fullName || 'U')
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="flex flex-col items-center gap-3">
      <motion.div
        className="relative"
        whileHover={{ scale: 1.02 }}
      >
        {profileImage ? (
          <img
            src={profileImage}
            alt="Profile"
            className="w-24 h-24 rounded-full object-cover ring-4 ring-brand-200 dark:ring-brand-800 shadow-lg"
          />
        ) : (
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-brand-400 to-violet-500 flex items-center justify-center text-white text-2xl font-bold shadow-lg">
            {initials}
          </div>
        )}
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="absolute bottom-0 right-0 p-2 rounded-full gradient-btn shadow-md"
        >
          <FiCamera className="w-4 h-4" />
        </button>
      </motion.div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFile}
      />
      <p className="text-xs text-slate-500 dark:text-slate-400">Upload profile photo</p>
      {profileImage && (
        <button
          type="button"
          onClick={() => dispatch(setProfileImage(''))}
          className="flex items-center gap-1 text-xs text-rose-500 hover:text-rose-600"
        >
          <FiTrash2 className="w-3 h-3" /> Remove photo
        </button>
      )}
    </div>
  );
};

export default ProfileImageUpload;

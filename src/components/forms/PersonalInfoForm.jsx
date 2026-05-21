import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { FiUser } from 'react-icons/fi';
import { updatePersonal } from '../../store/resumeSlice';
import { validationRules } from '../../utils/validation';
import FormField from './FormField';
import SectionCard from './SectionCard';
import ProfileImageUpload from '../resume/ProfileImageUpload';

const PersonalInfoForm = () => {
  const personal = useSelector((state) => state.resume.personal);
  const dispatch = useDispatch();

  const {
    register,
    watch,
    formState: { errors },
  } = useForm({ defaultValues: personal, mode: 'onChange' });

  useEffect(() => {
    const sub = watch((data) => {
      dispatch(updatePersonal(data));
    });
    return () => sub.unsubscribe();
  }, [watch, dispatch]);

  return (
    <SectionCard title="Personal Details" icon={FiUser}>
      <div className="flex flex-col sm:flex-row gap-6 mb-6">
        <ProfileImageUpload />
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField
            label="Full Name *"
            name="fullName"
            register={register}
            rules={validationRules.fullName}
            error={errors.fullName}
            placeholder="John Doe"
          />
          <FormField
            label="Professional Title *"
            name="professionalTitle"
            register={register}
            rules={validationRules.professionalTitle}
            error={errors.professionalTitle}
            placeholder="Software Engineer"
          />
          <FormField
            label="Email *"
            name="email"
            type="email"
            register={register}
            rules={validationRules.email}
            error={errors.email}
            placeholder="john@email.com"
          />
          <FormField
            label="Phone *"
            name="phone"
            register={register}
            rules={validationRules.phone}
            error={errors.phone}
            placeholder="+1 (555) 000-0000"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField
          label="Address"
          name="address"
          register={register}
          placeholder="City, State"
        />
        <FormField
          label="LinkedIn"
          name="linkedin"
          register={register}
          placeholder="linkedin.com/in/username"
        />
        <FormField
          label="GitHub"
          name="github"
          register={register}
          placeholder="github.com/username"
        />
        <FormField
          label="Portfolio Website"
          name="portfolio"
          register={register}
          placeholder="yourwebsite.com"
        />
        <FormField
          label="Career Objective / Summary"
          name="summary"
          register={register}
          rules={validationRules.summary}
          error={errors.summary}
          rows={4}
          placeholder="Brief professional summary..."
          className="sm:col-span-2"
        />
      </div>
    </SectionCard>
  );
};

export default PersonalInfoForm;

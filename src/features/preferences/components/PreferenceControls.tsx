import { LocaleToggle } from './LocaleToggle';
import { MotionToggle } from './MotionToggle';
import { ThemeToggle } from './ThemeToggle';
import type { Dictionary } from '@/shared/i18n/get-dictionary';
import type { Preferences } from '../queries';

export function PreferenceControls({
  preferences,
  labels,
}: {
  preferences: Preferences;
  labels: Dictionary['preferences'];
}) {
  return (
    <div className='flex flex-wrap items-center gap-2'>
      <LocaleToggle value={preferences.locale} labels={labels.locale} />
      <ThemeToggle value={preferences.theme} labels={labels.theme} />
      <MotionToggle value={preferences.motion} labels={labels.motion} />
    </div>
  );
}

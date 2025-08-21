
import * as MUI_ICONS from '@mui/icons-material';

export const getIcon = (name) => {
  const iconName = `${name}Icon`;
  return MUI_ICONS[iconName] || null;
};

export { MUI_ICONS };

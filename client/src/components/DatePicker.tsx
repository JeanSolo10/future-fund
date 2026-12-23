import { DatePicker } from 'antd';
import type { DateTime } from 'luxon';
import type { ComponentProps, FC } from 'react';
import luxonGenerateConfig from 'rc-picker/lib/generate/luxon';

const LuxonPicker = DatePicker.generatePicker<DateTime>(luxonGenerateConfig);

type Props = ComponentProps<typeof LuxonPicker>;

const LuxonDatePicker: FC<Props> = (props) => (
  <LuxonPicker format="MM/DD/YYYY" {...props} />
);

export default LuxonDatePicker;

import type { UserMemoryIdentity } from '@lobechat/database/schemas';
import { createStyles } from 'antd-style';
import dayjs from 'dayjs';
import { memo } from 'react';
import { Flexbox } from 'react-layout-kit';

import IdentityCard from './IdentityCard';

const useStyles = createStyles(({ css, token }) => ({
  monthHeader: css`
    margin-block-end: 16px;
    margin-inline-start: -16px;

    font-size: 12px;
    font-weight: 500;
    color: ${token.colorTextSecondary};
  `,
}));

interface MonthGroupProps {
  identities: UserMemoryIdentity[];
  monthKey: string;
}

const MonthGroup = memo<MonthGroupProps>(({ identities, monthKey }) => {
  const { styles } = useStyles();

  const [year, month] = monthKey.split('-');
  const monthName = dayjs(`${year}-${month}-01`).format('YYYY年MM月');

  const sortedIdentities = [...identities].sort((a, b) => {
    const dateA = a.episodicDate || a.createdAt;
    const dateB = b.episodicDate || b.createdAt;
    return dayjs(dateB).valueOf() - dayjs(dateA).valueOf();
  });

  return (
    <Flexbox gap={12}>
      <div className={styles.monthHeader}>{monthName}</div>

      <Flexbox gap={8}>
        {sortedIdentities.map((identity) => (
          <IdentityCard identity={identity} key={identity.id} />
        ))}
      </Flexbox>
    </Flexbox>
  );
});

export default MonthGroup;

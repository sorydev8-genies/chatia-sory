import { Empty, Segmented } from 'antd';
import { Calendar, List } from 'lucide-react';
import { memo, useMemo, useState } from 'react';
import { Flexbox } from 'react-layout-kit';

import { useUserMemoryStore } from '@/store/userMemory';

import ListView from './ListView';
import RoleTagCloud from './RoleTagCloud';
import TimelineView from './TimelineView';

type ViewMode = 'list' | 'timeline';

const IdentitiesList = memo<{ mobile?: boolean }>(({ mobile }) => {
  const [viewMode, setViewMode] = useState<ViewMode>('timeline');
  const { data: identities, isLoading } = useUserMemoryStore((s) => s.useFetchIdentities());

  const sortedRoles = useMemo(() => {
    if (!identities) return [];

    const allRoles = identities.reduce((acc, identity) => {
      if (identity.role) {
        if (!acc.has(identity.role)) {
          acc.set(identity.role, 0);
        }
        acc.set(identity.role, acc.get(identity.role)! + 1);
      }
      return acc;
    }, new Map<string, number>());

    return Array.from(allRoles.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([role]) => role);
  }, [identities]);

  if (isLoading) return <div>Loading identities...</div>;

  if (!identities || identities.length === 0) {
    return <Empty description="暂无身份记忆" />;
  }

  return (
    <Flexbox gap={16}>
      <Flexbox align="flex-start" horizontal justify="space-between">
        <Segmented
          onChange={(value) => setViewMode(value as ViewMode)}
          options={[
            { icon: <Calendar size={16} />, label: '时间线', value: 'timeline' },
            { icon: <List size={16} />, label: '列表', value: 'list' },
          ]}
          value={viewMode}
        />
      </Flexbox>

      {viewMode === 'timeline' && <RoleTagCloud roles={sortedRoles} />}

      {viewMode === 'timeline' ? (
        <TimelineView identities={identities} />
      ) : (
        <ListView identities={identities} mobile={mobile} />
      )}
    </Flexbox>
  );
});

export default IdentitiesList;

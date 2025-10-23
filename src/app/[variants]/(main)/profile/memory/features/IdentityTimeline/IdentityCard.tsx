import type { UserMemoryIdentity } from '@lobechat/database/schemas';
import { createStyles } from 'antd-style';
import dayjs from 'dayjs';
import { memo } from 'react';
import { Flexbox } from 'react-layout-kit';

const useStyles = createStyles(({ css, token }) => ({
  description: css`
    font-size: 14px;
    line-height: 1.6;
    color: ${token.colorTextSecondary};
  `,
  label: css`
    font-size: 11px;
    color: ${token.colorTextTertiary};
  `,
  monthDot: css`
    position: absolute;
    inset-block-start: 6px;
    inset-inline-start: -28px;

    width: 8px;
    height: 8px;
    border: 2px solid ${token.colorBgContainer};
    border-radius: 50%;

    background: ${token.colorPrimary};
  `,
  monthLine: css`
    position: absolute;
    inset-block-start: 10px;
    inset-inline-start: -20px;

    width: 16px;
    height: 1px;

    background: ${token.colorBorderSecondary};
  `,
  relationship: css`
    font-size: 12px;
    color: ${token.colorText};
  `,
  role: css`
    font-size: 13px;
    font-weight: 500;
    color: ${token.colorText};
  `,
  timelineCard: css`
    position: relative;

    padding-block: 12px;
    padding-inline: 16px;
    border-radius: ${token.borderRadius}px;

    background: ${token.colorBgContainer};

    transition: all 0.15s ease;

    &:hover {
      background: ${token.colorFillQuaternary};
    }
  `,
  type: css`
    font-size: 11px;
    color: ${token.colorTextTertiary};
  `,
  updatedBadge: css`
    font-size: 11px;
    color: ${token.colorTextTertiary};
  `,
}));

interface IdentityCardProps {
  identity: UserMemoryIdentity;
}

const IdentityCard = memo<IdentityCardProps>(({ identity }) => {
  const { styles } = useStyles();

  const labels = (
    Array.isArray(identity.extractedLabels) ? identity.extractedLabels : []
  ) as string[];

  const isUpdated =
    identity.updatedAt &&
    identity.createdAt &&
    dayjs(identity.updatedAt).valueOf() !== dayjs(identity.createdAt).valueOf();

  return (
    <div style={{ position: 'relative' }}>
      <div className={styles.monthLine} />
      <div className={styles.monthDot} />

      <div className={styles.timelineCard}>
        <Flexbox gap={8}>
          <Flexbox gap={8} horizontal justify="space-between">
            <Flexbox gap={4} horizontal wrap="wrap">
              {identity.role && <span className={styles.role}>{identity.role}</span>}
              {identity.relationship && (
                <span className={styles.relationship}>· {identity.relationship}</span>
              )}
            </Flexbox>

            {identity.type && <span className={styles.type}>{identity.type}</span>}
          </Flexbox>

          {identity.description && <div className={styles.description}>{identity.description}</div>}

          {labels.length > 0 && (
            <Flexbox gap={6} horizontal wrap="wrap">
              {labels.map((label, index) => (
                <span className={styles.label} key={index}>
                  #{label}
                </span>
              ))}
            </Flexbox>
          )}

          {isUpdated && (
            <div className={styles.updatedBadge}>
              {dayjs(identity.updatedAt).format('YYYY-MM-DD')} 已更新
            </div>
          )}
        </Flexbox>
      </div>
    </div>
  );
});

export default IdentityCard;

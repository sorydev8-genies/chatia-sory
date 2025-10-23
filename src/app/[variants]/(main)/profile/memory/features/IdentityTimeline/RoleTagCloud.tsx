import { createStyles } from 'antd-style';
import { memo } from 'react';

const useStyles = createStyles(({ css, token }) => ({
  tagCloud: css`
    padding: 16px;
    border-radius: ${token.borderRadius}px;
    background: ${token.colorFillQuaternary};
  `,
  tagItem: css`
    cursor: default;

    display: inline-block;

    margin: 4px;
    padding-block: 4px;
    padding-inline: 12px;
    border-radius: ${token.borderRadiusSM}px;

    font-size: 13px;
    color: ${token.colorTextSecondary};

    background: ${token.colorBgContainer};

    transition: all 0.15s ease;

    &:hover {
      color: ${token.colorText};
      background: ${token.colorBgElevated};
    }
  `,
}));

interface RoleTagCloudProps {
  roles: string[];
}

const RoleTagCloud = memo<RoleTagCloudProps>(({ roles }) => {
  const { styles } = useStyles();

  if (roles.length === 0) return null;

  return (
    <div className={styles.tagCloud}>
      {roles.map((role) => (
        <span className={styles.tagItem} key={role}>
          {role}
        </span>
      ))}
    </div>
  );
});

export default RoleTagCloud;

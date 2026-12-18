import { twMerge } from "tailwind-merge";
import dividerIcon from "../../../assets/header/divider.svg";
import statusDot from "../../../assets/header/status-dot.svg";

// IconButton (Ghost / GrayScale / M) — 36x36, 아이콘 영역 22 (여백 2)
export const IconButton = ({ icon, label, className, ...rest }) => (
  <button
    type="button"
    aria-label={label}
    className={twMerge(
      "flex size-9 shrink-0 items-center justify-center rounded-radius-8 p-sp-6",
      "hover:bg-btn-ghost-bg-gray-hover",
      "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
      className
    )}
    {...rest}
  >
    <span className="flex size-[22px] items-center justify-center p-sp-2">
      <img src={icon} alt="" />
    </span>
  </button>
);

// 1x8 세로 구분선 (8x1 가로선 에셋을 90도 회전)
export const VerticalDivider = () => (
  <span className="flex h-2 w-0 shrink-0 items-center justify-center" aria-hidden>
    <img src={dividerIcon} alt="" className="max-w-none rotate-90" />
  </span>
);

// Badge/StatusBadge — Size=S. Figma에서 제공된 Reviewed 변형만 구현.
const STATUS_STYLE = {
  reviewed: { label: "REVIEWED", bg: "bg-em400-20", text: "text-sg400", dot: statusDot },
};

export const StatusBadge = ({ status = "reviewed" }) => {
  const style = STATUS_STYLE[status];
  return (
    <span
      className={`flex h-5 shrink-0 items-center gap-sp-4 rounded-radius-max px-sp-8 ${style.bg}`}
    >
      <img src={style.dot} alt="" className="size-1" />
      {/* twMerge는 커스텀 text-* 폰트 크기를 색상으로 오인해 지우므로 문자열로 결합 */}
      <span className={`whitespace-nowrap text-body-10-medium ${style.text}`}>
        {style.label}
      </span>
    </span>
  );
};

// 케이스 정보: StatusBadge + 케이스명 | 메타(라벨 + 값)
export const CaseInfo = ({ status, title, meta = [] }) => (
  <div className="flex shrink-0 items-center gap-sp-14 overflow-hidden">
    <div className="flex shrink-0 items-center gap-sp-10">
      <StatusBadge status={status} />
      <h1 className="m-0 whitespace-nowrap text-title-14-bold text-text-default">
        {title}
      </h1>
    </div>
    <VerticalDivider />
    <dl className="m-0 flex items-center gap-sp-14 whitespace-nowrap">
      {meta.map(({ label, value }) => (
        <div key={label} className="flex items-center gap-sp-6">
          <dt className="text-body-12-regular text-text-tertiary">{label}</dt>
          <dd className="m-0 text-body-12-medium text-text-secondary">{value}</dd>
        </div>
      ))}
    </dl>
  </div>
);

// 헤더 공통 바: 높이 52, 아래 Border/Medium, 좌우 20/16
export const HeaderBar = ({ className, children }) => (
  <header
    className={twMerge(
      "flex h-[52px] w-full items-center justify-between border-b border-solid border-border-medium bg-surface-base05 pl-sp-20 pr-sp-16 font-pretendard",
      className
    )}
  >
    {children}
  </header>
);

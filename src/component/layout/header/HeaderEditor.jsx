import { CaseInfo, HeaderBar, IconButton } from "./parts";
import chevronLeft from "../../../assets/header/chevron-left.svg";
import informationFilled from "../../../assets/header/information-filled.svg";

const buttonBase =
  "flex h-7 min-w-[44px] shrink-0 items-center justify-center gap-sp-4 rounded-radius-6 px-sp-10 py-sp-4 text-body-13-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring";

// ProgressBar (Size=S) — 진행도는 항상 파랑(SB500), 트랙 GWA_10
const ProgressBar = ({ current, total }) => {
  const percent = total > 0 ? Math.min(100, (current / total) * 100) : 0;

  return (
    <div className="flex h-5 w-[104px] shrink-0 items-center gap-sp-8">
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={current}
        className="relative h-[5px] min-w-px flex-1 overflow-hidden rounded-radius-max bg-gwa-10"
      >
        <div
          className="absolute inset-y-0 left-0 rounded-radius-max bg-sb500"
          style={{ width: `${percent}%` }}
        />
      </div>
      <span className="flex items-center gap-sp-nano1 whitespace-nowrap text-body-12-regular">
        <span className="text-sb400">{current}</span>
        <span className="text-text-tertiary">/</span>
        <span className="text-text-tertiary">{total}</span>
      </span>
    </div>
  );
};

/**
 * Header/Editor — 케이스 작업 화면(뷰어) 헤더, 사이드바 없이 전체 폭
 * 좌: 뒤로가기 + 케이스 정보 / 우: [단축키 안내] [임시 저장] 진행률
 */
const HeaderEditor = ({
  status = "reviewed",
  title = "Case 001",
  meta = [
    { label: "Target View", value: "A2C" },
    { label: "작업 유형", value: "VC" },
    { label: "Data 속성", value: "Silver" },
  ],
  showShortcut = true,
  showTempSave = true,
  progress = { current: 12, total: 265 },
  onBack,
  onShortcutClick,
  onTempSave,
}) => (
  <HeaderBar>
    <div className="flex min-w-px flex-1 items-center gap-sp-14">
      <IconButton icon={chevronLeft} label="뒤로가기" onClick={onBack} />
      <CaseInfo status={status} title={title} meta={meta} />
    </div>

    <div className="flex shrink-0 items-center gap-sp-10">
      <div className="flex items-center gap-sp-12">
        {showShortcut && (
          <button
            type="button"
            onClick={onShortcutClick}
            className={`${buttonBase} text-btn-ghost-text-gray hover:bg-btn-ghost-bg-gray-hover`}
          >
            <span className="flex size-4 items-center justify-center p-sp-nano1">
              <img src={informationFilled} alt="" />
            </span>
            단축키 안내
          </button>
        )}
        {showTempSave && (
          <button
            type="button"
            onClick={onTempSave}
            className={`${buttonBase} border border-solid border-btn-outlined-border-gray text-btn-outlined-text-gray`}
          >
            임시 저장
          </button>
        )}
      </div>
      {progress && (
        <div className="flex shrink-0 items-center gap-sp-8 px-sp-12">
          <span className="text-body-12-regular text-text-status-active">Done</span>
          <ProgressBar current={progress.current} total={progress.total} />
        </div>
      )}
    </div>
  </HeaderBar>
);

export default HeaderEditor;

import { CaseInfo, HeaderBar, IconButton } from "./parts";
import closeIcon from "../../../assets/header/close.svg";

/**
 * Header/Popout — 새 창(팝아웃) 섬네일 패널 헤더
 * Header/Editor에서 뒤로가기·임시저장·진행률·단축키를 빼고 우상단 닫기(X)만 둠. 배경 Base03.
 */
const HeaderPopout = ({
  status = "reviewed",
  title = "Case 001",
  meta = [
    { label: "Target View", value: "A2C" },
    { label: "작업 유형", value: "VC" },
    { label: "Data 속성", value: "Silver" },
  ],
  onClose,
}) => (
  <HeaderBar className="bg-surface-base03">
    <div className="flex min-w-px flex-1 items-center gap-sp-14">
      <CaseInfo status={status} title={title} meta={meta} />
    </div>
    <IconButton icon={closeIcon} label="창 닫기" onClick={onClose} />
  </HeaderBar>
);

export default HeaderPopout;

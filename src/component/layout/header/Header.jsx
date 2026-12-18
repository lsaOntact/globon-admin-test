import { useState } from "react";
import { ConfigProvider, Dropdown, theme } from "antd";
import { HeaderBar, VerticalDivider } from "./parts";
import HeaderNotification from "./HeaderNotification";
import HeaderAccount from "./HeaderAccount";
import chevronDownSm from "../../../assets/header/chevron-down-sm.svg";

const LANGUAGES = [
  { key: "ko", label: "KO" },
  { key: "en", label: "EN" },
];

// 언어 선택 — Select (Outlined, Size=XS 28, Radius 6)
const LanguageSelect = ({ value, onChange }) => {
  const current = LANGUAGES.find((l) => l.key === value) ?? LANGUAGES[0];

  return (
    <Dropdown
      trigger={["click"]}
      placement="bottomRight"
      menu={{
        items: LANGUAGES,
        selectable: true,
        selectedKeys: [current.key],
        onClick: ({ key }) => onChange?.(key),
      }}
    >
      <button
        type="button"
        aria-label="언어 선택"
        className="flex h-7 shrink-0 items-center gap-sp-8 rounded-radius-6 border border-solid border-border-default bg-surface-state-default pl-sp-8 pr-sp-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
      >
        <span className="flex w-[15px] items-center justify-center pb-sp-2 text-body-13-regular text-text-default">
          {current.label}
        </span>
        <span className="flex size-3.5 items-center justify-center p-sp-nano1">
          <img src={chevronDownSm} alt="" />
        </span>
      </button>
    </Dropdown>
  );
};

/**
 * Header — 골드마이너 상단 헤더 (높이 52, 사이드바 76과 함께 Layout 구성)
 * 좌: 서비스명 / 우: 언어 선택 | 알림 · 계정
 */
const Header = ({
  service = "GoldMiner",
  showLanguage = true,
  showNotification = true,
  hasNewNotification = false,
  userName = "OntactKim",
  language: languageProp,
  onLanguageChange,
  onNotificationClick,
  onAccountMenuClick,
}) => {
  const [innerLanguage, setInnerLanguage] = useState("ko");
  const language = languageProp ?? innerLanguage;

  const handleLanguageChange = (key) => {
    setInnerLanguage(key);
    onLanguageChange?.(key);
  };

  return (
    // 드롭다운 팝업도 다크 테마로 보이도록 헤더 범위에만 antd 다크 알고리즘 적용
    <ConfigProvider theme={{ algorithm: theme.darkAlgorithm }}>
      <HeaderBar>
        <span className="whitespace-nowrap text-title-14-bold text-gm400">
          {service}
        </span>

        <div className="flex shrink-0 items-center gap-sp-14">
          {showLanguage && (
            <>
              <LanguageSelect value={language} onChange={handleLanguageChange} />
              <VerticalDivider />
            </>
          )}
          <div className="flex shrink-0 items-center gap-sp-14">
            {showNotification && (
              <HeaderNotification
                dot={hasNewNotification}
                onClick={onNotificationClick}
              />
            )}
            <HeaderAccount name={userName} onMenuClick={onAccountMenuClick} />
          </div>
        </div>
      </HeaderBar>
    </ConfigProvider>
  );
};

export default Header;

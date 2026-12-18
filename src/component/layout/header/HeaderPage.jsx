import { useState } from "react";
import { Typography, message } from "antd";
import Header from "./Header";
import HeaderEditor from "./HeaderEditor";
import HeaderPopout from "./HeaderPopout";
import HeaderNotification from "./HeaderNotification";
import { HeaderAccountTrigger } from "./HeaderAccount";

const Section = ({ title, description, children }) => (
  <section className="flex flex-col gap-2">
    <Typography.Title level={4} style={{ margin: 0 }}>
      {title}
    </Typography.Title>
    {description && (
      <Typography.Text type="secondary">{description}</Typography.Text>
    )}
    <div className="overflow-hidden rounded-lg bg-surface-base05">{children}</div>
  </section>
);

const StateCell = ({ label, children }) => (
  <div className="flex flex-col items-center gap-2">
    {children}
    <span className="text-body-12-regular text-text-tertiary">{label}</span>
  </div>
);

const HeaderPage = () => {
  const [hasNewNotification, setHasNewNotification] = useState(true);

  return (
    <div className="flex flex-col gap-8">
      <Section
        title="Header"
        description="서비스명 / 언어 선택 / 알림 / 계정. 알림을 누르면 새 알림 점이 꺼집니다."
      >
        <Header
          hasNewNotification={hasNewNotification}
          onNotificationClick={() => setHasNewNotification(false)}
          onLanguageChange={(key) => message.info(`언어: ${key}`)}
          onAccountMenuClick={({ key }) => message.info(`계정 메뉴: ${key}`)}
        />
      </Section>

      <Section title="Header/Editor" description="케이스 작업 화면(뷰어) 헤더">
        <HeaderEditor
          onBack={() => message.info("뒤로가기")}
          onShortcutClick={() => message.info("단축키 안내")}
          onTempSave={() => message.success("임시 저장")}
        />
      </Section>

      <Section title="Header/Popout" description="새 창(팝아웃) 섬네일 패널 헤더">
        <HeaderPopout onClose={() => message.info("창 닫기")} />
      </Section>

      <Section title="Header/Notification · Header/Account 상태">
        <div className="flex flex-wrap items-start gap-10 p-6 font-pretendard">
          <StateCell label="Dot=false">
            <HeaderNotification />
          </StateCell>
          <StateCell label="Dot=true">
            <HeaderNotification dot />
          </StateCell>
          <StateCell label="Hover, Dot=true">
            <HeaderNotification dot className="bg-btn-ghost-bg-gray-hover" />
          </StateCell>
          <StateCell label="Account Default">
            <HeaderAccountTrigger name="OntactKim" />
          </StateCell>
          <StateCell label="Account Hover">
            <HeaderAccountTrigger
              name="OntactKim"
              className="bg-surface-state-hover-subtle"
            />
          </StateCell>
          <StateCell label="Account Open">
            <HeaderAccountTrigger name="OntactKim" open />
          </StateCell>
          <StateCell label="한국어 이름">
            <HeaderAccountTrigger name="김민수" />
          </StateCell>
        </div>
      </Section>
    </div>
  );
};

export default HeaderPage;

import { forwardRef, useState } from "react";
import { Dropdown } from "antd";
import { twMerge } from "tailwind-merge";
import chevronDown from "../../../assets/header/chevron-down.svg";

// Avatar (Size=24, Color=Gray) — 이름 첫 글자 1자 (김민수 → 김, OntactKim → O)
const Avatar = ({ name }) => (
  <span className="flex size-6 shrink-0 items-center justify-center rounded-radius-max bg-gwa-15 text-subtitle-12-semibold text-text-default">
    {name?.charAt(0).toUpperCase()}
  </span>
);

// Header/Account 트리거 — State: Default / Hover(:hover) / Open(open=true)
export const HeaderAccountTrigger = forwardRef(
  ({ name, open = false, className, ...rest }, ref) => (
    <button
      ref={ref}
      type="button"
      aria-haspopup="menu"
      aria-expanded={open}
      className={twMerge(
        "flex h-9 shrink-0 items-center gap-sp-6 rounded-radius-8 pl-sp-8 pr-sp-10",
        "hover:bg-surface-state-hover-subtle",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
        open && "bg-surface-base02 hover:bg-surface-base02",
        className
      )}
      {...rest}
    >
      <Avatar name={name} />
      <span className="flex items-center gap-sp-4">
        <span className="whitespace-nowrap text-body-14-medium text-text-default">
          {name}
        </span>
        <span className="flex size-4 items-center justify-center p-sp-nano1">
          <img
            src={chevronDown}
            alt=""
            className={open ? "rotate-180" : undefined}
          />
        </span>
      </span>
    </button>
  )
);

const HeaderAccount = ({ name = "OntactKim", menuItems, onMenuClick }) => {
  const [open, setOpen] = useState(false);

  return (
    <Dropdown
      trigger={["click"]}
      placement="bottomRight"
      open={open}
      onOpenChange={setOpen}
      menu={{
        items: menuItems ?? [
          { key: "profile", label: "내 정보" },
          { type: "divider" },
          { key: "logout", label: "로그아웃" },
        ],
        onClick: (e) => {
          setOpen(false);
          onMenuClick?.(e);
        },
      }}
    >
      <HeaderAccountTrigger name={name} open={open} />
    </Dropdown>
  );
};

export default HeaderAccount;

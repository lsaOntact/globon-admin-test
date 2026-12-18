import { IconButton } from "./parts";
import notificationOn from "../../../assets/header/notification-on.svg";
import notificationOff from "../../../assets/header/notification-off.svg";

// Header/Notification — Dot=true: 새 알림 있음(Notification_On), false: Notification_Off
const HeaderNotification = ({ dot = false, className, onClick }) => (
  <IconButton
    icon={dot ? notificationOn : notificationOff}
    label={dot ? "알림 (새 알림 있음)" : "알림"}
    className={className}
    onClick={onClick}
  />
);

export default HeaderNotification;

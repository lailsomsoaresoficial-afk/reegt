import { FC } from "react";

interface TopbarProps {
  title?: string;
}

const Topbar: FC<TopbarProps> = ({ title = "Dashboard" }) => {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <h1 className="topbar-title">{title}</h1>
      </div>

      <div className="topbar-right">
        <span className="topbar-user">👤 Admin</span>
      </div>
    </header>
  );
};

export default Topbar;

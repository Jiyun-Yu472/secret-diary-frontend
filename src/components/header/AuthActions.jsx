import React from "react";
import { LogIn, LogOut, UserRound } from "lucide-react";
import { useAuth } from "../../context/AuthContext.jsx";

export function AuthActions() {
  const { ready, authenticated, user, login, logout } = useAuth();

  if (!ready) {
    return <div className="auth-loading" aria-label="로그인 상태 확인 중" />;
  }

  if (!authenticated) {
    return (
      <button className="secondary-button auth-login-button" type="button" onClick={() => login()}>
        <LogIn size={17} />
        <span>로그인</span>
      </button>
    );
  }

  return (
    <div className="auth-user-menu">
      <span className="auth-user-avatar" aria-hidden="true">
        <UserRound size={17} />
      </span>
      <span className="auth-user-copy">
        <strong>{user?.displayName ?? user?.username ?? "회원"}</strong>
        <small>{user?.roles?.includes("ADMIN") ? "관리자" : "회원"}</small>
      </span>
      <button className="icon-button" type="button" aria-label="로그아웃" title="로그아웃" onClick={() => logout()}>
        <LogOut size={17} />
      </button>
    </div>
  );
}

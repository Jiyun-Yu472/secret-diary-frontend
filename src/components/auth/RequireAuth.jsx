import React from "react";
import { LogIn, ShieldCheck, UserPlus } from "lucide-react";
import { useAuth } from "../../context/AuthContext.jsx";

export function RequireAuth({ children }) {
  const { ready, authenticated, error, login, register } = useAuth();

  if (!ready) {
    return (
      <div className="app-shell auth-page">
        <section className="auth-panel">
          <ShieldCheck size={28} />
          <h1>로그인 확인 중</h1>
          <p>안전한 일기장으로 연결하고 있습니다.</p>
        </section>
      </div>
    );
  }

  if (authenticated) {
    return children;
  }

  return (
    <div className="app-shell auth-page">
      <section className="auth-panel">
        <ShieldCheck size={32} />
        <h1>로그인이 필요합니다</h1>
        <p>내 일기 작성과 비공개 일기 관리는 로그인 후 사용할 수 있습니다.</p>
        {error ? <small>인증 서버 연결을 확인해 주세요.</small> : null}
        <div className="auth-panel-actions">
          <button className="primary-button" type="button" onClick={() => login()}>
            <LogIn size={18} />
            <span>로그인</span>
          </button>
          <button className="secondary-button" type="button" onClick={() => register()}>
            <UserPlus size={18} />
            <span>회원가입</span>
          </button>
        </div>
      </section>
    </div>
  );
}

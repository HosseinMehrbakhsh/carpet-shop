
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signIn } from "../services/authService";
import styles from "./Login.module.css";
import logo from "../assets/logo.webp";
import { Link } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    try {
      setIsLoading(true);
      setErrorMessage("");

      await signIn(email, password);

      navigate("/admin");
    } catch (error) {
      if (error instanceof Error) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage("ورود با خطا مواجه شد.");
      }
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className={styles.login}>
      <div className={styles.card}>
        <div className="d-flex align-items-center justify-content-center gap-2 mb-4 mb-sm-5 position-relative">
          <div className=" position-absolute top-50 translate-middle-y start-0">
            <Link to="/" className={styles.backHomeBtn}>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right preview-icon"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
            </Link>
          </div>
          <div className={styles.logo}>
            <img src={logo} width="40px" alt="لوگوی فرش مهربخش" />
          </div>

          <div className="fs-3 fw-semibold">مهربخش</div>
        </div>

        <div className={styles.heading}>
          <h2>صفحه ورود</h2>
          <p>برای ورود به حساب کاربری، اطلاعات حساب خود را وارد کنید.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label htmlFor="admin-email">ایمیل</label>
            <input
              id="admin-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ایمیل حساب کاربری"
              autoComplete="username"
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="admin-password">رمز عبور</label>
            <input
              id="admin-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="رمز عبور"
              autoComplete="current-password"
              required
            />
          </div>

          {errorMessage && (
            <p className={styles.error}>{errorMessage}</p>
          )}

          <button type="submit" disabled={isLoading}>
            {isLoading ? "در حال ورود..." : "ورود به پنل مدیریت"}
          </button>
        </form>

        <p className={styles.footer}>
          مهربخش | فروشگاه فرش دستباف
        </p>
      </div>
    </main>
  );
}

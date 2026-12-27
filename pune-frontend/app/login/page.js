"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react";
import styles from "../auth.module.css";
import { supabase } from "../../lib/supabase";

export default function Login() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: formData.email,
        password: formData.password,
      });

      if (signInError) {
        setError(signInError.message || "Failed to log in");
        setLoading(false);
        return;
      }

      setSuccess("Logged in. Redirecting to Pune Eats...");

      setTimeout(() => {
        router.push("/");
      }, 800);
    } catch {
      setError("Could not connect to authentication service");
      setLoading(false);
    }
  };

  return (
    <div className={styles.authWrapper}>
      <Link href="/" className={styles.backLink}>
        <ArrowLeft size={15} weight="bold" aria-hidden="true" />
        Back to Pune Eats
      </Link>

      <div className={styles.authCard}>
        <h1 className={styles.title}>Log in</h1>
        <p className={styles.subtitle}>Access your Pune Eats account.</p>

        {error && (
          <div className={styles.errorBanner} role="alert">
            {error}
          </div>
        )}
        {success && (
          <div className={styles.successBanner} role="status">
            {success}
          </div>
        )}

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.inputGroup}>
            <label className={styles.label} htmlFor="email">
              Email address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              className={styles.input}
              value={formData.email}
              onChange={handleChange}
              placeholder="aarav@example.com"
              autoComplete="email"
              required
            />
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label} htmlFor="password">
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              className={styles.input}
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              autoComplete="current-password"
              required
            />
          </div>

          <button type="submit" className={styles.submitBtn} disabled={loading}>
            {loading ? "Logging in..." : "Log in"}
          </button>
        </form>

        <p className={styles.footerText}>
          New to Pune Eats?{" "}
          <Link href="/register" className={styles.link}>
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react";
import styles from "../auth.module.css";
import { supabase } from "../../lib/supabase";

export default function Register() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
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

    if (!formData.name || !formData.email || !formData.password) {
      setError("All fields are required");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    try {
      setLoading(true);
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          data: {
            name: formData.name,
          },
        },
      });

      if (signUpError) {
        setError(signUpError.message || "Failed to create account");
        setLoading(false);
        return;
      }

      if (data.session) {
        setSuccess("Account created. Redirecting to Pune Eats...");
        setTimeout(() => {
          router.push("/");
        }, 800);
      } else {
        setSuccess(
          "Account created. Check your inbox to confirm your email, then log in."
        );
        setLoading(false);
      }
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
        <h1 className={styles.title}>Sign up</h1>
        <p className={styles.subtitle}>Create a Pune Eats account.</p>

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
            <label className={styles.label} htmlFor="name">
              Full name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              className={styles.input}
              value={formData.name}
              onChange={handleChange}
              placeholder="Aarav Kulkarni"
              autoComplete="name"
              required
            />
          </div>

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
              placeholder="At least 6 characters"
              autoComplete="new-password"
              required
            />
            <span className={styles.helperText}>Minimum 6 characters.</span>
          </div>

          <button type="submit" className={styles.submitBtn} disabled={loading}>
            {loading ? "Creating account..." : "Sign up"}
          </button>
        </form>

        <p className={styles.footerText}>
          Already have an account?{" "}
          <Link href="/login" className={styles.link}>
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}

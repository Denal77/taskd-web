import styles from "./Badge.module.css";

type BadgeProps = {
  label: string;
  variant?: "success" | "warning" | "danger" | "neutral";
};

export function Badge({
  label,
  variant = "neutral",
}: BadgeProps) {
  return (
    <span className={`${styles.badge} ${styles[variant]}`}>
      {label}
    </span>
  );
}
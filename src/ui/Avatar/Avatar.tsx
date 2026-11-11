import styles from "./Avatar.module.css";

type AvatarProps = {
  name: string;
  imageUrl?: string;
  size?: "small" | "medium" | "large";
};

export function Avatar({
  name,
  imageUrl,
  size = "medium",
}: AvatarProps) {
  const initials = name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className={`${styles.avatar} ${styles[size]}`}>
      {imageUrl ? (
        <img src={imageUrl} alt={name} />
      ) : (
        <span>{initials}</span>
      )}
    </div>
  );
}
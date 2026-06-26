import { type ButtonHTMLAttributes, type ReactNode } from "react";
import "./Button.css";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Variante visual do botão */
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  /** Tamanho do botão */
  size?: "sm" | "md" | "lg";
  /** Estado de carregamento */
  loading?: boolean;v
  /** Ícone à esquerda do texto */
  icon?: ReactNode;
  /** Botão ocupa toda a largura disponível */
  fullWidth?: boolean;
}

const Button = ({
  variant = "primary",
  size = "md",
  loading = false,
  icon,
  fullWidth = false,
  children,
  disabled,
  className = "",
  ...rest
}: ButtonProps) => {
  const classes = [
    "btn",
    `btn--${variant}`,
    `btn--${size}`,
    fullWidth ? "btn--full" : "",
    loading ? "btn--loading" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      className={classes}
      disabled={disabled || loading}
      {...rest}
    >
      {loading ? (
        <span className="btn__spinner" aria-hidden="true" />
      ) : icon ? (
        <span className="btn__icon">{icon}</span>
      ) : null}
      {children && <span className="btn__text">{children}</span>}
    </button>
  );
};

export default Button;

import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';

const variants = {
  primary: 'bg-aqua text-ink-950 hover:bg-white',
  accent: 'bg-sun text-ink-950 hover:bg-white',
  dark: 'bg-ink-950 text-white hover:bg-ink-700',
  outline: 'border border-white/20 text-white hover:border-aqua hover:text-aqua',
  ghost: 'text-aqua hover:text-white px-0',
};

const sizes = {
  sm: 'h-9 px-4 text-xs',
  md: 'h-11 px-5 text-sm',
  lg: 'h-14 px-7 text-base',
};

/** One button for every action: pass `to` (router link), `href` (external) or onClick. */
export default function Button({
  variant = 'primary',
  size = 'md',
  to,
  href,
  icon,
  iconRight,
  className = '',
  children,
  ...rest
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full font-bold tracking-wide transition duration-200 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-inherit ${variants[variant]} ${sizes[size]} ${className}`;
  const content = (
    <>
      {icon && <Icon name={icon} size={18} />}
      {children}
      {iconRight && <Icon name={iconRight} size={18} />}
    </>
  );

  if (to) return <Link to={to} className={classes} {...rest}>{content}</Link>;
  if (href) {
    const external = /^https?:/.test(href);
    return (
      <a href={href} className={classes} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
        {content}
      </a>
    );
  }
  return <button type="button" className={classes} {...rest}>{content}</button>;
}

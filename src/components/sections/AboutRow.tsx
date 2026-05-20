import {
  Clock,
  Coins,
  CreditCard,
  FileText,
  Gamepad2,
  Gift,
  Lock,
  MessageCircle,
  Scale,
  Smartphone,
  Sparkles,
  Tag,
  Trophy,
} from "lucide-react";

const iconMap = {
  gamepad: Gamepad2,
  gift: Gift,
  coins: Coins,
  tag: Tag,
  fileText: FileText,
  trophy: Trophy,
  sparkles: Sparkles,
  smartphone: Smartphone,
  messageCircle: MessageCircle,
  lock: Lock,
  scale: Scale,
  creditCard: CreditCard,
  clock: Clock,
} as const;

type IconName = keyof typeof iconMap;

type Props = {
  icon: IconName;
  label: string;
  value: string;
  isFirst: boolean;
};

export default function AboutRow({ icon, label, value, isFirst }: Props) {
  const Icon = iconMap[icon];

  return (
    <tr
      className={`${isFirst ? "" : "border-t border-[var(--color-border)]"} odd:bg-[var(--color-surface-card)] even:bg-[var(--color-surface-raised)]`}
    >
      <th
        scope="row"
        className="w-[42%] px-4 py-4 text-left align-top text-base font-semibold text-white sm:px-6 sm:align-middle"
      >
        <span className="inline-flex items-center gap-3">
          {Icon ? (
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-brand-primary-light)] text-[var(--color-brand-primary)]">
              <Icon className="h-5 w-5" />
            </span>
          ) : null}
          <span>{label}</span>
        </span>
      </th>
      <td className="px-4 py-4 align-top text-base text-[var(--color-text-muted)] sm:px-6 sm:align-middle">
        {value}
      </td>
    </tr>
  );
}

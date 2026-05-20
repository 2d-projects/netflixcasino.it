type Props = {
  data: unknown;
};

export default function JsonLd({ data }: Props) {
  if (!data) return null;

  const json = JSON.stringify(data);

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
      suppressHydrationWarning
    />
  );
}


import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic';

export default async function PlaygroundRoute() {
  if (process.env.NODE_ENV === 'production') {
    notFound();
  }

  const { default: Playground } = await import('@/design-system/playground/Playground');
  return <Playground />;
}

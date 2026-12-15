import Container from '@/shared/components/ui/Container.jsx';
import Button from '@/shared/components/ui/Button.jsx';

export default function NotFoundPage() {
  return (
    <Container className="py-32 text-center">
      <p className="eyebrow">404</p>
      <h1 className="display-caps mt-4 text-5xl">Page not found</h1>
      <Button to="/" className="mt-8">Back home</Button>
    </Container>
  );
}

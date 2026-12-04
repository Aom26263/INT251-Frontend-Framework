import { useEffect, useRef } from 'react';
import { useParams } from 'react-router';

export function CategoryDelete({ onDelete }: { onDelete: (id: string) => void }) {
  const { categoryId } = useParams();
  const deletedIdRef = useRef<string | null>(null);

  useEffect(() => {
    if (!categoryId || deletedIdRef.current === categoryId) {
      return;
    }
    deletedIdRef.current = categoryId;
    onDelete(categoryId);
  }, [categoryId, onDelete]);
  return null;
}

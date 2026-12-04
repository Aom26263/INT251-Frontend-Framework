import { useEffect, useRef } from 'react';
import { useParams } from 'react-router';

export function  FoodDelete({onDelete} : { onDelete: (id: string) => void}) {
  const {foodId} = useParams();
  const deletedIdRef = useRef<string | null>(null);
  
  useEffect(() => {
    if (!foodId || deletedIdRef.current === foodId) {
      return;
    }
    deletedIdRef.current = foodId;
    onDelete(foodId);
  }, [foodId, onDelete]);
  return null;
}
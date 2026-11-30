import { CardSkeletons, Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return <div className="container-shell page-space" aria-busy="true"><Skeleton className="mb-5 h-8 w-36" /><Skeleton className="mb-10 h-16 w-3/5" /><CardSkeletons label="Загрузка страницы" /></div>;
}

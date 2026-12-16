import { router } from '@inertiajs/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { PaginatedData } from '@/types';

interface PaginationProps<T> {
    data: PaginatedData<T>;
    basePath: string;
    itemName?: string;
}

function getPaginationUrl(url: string, basePath: string): string {
    try {
        const parsed = new URL(url, window.location.origin);

        return `${basePath}${parsed.search}`;
    } catch {
        return url;
    }
}

export function Pagination<T>({
    data,
    basePath,
    itemName = 'items',
}: PaginationProps<T>) {
    if (data.last_page <= 1) {
        return null;
    }

    return (
        <div className="flex flex-wrap items-center justify-between gap-2 px-2">
            <p className="text-sm text-muted-foreground">
                Showing {data.from}–{data.to} of {data.total} {itemName}
            </p>
            <div className="flex flex-wrap items-center gap-1">
                {data.links.map((link, i) => {
                    const isPrevious = i === 0;
                    const isNext = i === data.links.length - 1;

                    return (
                        <Button
                            key={i}
                            variant={link.active ? 'default' : 'outline'}
                            size="sm"
                            disabled={!link.url}
                            onClick={() =>
                                link.url &&
                                router.get(
                                    getPaginationUrl(link.url, basePath),
                                    {},
                                    {
                                        preserveState: true,
                                        preserveScroll: true,
                                    },
                                )
                            }
                            className="h-8 min-w-8 gap-1"
                        >
                            {isPrevious ? (
                                <>
                                    <ChevronLeft className="size-4" />
                                    <span>Previous</span>
                                </>
                            ) : isNext ? (
                                <>
                                    <span>Next</span>
                                    <ChevronRight className="size-4" />
                                </>
                            ) : (
                                link.label
                            )}
                        </Button>
                    );
                })}
            </div>
        </div>
    );
}

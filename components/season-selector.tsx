"use client";

import { useRouter } from "next/navigation";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export function SeasonSelector({ currentSeason }: { currentSeason: string }) {
    const router = useRouter();
    const seasons = Array.from({ length: new Date().getFullYear() - 1949 }, (_, i) => String(new Date().getFullYear() - i));

    return (
        <Select
            value={currentSeason}
            onValueChange={(value) => router.push(`/${value}`)}
        >
            <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select season" />
            </SelectTrigger>
            <SelectContent>
                {seasons.map((year) => (
                    <SelectItem key={year} value={year}>{year}</SelectItem>
                ))}
            </SelectContent>
        </Select>
    );
}
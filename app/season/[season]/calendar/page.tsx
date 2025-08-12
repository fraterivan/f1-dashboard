import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { getRaceCalendar } from "@/lib/jolpica"

export default async function CalendarPage({ params }: { params: { season: string } }) {
  const season = params.season

  try {
    const races = await getRaceCalendar(season)

    return (
      <main className="flex-1 p-4 md:p-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6">
            <h1 className="text-2xl font-bold">Race Calendar - {season}</h1>
            <p className="text-muted-foreground">Complete schedule for the {season} Formula 1 season</p>
          </div>

          {/* Bento Grid for Calendar */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {races?.map((race: any) => (
              <Card key={race.round} className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="w-12 h-8 flex items-center justify-center font-bold">
                      R{race.round}
                    </Badge>
                    {race.Results && (
                      <Badge variant="secondary" className="text-xs">
                        Completed
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="space-y-2">
                    <h3 className="font-bold text-lg leading-tight">{race.raceName}</h3>
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-muted-foreground">{race.Circuit.circuitName}</p>
                      <p className="text-sm text-muted-foreground">
                        {race.Circuit.Location.locality}, {race.Circuit.Location.country}
                      </p>
                    </div>
                    <div className="pt-2 border-t">
                      <p className="font-medium">{race.date}</p>
                      {race.time && <p className="text-sm text-muted-foreground">{race.time}</p>}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    )
  } catch (error) {
    return (
      <main className="flex-1 p-6">
        <Card>
          <CardContent className="pt-6">
            <p className="text-center text-muted-foreground">
              Unable to load calendar for the {season} season. Please try a different year.
            </p>
          </CardContent>
        </Card>
      </main>
    )
  }
}

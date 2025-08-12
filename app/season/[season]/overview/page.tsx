import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { getDriverStandings, getConstructorStandings, getRaceCalendar } from "@/lib/jolpica"

export default async function OverviewPage({ params }: { params: { season: string } }) {
  const season = params.season

  try {
    const [drivers, constructors, races] = await Promise.all([
      getDriverStandings(season),
      getConstructorStandings(season),
      getRaceCalendar(season),
    ])

    const champion = drivers?.[0]
    const constructorChampion = constructors?.[0]
    const totalRaces = races?.length || 0
    const completedRaces = races?.filter((race: any) => race.Results)?.length || 0

    return (
      <main className="flex-1 p-4 md:p-6">
        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-4 h-fit">
          {/* Season Info - Small */}
          <Card className="md:col-span-1 card-hover">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Season</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="text-3xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                {season}
              </div>
            </CardContent>
          </Card>

          {/* Total Races - Small */}
          <Card className="md:col-span-1 card-hover">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Races</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="text-3xl font-bold">{totalRaces}</div>
              <p className="text-xs text-muted-foreground mt-1">{completedRaces} completed</p>
            </CardContent>
          </Card>

          {/* Driver Champion - Medium */}
          {champion && (
            <Card className="md:col-span-2 lg:col-span-2 card-hover">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Driver Champion</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex items-center gap-3">
                  <Badge className="w-12 h-12 rounded-full text-lg font-bold bg-gradient-to-r from-yellow-400 to-yellow-600 text-yellow-900 dark:text-yellow-100">
                    1
                  </Badge>
                  <div>
                    <div className="text-xl font-bold">
                      {champion.Driver.givenName} {champion.Driver.familyName}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {champion.points} points • {champion.wins} wins
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Constructor Champion - Medium */}
          {constructorChampion && (
            <Card className="md:col-span-2 lg:col-span-2 card-hover">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Constructor Champion</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex items-center gap-3">
                  <Badge className="w-12 h-12 rounded-full text-lg font-bold bg-gradient-to-r from-yellow-400 to-yellow-600 text-yellow-900 dark:text-yellow-100">
                    1
                  </Badge>
                  <div>
                    <div className="text-xl font-bold">{constructorChampion.Constructor.name}</div>
                    <p className="text-sm text-muted-foreground">
                      {constructorChampion.points} points • {constructorChampion.wins} wins
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Top Drivers - Large */}
          <Card className="md:col-span-2 lg:col-span-2 xl:col-span-2 row-span-2 card-hover">
            <CardHeader>
              <CardTitle className="text-lg">Driver Standings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {drivers?.slice(0, 8).map((driver: any) => (
                  <div
                    key={driver.Driver.driverId}
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <Badge
                      variant={Number.parseInt(driver.position) <= 3 ? "default" : "outline"}
                      className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                    >
                      {driver.position}
                    </Badge>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate text-sm">
                        {driver.Driver.givenName} {driver.Driver.familyName}
                      </p>
                      <p className="text-xs text-muted-foreground truncate">{driver.Constructors[0]?.name}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="font-bold text-sm">{driver.points}</p>
                      <p className="text-xs text-muted-foreground">{driver.wins}W</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Constructor Standings - Large */}
          <Card className="md:col-span-2 lg:col-span-2 xl:col-span-2 row-span-2 card-hover">
            <CardHeader>
              <CardTitle className="text-lg">Constructor Standings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {constructors?.slice(0, 8).map((constructor: any) => (
                  <div
                    key={constructor.Constructor.constructorId}
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <Badge
                      variant={Number.parseInt(constructor.position) <= 3 ? "default" : "outline"}
                      className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                    >
                      {constructor.position}
                    </Badge>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate text-sm">{constructor.Constructor.name}</p>
                      <p className="text-xs text-muted-foreground">{constructor.Constructor.nationality}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="font-bold text-sm">{constructor.points}</p>
                      <p className="text-xs text-muted-foreground">{constructor.wins}W</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Races - Wide */}
          {races && races.length > 0 && (
            <Card className="md:col-span-2 lg:col-span-4 xl:col-span-2 card-hover">
              <CardHeader>
                <CardTitle className="text-lg">Recent Races</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {races
                    .slice(-4)
                    .reverse()
                    .map((race: any) => (
                      <div
                        key={race.round}
                        className="flex items-center justify-between p-3 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors"
                      >
                        <div className="flex items-center gap-3 flex-1 min-w-0">
                          <Badge
                            variant="outline"
                            className="w-10 h-6 flex items-center justify-center text-xs flex-shrink-0"
                          >
                            R{race.round}
                          </Badge>
                          <div className="min-w-0 flex-1">
                            <p className="font-medium text-sm truncate">{race.raceName}</p>
                            <p className="text-xs text-muted-foreground truncate">{race.Circuit.Location.country}</p>
                          </div>
                        </div>
                        <div className="text-right flex-shrink-0 ml-3">
                          <p className="text-xs font-medium">{race.date}</p>
                          {race.Results && (
                            <Badge variant="secondary" className="text-xs mt-1">
                              Done
                            </Badge>
                          )}
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    )
  } catch (error) {
    return (
      <main className="flex-1 p-6">
        <Card>
          <CardContent className="pt-6">
            <p className="text-center text-muted-foreground">
              Unable to load data for the {season} season. Please try a different year.
            </p>
          </CardContent>
        </Card>
      </main>
    )
  }
}

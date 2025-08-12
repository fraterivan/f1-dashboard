import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { getConstructorStandings, getDriverStandings } from "@/lib/jolpica"

export default async function TeamsPage({ params }: { params: { season: string } }) {
  const season = params.season

  try {
    const [constructors, drivers] = await Promise.all([getConstructorStandings(season), getDriverStandings(season)])

    // Group drivers by constructor
    const teamDrivers = drivers?.reduce((acc: any, driver: any) => {
      const constructorId = driver.Constructors[0]?.constructorId
      if (!acc[constructorId]) {
        acc[constructorId] = []
      }
      acc[constructorId].push(driver)
      return acc
    }, {})

    return (
      <main className="flex-1 p-4 md:p-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-6">
            <h1 className="text-2xl font-bold">Teams - {season}</h1>
            <p className="text-muted-foreground">Constructor standings and driver lineups</p>
          </div>

          {/* Bento Grid for Teams */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {constructors?.map((constructor: any) => {
              const constructorDrivers = teamDrivers?.[constructor.Constructor.constructorId] || []

              return (
                <Card key={constructor.Constructor.constructorId} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-4">
                        <Badge
                          variant={Number.parseInt(constructor.position) <= 3 ? "default" : "outline"}
                          className="w-12 h-12 rounded-full p-0 flex items-center justify-center text-lg font-bold flex-shrink-0"
                        >
                          {constructor.position}
                        </Badge>
                        <div className="min-w-0">
                          <CardTitle className="text-xl">{constructor.Constructor.name}</CardTitle>
                          <p className="text-sm text-muted-foreground">{constructor.Constructor.nationality}</p>
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="text-2xl font-bold">{constructor.points}</p>
                        <p className="text-sm text-muted-foreground">points</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold mb-3 text-sm text-muted-foreground uppercase tracking-wide">
                          Statistics
                        </h4>
                        <div className="space-y-2">
                          <div className="flex justify-between items-center p-2 bg-muted/30 rounded">
                            <span className="text-sm">Race Wins</span>
                            <Badge variant="outline" className="font-bold">
                              {constructor.wins}
                            </Badge>
                          </div>
                          <div className="flex justify-between items-center p-2 bg-muted/30 rounded">
                            <span className="text-sm">Championship Position</span>
                            <Badge variant="outline" className="font-bold">
                              #{constructor.position}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-3 text-sm text-muted-foreground uppercase tracking-wide">
                          Drivers
                        </h4>
                        <div className="space-y-2">
                          {constructorDrivers.map((driver: any) => (
                            <div
                              key={driver.Driver.driverId}
                              className="flex items-center justify-between p-3 bg-muted/30 rounded-lg"
                            >
                              <div className="flex items-center gap-3 min-w-0 flex-1">
                                <Badge
                                  variant={Number.parseInt(driver.position) <= 10 ? "default" : "outline"}
                                  className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                                >
                                  {driver.position}
                                </Badge>
                                <div className="min-w-0 flex-1">
                                  <p className="font-medium text-sm truncate">
                                    {driver.Driver.givenName} {driver.Driver.familyName}
                                  </p>
                                  <p className="text-xs text-muted-foreground">
                                    {driver.points} pts • {driver.wins} wins
                                  </p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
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
              Unable to load teams data for the {season} season. Please try a different year.
            </p>
          </CardContent>
        </Card>
      </main>
    )
  }
}

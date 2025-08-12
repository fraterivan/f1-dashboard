import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { getDriverStandings, getConstructorStandings } from "@/lib/jolpica"

export default async function StandingsPage({ params }: { params: { season: string } }) {
  const season = params.season

  try {
    const [drivers, constructors] = await Promise.all([getDriverStandings(season), getConstructorStandings(season)])

    return (
      <main className="flex-1 p-4 md:p-6">
        <div className="max-w-6xl mx-auto">
          <Tabs defaultValue="drivers" className="space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold">Championship Standings - {season}</h1>
              <TabsList className="grid w-fit grid-cols-2">
                <TabsTrigger value="drivers" className="px-6">
                  Drivers
                </TabsTrigger>
                <TabsTrigger value="constructors" className="px-6">
                  Constructors
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="drivers" className="space-y-0">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Driver Championship</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow className="border-b">
                          <TableHead className="w-16 text-center">Pos</TableHead>
                          <TableHead className="min-w-[200px]">Driver</TableHead>
                          <TableHead className="min-w-[150px]">Team</TableHead>
                          <TableHead className="w-32">Nationality</TableHead>
                          <TableHead className="w-20 text-right">Points</TableHead>
                          <TableHead className="w-16 text-right">Wins</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {drivers?.map((driver: any) => (
                          <TableRow key={driver.Driver.driverId} className="hover:bg-muted/50">
                            <TableCell className="text-center">
                              <Badge
                                variant={Number.parseInt(driver.position) <= 3 ? "default" : "outline"}
                                className="w-8 h-8 rounded-full p-0 flex items-center justify-center font-bold"
                              >
                                {driver.position}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <div className="font-medium">
                                {driver.Driver.givenName} {driver.Driver.familyName}
                              </div>
                              <div className="text-sm text-muted-foreground">{driver.Driver.nationality}</div>
                            </TableCell>
                            <TableCell className="font-medium">{driver.Constructors[0]?.name}</TableCell>
                            <TableCell className="text-sm">{driver.Driver.nationality}</TableCell>
                            <TableCell className="text-right font-bold text-lg">{driver.points}</TableCell>
                            <TableCell className="text-right font-medium">{driver.wins}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="constructors" className="space-y-0">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Constructor Championship</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow className="border-b">
                          <TableHead className="w-16 text-center">Pos</TableHead>
                          <TableHead className="min-w-[200px]">Constructor</TableHead>
                          <TableHead className="w-32">Nationality</TableHead>
                          <TableHead className="w-20 text-right">Points</TableHead>
                          <TableHead className="w-16 text-right">Wins</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {constructors?.map((constructor: any) => (
                          <TableRow key={constructor.Constructor.constructorId} className="hover:bg-muted/50">
                            <TableCell className="text-center">
                              <Badge
                                variant={Number.parseInt(constructor.position) <= 3 ? "default" : "outline"}
                                className="w-8 h-8 rounded-full p-0 flex items-center justify-center font-bold"
                              >
                                {constructor.position}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <div className="font-medium text-lg">{constructor.Constructor.name}</div>
                              <div className="text-sm text-muted-foreground">{constructor.Constructor.nationality}</div>
                            </TableCell>
                            <TableCell className="text-sm">{constructor.Constructor.nationality}</TableCell>
                            <TableCell className="text-right font-bold text-lg">{constructor.points}</TableCell>
                            <TableCell className="text-right font-medium">{constructor.wins}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    )
  } catch (error) {
    return (
      <main className="flex-1 p-6">
        <Card>
          <CardContent className="pt-6">
            <p className="text-center text-muted-foreground">
              Unable to load standings for the {season} season. Please try a different year.
            </p>
          </CardContent>
        </Card>
      </main>
    )
  }
}

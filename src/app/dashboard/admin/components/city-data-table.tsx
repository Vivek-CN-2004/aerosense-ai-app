import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { getTopPollutedCities } from "@/lib/data"
import { getAqiInfo } from "@/lib/utils"

export async function CityDataTable() {
  const cities = await getTopPollutedCities(5)
  return (
     <Card>
        <CardHeader>
          <CardTitle>Top Polluted Cities</CardTitle>
          <CardDescription>
            A list of the cities with the highest AQI today.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>City</TableHead>
                <TableHead>AQI Category</TableHead>
                <TableHead className="text-right">AQI Value</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {cities.map((city) => {
                const { className } = getAqiInfo(city.aqi);
                return (
                <TableRow key={city.city}>
                  <TableCell>
                    <div className="font-medium">{city.city}</div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={className}>{city.category}</Badge>
                  </TableCell>
                  <TableCell className="text-right">{city.aqi}</TableCell>
                </TableRow>
              )})}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
  )
}

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"

export function BroadcastForm() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Issue Advisory</CardTitle>
                <CardDescription>Broadcast an alert to all users. Example: "AQI in Delhi is Hazardous. Avoid outdoor activities."</CardDescription>
            </CardHeader>
            <CardContent>
                 <form className="space-y-4">
                    <Textarea placeholder="Type your advisory message here." />
                    <Button>Broadcast Alert</Button>
                </form>
            </CardContent>
        </Card>
    )
}

'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { educationData } from '@/lib/education-data';

export default function EducationPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Know Your Air</h1>
        <p className="text-muted-foreground">
          An educational guide to understanding air quality and its effects.
        </p>
      </div>

      <Card>
        <CardHeader>
            <CardTitle>Educational Topics</CardTitle>
            <CardDescription>Click on a topic to learn more.</CardDescription>
        </CardHeader>
        <CardContent>
            <Accordion type="single" collapsible className="w-full">
                {educationData.map(item => (
                <AccordionItem value={`item-${item.id}`} key={item.id}>
                    <AccordionTrigger className="text-lg">{item.title}</AccordionTrigger>
                    <AccordionContent className="space-y-4 text-base">
                        <div>
                            <h4 className="font-semibold text-foreground">What it is:</h4>
                            <p className="text-muted-foreground">{item.explanation}</p>
                        </div>
                         <div>
                            <h4 className="font-semibold text-foreground">Why it matters:</h4>
                            <p className="text-muted-foreground">{item.whyItMatters}</p>
                        </div>
                        {item.tips && (
                             <div>
                                <h4 className="font-semibold text-foreground">Helpful Tips:</h4>
                                <ul className="list-disc pl-5 text-muted-foreground">
                                    {item.tips.map((tip, index) => (
                                        <li key={index}>{tip}</li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </AccordionContent>
                </AccordionItem>
                ))}
            </Accordion>
        </CardContent>
      </Card>
    </div>
  );
}

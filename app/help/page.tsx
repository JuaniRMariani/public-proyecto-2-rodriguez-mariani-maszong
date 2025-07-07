"use client"

import { Search , Clock } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"


const faqData = [
  {
    id: "shipping",
    question: "What are the shipping times?",
    answer:
      "Standard shipping takes 3-5 business days. Express shipping arrives in 1-2 business days. For special or customized products, the time may extend to 7-10 business days.",
  },
  {
    id: "returns",
    question: "What is the return policy?",
    answer:
      "We accept returns within 30 days of purchase. Products must be in original, unused condition with tags. Return shipping costs are the responsibility of the customer, except in cases of defective products.",
  },
  {
    id: "warranty",
    question: "What warranty do the products have?",
    answer:
      "All our products come with a manufacturer’s warranty. Ropes and harnesses have a 2-year warranty, hardware has 5 years, and helmets have 3 years. The warranty covers manufacturing defects, not normal wear and tear.",
  },
  {
    id: "sizing",
    question: "How do I choose the right size?",
    answer:
      "Each product has a specific size guide. For harnesses, measure your waist and legs. For climbing shoes, we recommend choosing 1-2 sizes smaller than your regular footwear. If you’re unsure, contact us for personalized assistance.",
  },
  {
    id: "care",
    question: "How do I take care of my climbing gear?",
    answer:
      "Clean your gear after each use, especially if it was exposed to salt or sand. Store it in a dry, ventilated place away from direct sunlight. Regularly inspect it for wear or damage. Retire any damaged equipment from use.",
  },
  {
    id: "payment",
    question: "What payment methods do you accept?",
    answer:
      "We accept credit and debit cards (Visa, Mastercard, American Express), PayPal, bank transfers, and cash payments in our physical stores. We also offer interest-free financing on purchases over $200.",
  },
];


export default function HelpPage() {

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">¿How can we help you?</h1>
          <p className="text-xl mb-8">Find quick answers to your questions or contact us directly</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* FAQ Section */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
              <Accordion type="single" collapsible className="space-y-4">
                {faqData.map((faq) => (
                  <AccordionItem key={faq.id} value={faq.id} className="bg-white rounded-lg border">
                    <AccordionTrigger className="px-6 py-4 hover:no-underline">
                      <span className="text-left font-medium">{faq.question}</span>
                    </AccordionTrigger>
                    <AccordionContent className="px-6 pb-4">
                      <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
           

            {/* Hours Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Office Hours
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm">Monday - Friday</span>
                  <span className="text-sm font-medium">9:00 - 18:00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Saturday</span>
                  <span className="text-sm font-medium">10:00 - 16:00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Sunday</span>
                  <span className="text-sm font-medium">Closed</span>
                </div>
                <Badge variant="secondary" className="w-full justify-center mt-3">
                  Answers in less than 2 hours
                </Badge>
              </CardContent>
            </Card>
            
          </div>
        </div>
      </div>

    </div>
  )
}

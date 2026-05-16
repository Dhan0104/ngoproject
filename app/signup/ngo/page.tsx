"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Heart } from "lucide-react"
import { NGOBasicDetailsStep } from "@/components/ngo-registration/basic-details-step"
import { NGOLegalDetailsStep } from "@/components/ngo-registration/legal-details-step"
import { NGOContactPersonStep } from "@/components/ngo-registration/contact-person-step"
import { toast } from "sonner"

type NGOFormData = {
  basic: any
  legal: any
  contact: any
}

export default function NGOSignUpPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1)
  const [formData, setFormData] = useState<NGOFormData>({
    basic: {},
    legal: {},
    contact: {},
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleBasicSubmit = (data: any) => {
    setFormData((prev) => ({ ...prev, basic: data }))
    setCurrentStep(2)
  }

  const handleLegalSubmit = (data: any) => {
    setFormData((prev) => ({ ...prev, legal: data }))
    setCurrentStep(3)
  }

  const handleContactSubmit = async (data: any) => {
    setIsSubmitting(true)

    try {
      const completeData = {
        ...formData.basic,
        ...formData.legal,
        contactPerson: data,
      }

      const response = await fetch("/api/auth/signup/ngo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(completeData),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || "Registration failed")
      }

      toast.success("NGO registered successfully! Pending admin approval.")
      router.push("/signin")
    } catch (error: any) {
      toast.error(error.message || "Something went wrong")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-secondary/30 px-4 py-12">
      <div className="mx-auto max-w-4xl">
        <Card>
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary">
              <Heart className="h-7 w-7 text-primary-foreground" />
            </div>
            <CardTitle className="text-2xl">NGO Registration</CardTitle>
            <CardDescription>Register your organization and make a difference</CardDescription>

            <div className="mt-6 flex items-center justify-center gap-4">
              <div className="flex items-center">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold ${
                    currentStep >= 1 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                  }`}
                >
                  1
                </div>
                <span className="ml-2 text-sm font-medium">Basic Details</span>
              </div>
              <div className={`h-px w-12 ${currentStep >= 2 ? "bg-primary" : "bg-muted"}`} />
              <div className="flex items-center">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold ${
                    currentStep >= 2 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                  }`}
                >
                  2
                </div>
                <span className="ml-2 text-sm font-medium">Legal Details</span>
              </div>
              <div className={`h-px w-12 ${currentStep >= 3 ? "bg-primary" : "bg-muted"}`} />
              <div className="flex items-center">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold ${
                    currentStep >= 3 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                  }`}
                >
                  3
                </div>
                <span className="ml-2 text-sm font-medium">Contact Person</span>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            {currentStep === 1 && <NGOBasicDetailsStep onNext={handleBasicSubmit} initialData={formData.basic} />}
            {currentStep === 2 && (
              <NGOLegalDetailsStep
                onNext={handleLegalSubmit}
                onBack={() => setCurrentStep(1)}
                initialData={formData.legal}
              />
            )}
            {currentStep === 3 && (
              <NGOContactPersonStep
                onSubmit={handleContactSubmit}
                onBack={() => setCurrentStep(2)}
                initialData={formData.contact}
                isSubmitting={isSubmitting}
              />
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { ngoContactPersonSchema } from "@/lib/validations"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import Link from "next/link"
import type { z } from "zod"

type ContactPersonFormData = z.infer<typeof ngoContactPersonSchema>

interface ContactPersonStepProps {
  onSubmit: (data: ContactPersonFormData) => void
  onBack: () => void
  initialData?: Partial<ContactPersonFormData>
  isSubmitting: boolean
}

export function NGOContactPersonStep({ onSubmit, onBack, initialData, isSubmitting }: ContactPersonStepProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<ContactPersonFormData>({
    resolver: zodResolver(ngoContactPersonSchema),
    defaultValues: { ...initialData, declaration: false },
  })

  const declaration = watch("declaration")

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Contact Person Details</h3>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="fullName">
              Full Name <span className="text-destructive">*</span>
            </Label>
            <Input id="fullName" placeholder="Enter contact person's full name" {...register("fullName")} />
            {errors.fullName && <p className="text-sm text-destructive">{errors.fullName.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="position">
              Position / Role in NGO <span className="text-destructive">*</span>
            </Label>
            <Input id="position" placeholder="e.g., President, Vice-President, Secretary" {...register("position")} />
            {errors.position && <p className="text-sm text-destructive">{errors.position.message}</p>}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="contactPhone">
              Phone Number <span className="text-destructive">*</span>
            </Label>
            <Input id="contactPhone" placeholder="Enter contact phone number" {...register("phone")} />
            {errors.phone && <p className="text-sm text-destructive">{errors.phone.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="contactEmail">
              Email Address <span className="text-destructive">*</span>
            </Label>
            <Input id="contactEmail" type="email" placeholder="Enter contact email address" {...register("email")} />
            {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="contactAddress">
            Address <span className="text-destructive">*</span>
          </Label>
          <Input id="contactAddress" placeholder="Enter contact person's address" {...register("address")} />
          {errors.address && <p className="text-sm text-destructive">{errors.address.message}</p>}
        </div>
      </div>

      <div className="space-y-4 rounded-md bg-secondary/30 p-4">
        <h4 className="font-semibold">Declaration & Signature</h4>
        <div className="flex items-start space-x-2">
          <Checkbox
            id="declaration"
            checked={declaration}
            onCheckedChange={(checked: boolean) => setValue("declaration", checked)}
          />
          <Label htmlFor="declaration" className="text-sm leading-relaxed">
            I hereby certify that all the information provided and documents uploaded are true, accurate, and complete
            to the best of my knowledge. I understand that any false information may result in the rejection of this
            application or cancellation of registration.
          </Label>
        </div>
        {errors.declaration && <p className="text-sm text-destructive">{errors.declaration.message}</p>}
      </div>

      <div className="flex justify-between">
        <Button type="button" variant="outline" onClick={onBack} disabled={isSubmitting}>
          Previous
        </Button>
        <div className="flex items-center gap-4">
          <div className="text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link href="/signin" className="font-medium text-primary hover:underline">
              Sign In
            </Link>
          </div>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Submit Registration"}
          </Button>
        </div>
      </div>
    </form>
  )
}

"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { ngoLegalDetailsSchema } from "@/lib/validations"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { z } from "zod"

type LegalDetailsFormData = z.infer<typeof ngoLegalDetailsSchema>

interface LegalDetailsStepProps {
  onNext: (data: LegalDetailsFormData) => void
  onBack: () => void
  initialData?: Partial<LegalDetailsFormData>
}

export function NGOLegalDetailsStep({ onNext, onBack, initialData }: LegalDetailsStepProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LegalDetailsFormData>({
    resolver: zodResolver(ngoLegalDetailsSchema),
    defaultValues: initialData,
  })

  return (
    <form onSubmit={handleSubmit(onNext)} className="space-y-6">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Legal Details</h3>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="registrationNumber">
              Registration Number <span className="text-destructive">*</span>
            </Label>
            <Input
              id="registrationNumber"
              placeholder="Enter registration number"
              {...register("registrationNumber")}
            />
            {errors.registrationNumber && (
              <p className="text-sm text-destructive">{errors.registrationNumber.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="legalStatus">
              Legal Status <span className="text-destructive">*</span>
            </Label>
            <Input id="legalStatus" placeholder="e.g., Registered, Trust, Society" {...register("legalStatus")} />
            {errors.legalStatus && <p className="text-sm text-destructive">{errors.legalStatus.message}</p>}
          </div>
        </div>

        <div className="space-y-2">
          <Label>Documents (Optional)</Label>
          <p className="text-sm text-muted-foreground">Upload your registration certificate and other documents</p>
          <Input type="file" multiple accept=".pdf,.jpg,.jpeg,.png" />
        </div>
      </div>

      <div className="flex justify-between">
        <Button type="button" variant="outline" onClick={onBack}>
          Previous
        </Button>
        <Button type="submit">Next</Button>
      </div>
    </form>
  )
}

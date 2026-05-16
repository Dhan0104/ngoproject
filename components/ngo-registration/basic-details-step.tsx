"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { ngoBasicDetailsSchema } from "@/lib/validations"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Info } from "lucide-react"
import type { z } from "zod"

type BasicDetailsFormData = z.infer<typeof ngoBasicDetailsSchema>

interface BasicDetailsStepProps {
  onNext: (data: BasicDetailsFormData) => void
  initialData?: Partial<BasicDetailsFormData>
}

export function NGOBasicDetailsStep({ onNext, initialData }: BasicDetailsStepProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BasicDetailsFormData>({
    resolver: zodResolver(ngoBasicDetailsSchema),
    defaultValues: initialData,
  })

  return (
    <form onSubmit={handleSubmit(onNext)} className="space-y-6">
      <Alert>
        <Info className="h-4 w-4" />
        <AlertDescription>Fields marked with * are required. Please fill them.</AlertDescription>
      </Alert>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Basic Details</h3>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="ngoName">
              NGO Name <span className="text-destructive">*</span>
            </Label>
            <Input id="ngoName" placeholder="Enter NGO name" {...register("ngoName")} />
            {errors.ngoName && <p className="text-sm text-destructive">{errors.ngoName.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="registrationDate">
              Registration Date <span className="text-destructive">*</span>
            </Label>
            <Input id="registrationDate" type="date" {...register("registrationDate")} />
            {errors.registrationDate && <p className="text-sm text-destructive">{errors.registrationDate.message}</p>}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="category">
              Category <span className="text-destructive">*</span>
            </Label>
            <Input id="category" placeholder="e.g., Education, Health, Environment" {...register("category")} />
            {errors.category && <p className="text-sm text-destructive">{errors.category.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="subcategory">Subcategory</Label>
            <Input id="subcategory" placeholder="e.g., Child Education, Mental Health" {...register("subcategory")} />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="address">
              Address <span className="text-destructive">*</span>
            </Label>
            <Input id="address" placeholder="Enter complete address" {...register("address")} />
            {errors.address && <p className="text-sm text-destructive">{errors.address.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">
              Phone Number <span className="text-destructive">*</span>
            </Label>
            <Input id="phone" placeholder="Enter phone number" {...register("phone")} />
            {errors.phone && <p className="text-sm text-destructive">{errors.phone.message}</p>}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="email">
              Email Address <span className="text-destructive">*</span>
            </Label>
            <Input id="email" type="email" placeholder="Enter email address" {...register("email")} />
            {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="password">
              Password <span className="text-destructive">*</span>
            </Label>
            <Input id="password" type="password" placeholder="Enter password" {...register("password")} />
            {errors.password && <p className="text-sm text-destructive">{errors.password.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirmPassword">
              Confirm Password <span className="text-destructive">*</span>
            </Label>
            <Input
              id="confirmPassword"
              type="password"
              placeholder="Confirm password"
              {...register("confirmPassword")}
            />
            {errors.confirmPassword && <p className="text-sm text-destructive">{errors.confirmPassword.message}</p>}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="mission">Mission (Optional)</Label>
          <Textarea
            id="mission"
            placeholder="Describe your organization's mission (optional)"
            rows={4}
            {...register("mission")}
          />
        </div>
      </div>

      <div className="flex justify-end">
        <Button type="submit">Next</Button>
      </div>
    </form>
  )
}

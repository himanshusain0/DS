"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, LoaderCircle } from "lucide-react";
import { toast } from "react-toastify";
import { contactSubmissionSchema, type ContactSubmission } from "@/lib/contact-schema";
import { products } from "@/data/products";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const initialValues: ContactSubmission = {
  fullName: "",
  number: "",
  email: "",
  address: "",
  queries: "",
};

type ErrorMessageProps = { id: string; message?: string };

function ErrorMessage({ id, message }: ErrorMessageProps) {
  if (!message) return null;
  return <p id={id} role="alert" className="mt-1.5 text-xs font-medium text-destructive">{message}</p>;
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const productSlug = searchParams.get("product");
  const enquiryType = searchParams.get("enquiry");
  const selectedProduct = products.find((product) => product.slug === productSlug);
  const initialQuery = selectedProduct
    ? `I have a question about ${selectedProduct.name}.`
    : enquiryType === "product"
      ? "I have a product enquiry."
      : "";
  const [successMessage, setSuccessMessage] = useState("");
  const formValues = useMemo(() => ({ ...initialValues, queries: initialQuery }), [initialQuery]);
  const {
    register,
    handleSubmit,
    reset,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<ContactSubmission>({
    resolver: zodResolver(contactSubmissionSchema),
    defaultValues: formValues,
    mode: "onBlur",
  });

  useEffect(() => {
    reset(formValues);
  }, [formValues, reset]);

  async function onSubmit(values: ContactSubmission) {
    setSuccessMessage("");
    clearErrors("root.serverError");
    const toastId = toast.loading("Sending your enquiry...");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = await response.json().catch(() => null) as { message?: string } | null;

      if (!response.ok) {
        throw new Error(result?.message ?? "Your enquiry could not be sent. Please try again.");
      }

      const message = result?.message ?? "Your enquiry has been sent.";
      reset(formValues);
      setSuccessMessage(message);
      toast.update(toastId, {
        render: message,
        type: "success",
        isLoading: false,
        autoClose: 4500,
        closeOnClick: true,
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Your enquiry could not be sent. Please try again.";
      setError("root.serverError", { type: "server", message });
      toast.update(toastId, {
        render: message,
        type: "error",
        isLoading: false,
        autoClose: 6000,
        closeOnClick: true,
      });
    }
  }

  function onInvalid() {
    const firstError = errors.fullName?.message
      ?? errors.number?.message
      ?? errors.email?.message
      ?? errors.address?.message
      ?? errors.queries?.message;
    toast.error(firstError ?? "Please complete all required fields before sending.");
  }

  return (
    <form onSubmit={handleSubmit(onSubmit, onInvalid)} noValidate aria-busy={isSubmitting} className="space-y-5">
      <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="fullName">Full name <span aria-hidden="true" className="text-primary">*</span></Label>
          <Input
            id="fullName"
            autoComplete="name"
            placeholder="Enter your full name"
            className="mt-2 min-h-12 px-3.5"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
            {...register("fullName")}
          />
          <ErrorMessage id="fullName-error" message={errors.fullName?.message} />
        </div>

        <div>
          <Label htmlFor="number">Phone number <span aria-hidden="true" className="text-primary">*</span></Label>
          <Input
            id="number"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="Enter your phone number"
            className="mt-2 min-h-12 px-3.5"
            aria-invalid={Boolean(errors.number)}
            aria-describedby={errors.number ? "number-error" : undefined}
            {...register("number")}
          />
          <ErrorMessage id="number-error" message={errors.number?.message} />
        </div>

        <div>
          <Label htmlFor="email">Email address <span aria-hidden="true" className="text-primary">*</span></Label>
          <Input
            id="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@example.com"
            className="mt-2 min-h-12 px-3.5"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
          />
          <ErrorMessage id="email-error" message={errors.email?.message} />
        </div>

        <div>
          <Label htmlFor="address">Address <span aria-hidden="true" className="text-primary">*</span></Label>
          <Input
            id="address"
            autoComplete="street-address"
            placeholder="Enter your address"
            className="mt-2 min-h-12 px-3.5"
            aria-invalid={Boolean(errors.address)}
            aria-describedby={errors.address ? "address-error" : undefined}
            {...register("address")}
          />
          <ErrorMessage id="address-error" message={errors.address?.message} />
        </div>

        <div className="sm:col-span-2">
          <Label htmlFor="queries">Your query <span aria-hidden="true" className="text-primary">*</span></Label>
          <Textarea
            id="queries"
            rows={5}
            placeholder="Tell us how we can help..."
            className="mt-2 min-h-32 resize-y px-3.5 py-3"
            aria-invalid={Boolean(errors.queries)}
            aria-describedby={errors.queries ? "queries-error" : undefined}
            {...register("queries")}
          />
          <ErrorMessage id="queries-error" message={errors.queries?.message} />
        </div>
      </div>

      {errors.root?.serverError && (
        <p role="alert" className="rounded-xl border border-destructive/25 bg-destructive/5 px-4 py-3 text-sm text-destructive">
          {errors.root.serverError.message}
        </p>
      )}
      {successMessage && (
        <p role="status" aria-live="polite" className="rounded-xl border border-emerald-700/20 bg-emerald-700/5 px-4 py-3 text-sm font-medium text-emerald-800">
          {successMessage}
        </p>
      )}

      <div className="flex flex-col items-stretch gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-xs leading-5 text-muted-foreground">
          Your details and query will be sent to DIOMIR Professional so we can respond.
        </p>
        <Button type="submit" size="lg" disabled={isSubmitting} className="min-h-12 w-full sm:w-auto">
          {isSubmitting ? <LoaderCircle aria-hidden="true" className="animate-spin" /> : <ArrowRight aria-hidden="true" />}
          {isSubmitting ? "Sending..." : "Send enquiry"}
        </Button>
      </div>
    </form>
  );
}

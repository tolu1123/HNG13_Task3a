"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import useCartStore from "@/hooks/useCartStore";
import { createOrderNumber } from "@/lib/order";

const formSchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(80, "Name is too long"),
  city: z.string().trim().min(2, "City is required").max(80, "City is too long"),
});

type FormData = z.infer<typeof formSchema>;

const FIELDS = [
  { name: "name", label: "Name", placeholder: "Ada Obi", autoComplete: "name" },
  { name: "city", label: "City", placeholder: "Lagos", autoComplete: "address-level2" },
] as const;

/** Who the order is for. The address, delivery and payment are agreed on WhatsApp */
function CheckOutForm() {
  const router = useRouter();
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", city: "" },
  });

  const onSubmit = (values: FormData) => {
    const { items, total, setOrder } = useCartStore.getState();
    if (items.length === 0) return;
    setOrder({ number: createOrderNumber(), ...values, items, total });
    router.push("/checkout/thanks");
  };

  return (
    <form id='form-checkout' onSubmit={form.handleSubmit(onSubmit)} className='w-full'>
      <FieldGroup>
        <h2 className='text-sm font-bold text-orange-500 tracking-wide'>YOUR DETAILS</h2>
        <div className='grid sm:grid-cols-2 gap-6'>
          {FIELDS.map(({ name, label, placeholder, autoComplete }) => (
            <Controller
              key={name}
              name={name}
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <div className='flex justify-between items-center mb-1'>
                    <FieldLabel htmlFor={`form-${name}`}>{label}</FieldLabel>
                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                  </div>
                  <Input
                    {...field}
                    type='text'
                    id={`form-${name}`}
                    placeholder={placeholder}
                    autoComplete={autoComplete}
                    aria-invalid={fieldState.invalid}
                    className='focus-visible:border-orange focus-visible:border-2 focus-visible:ring-0'
                  />
                </Field>
              )}
            />
          ))}
        </div>
        <p className='text-[0.9375rem]/[166.667%] text-black/50'>
          Next, you&apos;ll send your order to us on WhatsApp, where we agree delivery and payment.
        </p>
      </FieldGroup>
    </form>
  );
}

export default CheckOutForm;

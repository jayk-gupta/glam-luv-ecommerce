import { z } from "zod";
const addressFields = [
  "fullName",
  "phone",
  "street",
  "city",
  "state",
  "country",
  "pincode",
] as const;

type AddressValues = Record<(typeof addressFields)[number], string>;

export const isEmptyAddress = (address: AddressValues) =>
  addressFields.every((field) => address[field] === "");

// The address is all or nothing: leave every field blank, or fill them all.
// An address that is already saved (it has an _id) cannot be blanked.
const addressSchema = z
  .object({
    _id: z.string().optional(),
    fullName: z.string(),
    phone: z.string(),
    street: z.string(),
    city: z.string(),
    state: z.string(),
    country: z.string(),
    pincode: z.string(),
    isDefault: z.boolean().optional(),
  })
  .superRefine((address, ctx) => {
    if (!address._id && isEmptyAddress(address)) return;

    const fail = (field: string, message: string) =>
      ctx.addIssue({ code: "custom", path: [field], message });

    for (const field of addressFields) {
      if (field === "phone") {
        // Starts with 6-9, total 10 digits
        if (!/^[6-9]\d{9}$/.test(address.phone))
          fail(field, "Enter a valid Indian phone number");
      } else if (field === "pincode") {
        if (!/^\d{6}$/.test(address.pincode))
          fail(field, "Enter a valid 6-digit Indian pincode");
      } else if (address[field] === "") {
        fail(field, "Required to save an address");
      }
    }
  });
export const formSchema = z.object({
  name: z.string(),
  phone: z
    .string()
    .min(10, "Phone must be 10 digits")
    .max(10, "Phone must be 10 digits")
    .regex(/^[6-9]\d{9}$/, "Enter a valid Indian phone number"),
  address: addressSchema.optional(), // Optional if editing only name/phone
});
export type FormSchema = z.infer<typeof formSchema>;

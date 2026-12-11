import { RootState } from "@/redux/store";
import { useCompleteSignupMutation } from "@/redux/user/authAPI";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { setCredentials } from "@/redux/user/authSlice";
import { useNavigate } from "react-router-dom";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form } from "../ui/form";
import { FormInput } from "../ui/custom/FormInput";
import { Button } from "../ui/button";
const formSchema = z
  .object({
    password: z
      .string()
      .min(8, { message: "Must be at least 8 characters" })
      .regex(/[A-Z]/, { message: "Must include an uppercase letter" })
      .regex(/[a-z]/, { message: "Must include a lowercase letter" })
      .regex(/\d/, { message: "Must include a number" }),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type FormSchema = z.infer<typeof formSchema>;

function CompleteSignupForm() {
  const email = useSelector((state: RootState) => state.auth.signupEmail);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [completeSignup, { isLoading }] = useCompleteSignupMutation();
  const form = useForm<FormSchema>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });
  async function onSubmit(values: FormSchema) {
    try {
      await completeSignup({ email, password: values.password }).unwrap();
      // The backend has set the login cookie; tell the UI too.
      dispatch(setCredentials({ email }));
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  }
  return (
    <div className="w-full max-w-md p-6 sm:p-12 rounded-2xl bg-white">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className=" flex flex-col gap-2">
            <h3 className="text-xl font-bold">Set Your Password</h3>
            <p>Email: {email}</p>
            <FormInput
              name="password"
              label="Password"
              placeholder="password"
              type="password"
              autoComplete="new-password"
              form={form}
              className="py-6"
            />
            <FormInput
              name="confirmPassword"
              label="Confirm Password"
              placeholder="confirm password"
              type="password"
              autoComplete="new-password"
              form={form}
              className="py-6"
            />
          </div>
          <div className="my-6">
            <h4 className="text-red-500 font-semibold mb-2">Required</h4>
            <ul className="text-sm text-gray-700 list-disc pl-4">
              <li>Password must be at least 8 characters long</li>
              <li>Must contain one uppercase letter</li>
              <li>Must contain one lowercase letter</li>
              <li>Must contain one number</li>
            </ul>
          </div>

          <Button
            variant="default"
            type="submit"
            className="w-full bg-gray-800 text-white"
            disabled={isLoading}
          >
            {isLoading ? "Logging In" : "Submit"}
          </Button>
        </form>
      </Form>
    </div>
  );
}

export default CompleteSignupForm;

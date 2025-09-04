"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Mail, MailWarning, MoveLeftIcon } from "lucide-react";
import Image from "next/image";
import { Label } from "@/components/ui/label";
const formSchema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid email address"),
});
const ForgetPasssword = () => {
  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
    },
    mode: "onSubmit",
  });

  const onSubmit = (values) => {
    console.log(values);
  };

  return (
    <div className="flex flex-1 items-center md:py-12 py-6 justify-center md:px-4 px-0">
      <Card className="w-full max-w-[528px] border-none shadow-none">
        <CardHeader>
          <Image
            src="/icons/key.svg"
            alt="forgot password"
            width={48}
            height={48}
            className="object-contain mb-4"
          />
          <CardTitle className="  py-2 md:text-3xl text-2xl font-semibold text-blue-600">
            Forgot Your Password?
          </CardTitle>
          <p className="text-[#111927] text-sm ">
            Enter the email address associated with your account and we'll send
            you a verification code to reset your password.
          </p>
        </CardHeader>
        <CardContent className={"py-3"}>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <Label
                      htmlFor="email"
                      className="text-sm font-medium text-[#384250]"
                    >
                      Email
                    </Label>
                    <div className="relative w-full max-w-lg">
                      <FormControl>
                        <Input
                          type="email"
                          id="email"
                          placeholder="Enter your email address"
                          className="pl-10"
                          {...field}
                        />
                      </FormControl> 

                      <button
                        type="button"
                        onClick={() => setShow(!show)}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                      >
                        <Mail width={20} height={20} />
                      </button>
                    </div>

                    {form.formState.errors.email && (
                      <div className="flex items-center gap-2 text-red-500 text-sm">
                        <MailWarning className="h-4 w-4" />
                        <span>{form.formState.errors.email.message}</span>
                      </div>
                    )}
                  </FormItem>
                )}
              />

              <Button
                type="submit"
                className="w-full bg-[#0153FF] hover:bg-blue-700 rounded cursor-pointer"
              >
                Reset Password
              </Button>
            </form>
          </Form>

          <div className="mt-6 text-center flex items-center justify-center gap-3 group cursor-pointer">
            <MoveLeftIcon
              width={20}
              height={20}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />

            <Link
              href="/login"
              className="text-sm text-[#384250] font-semibold hover:underline"
            >
              Back to Login
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ForgetPasssword;

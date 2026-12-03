import { cn } from "cn";
import { FormProvider, useForm } from "react-hook-form";
import { Link, useFetcher } from "react-router";
import { InputAreaGroup, InputGroup } from "./input-group";

export function ConnectForm() {
  const methods = useForm();
  const fetcher = useFetcher();
  async function onSubmit(data: any) {
    fetcher.submit(data, { method: "POST", encType: "application/json" });
  }

  const _styling = {
    container: cn(
      "px-2 py-1 bg-accent-2 hover:bg-accent-1 text-primary-2 rounded-sm col-start-2 w-fit ml-auto",
    ),
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)}>
        <div className="bg-primary-2/50 backdrop-blur-3xl border border-accent-1/30 rounded-md p-4 flex flex-col gap-8">
          <div className="grid grid-cols-2 gap-4">
            <InputGroup
              name="name"
              options={{
                label: "Name",
                register: methods.register,
                options: {
                  required: "Name is required",
                },
                error: methods.formState.errors.name?.message,
                required: true,
              }}
              styling={{ container: "sm:col-span-1 col-span-2" }}
            />
            <InputGroup
              name="date"
              options={{
                register: methods.register,
                label: "Travel Dates",
                placeholder: "If you know them",
                optional: true,
              }}
              styling={{ container: "sm:col-span-1 col-span-2" }}
            />
            <InputGroup
              name="email"
              options={{
                label: "Email",
                register: methods.register,
                type: "email",
                options: {
                  required: "Email is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Enter a valid email address",
                  },
                },
                error: methods.formState.errors.email?.message,
                required: true,
              }}
              styling={{ container: "sm:col-span-1 col-span-2" }}
            />
            <InputGroup
              name="number"
              options={{
                label: "Phone",
                register: methods.register,
                type: "tel",
                optional: true,
              }}
              styling={{ container: "sm:col-span-1 col-span-2" }}
            />
            <InputAreaGroup
              name="comment"
              options={{
                label: "How can we help?",
                register: methods.register,
                required: true,
                options: {
                  required: "Please tell us how we can help",
                },
                error: methods.formState.errors.comment?.message,
              }}
              styling={{
                container: "col-span-2",
                input: "h-64 text-start",
              }}
            />
            <input
              name="website"
              tabIndex={-1}
              autoComplete="off"
              style={{ display: "none" }}
            />
            <button type="submit" className={_styling.container}>
              Send Email
            </button>
            <span className="flex flex-col *:mx-auto sm:*:mx-0 sm:flex-row sm:flex-wrap gap-1 items-baseline sm:justify-center w-full col-span-2">
              <div className="text-white">Prefer email? Write us at</div>
              <Link
                to="mailto:stay@dahliaandcedar.com?subject=The%20Garden%20Apartment%20Inquiry"
                className="text-accent-1"
              >
                stay@dahliaandcedar.com
              </Link>
            </span>
          </div>
        </div>
      </form>
    </FormProvider>
  );
}

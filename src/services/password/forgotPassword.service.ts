export const customerRecover = async (email: string) => {
  try {
    const res = await fetch(process.env.NEXT_PUBLIC_SHOPIFY_API_URL!, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token":
          process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN!,
      },
      body: JSON.stringify({
        query: `
          mutation customerRecover($email: String!) {
            customerRecover(email: $email) {
              customerUserErrors {
                field
                message
              }
            }
          }
        `,
        variables: { email },
      }),
      cache: "no-store",
    });

    const data = await res.json();

    const errors = data?.data?.customerRecover?.customerUserErrors;

    if (errors?.length) {
      return {
        status: "ERROR",
        message:
          errors[0].message ||
          "If this email exists, a reset link has been sent.",
      };
    }

    return {
      status: "SUCCESS",
      message: "Reset link sent to your email",
    };
  } catch (error: any) {
    return {
      status: "ERROR",
      message: "Something went wrong",
    };
  }
};

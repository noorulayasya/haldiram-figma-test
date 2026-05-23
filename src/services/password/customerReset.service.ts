// /lib/api/customerReset.ts

export const customerReset = async (password: string, resetUrl: string) => {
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
            mutation customerResetByUrl($password: String!, $resetUrl: URL!) {
              customerResetByUrl(password: $password, resetUrl: $resetUrl) {
                customer {
                  id
                  email
                }
                customerUserErrors {
                  field
                  message
                }
              }
            }
          `,
        variables: { password, resetUrl },
      }),
    });

    const data = await res.json();

    const result = data?.data?.customerResetByUrl;

    if (result?.customerUserErrors?.length) {
      return {
        status: "ERROR",
        message: result.customerUserErrors[0].message,
      };
    }

    return {
      status: "SUCCESS",
      message: "Password updated successfully",
    };
  } catch (error) {
    return {
      status: "ERROR",
      message: "Something went wrong",
    };
  }
};

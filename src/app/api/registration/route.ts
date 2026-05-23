import { NextResponse } from "next/server";
import {
  ApolloClient,
  InMemoryCache,
  createHttpLink,
  gql,
} from "@apollo/client";
import { setContext } from "@apollo/client/link/context";

const httpLink = createHttpLink({
  uri: process.env.SHOPIFY_ADMIN_API_URL,
});

const authLink = setContext((_, { headers }) => ({
  headers: {
    ...headers,
    "Content-Type": "application/json",
    "X-Shopify-Access-Token": process.env.SHOPIFY_ADMIN_API_TOKEN,
  },
}));

const client = new ApolloClient({
  link: authLink.concat(httpLink),
  cache: new InMemoryCache(),
});

// ─── Queries / Mutations ─────────────────────────────

const GET_CUSTOMER = gql`
  query getCustomerId($query: String!) {
    customers(first: 1, query: $query) {
      edges {
        node {
          id
          state
        }
      }
    }
  }
`;

const CUSTOMER_CREATE = gql`
  mutation customerCreate($input: CustomerInput!) {
    customerCreate(input: $input) {
      customer {
        id
        email
        firstName
        lastName
      }
      userErrors {
        field
        message
      }
    }
  }
`;

const CUSTOMER_UPDATE = gql`
  mutation customerUpdate($input: CustomerInput!) {
    customerUpdate(input: $input) {
      customer {
        id
        email
        firstName
        lastName
        state
      }
      userErrors {
        field
        message
      }
    }
  }
`;

const SEND_INVITE = gql`
  mutation customerSendInvite($customerId: ID!) {
    customerSendAccountInviteEmail(customerId: $customerId) {
      userErrors {
        message
      }
    }
  }
`;

// ─── Helpers ─────────────────────────────

async function updateCustomer(
  id: string,
  firstName: string,
  lastName: string,
  phone: string
) {
  const res = await client.mutate({
    mutation: CUSTOMER_UPDATE,
    variables: { input: { id, firstName, lastName, phone } },
  });

  return res.data.customerUpdate;
}

async function sendInvite(customerId: string) {
  const res = await client.mutate({
    mutation: SEND_INVITE,
    variables: { customerId },
  });

  const errors = res.data.customerSendAccountInviteEmail.userErrors;
  return errors.length ? errors[0].message : null;
}

// ─── MAIN POST ─────────────────────────────

export async function POST(req: Request) {
  try {
    const { email, firstName, lastName, phone } = await req.json();

    // Step 1: Check existing customer
    const lookup = await client.query({
      query: GET_CUSTOMER,
      variables: { query: `email:${email}` },
      fetchPolicy: "no-cache",
    });

    const edges = lookup.data.customers.edges;
    const existing = edges.length ? edges[0].node : null;

    // ENABLED → ERROR
    if (existing && existing.state === "ENABLED") {
      return NextResponse.json(
        {
          success: false,
          errorCode: "account_enabled",
          message: "Email already registered. Please log in.",
        },
        { status: 400 }
      );
    }

    // DISABLED → UPDATE + INVITE
    if (existing && existing.state === "DISABLED") {
      const update = await updateCustomer(
        existing.id,
        firstName,
        lastName,
        phone
      );

      if (update.userErrors.length) {
        return NextResponse.json(
          { success: false, message: update.userErrors[0].message },
          { status: 400 }
        );
      }

      const inviteError = await sendInvite(existing.id);
      if (inviteError) {
        return NextResponse.json(
          { success: false, message: inviteError },
          { status: 400 }
        );
      }

      return NextResponse.json({
        success: true,
        errorCode: "account_invited",
        message: "Activation email sent.",
        customer: update.customer,
      });
    }

    // INVITED → RESEND INVITE
    if (existing && existing.state === "INVITED") {
      const inviteError = await sendInvite(existing.id);

      if (inviteError) {
        return NextResponse.json(
          { success: false, message: inviteError },
          { status: 400 }
        );
      }

      return NextResponse.json({
        success: true,
        errorCode: "account_invited",
        message: "Activation email resent.",
      });
    }

    // NEW USER → CREATE + INVITE
    const create = await client.mutate({
      mutation: CUSTOMER_CREATE,
      variables: { input: { email, firstName, lastName, phone } },
    });

    const data = create.data.customerCreate;

    if (data.userErrors.length) {
      return NextResponse.json(
        { success: false, message: data.userErrors[0].message },
        { status: 400 }
      );
    }

    const customer = data.customer;

    const inviteError = await sendInvite(customer.id);
    if (inviteError) {
      return NextResponse.json(
        { success: false, message: inviteError },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      errorCode: "account_invited",
      message: "Activation email sent.",
      customer,
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, message: err.message },
      { status: 500 }
    );
  }
}

import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { emailOTP } from "better-auth/plugins";
import { db } from "@/lib/db";
import { env } from "@/env";

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "pg",
  }),
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false,
  },
  socialProviders: {
    github: {
      clientId: env.GITHUB_CLIENT_ID,
      clientSecret: env.GITHUB_CLIENT_SECRET,
    },
    google: {
      clientId: env.GOOGLE_CLIENT_ID,
      clientSecret: env.GOOGLE_CLIENT_SECRET,
    },
  },
  plugins: [
    nextCookies(),
    emailOTP({
      async sendVerificationOTP({
        email,
        otp,
        type,
      }: {
        email: string;
        otp: string;
        type: string;
      }) {
        // In production, you would send this via your email service
        // For now, we'll log it to console for development
        console.log(`OTP for ${email}: ${otp} (Type: ${type})`);

        // You can integrate with services like Resend, SendGrid, etc.
        // Example with Resend:
        // await resend.emails.send({
        //   from: 'noreply@yourdomain.com',
        //   to: email,
        //   subject: type === 'sign-in' ? 'Sign in to Titan' : 'Verify your email',
        //   html: `Your OTP code is: <strong>${otp}</strong>`
        // });
      },
    }),
  ],
});

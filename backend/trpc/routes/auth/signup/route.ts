import { publicProcedure } from "../../../create-context";
import { z } from "zod";

const signupSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const signupProcedure = publicProcedure
  .input(signupSchema)
  .mutation(async ({ input }) => {
    const { firstName, lastName, email, password } = input;
    
    console.log('Creating account for:', { firstName, lastName, email });
    
    // Simulate account creation delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Check if email already exists (mock check)
    if (email === 'test@example.com') {
      throw new Error('Email already exists');
    }
    
    // Mock successful account creation
    const user = {
      id: Math.random().toString(36).substr(2, 9),
      firstName,
      lastName,
      email,
      createdAt: new Date().toISOString(),
    };
    
    console.log('Account created successfully:', user);
    
    return {
      success: true,
      user,
      message: 'Account created successfully',
    };
  });
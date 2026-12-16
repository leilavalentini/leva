import Container from "@/components/container";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";

const phoneRegex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;

const contactFormSchema = z.object({
  firstName: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  lastName: z.string().min(2, "El apellido debe tener al menos 2 caracteres"),
  email: z.string().email("Introduce un email válido"),
  phone: z
    .string()
    .optional()
    .refine(
      (val) => !val || phoneRegex.test(val),
      "Introduce un teléfono válido"
    ),
  subject: z.string().min(3, "El asunto debe tener al menos 3 caracteres"),
  message: z.string().min(10, "El mensaje debe tener al menos 10 caracteres"),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

const ContactForm = () => {
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = async (data: ContactFormValues) => {
    try {

      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 500));

      // Show success toast
      toast({
        title: "¡Mensaje enviado!",
        description: "Te responderemos lo antes posible.",
        variant: "default",
      });

      // Reset form
      form.reset();

      // Show success state
      setIsSuccess(true);

      // Reset success state after 3 seconds
      setTimeout(() => {
        setIsSuccess(false);
      }, 3000);
      
      // Clear any previous errors
      setError(null);
    } catch (error) {
      // Show error toast
      toast({
        title: "No se pudo enviar el mensaje",
        description: "Inténtalo de nuevo más tarde o contacta con nosotros.",
        variant: "destructive",
      });
      
      // Show error state
      setError("No se pudo enviar el mensaje. Inténtalo de nuevo más tarde.");
      
      // Reset error state after 5 seconds
      setTimeout(() => {
        setError(null);
      }, 5000);
    }
  };

  return (
    <section className="py-16 md:py-24">
      <Container className="md:space-y-10 xl:space-y-2xl space-y-8">
        {/* Header Section */}
        <div className="text-center max-w-[612px] mx-auto">
          <h1 className="h2 mb-4">
            Cuéntanos sobre tu marca
          </h1>
          <p className="">
            Tu marca, tu web y lo que quieres mejorar. Cuéntanos dónde estás y qué necesitas.
          </p>
        </div>

        {/* Form Section */}
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 max-w-[822px] mx-auto">
            {/* Nombre and Apellido - Two Columns */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="firstName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nombre</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Nombre"
                        {...field}
                        className="bg-card border-muted focus:border-primary"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="lastName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Apellido</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Apellido"
                        {...field}
                        className="bg-card border-muted focus:border-primary"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Email and Teléfono - Two Columns */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        placeholder="Tu email"
                        {...field}
                        className="bg-card border-muted focus:border-primary"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Teléfono</FormLabel>
                    <FormControl>
                      <Input
                        type="tel"
                        placeholder="Teléfono"
                        {...field}
                        className="bg-card border-muted focus:border-primary"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Asunto - Full Width */}
            <FormField
              control={form.control}
              name="subject"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Asunto</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Asunto"
                      {...field}
                      className="bg-card border-muted focus:border-primary"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Mensaje - Full Width */}
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Mensaje</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Escribe tu mensaje"
                      className="min-h-[120px] bg-card border-muted focus:border-primary"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Submit Button */}
            <div className="flex flex-col items-center w-full">
              <Button
                type="submit"
                className="bg-primary text-white hover:bg-primary/90 w-full"
                disabled={form.formState.isSubmitting}
              >
                Enviar mensaje
                <ArrowRight className="h-4 w-4" />
              </Button>
              <p 
                className={cn(
                  "text-sm mt-2 min-h-[20px] transition-opacity duration-200",
                  isSuccess ? "text-green-500 opacity-100" : "opacity-0 invisible"
                )}
              >
                ¡Mensaje enviado! Te responderemos pronto.
              </p>
              <p 
                className={cn(
                  "text-sm mt-2 min-h-[20px] transition-opacity duration-200",
                  error ? "text-red-500 opacity-100" : "opacity-0 invisible"
                )}
              >
                {error}
              </p>
            </div>
          </form>
        </Form>
      </Container>
    </section>
  );
};

export default ContactForm;


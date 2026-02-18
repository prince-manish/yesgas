import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertBookingSchema } from "@shared/schema";
import { useCreateBooking } from "@/hooks/use-bookings";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { z } from "zod";
import { Loader2, CheckCircle2 } from "lucide-react";
import { useState } from "react";

// Schema for the form, extending the base insert schema if needed
const formSchema = insertBookingSchema;

export default function Booking() {
  const { mutate, isPending } = useCreateBooking();
  const [isSuccess, setIsSuccess] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      customerName: "",
      phone: "",
      address: "",
      type: "new_connection",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    mutate(values, {
      onSuccess: () => {
        setIsSuccess(true);
        form.reset();
      },
    });
  }

  return (
    <div className="min-h-screen bg-gray-50 font-body">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Info Side */}
          <div className="space-y-8">
            <h1 className="text-4xl font-display font-bold text-gray-900">
              Book Your Connection
            </h1>
            <p className="text-lg text-gray-600">
              Fill out the form to request a new gas connection or refill. Our team will verify your details and contact you for installation or delivery.
            </p>
            
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <CheckCircle2 className="text-green-500" /> Quick Process
              </h3>
              <ul className="space-y-4 text-gray-600">
                <li className="flex gap-3">
                  <span className="font-bold text-primary bg-primary/10 w-6 h-6 rounded-full flex items-center justify-center text-sm flex-shrink-0">1</span>
                  Fill connection details
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-primary bg-primary/10 w-6 h-6 rounded-full flex items-center justify-center text-sm flex-shrink-0">2</span>
                  Verification call from support
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-primary bg-primary/10 w-6 h-6 rounded-full flex items-center justify-center text-sm flex-shrink-0">3</span>
                  Doorstep delivery & installation
                </li>
              </ul>
            </div>
          </div>

          {/* Form Side */}
          <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
            {isSuccess ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Request Received!</h3>
                <p className="text-gray-500 mb-8">We have received your booking request. Our team will contact you shortly.</p>
                <Button onClick={() => setIsSuccess(false)} variant="outline">
                  Make Another Booking
                </Button>
              </div>
            ) : (
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="customerName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter your full name" className="h-12 bg-gray-50 border-gray-200" {...field} />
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
                        <FormLabel>Phone Number</FormLabel>
                        <FormControl>
                          <Input placeholder="10-digit mobile number" className="h-12 bg-gray-50 border-gray-200" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="type"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Service Type</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="h-12 bg-gray-50 border-gray-200">
                              <SelectValue placeholder="Select service type" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="new_connection">New Connection</SelectItem>
                            <SelectItem value="refill">Cylinder Refill</SelectItem>
                            <SelectItem value="commercial">Commercial/Industrial</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="address"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Delivery Address</FormLabel>
                        <FormControl>
                          <Textarea placeholder="Complete address with landmark" className="min-h-[120px] bg-gray-50 border-gray-200 resize-none" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button 
                    type="submit" 
                    className="w-full h-14 text-lg bg-primary hover:bg-primary/90 rounded-xl"
                    disabled={isPending}
                  >
                    {isPending ? (
                      <>
                        <Loader2 className="w-5 h-5 mr-2 animate-spin" /> Submitting...
                      </>
                    ) : "Confirm Booking"}
                  </Button>
                </form>
              </Form>
            )}
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}

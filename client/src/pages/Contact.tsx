import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertInquirySchema } from "@shared/schema";
import { useCreateInquiry } from "@/hooks/use-inquiries";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, Clock, Loader2, Send } from "lucide-react";
import { z } from "zod";

const formSchema = insertInquirySchema;

export default function Contact() {
  const { mutate, isPending } = useCreateInquiry();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    mutate(values, {
      onSuccess: () => {
        form.reset();
      },
    });
  }

  return (
    <div className="min-h-screen bg-white font-body">
      <Navbar />
      
      <div className="bg-primary py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">Get in Touch</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Have questions about our services or need support? We're here to help.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 mb-24">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Info Cards */}
          <div className="lg:col-span-1 space-y-6">
             <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
               <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mb-4">
                 <MapPin className="w-6 h-6 text-secondary" />
               </div>
               <h3 className="font-bold text-gray-900 mb-2">Our Office</h3>
               <p className="text-gray-500 text-sm">
                 123 Gas Pipeline Road, Energy District, <br/>
                 Industrial Area, City - 560001
               </p>
             </div>
             
             <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
               <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mb-4">
                 <Phone className="w-6 h-6 text-secondary" />
               </div>
               <h3 className="font-bold text-gray-900 mb-2">Phone</h3>
               <p className="text-gray-500 text-sm">
                 <a href="tel:+919876543210" className="hover:text-primary transition-colors">+91 98765 43210</a>
                 <br />
                 <span className="text-xs text-gray-400">Mon-Sat, 9am - 7pm</span>
               </p>
             </div>
             
             <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
               <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mb-4">
                 <Mail className="w-6 h-6 text-secondary" />
               </div>
               <h3 className="font-bold text-gray-900 mb-2">Email</h3>
               <p className="text-gray-500 text-sm">
                 support@yesgas.com <br/>
                 sales@yesgas.com
               </p>
             </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
             <div className="p-8 md:p-10">
               <h2 className="text-2xl font-bold font-display text-gray-900 mb-6">Send us a Message</h2>
               <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Name</FormLabel>
                          <FormControl>
                            <Input placeholder="John Doe" className="bg-gray-50" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="john@example.com" className="bg-gray-50" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone</FormLabel>
                          <FormControl>
                            <Input placeholder="+91..." className="bg-gray-50" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="subject"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Subject</FormLabel>
                          <FormControl>
                            <Input placeholder="Inquiry about..." className="bg-gray-50" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Message</FormLabel>
                        <FormControl>
                          <Textarea placeholder="How can we help you?" className="min-h-[150px] bg-gray-50" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button 
                    type="submit" 
                    className="bg-secondary hover:bg-orange-600 text-white w-full md:w-auto px-8 py-3 h-auto text-base rounded-xl"
                    disabled={isPending}
                  >
                    {isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : <span className="flex items-center gap-2"><Send className="w-4 h-4" /> Send Message</span>}
                  </Button>
                </form>
              </Form>
             </div>
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="mt-16 rounded-2xl overflow-hidden shadow-lg h-[400px] bg-gray-100 flex items-center justify-center relative">
          <div className="absolute inset-0 bg-slate-200 flex items-center justify-center">
             <div className="text-center text-gray-500">
               <MapPin className="w-12 h-12 mx-auto mb-2 text-gray-400" />
               <p className="font-medium">Google Maps Integration</p>
               <p className="text-sm">123 Gas Pipeline Road, City</p>
             </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}

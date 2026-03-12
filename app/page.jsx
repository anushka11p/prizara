import { button } from "@/components/ui/button";
import { LogIn, Rabbit, Shield, Bell, TrendingDown } from "lucide-react";
import Image from "next/image";
import AddProductForm from "@/components/AddProductForm";
import AuthButton from "@/components/AuthButton";
import { createClient } from "@/utils/supabase/server";

export default async function Home() {
  const supabase = await createClient();
  
  const {
    data: { user },
  } = await supabase.auth.getUser();

  console.log("USER:", user);

  const products =[];
  const FEATURES = [
    {
      icon: Rabbit,
      title: "Lightning Fast",
      description:
        "Deal Drop extracts prices in seconds, handling JavaScript and dynamic content",
    },
    {
      icon: Shield,
      title: "Always Reliable",
      description:
        "Works across all major e-commerce sites with built-in anti-bot protection",
    },
    {
      icon: Bell,
      title: "Smart Alerts",
      description: "Get notified instantly when prices drop below your target",
    },
  ];

  return(
  <main className="min-h-screen bg-linear-to-br from-blue-600 via-white to-blue-600">
    <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 py-1 flex justify-between items-center">
        
        <Image 
        src={"/prizara-logo-built.png"} alt="logo"
        width={600}
        height={200}
        className="h-10 w-auto" 
        />
      
      {/* Auth button */}
      <AuthButton user={user} />
      </div>
    </header>

    {/*MAIN SECTION*/}

    <section className="py-20 px-4">
      <div className="w-full text-center">
        <div className="inline-flex items center gap-2 bg-blue-100 text-pink-900 px-6 py-2 rounded-full text-sm font-medium mb-6">
        Made by Anushka</div>
        <h2 className="text-5xl font-bold text-gray-900 mb-4 tracking-tight">Check out when the Price Drops</h2>
        <p className="text-2xl font-extralight text-gray-900 mb-4 tracking-normal">Track prices from any e-commerce site. Get instant alerts when prices drop. Save money effortlessly.
        </p>
        {/* Add Product Form  */}
        <AddProductForm user={ user }/>
        
        {/* Features */}
        {products.length === 0 && (
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mt-16">
            {FEATURES.map(({ icon: Icon, title, description}) => (
              <div
                key={title}
                className="bg-white p-6 rounded-xl border-gray-200"
                >
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <Icon className="w-6 h-6 text-pink-500" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
                <p className="text-sm text-gray-600">{description}</p>
              </div>
            ))}
            </div>
        )}
        </div>
    </section>
    {user && products.length == 0 && (
      <section className="max-w-2xl mx-auto px-4 pb-20 text-center">
        <div className="bg-white rounded-xl border-2 border-dashed border-grat-300 p-12">
          <TrendingDown className="w-16 h-16 text-blue-500 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            No products added yet!
          </h3>
          <p className="text-gray-600">
            Add your product to start tracking prices of your favorites!
          </p>
        </div>
      </section>
    )}


  </main>
  );
}

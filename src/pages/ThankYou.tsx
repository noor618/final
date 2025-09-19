
import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const ThankYou = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <section className="pt-32 pb-20 text-center">
        <h1 className="text-5xl font-bold text-primary mb-4">Thank You!</h1>
        <p className="text-lg text-muted-foreground">
          We’ve received your inquiry. Our team will contact you soon.
        </p>
      </section>
      <Footer />
    </div>
  );
};

export default ThankYou;

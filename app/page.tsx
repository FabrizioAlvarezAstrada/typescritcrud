"use client";
import { useState } from "react";
import { createClient } from "@supabase/supabase-js";

import smallSquareIcon from "./components/smallSquareIconWLI";
import Image from "next/image";

export default function Home() {
  //const client = createClient('https://jsetzeyitbqtyeaoxxmi.supabase.com', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpzZXR6ZXlpdGJxdHllYW94eG1pIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTczNzM0NjYsImV4cCI6MjA3Mjk0OTQ2Nn0.YNUK1DiYT6ALaOGoeT9Aa5Ej8J5vEvW7RhjB4ziHQDw')

  
  return (
    <section id="Main">
      <section id="left-side-bar">
        { smallSquareIcon("none", "/background1.jpeg") }
      </section>
      <section id="right-side-content">

      </section>
    </section>
  );
}

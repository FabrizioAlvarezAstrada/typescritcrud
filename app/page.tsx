"use client";
import { useState } from "react";
import { createClient } from "@supabase/supabase-js";

export default function Home() {
  const client = createClient('https://jsetzeyitbqtyeaoxxmi.supabase.com', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpzZXR6ZXlpdGJxdHllYW94eG1pIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTczNzM0NjYsImV4cCI6MjA3Mjk0OTQ2Nn0.YNUK1DiYT6ALaOGoeT9Aa5Ej8J5vEvW7RhjB4ziHQDw')

  return (
    <section id="Main">
      <h1 id="Main_title">CrudTest</h1>
      <section id="Main_left">
        <div id="action_group">
          <button id="action_group_button">create</button>
          <button id="action_group_button">read</button>
          <button id="action_group_button">update</button>
          <button id="action_group_button">delete</button>
        </div>
      </section>
    </section>
  );
}

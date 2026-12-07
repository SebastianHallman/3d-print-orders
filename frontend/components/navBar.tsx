"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import getOrders from "@/api/orders";

export default function NavBar() {
  const [canAccessAdmin, setCanAccessAdmin] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    getOrders(signal)
      .then((orders) => {
        if (!signal.aborted) setCanAccessAdmin(orders !== null);
      })
      .catch(() => {
        if (!signal.aborted) setCanAccessAdmin(false);
      });

    return () => controller.abort();
  }, []);

  return (
    <nav className='flex mt-5 ml-5 pb-2'>
        <div className='flex-6'>
            <p className='text-xl'>Print that for me</p>
        </div>

        <div className='flex-6 mr-6'>
            <ul className='no-underline flex justify-end'>
                <li className='mx-2'><Link href="/">Home</Link></li>
                {canAccessAdmin && <li className='mx-2'><Link href="/admin">Admin</Link></li>}
            </ul>
        </div>

    </nav>
  )
}

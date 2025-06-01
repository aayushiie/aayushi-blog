'use client'

import { TinaCMS } from 'tinacms'
import { useEffect } from 'react'

export default function AdminPage() {
  useEffect(() => {
    const cms = new TinaCMS({
      enabled: true,
      clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID,
      token: process.env.NEXT_PUBLIC_TINA_TOKEN,
      branch: process.env.NEXT_PUBLIC_EDIT_BRANCH || 'main',
      isLocalClient: false,
    })

    return () => cms?.destroy()
  }, [])

  return (
    <div>
      <h1>TinaCMS Admin</h1>
      <p>Loading TinaCMS interface...</p>
    </div>
  )
}
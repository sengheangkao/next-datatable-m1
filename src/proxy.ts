

import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// This function can be marked `async` if using `await` inside
export function proxy(request: NextRequest) {

    //  check login cookie
    const cookieName = request.cookies.get('access_token_key');
    console.log(`==> cookie value : `, cookieName?.value)


    console.log(`==> welcome to proxy <===`)  
    return NextResponse.redirect(new URL('/', request.url))
}

// Alternatively, you can use a default export:
// export default function proxy(request: NextRequest) { ... }

export const config = {
  matcher: ['/contact/:path*','/product/:path*'] //protected route
}


import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { pickLocale } from './i18n/config';

export function proxy(request: NextRequest) {
  const locale = pickLocale(request.headers.get('accept-language'));
  return NextResponse.redirect(new URL(`/${locale}`, request.url), 307);
}

export const config = { matcher: ['/'] };

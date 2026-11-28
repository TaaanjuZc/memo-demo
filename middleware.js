import{createServerClient}from"@supabase/ssr";import{NextResponse}from"next/server";
export async function middleware(req){let res=NextResponse.next({request:req});
const url=process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
if(!url||!key||url==="NEXT_PUBLIC_SUPABASE_URL"||key==="NEXT_PUBLIC_SUPABASE_ANON_KEY"){
return new NextResponse("Memo is not configured yet. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local, then restart the development server.",{status:503,headers:{"Content-Type":"text/plain; charset=utf-8","Cache-Control":"no-store"}});
}
const sb=createServerClient(url,key,{cookies:{getAll:()=>req.cookies.getAll(),setAll:l=>{l.forEach(({name,value})=>req.cookies.set(name,value));res=NextResponse.next({request:req});l.forEach(({name,value,options})=>res.cookies.set(name,value,options))}}});
const{data:{user}}=await sb.auth.getUser(),p=req.nextUrl.pathname,u=req.nextUrl.clone();
if(p.startsWith("/login")||p.startsWith("/auth")){u.pathname="/";return NextResponse.redirect(u)}
return res}
export const config={matcher:["/((?!_next/static|_next/image|favicon.ico).*)"]};
